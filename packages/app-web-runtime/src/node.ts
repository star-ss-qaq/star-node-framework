import { createServer } from "http";
import { ServerConfig } from "./types/index.js";
import { Readable } from "stream";
import { parseInstancesConfig } from "./parse-instances-config.js";
import { mergeMatchToReg } from "./utils.js";
import ipaddr from "ipaddr.js";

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
	const server = createServer();
	let handle = await parseInstancesConfig(config.instances);
	server.on("request", async (req, res) => {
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
				while (i && ipaddr.subnetMatch(ipNoProxy, proxyIps) === 'proxy') {
					ipNoProxy = ipaddr.process(i);
				}
			} catch {}
		}
		const ret = await handle({
			method: (req.method?.toUpperCase() as any) || "GET",
			url,
			header: req.headers,
			body: Readable.toWeb(req) as any,
			context: { prefix: "/" },
			signal,
			ipNoProxy: ipNoProxy.toString(),
			ip: req.socket.remoteAddress || "127.0.0.1",
			port: req.socket.remotePort || 0,
		});
		if (signal.aborted) return;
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
	server.listen(config.port);
	console.log(`server start at: http://127.0.0.1:${config.port}`);
	return {};
}
