import { RenderDataContext } from "../data-context/index.js";
import { IRender, RenderContext, RenderInstance } from "../render/index.js";
class BaseErrorRender implements IRender {
	getErrorMessage(prop: any) {
		console.log(prop);
		if (prop.header?.["x-sf-server-error-message"]) {
			return decodeURI(prop.header["x-sf-server-error-message"]);
		}
		switch (prop.code) {
			case 404:
				return "this page is not find";
		}
		return "there is some unknown error when get data for this page";
	}
	renderToString(
		dataContext: RenderDataContext,
		prop: any,
		child: RenderContext,
	) {
		if (prop) {
			return this.getErrorMessage(prop);
		}
		return child.warpRenderToString(dataContext.user);
	}

	mount(
		dom: HTMLElement,
		dataContext: RenderDataContext,
		prop: any,
		child: RenderContext,
	): RenderInstance {
		if (prop) {
			dom.innerText = this.getErrorMessage(prop);
		} else {
			const t = child.mount(dom, dataContext.user);
			return { unMount: () => t.unMount() };
		}
		return {};
	}
	hydrate(
		dom: HTMLElement,
		dataContext: RenderDataContext,
		prop: any,
		child: RenderContext,
	): RenderInstance {
		if (prop) {
		} else {
			const t = child.hydrate(dom, dataContext.user);
			return { unMount: () => t.unMount() };
		}
		return {};
	}
}
export const baseErrorRender = new BaseErrorRender();
