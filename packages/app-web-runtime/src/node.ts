import { createServer, IncomingMessage } from "http";
import { ServerConfig } from "./types/index.js";
import { Readable } from "stream";
import { parseInstancesConfig } from "./parse-instances-config.js";
import ipaddr from "ipaddr.js";
import { WebSocketServer } from "ws";
import { WsMessageType } from "./types/ws.js";

const wss = new WebSocketServer({ noServer: true });

export async function createHttpServer(config: ServerConfig) {
	let proxyIps = {
		proxy: (config.proxyIp || ["127.0.0.0/8"]).map((i) => {
			if (i.includes("/")) {
				return ipaddr.parseCIDR(i);
			}
			const ip = ipaddr.parse(i);
			return [ip, ip.kind() === "ipv4" ? 32 : 128] as
				| [ipaddr.IPv4, number]
				| [ipaddr.IPv6, number];
		}),
	};

	function createProp(req: IncomingMessage, res: any) {
		const controller = new AbortController();
		const { signal } = controller;
		res.on("close", () => {
			controller.abort();
		});
		const url = new URL(
			req.url || "/",
			`http://${req.headers.host || "127.0.0.1"}/`,
		);
		let ipNoProxy = ipaddr.process(req.socket.remoteAddress || "127.0.0.1");
		if (req.headers["x-forwarded-for"]) {
			try {
				const ips = (req.headers["x-forwarded-for"] as string)
					.split(",")
					.map((i) => i.trim());
				let i = ips.pop();
				while (i && ipaddr.subnetMatch(ipNoProxy, proxyIps) === "proxy") {
					ipNoProxy = ipaddr.process(i);
				}
			} catch {}
		}
		return {
			method: (req.method?.toUpperCase() as any) || "GET",
			url,
			header: req.headers,
			body: Readable.toWeb(req) as any,
			context: { prefix: "/", appPath: "/" },
			signal,
			ipNoProxy: ipNoProxy.toString(),
			ip: req.socket.remoteAddress || "127.0.0.1",
			port: req.socket.remotePort || 0,
		};
	}
	const server = createServer();
	let handle = await parseInstancesConfig(config.instances);
	server.on("request", async (req, res) => {
		const prop = createProp(req, res);
		const ret = await handle(prop);
		if (prop.signal.aborted) return;
		if (ret.code) {
			res.statusCode = ret.code;
		}
		Object.entries(ret.header).forEach(([key, data]) => {
			res.setHeader(key, data as any);
		});
		if (ret.data) {
			if (ret.data instanceof Readable) {
				ret.data.pipe(res);
			} else {
				Readable.fromWeb(ret.data as any).pipe(res);
			}
		} else {
			res.end();
		}
	});
	server.on("upgrade", async (req, stream, header) => {
		const clientKey = req.headers["sec-websocket-key"];
		if (!clientKey) {
			stream.end("HTTP/1.1 400 Bad Request\r\n\r\n");
			return;
		}
		const prop = createProp(req, stream);
		prop.method = "WS";
		const { readable, writable } = new TransformStream();
		const ret = await handle({ ...prop, body: readable });
		if (prop.signal.aborted) return;
		if ((!ret.code && ret.data) || [200, 101].includes(ret.code)) {
			wss.handleUpgrade(req, stream, header, (ws) => {
				wss.emit("connection", ws, req);
				const writer = writable.getWriter();
				ws.on("message", (data, isBinary) => {
					// console.log("runtime数据", data, isBinary);
					writer.write(
						new Uint8Array([
							isBinary ? WsMessageType.BINARY : WsMessageType.TEXT,
						]),
					);
					writer.write(data);
				});
				(async () => {
					const reader = ret.data!.getReader();
					ws.on("close", () => reader.cancel());
					while (true) {
						const { value, done } = await reader.read();
						if (done) {
							ws.close();
							return;
						}
						if (value) {
							switch (value[0]) {
								case WsMessageType.TEXT: {
									const { value: v2 } = await reader.read();
									ws.send(v2!.toString());
									break;
								}
								case WsMessageType.BINARY: {
									const { value: v2 } = await reader.read();
									ws.send(v2!);
									break;
								}
							}
						}
					}
				})();
			});
			// // 3. 计算 Sec-WebSocket-Accept
			// const acceptKey = createHash("sha1")
			// 	.update(clientKey + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")
			// 	.digest("base64");

			// // 4. 构造并发送 101 Switching Protocols 响应
			// const responseHeaders = [
			// 	"HTTP/1.1 101 Switching Protocols",
			// 	"Upgrade: websocket",
			// 	"Connection: Upgrade",
			// 	`Sec-WebSocket-Protocol: ${req.headers["sec-websocket-protocol"]}`,
			// 	`Sec-WebSocket-Accept: ${acceptKey}`,
			// 	// Object.entries(ret.header).map(([])),
			// 	"\r\n", // 空行表示头部结束
			// ];
			// req.socket.allowHalfOpen = false;
			// stream.allowHalfOpen = false;
			// stream.write(responseHeaders.join("\r\n"));
		} else {
			const responseHeaders = [`HTTP/1.1 ${ret.code} Bad Request`];
			stream.end(responseHeaders.join("\r\n"));
		}
	});
	server.listen(config.port);
	console.log(`server start at: http://127.0.0.1:${config.port}`);
	return {};
}
