# 开发约定

这份文档只记录**工程规范**：为什么这样分层、为什么这样命名、边界在哪里。
判断标准：一条规则换到另一个专项业务仍然成立，才写在这里；只对某个业务成立的契约和流程，留在该业务的代码与注释里。
代码本身能表达清楚的不重复；缩进、引号这类格式问题交给编辑器 / Prettier。

约定变更时先讨论，确认后在同一次改动里更新本文档，避免文档和代码各说各话。
本文档只写工程规范；项目进度、决策记录和当前技术债见 [项目现状与进度](./docs/project_status.md)。

专项业务的实现细节优先留在代码和注释里；确实需要跨文件说明时，再放到业务目录下的文档，不要混进本文档。

每次写代码前，都要先对照本文档检查实现方式。代码与规范冲突时，必须明确指出冲突的是本文档中的哪一条；规范可能由用户手动调整，以仓库中的当前版本为准。

设计以实现高内聚低耦合为目标：相关逻辑放在同一边界内，跨边界通过明确接口、props 或回调交互。

写代码前先确认需求和边界；需求不明确、存在多种实现方案或会影响既有结构时，先沟通确认，再开始实现。

## 命名

- 文件、目录用 snake_case；React 组件名用 PascalCase。
- 专项业务的根层用带域名前缀的目录 + barrel：`card_story_game_types/index.ts`；页面内子文件夹用短角色名：`editor/`、`validate/`，内部文件不再重复域名前缀。文件名是全局搜索时的第一锚点；子文件夹里的通用文件名（如 `types.ts`）如果容易冲突，可用角色前缀（如 `validate_types.ts`）区分。
- 组件一个文件夹，内含同名 `.tsx` 和 `.module.scss`：`editor_top_bar/editor_top_bar.tsx`；复合组件内部的私有子组件可以平铺在父目录并共用父级样式（如 `edit_panel/empty_edit_panel.tsx`），其中通用的、无业务数据的子组件放到 `components/` 子目录（如 `editor_tree/components/tree_item.tsx`）。只在单个父组件内使用、但拥有独立样式文件的子组件，也应建立同名文件夹，不要直接平铺在 `components/` 或 `sections/` 根目录。
- 只有路由入口叫 `index.tsx`；领域模块可以用 `index.ts` 作为唯一公开出口（如 `validate/index.ts`）；同名文件夹的 barrel 也可以用与文件夹同名的文件（如 `effect_types/effect_types.ts`），组件目录不要加 `index.ts` 重导出。
- 样式类名用 camelCase（`treeItemActive`），与 TS 变量一致。
- 组件的 props 类型统一叫 `<组件名>Props`（如 `TagFormProps`），不要用泛化的 `Props`；全局搜索时能直接定位。
- 事件处理函数优先在组件内定义成具名函数，再传给 JSX；避免在 JSX 里写多行内联回调。简单的一次性闭包（如列表项 `onSelect={() => select(id)}`）可以保留。
- 不要有冗余的 JSX 标签：能直接作为父节点的子元素时，不要再包一层无意义的 `<div>`；只有需要布局、样式或事件边界时才加容器。

## 类型与复用

