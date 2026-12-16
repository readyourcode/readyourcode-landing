# Read Your Code landing page

The site for [readyourcode.app](https://readyourcode.app) uses TanStack Start, React, and Nitro. It includes a browser build of the app with the sample workspace open. Regular site builds are self-contained.

## Development

Use Node.js 22.13+ and pnpm 10.6.3.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Check and build with the following commands.

```sh
pnpm check
pnpm typecheck
pnpm build
pnpm start
```

## Deploy to Railway

The [GitHub Actions workflow](.github/workflows/railway.yml) runs checks and builds the site on pull requests and pushes to `main`. A successful push to `main` deploys to production. You can also run the workflow manually from `main`. Pull requests have no access to the deployment job.

1. Create an empty Railway service for the landing page and enable public networking. If the service already deploys from GitHub, disable automatic deployments there to avoid deploying twice.
2. Create a Railway project token scoped to the production environment and copy the landing service ID.
3. In the GitHub repository, open **Settings → Environments** and create `production`. Add both `RAILWAY_TOKEN` and `RAILWAY_SERVICE_ID` as **environment secrets**.
4. Push to `main` or run **Actions → Check and deploy landing page → Run workflow**. Verify the homepage and `/demo/index.html` on the service domain.

[railway.json](railway.json) configures Railpack to build the site, start the Nitro server, and check `/` before directing traffic to the new deployment. The server reads Railway’s `PORT` automatically.

## App updates

The Download button queries the latest published release of [readyourcode/readyourcode](https://github.com/readyourcode/readyourcode) when opened. It recognizes a macOS Apple silicon DMG, Windows x64 EXE, and Debian x64 DEB. Update the platform labels in `src/Download.tsx` if the builds change.

The site also distributes a local source ZIP. Review the archive before publishing. With the desktop project at `../readyourcode` and its dependencies installed, run `node scripts/sync-app.mjs` from this directory to refresh the demo, ZIP, notices, license, and header icon. The script builds from a temporary copy with the sample workspace enabled and window controls added for display. The archive contains the original app source. Match the ZIP version and build prerequisites in `src/Download.tsx` to the source snapshot.

The site uses `public/dan.jpg` for the author portrait and `public/social.png` for link previews.

## License

Copyright © 2026 [Dan Zabrotski](https://danzabrotski.com). Released under the [MIT License](LICENSE).

The bundled desktop app source and demo include their own [license](public/license.txt) and [third-party notices](public/notices.txt).
