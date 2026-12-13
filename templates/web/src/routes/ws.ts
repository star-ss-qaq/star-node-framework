import { Body, Ws } from "@thestarweb/star-framework-app-web";

export class WsRoute {
	@Ws("")
	ws(@Body() body: any) {
		console.log(body);
		const { readable, writable } = new TransformStream();
		const writer = writable.getWriter();
		(async () => {
			const reader = body.getReader();
			while (true) {
				const data = await reader.read();
				console.log(data.value);
				if (data.value) {
					writer.write(data.value);
				}
				if (data.done) break;
			}
		})();
		return readable;
	}
}
