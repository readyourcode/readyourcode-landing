// Refresh the self-contained demo and source download from the adjacent app.

import { execFileSync } from "node:child_process";
import {
	copyFileSync,
	cpSync,
	mkdtempSync,
	readFileSync,
	symlinkSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const app = resolve("../readyourcode");
const stage = mkdtempSync(join(tmpdir(), "ryc-"));
const output = resolve("public");
for (const file of [
	"src",
	"index.html",
	"package.json",
	"vite.config.ts",
	"tsconfig.json",
]) {
	cpSync(join(app, file), join(stage, file), { recursive: true });
}
symlinkSync(join(app, "node_modules"), join(stage, "node_modules"), "dir");
const review = join(stage, "src/useReview.ts");
const original = readFileSync(review, "utf8");
const sample = original.replace(
	'if (!isTauri()) return;\n    void invoke<string | null>("initial_folder")',
	'if (!isTauri()) return void scanFromEffect(sample.root);\n    void invoke<string | null>("initial_folder")',
);
if (original === sample)
	throw Error("Check sample entry point before updating demo");
writeFileSync(review, sample);
const page = join(stage, "index.html");
const html = readFileSync(page, "utf8");
const guard = readFileSync(resolve("scripts/demo-scroll-guard.js"), "utf8");
if (!html.includes("</head>")) throw Error("Check demo index.html head");
writeFileSync(
	page,
	html.replace("</head>", `<script>${guard}</script>\n</head>`),
);
const styles = join(stage, "src/styles.css");
writeFileSync(
	styles,
	`
@media(min-width: 960px) {
 .topbar::before {content:""; width:12px; height:12px; flex:none; border-radius:50%; margin:0 52px 0 6px; background:#ff6159; box-shadow:20px 0 #ffbd45,40px 0 #29ca48}
}
`,
	{ flag: "a" },
);
execFileSync(
	join(app, "node_modules/.bin/vite"),
	["build", "--configLoader", "runner", "--base", "/demo/"],
	{ cwd: stage, stdio: "inherit" },
);
cpSync(join(stage, "dist"), join(output, "demo"), { recursive: true });
copyFileSync(join(app, "LICENSE"), join(output, "license.txt"));
copyFileSync(
	join(app, "src-tauri/notices/THIRD-PARTY.txt"),
	join(output, "notices.txt"),
);
copyFileSync(
	join(app, "src-tauri/icons/128x128.png"),
	join(output, "icon.png"),
);
execFileSync(
	"zip",
	[
		"-qrX",
		join(stage, "source.zip"),
		"README.md",
		"LICENSE",
		"SECURITY.md",
		"package.json",
		"pnpm-lock.yaml",
		"index.html",
		"vite.config.ts",
		"tsconfig.json",
		"biome.json",
		"src",
		"tests",
		"scripts",
		"docs",
		"src-tauri/Cargo.toml",
		"src-tauri/Cargo.lock",
		"src-tauri/build.rs",
		"src-tauri/src",
		"src-tauri/icons",
		"src-tauri/capabilities",
		"src-tauri/tauri.conf.json",
		"src-tauri/notices",
		"-x",
		"*/.DS_Store",
	],
	{ cwd: app },
);
copyFileSync(join(stage, "source.zip"), join(output, "readyourcode.zip"));
