import { inView, stagger, useAnimate, useReducedMotion } from "motion/react";
import { useEffect } from "react";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export function usePageMotion() {
	const [scope, animate] = useAnimate<HTMLElement>();
	const reduced = useReducedMotion();
	useEffect(() => {
		if (reduced) return;
		const root = scope.current;
		animate(
			".art img",
			{ scale: [0.76, 1.045, 1], opacity: [0, 1, 1] },
			{ duration: 0.65, ease: easeOut },
		);
		animate(
			".hero h1, .hero p, .actions, .systems, #demo",
			{ opacity: [0, 1], y: [18, 0] },
			{ duration: 0.62, delay: stagger(0.065), ease: easeOut },
		);
		// Reveal once when entering the viewport. Server-rendered content stays visible without JS.
		return inView(
			root.querySelectorAll<HTMLElement>(
				"#features h2, .modules article, .local, .split",
			),
			(element) => {
				animate(
					element,
					{ opacity: [0, 1], y: [26, 0] },
					{ duration: 0.55, ease: easeOut },
				);
				const illustration = element.querySelector(".mini,.composer");
				if (illustration)
					animate(
						illustration,
						{ scale: [0.94, 1], y: [15, 0] },
						{ duration: 0.6, delay: 0.08, ease: easeOut },
					);
				const rows = element.querySelectorAll("dl>div,.question");
				if (rows.length)
					animate(
						rows,
						{ opacity: [0, 1], y: [10, 0] },
						{ duration: 0.36, delay: stagger(0.045), ease: easeOut },
					);
			},
			{ amount: 0.015 },
		);
	}, [scope, animate, reduced]);
	return scope;
}
