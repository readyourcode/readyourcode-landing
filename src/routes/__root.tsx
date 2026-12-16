import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";

const title = "Read Your Code — Local Git diff review";
const description =
	"Review Git changes one diff at a time, track what you’ve read, and turn comments into prompts for your coding agent. Free and open source for macOS, Windows, and Linux.";
export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title },
			{ name: "author", content: "Dan Zabrotski" },
			{ name: "description", content: description },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:type", content: "website" },
			{ property: "og:url", content: "https://readyourcode.app/" },
			{ property: "og:image", content: "https://readyourcode.app/social.png" },
			{ name: "twitter:card", content: "summary_large_image" },
		],
		links: [
			{ rel: "icon", href: "/icon.png" },
			{ rel: "canonical", href: "https://readyourcode.app/" },
			{ rel: "stylesheet", href: appCss },
		],
	}),
	shellComponent: RootDocument,
});
function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
