import { ArrowUpRight, Download, FileArchive, X } from "lucide-react";
import { type RefObject, useState } from "react";

const project = "readyourcode/readyourcode";
export const repo = `https://github.com/${project}`;

type Asset = { name: string; browser_download_url: string };
type Release = { tag_name: string; assets: Asset[] };
const platforms = [
	["macOS", "Apple silicon", ".dmg"],
	["Windows", "x64 · unsigned", ".exe"],
	["Linux", "Debian x64", ".deb"],
];

export function useRelease() {
	const [release, setRelease] = useState<Release>();
	const [loading, setLoading] = useState(false);
	async function load() {
		if (release || loading) return;
		setLoading(true);
		try {
			const res = await fetch(
				`https://api.github.com/repos/${project}/releases/latest`,
				{ signal: AbortSignal.timeout(4500) },
			);
			if (res.ok) {
				const data: Release = await res.json();
				if (Array.isArray(data.assets)) setRelease(data);
			}
		} catch {
			// The local archive is also available when GitHub cannot be reached.
		} finally {
			setLoading(false);
		}
	}
	return { release, loading, load };
}

export function DownloadDialog({
	dialog,
	release,
	loading,
}: {
	dialog: RefObject<HTMLDialogElement | null>;
	release?: Release;
	loading: boolean;
}) {
	const installers = platforms.flatMap(([os, arch, ext]) => {
		const asset = release?.assets.find((a) => a.name.endsWith(ext));
		return asset ? [{ os, arch, url: asset.browser_download_url }] : [];
	});
	return (
		<dialog aria-labelledby="download-title" ref={dialog}>
			<button
				type="button"
				aria-label="Close downloads"
				className="close"
				onClick={() => dialog.current?.close()}
			>
				<X size={20} />
			</button>
			<img alt="" src="/icon.png" width="64" height="64" />
			<h2 id="download-title">Get Read Your Code</h2>
			<div aria-live="polite">
				{loading ? (
					<p>Checking for desktop releases…</p>
				) : installers.length > 0 ? (
					<>
						<p>Version {release?.tag_name} · Requires Git</p>
						{installers.map(({ os, arch, url }) => (
							<a className="file" href={url} key={os}>
								<Download size={18} />
								{os}
								<small>{arch}</small>
							</a>
						))}
						<a className="inline" href={`${repo}/releases/latest`}>
							Release notes and checksums <ArrowUpRight />
						</a>
					</>
				) : (
					<p>
						No installers found. You can build the desktop app from source for
						macOS, Windows, or Linux.
					</p>
				)}
			</div>
			<a className="file" href="/readyourcode.zip" download>
				<FileArchive size={19} />
				Download source<small>v0.1.0 · ZIP</small>
			</a>
			<details open={!loading && !installers.length}>
				<summary>Build from source</summary>
				<p>
					Install Git, Node.js 22.13+, pnpm 10.6.3, Rust 1.90+ and the{" "}
					<a href="https://v2.tauri.app/start/prerequisites/">
						Tauri prerequisites
					</a>
					. Unzip the archive and run these commands in the extracted folder.
				</p>
				<pre>pnpm install --frozen-lockfile{"\n"}pnpm tauri build</pre>
			</details>
		</dialog>
	);
}
