# FindLater

FindLater is a personal memory inbox for physical items, useful links, and notes. Save what you want to remember, add a location or context, and search for it later.

**Status:** MVP implementation in progress  
**Design:** [FindLater screens in Figma](https://www.figma.com/design/rSGkPo1jkwNlc1TcAkFTJq/FindLater-App-Design)  
**GitHub:** [J-esli-n/Build](https://github.com/J-esli-n/Build) (currently private; the challenge submission requires a public repository)

## What it does

- Save entries as **Items**, **Links**, or **Notes**.
- Record a physical item's location, such as `Home → Hallway → Top drawer`.
- Attach an optional item photo from a JPEG, PNG, or WebP file up to 10 MB. Preview, replace, or remove it when editing.
- Add optional notes and comma-separated tags.
- Search titles, locations, URLs, notes, and tags; filter by entry type or tag.
- Edit or delete saved entries.
- Keep data in this browser using local storage; no account or server-side database is used.

## User flow

1. Select **Add entry** and choose Item, Link, or Note.
2. Enter a title and type-specific information.
3. Add optional context and tags, then save.
4. Search or filter the collection when you need the information again.
5. Update the entry if its location or details change.

## Run locally

Requirements: Node.js 20 or later. The project has no third-party runtime dependencies.

```bash
npm run dev
```

Open [http://localhost:4173](http://localhost:4173).

Run the automated tests with:

```bash
npm test
```

## Host on GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`. Save and wait for the Pages deployment to finish. Open the URL shown in the Pages settings, typically `https://j-esli-n.github.io/Build/`.

The app uses relative asset paths so its stylesheet and JavaScript also load when hosted under a repository subdirectory. No Node.js server is needed for static hosting.

## Project structure

- `index.html`, `styles.css`, `app.js`: browser interface and interactions.
- `domain.js`: entry validation, creation, search, and filtering.
- `storage.js`: local-storage persistence.
- `server.js`: small Node.js static development server.
- `tests/`: Node's built-in test-runner tests.
- `AGENTS.md`: project-specific guidance for Codex and contributors.

## Privacy and limitations

Entries and photos stay in the current browser profile and are not encrypted, backed up, or synced. Photos are resized and compressed in the browser before saving and count toward its limited local storage. Clearing browser data can remove them. Do not store passwords, access codes, confidential information, or sensitive personal data. Export, cloud sync, reminders, and multi-user sharing are outside the first version.

## Build with Codex: eight stages

Keep this evidence log current. Link real commits, test results, reviews, and release artifacts as the work progresses. Do not mark a stage complete until its evidence exists.

### 1. Understand — in progress

**Problem:** People forget where they put infrequently used belongings and where they saved useful information. The details are split between drawers, browser tabs, bookmarks, notes, and memory.

**Initial user:** Someone who wants a lightweight personal tool for remembering storage locations and retrieving useful links or notes.

**Evidence to add:** User conversations or personal examples, assumptions checked, and information the app should never store.

### 2. Plan — design drafted

The MVP uses one collection with Item, Link, and Note types. Item entries have a location; Link entries have a URL; all entries can have details and tags. Local browser storage keeps the first release small and account-free.

**Design evidence:** [Figma mobile home, add-item, and desktop collection screens](https://www.figma.com/design/rSGkPo1jkwNlc1TcAkFTJq/FindLater-App-Design).

**Evidence to add:** Confirm the first audience, review the design with users, and record any resulting scope changes.

### 3. Build — in progress

Build order: responsive app shell, entry model and form, local persistence, search and filters, edit/delete, then empty and validation states.

**Evidence to add:** Commit links, implementation decisions, Codex capabilities used, and model names/version where visible. Record “not recorded” rather than guessing.

### 4. Test — pending

Planned coverage includes entry validation, search across all fields, type/tag filtering, persistence, editing, deletion, empty results, and keyboard/mobile use.

**Evidence to add:** Test command and results, manual checks, bugs found and fixed, and known limitations.

### 5. Review — pending

Review usability, search behavior, input handling, local-data behavior, keyboard access, responsive layout, and setup instructions.

**Evidence to add:** Reviewer or review method, findings, and linked fixes.

### 6. Document — in progress

This README contains setup and privacy notes. `AGENTS.md` records project conventions. Keep both aligned with the actual app and test commands.

**Evidence to add:** Codex evidence pack covering lifecycle stages, capabilities, and models used.

### 7. Ship — pending

The provided repository is currently private. The challenge requires a **public GitHub repository** and a live project URL or runnable release. Do not change repository visibility until ready to submit and the source contains no confidential material.

**Live project / release:** _Add after deployment._

### 8. Automate — pending

Candidate: GitHub Actions workflow that runs `npm test` on pushes and pull requests.

**Evidence to add:** Workflow file, trigger, checks, and a successful run link. Scheduled tasks and Codex skills are optional.

## License

No license has been selected yet. Add a license file before public release.
