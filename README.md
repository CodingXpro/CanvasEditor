# Stateless 2D Editor

A lightweight Fabric.js canvas editor with shareable, stateless scenes stored in Firebase Firestore.

## Features
- Add rectangle, circle, text and freehand pen
- Move / resize / rotate / delete objects
- Auto-save canvas JSON to Firestore under a scene ID
- Shareable links: opening `/canvas/:id` loads that scene
- Export PNG and SVG
- View-only mode with `?viewOnly=true` (disables edits)

## How it works (high-level)
- Visiting `/` generates a random scene ID and redirects to `/canvas/:id`.
- Canvas state is saved as Fabric JSON in Firestore in a document `scenes/{id}`.
- Each client stores a `clientId` in localStorage and writes `updatedBy` with saves; snapshot listener ignores local writes to reduce echoing.
- Saves are debounced to reduce Firestore writes.

## Local setup
1. Clone repo and `cd stateless-2d-editor`.
2. `npm install`
3. Create a Firebase project and enable Firestore (no auth required for this demo).
4. Replace placeholders in `src/lib/firebase.js` with your Firebase project's config.
5. (Optional) Set Firestore rules for demo (`allow read, write: if true;`) — see note below.
6. `npm run dev`

## Deploy
- Firebase Hosting: set `public` to `dist`, then `firebase deploy --only hosting` after building.
- Or use Vercel / Netlify — ensure `build` command is `npm run build` and publish directory `dist`.

## Trade-offs & notes
- **Conflict resolution:** This starter stores the whole Fabric JSON. Concurrent edits may overwrite changes if two users edit simultaneously. For a production app, you'd implement operational transforms / CRDTs or merge updates at object-level.
- **Security:** Firestore rules are permissive for demo. In production, generate per-scene tokens or add access controls.
- **Performance:** Debounced saves reduce writes, but large canvases may produce large JSON blobs; consider chunked or differential updates for scale.

## Bonus ideas to extend
- Snap to grid, Undo/Redo history, Object locking, Templates, Presence cursors for real-time collaborators, throttled incremental object-level updates.
