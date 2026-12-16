import { motion, useInView, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";

const upper =
	"M100 108H312 Q331 108 344 95L380 59Q393 46 412 46H464Q483 46 496 59L532 95Q545 108 564 108H680";
const lower =
	"M0 208H246Q265 208 278 195L352 121Q365 108 384 108H397 Q416 108 429 121L451 143Q464 156 483 156H522Q541 156 554 143L576 121Q589 108 608 108H680";

function Signal({ path, delay }: { path: string; delay: number }) {
	return (
		<motion.path
			d={path}
			className="signal"
			strokeLinecap="round"
			strokeWidth={3}
			strokeDasharray="32 950"
			initial={{ strokeDashoffset: 40, opacity: 0 }}
			animate={{ strokeDashoffset: -790, opacity: [0, 1, 1, 0] }}
			transition={{
				duration: 2.65,
				delay,
				ease: "easeInOut",
				repeat: Infinity,
				repeatDelay: 2.6,
			}}
		/>
	);
}

// Two halves of a Git graph meet at the app's red and green lenses.
function Track({
	added = false,
	running,
}: {
	added?: boolean;
	running: boolean;
}) {
	return (
		<g
			transform={added ? "translate(1440 0) scale(-1 1)" : undefined}
			color={added ? "#12b773" : "#fa5149"}
		>
			<g fill="none" stroke="currentColor" strokeWidth="1.6">
				<path
					opacity=".28"
					d="M0 43H253 Q272 43 285 56L324 95Q337 108 356 108H410 M0 177H194 Q213 177 226 164L269 121Q282 108 301 108"
				/>
				<path
					opacity=".35"
					d="M0 76H110 Q130 76 142 88L150 96Q162 108 182 108 M0 143H333 Q352 143 365 156L383 174Q396 187 415 187H432"
				/>
				<path opacity=".7" d="M0 108H680" />
				<path
					opacity=".6"
					d="M160 108H312 Q331 108 344 95L380 59Q393 46 412 46H464Q483 46 496 59L532 95Q545 108 564 108H650"
				/>
				<path
					opacity=".55"
					d="M305 108H397 Q416 108 429 121L451 143Q464 156 483 156H522Q541 156 554 143L576 121Q589 108 608 108"
				/>
				<path
					opacity=".32"
					d="M0 208H246Q265 208 278 195L352 121Q365 108 384 108"
				/>
				{running && (
					<>
						<Signal path={upper} delay={0} />
						<Signal path={lower} delay={1.65} />
						<Signal path="M0 108H680" delay={3.4} />
					</>
				)}
			</g>
			<g fill="white" stroke="currentColor" strokeWidth="2">
				<circle cx="236" cy="108" r="5" opacity=".8" />
				<circle cx="436" cy="46" r="5" />
				<circle cx="501" cy="156" r="4.5" />
				<circle cx="585" cy="108" r="4" />
				<circle cx="193" cy="177" r="4" opacity=".5" />
				<circle cx="310" cy="163" r="3.5" opacity=".55" />
				<circle cx="432" cy="187" r="3.5" opacity=".45" />
			</g>
			<g transform="translate(416 108)">
				<rect x="-15" y="-15" width="30" height="30" rx="9" fill="white" />
				<rect
					x="-15"
					y="-15"
					width="30"
					height="30"
					rx="9"
					fill="currentColor"
					stroke="currentColor"
					fillOpacity=".09"
					strokeOpacity=".5"
				/>
				<path
					d={added ? "M-6 0H6M0 -6V6" : "M-6 0H6"}
					fill="none"
					stroke="currentColor"
					strokeWidth="2.4"
					strokeLinecap="round"
				/>
			</g>
		</g>
	);
}

export function Branches() {
	const art = useRef<HTMLDivElement>(null);
	const visible = useInView(art);
	const reduced = useReducedMotion();
	const running = visible && !reduced;
	const config = { stiffness: 165, damping: 18 };
	const rotateX = useSpring(0, config);
	const rotateY = useSpring(0, config);
	return (
		<div
			ref={art}
			className="art"
			aria-hidden="true"
			onPointerMove={(event) => {
				if (!running || event.pointerType !== "mouse") return;
				const box = event.currentTarget.getBoundingClientRect();
				rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 18);
				rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 32);
			}}
			onPointerLeave={() => {
				rotateX.set(0);
				rotateY.set(0);
			}}
		>
			<svg viewBox="0 0 1440 220" fill="none" aria-hidden="true">
				<Track running={running} />
				<Track added running={running} />
			</svg>
			<motion.div
				className="lens"
				style={{ rotateX, rotateY, transformPerspective: 550 }}
				whileHover={reduced ? undefined : { scale: 1.06 }}
				transition={{ type: "spring", stiffness: 290, damping: 18 }}
			>
				<img src="/app.png" draggable={false} width="154" height="154" alt="" />
				{running && (
					<div className="shine-mask">
						<motion.div
							className="shine"
							initial={{ x: "-100%" }}
							animate={{ x: "100%" }}
							transition={{
								delay: 1.55,
								duration: 1.25,
								repeat: Infinity,
								repeatDelay: 4,
								ease: "easeInOut",
							}}
						/>
					</div>
				)}
			</motion.div>
		</div>
	);
}
