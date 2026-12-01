#!/usr/bin/env node
import { execSync, spawn, spawnSync } from "child_process";
import { accessSync, constants } from "fs";
import { userInfo } from "os";
import { delimiter, dirname, join } from "path";
import { fileURLToPath } from "url";

if (process.env.SF_DEV) {
	console.warn("你似乎已经在开发环境了");
	process.exit();
}

function spawn1(...arg) {
	return new Promise((resolve, reject) => {
		const p = spawn(...arg);
		p.once("error", reject);
		p.once("spawn", resolve);
	});
}

const tag = "\x1b[36m(SF-DEV)\x1b[0m";

const t = [
	{
		main: ["bash", "sh"],
		args: [
			"-c",
			`exec bash --init-file <(echo "export PS1=\\"${tag}\\\\\\\\w$\\"")`,
		],
	},
	{
		main: [
			"powershell",
			"C:/Windows/System32/WindowsPowerShell/v1.0/powershell.exe",
		],
		args: [
			"-NoExit",
			"-Command",
			`function prompt { "PS${tag} $((Get-Location).Path)> " }`,
		],
	},
	{
		main: ["cmd"],
		args: ["/k", `PROMPT=${tag} $P$G`],
	},
];

const nodePath = process.execPath;
const path = fileURLToPath(import.meta.url);
const fakeNodePath = join(dirname(path), "fake-node");
const viteNodeJS = join(dirname(path), "fake-node/vite-node.js");
let viteConfigFile = undefined;
for(var i of ['vite.config.ts','vite.config.js']){
	const path = join(process.cwd(), i);
	try{
		accessSync(path, constants.R_OK);
		viteConfigFile=path;
		break;
	}catch{}
}

let flag = false;

for (var i = 0; i < t.length; i++) {
	const cmd = t[i];
	for (var j = 0; j < cmd.main.length; j++) {
		try {
			const handler = await spawn1(cmd.main[j], cmd.args, {
				stdio: "inherit",
				env: {
					...process.env,
					PATH: `${fakeNodePath}${delimiter}${process.env.PATH}`,
					REL_NODE_PATH: nodePath,
					FAKE_NODE_JS: viteNodeJS,
					VITE_CONFIG_FILE: viteConfigFile,
					SF_DEV: 1,
				},
			});
			flag = true;

			process.on("SIGINT", () => {});
			handler.on("exit", () => {
				process.exit();
			});
			break;
		} catch {}
	}
	if (flag) break;
}
if (!flag) {
	throw new Error("未找到可用的终端程序，请安装 bash、powershell 或 cmd");
}
