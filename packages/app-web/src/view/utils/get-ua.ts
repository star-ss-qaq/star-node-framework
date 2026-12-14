// @side-only server
import { getRequestProp } from "../../server/index.js";

export function getUA() {
	let ua = "";
	// @side-only browser
	try {
		ua = navigator.userAgent;
	} catch {}
	// @side-only server
	try {
		ua = getRequestProp()?.header["user-agent"];
	} catch {}
	return ua;
}