- 能从既有类型派生的不重复声明字段：可编辑字段用 `Pick`，排除内部字段用 `Omit`，可选覆盖用 `Partial`；表单值类型留在组件内，不放进业务 types。
- 类型之间存在关联时，直接引用既有类型（如 `CardTemplate["attributes"]`、`TagItem["id"]`），不要重复写结构相同的类型。
- 通用类型判断优先用 `src/utils/type_guard.ts` 里的 `isString` / `isPlainObject` / `isPositiveInteger`，不要在业务代码里复制同义判断。
- 与业务无关的通用转换（如时间格式化）放在 `src/utils/`，页面和组件只调用，不在组件内重复实现。
- 只在一个业务内部共享的纯函数放在对应业务目录（如 `editor/utils/`），不放进 `src/utils`；跨页面重复的排序 / 比较逻辑放业务内部共享模块，避免页面之间互相 import。
- 不使用 TypeScript `enum`（`erasableSyntaxOnly` 禁止运行时 enum）。需要枚举语义时统一用 `const` 对象 + 派生联合类型，并在所有使用处引用对象成员，不要重复字符串字面量：

  ```ts
  export const EditorPageKey = {
  	TAGS: "tags",
  	ACTIONS: "actions",
  	TEMPLATES: "templates",
  } as const;

  export type EditorPageKey = (typeof EditorPageKey)[keyof typeof EditorPageKey];
  ```

  校验外部字符串时，用基于对象的类型守卫（如 `isEditorPageKey`），不要另写一份字面量列表。枚举对象和守卫放在独立的非组件模块，不要从组件文件导出常量或函数，避免 Fast Refresh 的 `only-export-components` 规则。

  同一语义的联合类型跨文件只定义一次。例如承诺结果 `"kept" | "broken"` 同时用于 `AgreementCheck`、`AgreementResolution`、`ResolveAgreementEffect` 时，应共用 `AgreementResult`，不要在字段里各写一份字面量。

- 通用表单的新建 / 编辑模式统一用 `src/utils/form_mode.ts` 的 `FormMode`，不要在组件里重复 `"create" | "edit"`。

## 数据与状态

- 单页状态放在页面组件内，跨页面共享之前不引入状态库；
- 派生数据用 `useMemo` 计算，不另存一份 state；
- **新值依赖旧值时用函数式更新**（toggle、追加、删除、条件替换）。理由是闭包里的 state 是渲染快照，同一事件里连续更新会丢；直接传值则更直观，适合事件参数、接口数据、常量这类与旧值无关的场景；
- 不要在 updater 里做提示、请求、改 ref 等副作用，开发模式下 updater 可能被调用两次；
- 用户操作触发的状态设置在事件处理函数里直接完成，不要用 `useEffect` 监听状态后再设置另一个状态。effect 只用于两类场景：
  1. 页面初始化或生命周期中与外部系统交互，例如请求、订阅、DOM 操作；
  2. 把表单内部产生、无法通过 props / `useMemo` 直接获取的数据向上层反馈。
- 不要用 effect 把本可以直接计算的派生数据再同步成另一份 state，否则会多一轮渲染，数据流也更绕；
- 组件内的 `useEffect` 统一放在组件函数最下面、`return` 之前，便于集中检查副作用。
- 需要由父组件主动设置表单或子组件的内部值时，用 `useImperativeHandle` 暴露方法，在触发事件里调用，而不是用 effect 回填；
- 普通键值查找默认用对象 `{}`，不要默认上 `Map`；只有键不是字符串 / 数字、需要稳定插入顺序、频繁增删或需要 `.size` 时才用 `Map`；
- 但裸 `{}` 不是空的：它继承 `Object.prototype`。用户输入的 key 如果叫 `toString` / `constructor`，会读到原型上的值；如果叫 `__proto__`，赋值会触发 setter 而不是创建自有属性，计数和查找会静默出错。所以键来自用户输入（如标签 key）时，用 `Object.create(null)` 或 `Map`，不要用裸 `{}`。

## 校验

- 区分结构校验与语义校验：结构问题阻断加载 / 导入，语义问题只提示，避免半成品数据卡住流程。
- 问题统一用 `{ path, message }` 表达，`path` 定位到具体字段，便于列表展示与跳转。

## 组件与样式

- 组件始终保持 `React.memo` 包裹，统一使用具名函数作为 `memo` 参数，保持组件名可读；应用根组件 `App` 与路由入口 `Router` 除外：

  ```tsx
  const EditorMenu = memo(function EditorMenu(props: EditorMenuProps) {
  	return <Menu {...props} />;
  });

  export default EditorMenu;
  ```

  不要写匿名 `memo(() => ...)`，也不要从组件文件额外导出常量或函数。

