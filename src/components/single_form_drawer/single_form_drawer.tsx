import { memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import type { ReactNode, Ref } from "react";
import { Button, Drawer } from "antd";
import type { DrawerProps, FormInstance } from "antd";
import { useSearchParams } from "react-router-dom";

import { FormMode, isFormMode } from "../../utils/form_mode.ts";
import style from "./single_form_drawer.module.scss";

export interface SingleFormDrawerHandle {
	create: () => void;
	edit: (id: number) => void;
	copy: (id: number) => void;
	closeDrawer: () => void;
}

export interface SingleFormDrawerProps<T extends { id: number }> extends Omit<
	DrawerProps,
	"children" | "footer" | "open" | "onClose" | "title"
> {
	form: FormInstance<T>;
	/** 完整的 Form 组件，内部需要使用传入的 form 实例。 */
	formComponent: ReactNode;
	modeKey: string;
	idKey: string;
	getDataById: (id: number, mode: FormMode) => T | null | Promise<T | null>;
	getTitle: (mode: FormMode, id: number | null) => ReactNode;
	finishCreate: (values: T) => void | Promise<void>;
	finishEdit: (values: T) => void | Promise<void>;
	finishCopy: (values: T) => void | Promise<void>;
	ref?: Ref<SingleFormDrawerHandle>;
}

function parsePositiveIntegerId(rawId: string): number | null {
	const id = Number(rawId);
	if (!Number.isInteger(id) || id <= 0) return null;

	return id;
}

function SingleFormDrawerComponent<T extends { id: number }>({
	form,
	formComponent,
	modeKey,
	idKey,
	getDataById,
	getTitle,
	finishCreate,
	finishEdit,
	finishCopy,
	ref,
	...drawerProps
}: SingleFormDrawerProps<T>) {
	const [searchParams, setSearchParams] = useSearchParams();

	const mode = useMemo<FormMode | null>(() => {
		const rawMode = searchParams.get(modeKey);
		return isFormMode(rawMode) ? rawMode : null;
	}, [searchParams, modeKey]);

	const id = useMemo(() => {
		if (mode === null || mode === FormMode.CREATE) return null;
		const rawId = searchParams.get(idKey);
		if (rawId === null) return null;
		return parsePositiveIntegerId(rawId);
	}, [mode, searchParams, idKey]);

	const open = mode !== null && (mode === FormMode.CREATE || id !== null);
	const sessionKey = mode === null ? null : `${mode}:${id ?? ""}`;
	// 已完成初始化的会话 key（mode:id），防止同一会话的 effect 重跑时重复 resetFields。
	const initializedSessionRef = useRef<string | null>(null);
	// 已拿到数据并完成 setFieldsValue 的会话 key，加载完成前不允许保存。
	const loadedSessionRef = useRef<string | null>(null);

	const openDrawer = useCallback(
		(nextMode: FormMode, nextId?: number) => {
			const nextParams = new URLSearchParams(searchParams);
			nextParams.set(modeKey, nextMode);

			if (nextId === undefined) {
				nextParams.delete(idKey);
			} else {
				nextParams.set(idKey, String(nextId));
			}

			if (nextParams.toString() === searchParams.toString()) return;
			setSearchParams(nextParams, { replace: true });
		},
		[searchParams, setSearchParams, modeKey, idKey],
	);

	const closeDrawer = useCallback(() => {
		if (open) {
			form.resetFields();
		}

		const nextParams = new URLSearchParams(searchParams);
		nextParams.delete(modeKey);
		nextParams.delete(idKey);

		if (nextParams.toString() === searchParams.toString()) return;
		setSearchParams(nextParams, { replace: true });
	}, [open, form, searchParams, setSearchParams, modeKey, idKey]);

	const handleConfirm = useCallback(async () => {
		try {
			const values = await form.validateFields();

			if (mode === FormMode.CREATE) {
				await finishCreate(values);
			} else if (mode === FormMode.EDIT && loadedSessionRef.current === sessionKey) {
				await finishEdit(values);
			} else if (mode === FormMode.COPY && loadedSessionRef.current === sessionKey) {
				await finishCopy(values);
			} else {
				return;
			}

			closeDrawer();
		} catch {
			// 校验错误或保存异常时，Drawer 保持打开
		}
	}, [closeDrawer, finishCopy, finishCreate, finishEdit, form, mode, sessionKey]);

	useImperativeHandle(
		ref,
		() => ({
			create: () => openDrawer(FormMode.CREATE),
			edit: (id) => openDrawer(FormMode.EDIT, id),
			copy: (id) => openDrawer(FormMode.COPY, id),
			closeDrawer,
		}),
		[closeDrawer, openDrawer],
	);

	useEffect(() => {
		if (!open) {
			initializedSessionRef.current = null;
			loadedSessionRef.current = null;
			closeDrawer();
			return;
		}

		if (mode === null || sessionKey === null) return;

		if (initializedSessionRef.current !== sessionKey) {
			initializedSessionRef.current = sessionKey;
			loadedSessionRef.current = null;
			// 新建模式的默认值（包括 id）来自 Form 的 initialValues。
			form.resetFields();
		}

		if (mode === FormMode.CREATE) return;
		if (id === null) {
			closeDrawer();
			return;
		}
		if (loadedSessionRef.current === sessionKey) return;

		const itemId = id;
		const currentMode = mode;
		let cancelled = false;

		async function loadData() {
			try {
				const data = await getDataById(itemId, currentMode);

				if (cancelled) return;

				if (!data) {
					closeDrawer();
					return;
				}

				form.setFieldsValue(data);
				loadedSessionRef.current = sessionKey;
			} catch (error) {
				if (!cancelled) console.error("[SingleFormDrawer] 数据加载失败", error);
			}
		}

		void loadData();

		return () => {
			cancelled = true;
		};
	}, [open, mode, id, sessionKey, getDataById, form, closeDrawer]);

	return (
		<Drawer
			{...drawerProps}
			title={mode === null ? undefined : getTitle(mode, id)}
			open={open}
			onClose={closeDrawer}
			footer={
				<div className={style.footer}>
					<Button onClick={closeDrawer}>取消</Button>
					<Button type="primary" onClick={handleConfirm}>
						保存
					</Button>
				</div>
			}
		>
			{formComponent}
		</Drawer>
	);
}

// React.memo 会丢失泛型组件的调用签名，需要保留内部组件的泛型类型。
const SingleFormDrawer = memo(SingleFormDrawerComponent) as typeof SingleFormDrawerComponent;

export default SingleFormDrawer;
