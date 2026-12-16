# WE Fest website

WE Fest’s 2027 festival site and owner workspace. The Next.js App Router application uses React, TypeScript, Tailwind CSS, and npm. The existing [Sites deployment](https://we-fest-country-heaven.spotlight-7701.chatgpt.site/) remains the current site. Public content references WE Fest’s [official site](https://wefest.com/).

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check the production build, run `npm run build` and then `npm start`. Run `npm run lint` independently. The public site runs without environment variables.

`app/` owns routes, `components/` owns shared UI and interactions, `lib/*-data.json` and `lib/page-registry.json` contain page content and navigation data, and `public/` contains the bundled artwork, photos, maps and fonts. `DESIGN_SYSTEM.md` records the existing design.

## Deploy on Vercel

Import the private GitHub repository into Vercel. Use the Next.js framework preset, the repository root, Node 24, `npm ci` to install and `npm run build` to build. The build settings are in `vercel.json`. Use the default Vercel hostname, with the existing Sites hostname and DNS managed independently.

Make future changes on a branch and review the corresponding Vercel Preview before merging to the production branch. Keep Preview storage and credentials isolated from Production. Verify the exact candidate and obtain approval within the project’s release boundaries before a production or domain change.

### Owner workspace and service setup

Copy `.env.example` to `.env.local` for local owner-tool development. Enter deployment secrets directly in Vercel’s Environment Variables settings. Redeploy after changing them.

| Feature | Configuration |
| --- | --- |
| Tracker editing and Media Library sign-in | Set `AUTH_SECRET` to a freshly generated random secret and supply `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` from a Google OAuth web client. Register the exact `/api/auth/callback/google` URL for each stable review or production origin and `http://localhost:3000/api/auth/callback/google` for development. The approved account must match the owner email in `lib/page-tracker.ts` and have a Google-verified email. |
| Tracker progress and history | Set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to a Turso/libSQL database. Use a dedicated database for this app. A local development SQLite file can use `TURSO_DATABASE_URL=file:./tracker.db`. |
| Photo media library | Set `R2_ENDPOINT` to the bucket’s S3 API endpoint, `R2_BUCKET` to the bucket name, and `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` to bucket-scoped credentials. The app uses the existing `photos/<id>/web.webp` and `photos/<id>/thumb.webp` keys. Keep the bucket private. If the Sites-managed bucket does not expose S3 access, copy both variants into an accessible private bucket using the same keys. |
| Photo import | Set `MEDIA_IMPORT_KEY` to a generated secret and allow writes on the target bucket credentials. PUT to `/api/media-library/import?id=<file-id>&variant=web\|thumb` with a Bearer token and a registered WebP body up to 4 MB. |

The previous Sites runtime supplied ChatGPT identity headers, D1 and R2 Worker bindings. Native Next.js uses verified Google sessions, Drizzle over libSQL, and S3-compatible R2 requests. Owner-only pages remain gated when credentials are missing. Approval-only photo responses are private and uncached. The export includes the photo registry and source links. R2 objects and D1 rows require access to their original storage.

The public Page Tracker shows page status only. Tracker notes and history require the owner account. Without a tracker database, the public tracker shows the dated status snapshot from the migration export.

For a fresh tracker database, run `npm run db:setup`. To retain existing status and history, export the two D1 tables with schema and data to a private SQL file. Run `npm run db:setup -- /absolute/path/to/tracker-export.sql` against an empty destination, then compare both reported row counts with the source and spot-check page status and history after signing in. Keep the export outside Git. This is a point-in-time copy. If the Sites tracker is still being edited, schedule a final export with its owner before relying on the replacement.

### Existing integrations

- Ticket and wristband actions link to Front Gate Tickets. The ticket planner is a local checklist.
- Newsletter signup posts to the existing WE Fest Mailchimp list. Contact opens an email draft or links to the existing official inquiry form. Receiving-side verification requires an authorized test with the destination owner.
- Festival video uses YouTube, artist previews use Apple-hosted audio, selected artist pages offer Spotify embeds, lodging uses Google Maps, and social/partner links go to their existing services. These remain provider-hosted. The media library separately links to its source Google Drive files.
- Public pages use the bundled photos, logos, maps and fonts. The older Sites publishing tools and unused connector scaffolding are outside the Vercel application.