- `memo` 只避免父组件无关重渲染，不替代状态拆分、依赖收敛和回调稳定；依赖对象 / 回调仍应使用稳定引用。
- 表单类组件负责当前表单的编辑、校验和展示；表单字段值由 antd Form 持有，不要再用额外的 state 复制同一份表单字段。用户保存时，通过回调把表单值交给页面状态；页面状态负责正式业务数据。局部 UI 状态（如开关、模式、错误提示）不在此限制内。
- 事件处理函数用 `useCallback`，依赖尽量收敛；列表渲染里的逐项参数暂时允许内联箭头函数。
- 逻辑层统一用 `for` 循环；渲染列表保留 `map`，因为 JSX 需要数组。
- 不使用 `for...of` 循环；所有循环统一使用普通 `for` 循环。
- 非 React Hook 场景下，不要每次执行都新建函数，例如不要在逻辑层写 `Array.find(() => {})` 这类回调。
- 不使用嵌套三元表达式；多分支统一用 `if / else if / else` 或提前返回。
- 函数组件内的 JSX 统一写在 `return` 中，不在 `return` 之前构造 JSX 变量或常量。
- 组件样式一律 SCSS Module，与组件同目录；全局 reset 和公共样式放在 `src/css`。
- 样式文件按组件树嵌套，不要平铺所有类名。
- 父子结构必须使用显式子选择器 `& > .child`，不能使用无 `>` 的后代选择器；层级以 DOM 直接父子关系为准。

  ```scss
  .editor {
  	> .body {
  		> .content {
  			> .pageHeader {
  				> .pageTitle {
  				}
  			}
  		}
  	}
  }
  ```

  只有确实需要“任意后代”语义时才使用后代选择器，并写注释说明。

- 优先 className，不用 inline style；涉及到动态 js 变量的话，可以例外。
- 全局 reset 应覆盖常用容器标签（包括 `section`、`header`）；新增容器标签时，若 reset 未覆盖，应直接补充 `src/css/default.css`，不要在组件里零散补 `box-sizing: border-box`。
- antd 组件的颜色、圆角、字号由该页面 / 业务自己的 theme 文件统一（如 `editor/editor_theme.ts`）；antd 没暴露 token 的结构性细节统一放在 `src/css/antd_overrides.css`，不要散落在组件 module 里。
- antd 的 `message` / `modal` 用 `App.useApp()` 获取，不用静态方法，否则拿不到主题上下文。

## URL 参数

- URL 查询参数 key 统一通过 `src/utils/search_params.ts` 的 `registerSearchParamKey` 注册。
- 注册表只负责防冲突；读取 / 写入仍由持有 `useSearchParams` 的组件或 Hook 直接调用 `searchParams.get/set`，不要为了查询参数额外封装全局读取函数。
- 同一个 key 重复注册会在模块初始化时报错，避免多个页面隐式争用参数名。
- 编辑器等页面使用业务前缀，例如 `editorMenuKey`，不要使用 `page`、`id` 这类通用名。

## IO 与反馈

- `services` 只负责请求与响应解析，不定义类型、不做提示。
- 所有接口请求统一放在 `services`，导出的请求函数用 `service` 前缀命名（如 `serviceGetCardStoryGameConfig`）；页面和组件不直接调用 `fetch`。
- `file_import` 只负责“选择文件并读出文本”，不解析 JSON、不校验业务格式。
- JSON 解析、结构校验、归一化属于专项业务模块，不放在 services 或通用组件里。
- 阻断性错误用 `Modal`（导入失败、格式错误）；轻量反馈用 `message`（加载失败、导入成功）。

## 路由

- 路由只认 `pages/**/index.tsx`，其余 `.tsx` 视为普通组件，避免页面内的子组件被注册成野路由。
- 用 `HashRouter`：纯静态部署（如 GitHub Pages）不需要服务端 rewrite。
- 构建到子路径时用 `VITE_BASE=/xxx/ npm run build`，运行时资源路径统一走 `import.meta.env.BASE_URL`，不要硬编码 `/`。
