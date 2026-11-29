import { getMetadata, initMetadata } from "@thestarweb/star-framework-utils";
const metaKey = Symbol();
export function AddServerMeta(key: string, meta: any): ClassDecorator {
	return function (cls) {
		initMetadata(cls, metaKey, undefined, Object.create(null))[key] = meta;
	};
}
export function readServerMeta(cls: object) {
	return getMetadata(cls, metaKey, undefined, {});
}
