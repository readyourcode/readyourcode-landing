import {
	ArrowUpRight,
	Check,
	CircleCheck,
	GitBranch,
	MessageSquareText,
	Terminal,
} from "lucide-react";
import {
	AnimatePresence,
	motion,
	useMotionValueEvent,
	useReducedMotion,
	useScroll,
} from "motion/react";
import { useRef, useState } from "react";
import { easeOut } from "./usePageMotion";

const files = [
	["session.ts", "M"],
	["useSession.ts", "A"],
	["AuthProvider.tsx", "M"],
	["middleware.ts", "M"],
	["constants.ts", "A"],
	["login.css", "M"],
	["legacyAuth.ts", "D"],
	["package.json", "M"],
];

function AgentSummary() {
	return (
		<div className="stack">
			{files.map(([file, status], i) => (
				<motion.div
					className="sheet"
					key={file}
					initial={{ y: 55, opacity: 0 }}
					whileInView={{ y: 0, opacity: 1 }}
					transition={{ delay: i * 0.07, duration: 0.45, ease: easeOut }}
				>
					<span className={`status status-${status}`}>{status}</span>
					{file}
					<span className="file-lines">
						<i />
						<i />
						<i />
					</span>
				</motion.div>
			))}
			<motion.div
				className="summary-box"
				initial={{ opacity: 0, y: 36, scale: 0.88 }}
				whileInView={{ opacity: 1, y: 0, scale: 1 }}
				transition={{ delay: 0.52, duration: 0.52, ease: easeOut }}
			>
				<div className="story-bar">
					<Terminal size={17} /> Coding agent{" "}
					<CircleCheck className="success" size={18} />
				</div>
				<p>
					Updated session refresh logic and added cleanup for expired sessions.
				</p>
				<div className="summary-meta">
					8 files changed <span>0 reviewed</span>
				</div>
			</motion.div>
		</div>
	);
}
const changes = [
	["22", "−", "if (expired) return null"],
	["21", "+", "const now = Date.now()"],
	["22", "+", "const expiresIn = session.expiresAt - now"],
	["23", "+", ""],
	["24", "+", "if (expiresIn <= 0) {"],
	["25", "+", "  await store.delete(sessionId)"],
	["26", "+", "  return null"],
	["27", "+", "}"],
];
function Patch({ comment }: { comment: boolean }) {
	return (
		<div className="story-patch">
			<div className="story-bar">
				<b>TS</b>session.ts{" "}
				<span className="branch-name">
					<GitBranch size={14} />
					feat/session-refresh
				</span>
			</div>
			<div className="story-lines">
				{changes
					.slice(0, comment ? 6 : changes.length)
					.map(([line, sign, code], i) => (
						<motion.div
							key={sign + line}
							className={
								"story-line " +
								(sign === "−" ? "deletion" : "addition") +
								(line === "25" ? " selected-line" : "")
							}
							initial={{ opacity: 0, x: -12 }}
							viewport={{ once: true }}
							whileInView={{ opacity: 1, x: 0 }}
							transition={{ delay: i * 0.035, duration: 0.28, ease: easeOut }}
						>
							<span>{line}</span>
							<span>{sign}</span>
							<code>{code}</code>
							{line === "25" && (
								<motion.i
									initial={{ scaleX: 0 }}
									viewport={{ once: true }}
									whileInView={{ scaleX: 1 }}
									transition={{ delay: 0.35, duration: 0.48, ease: easeOut }}
								/>
							)}
						</motion.div>
					))}
			</div>
			{comment && (
				<motion.div
					className="review-note"
					initial={{ scale: 0.85, y: 22, opacity: 0 }}
					viewport={{ once: true }}
					whileInView={{ scale: 1, y: 0, opacity: 1 }}
					transition={{ delay: 0.25, duration: 0.44, ease: easeOut }}
				>
					<div>
						<img src="/icon.png" alt="" width="31" height="31" />
						Your review <span>Line 25</span>
					</div>
					<p>If cleanup fails, should an expired session still return null?</p>
					<motion.small
						initial={{ opacity: 0 }}
						viewport={{ once: true }}
						whileInView={{ opacity: 1 }}
						transition={{ delay: 0.8 }}
					>
						<Check size={15} />
						Comment saved
					</motion.small>
				</motion.div>
			)}
			<div className="patch-meta">
				<MessageSquareText size={15} />
				{comment ? "1 comment" : "Unstaged"}
				<span>1 of 8</span>
			</div>
		</div>
	);
}

const scenes = [
	{
		opening: "AI wrote it.",
		title: "Who read it?",
		text: "When AI writes the code, it’s easy to skim the summary and skip the diff. Eight files changed. How many did you open?",
	},
	{
		opening: "One line",
		title: "worth a look.",
		text: "“Cleanup for expired sessions” sounds harmless. But look at line 25. If the delete fails, the function could throw instead of returning null.",
	},
	{
		opening: "It’s still",
		title: "your code.",
		text: "Take a minute to see exactly what your agent is about to ship. Read one diff at a time and flag anything you want it to revisit.",
	},
];
function Scene({ index }: { index: number }) {
	return index === 0 ? <AgentSummary /> : <Patch comment={index === 2} />;
}

export function Story({ review }: { review: () => void }) {
	const container = useRef<HTMLElement>(null);
	const [active, setActive] = useState(0);
	const reduced = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: container,
		offset: ["start center", "end center"],
	});
	useMotionValueEvent(scrollYProgress, "change", (progress) =>
		setActive(Math.min(2, Math.floor(progress * 3))),
	);
	return (
		<section
			className="story"
			ref={container}
			id="why"
			aria-label="Why read AI-generated code?"
		>
			<div className="story-inner wrap">
				<div className="chapters">
					{scenes.map(({ opening, title, text }, index) => (
						<article
							key={title}
							className={`chapter${index === active ? " active" : ""}`}
						>
							<div className="chapter-text">
								<h2>
									{opening}
									<br />
									<em>{title}</em>
								</h2>
								<p>{text}</p>
								{index === 2 && (
									<button type="button" onClick={review}>
										Try reviewing the sample <ArrowUpRight size={18} />
									</button>
								)}
							</div>
							<div className="inline-scene" aria-hidden="true">
								<Scene index={index} />
							</div>
						</article>
					))}
				</div>
				<div className="stage" aria-hidden="true">
					<div className="story-grid" />
					<motion.div
						className="aura"
						animate={{
							backgroundColor: ["#d44e33", "#ffa149", "#2be08e"][active],
						}}
						transition={{ duration: 0.6 }}
					/>
					<AnimatePresence initial={false}>
						<motion.div
							key={active}
							className="stage-scene"
							initial={{
								opacity: 0,
								y: reduced ? 0 : 40,
								scale: reduced ? 1 : 0.92,
							}}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{
								opacity: 0,
								y: reduced ? 0 : -30,
								scale: reduced ? 1 : 1.04,
							}}
							transition={{ duration: 0.42, ease: easeOut }}
						>
							<Scene index={active} />
						</motion.div>
					</AnimatePresence>
					<div className="story-track">
						<motion.div style={{ scaleX: scrollYProgress }} />
					</div>
				</div>
			</div>
		</section>
	);
}
