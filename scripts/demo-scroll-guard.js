// Embedded demo: keep scrollIntoView inside the frame so it never scrolls the landing page.
if (window.top !== window) {
	Element.prototype.scrollIntoView = function (arg) {
		const block =
			typeof arg === "object" && arg
				? (arg.block ?? "start")
				: arg === false
					? "end"
					: "start";
		for (let box = this.parentElement; box; box = box.parentElement) {
			if (
				box.scrollHeight <= box.clientHeight ||
				!/auto|scroll/.test(getComputedStyle(box).overflowY)
			)
				continue;
			const item = this.getBoundingClientRect();
			const view = box.getBoundingClientRect();
			box.scrollTop +=
				block === "nearest"
					? item.top < view.top
						? item.top - view.top
						: item.bottom > view.bottom
							? item.bottom - view.bottom
							: 0
					: block === "center"
						? item.top + item.height / 2 - view.top - view.height / 2
						: block === "end"
							? item.bottom - view.bottom
							: item.top - view.top;
			return;
		}
	};
}
