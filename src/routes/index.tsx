import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download, Keyboard, Menu, Play, X } from "lucide-react";
import { MotionConfig } from "motion/react";
import { useRef, useState } from "react";
import { Branches } from "../Branches";
import { DownloadDialog, repo, useRelease } from "../Download";
import { FAQ, Features } from "../Modules";
import { Story } from "../Story";
import { usePageMotion } from "../usePageMotion";

export const Route = createFileRoute("/")({ component: Home });

function Brand() {
	return (
		<a href="#top" className="brand">
			<img src="/icon.png" alt="" width="42" height="42" />
			Read Your Code
		</a>
	);
}
function GitHub() {
	return (
		<a className="github" aria-label="GitHub" href={repo}>
			<svg
				width="19"
				height="19"
				viewBox="0 0 16 16"
				fill="currentColor"
				aria-hidden="true"
			>
				<path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
			</svg>{" "}
			GitHub <ArrowUpRight size={15} />
		</a>
	);
}
function Header() {
	const [open, setOpen] = useState(false);
	return (
		<header id="top">
			<div className="wrap masthead">
				<Brand />
				<nav
					id="navigation"
					aria-label="Main"
					className={open ? "visible" : ""}
				>
					{["Video", "Why", "Features", "Shortcuts", "FAQ", "Author"].map(
						(name) => (
							<a
								key={name}
								href={`#${name.toLowerCase()}`}
								onClick={() => setOpen(false)}
							>
								{name}
							</a>
						),
					)}
				</nav>
				<GitHub />
				<button
					className="menu"
					type="button"
					aria-controls="navigation"
					aria-label="Toggle navigation"
					aria-expanded={open}
					onClick={() => setOpen(!open)}
				>
					{open ? <X /> : <Menu />}
				</button>
			</div>
		</header>
	);
}
const shortcuts = [
	["Previous or next change", "←", "→"],
	["Mark as reviewed", "R"],
	["Filter files", "/"],
	["Comment on a file", "C"],
	["Copy file prompt", "P"],
	["Toggle focus mode", "F"],
	["Toggle sidebar", "B"],
	["All shortcuts", "?"],
];
function Details() {
	return (
		<div className="wrap">
			<Features />
			<section className="split" id="shortcuts">
				<div>
					<Keyboard size={32} strokeWidth={1.5} />
					<h2>Keyboard shortcuts</h2>
					<p>
						Press <kbd>R</kbd> to check off a diff and advance to the next one.
						Try it in the <a href="#demo">sample workspace</a>.
					</p>
				</div>
				<dl>
					{shortcuts.map(([action, ...keys]) => (
						<div key={action}>
							<dt>{action}</dt>
							<dd>
								{keys.map((key) => (
									<kbd key={key}>{key}</kbd>
								))}
							</dd>
						</div>
					))}
				</dl>
			</section>
			<FAQ />
			<section className="split" id="author">
				<div className="bio">
					<img
						src="/dan.jpg"
						alt="Dan Zabrotski"
						loading="lazy"
						width="102"
						height="102"
					/>
					<div>
						<small>Author</small>
						<h2>Dan Zabrotski</h2>
						<p>
							Founder and CEO of <a href="https://speekl.com">Speekl</a>
						</p>
					</div>
				</div>
				<div className="links">
					{[
						["danzabrotski.com", "danzabrotski.com"],
						["X", "x.com/dantechceo"],
						["LinkedIn", "www.linkedin.com/in/dantechceo/"],
						["speekl.com", "speekl.com"],
						["speekl.ai", "speekl.ai"],
					].map(([label, url]) => (
						<a key={url} className="inline" href={`https://${url}`}>
							{label} <ArrowUpRight />
						</a>
					))}
				</div>
			</section>
			<footer>
				<Brand />
				<a href="/license.txt">MIT License</a>
				<a href="/notices.txt">Notices</a>
				<GitHub />
			</footer>
		</div>
	);
}
function IntroVideo() {
	const player = useRef<HTMLVideoElement>(null);
	const [preview, setPreview] = useState(true);

	function play() {
		const video = player.current;
		if (!video) return;
		setPreview(false);
		video.focus({ preventScroll: true });
		void video.play().catch(() => {
			// Keep native controls available if playback is interrupted.
		});
	}

	return (
		<figure className="wrap" id="video">
			<div className="cinema">
				<video
					ref={player}
					tabIndex={preview ? -1 : 0}
					onEnded={() => setPreview(true)}
					onPlay={() => setPreview(false)}
					aria-label="Read Your Code introduction"
					controls={!preview}
					playsInline
					preload="none"
					poster="/intro-poster.jpg"
					src="/intro.mp4"
				>
					<track
						kind="captions"
						src="/intro.vtt"
						srcLang="en"
						label="English"
					/>
					<a href="/intro.mp4">Download the introduction</a>
				</video>
				{preview && (
					<button
						type="button"
						className="intro-preview"
						onClick={play}
						aria-label="Play Read Your Code introduction, 30 seconds"
					>
						<span className="intro-play">
							<Play size={16} fill="currentColor" />
							Watch intro
							<span>0:30</span>
						</span>
					</button>
				)}
			</div>
			<a
				className="intro-open"
				href="/intro.mp4"
				target="_blank"
				rel="noreferrer"
				aria-label="Open introduction in a new tab"
			>
				<ArrowUpRight size={18} />
			</a>
		</figure>
	);
}

function Home() {
	const dialog = useRef<HTMLDialogElement>(null);
	const scope = usePageMotion();
	const frame = useRef<HTMLIFrameElement>(null);
	function review() {
		frame.current?.scrollIntoView({ block: "center" });
		frame.current?.focus({ preventScroll: true });
	}
	const { release, loading, load } = useRelease();
	return (
		<MotionConfig reducedMotion="user">
			<Header />
			<main ref={scope}>
				<section className="hero">
					<Branches />
					<h1>Read Your Code</h1>
					<p>
						A free, open-source desktop app for reviewing local Git changes, one
						diff at a time.
					</p>
					<div className="actions">
						<button
							type="button"
							className="primary"
							onClick={() => {
								dialog.current?.showModal();
								void load();
							}}
						>
							<Download size={19} />
							Download
						</button>
						<button type="button" onClick={review}>
							<Play size={17} fill="currentColor" />
							Try live demo
						</button>
					</div>
					<div className="systems">
						macOS <i /> Windows <i /> Linux
					</div>
				</section>
				<figure className="wrap" id="demo">
					<div className="screen">
						<iframe
							ref={frame}
							title="Interactive Read Your Code sample workspace"
							src="/demo/index.html"
						/>
					</div>
					<figcaption>
						<span>
							<b />
							Live demo{" "}
							<span className="tip">
								· Click a line number to leave a comment
							</span>
						</span>
						<a
							className="inline"
							target="_blank"
							rel="noreferrer"
							href="/demo/index.html"
						>
							Open in new tab <ArrowUpRight />
						</a>
					</figcaption>
				</figure>
				<IntroVideo />
				<Story review={review} />
				<Details />
			</main>
			<DownloadDialog dialog={dialog} release={release} loading={loading} />
		</MotionConfig>
	);
}
