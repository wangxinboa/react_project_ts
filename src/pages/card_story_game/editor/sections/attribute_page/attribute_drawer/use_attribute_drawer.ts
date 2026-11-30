import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { registerSearchParamKey } from "../../../../../../utils/search_params.ts";

const ATTRIBUTE_DRAWER_QUERY_KEY = "attributeDrawer";
const ATTRIBUTE_DRAWER_OPEN_VALUE = "1";

registerSearchParamKey(ATTRIBUTE_DRAWER_QUERY_KEY);

function isDrawerOpen(searchParams: URLSearchParams): boolean {
	return searchParams.get(ATTRIBUTE_DRAWER_QUERY_KEY) === ATTRIBUTE_DRAWER_OPEN_VALUE;
}

/** 属性 Drawer 的开关状态与 URL 查询参数同步。 */
export function useAttributeDrawer() {
	const [searchParams, setSearchParams] = useSearchParams();
	const [open, setOpen] = useState(isDrawerOpen(searchParams));

	const setDrawerOpen = useCallback(
		(nextOpen: boolean) => {
			setOpen(nextOpen);

			const nextParams = new URLSearchParams(searchParams);

			if (nextOpen) {
				nextParams.set(ATTRIBUTE_DRAWER_QUERY_KEY, ATTRIBUTE_DRAWER_OPEN_VALUE);
			} else {
				nextParams.delete(ATTRIBUTE_DRAWER_QUERY_KEY);
			}

			if (nextParams.toString() === searchParams.toString()) return;
			setSearchParams(nextParams, { replace: true });
		},
		[searchParams, setSearchParams],
	);

	return { open, setOpen: setDrawerOpen };
}
