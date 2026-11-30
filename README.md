# FindLater

**A personal memory inbox for things you want to find again.** Save physical items with their storage locations, plus useful links and notes, then find them with one search.

> **Project status:** Planning  
> **Challenge duration:** 15 days  
> **Live demo:** _Add URL when published_  
> **Release / runnable build:** _Add instructions or link when available_

## The problem

People forget where they put infrequently used belongings and where they saved useful information. Those details end up scattered across drawers, browser tabs, bookmarks, notes, and memory. FindLater brings them into one searchable place.

## Who it is for

Someone who wants a lightweight personal tool to remember storage locations and keep useful links or notes without maintaining a complex filing system.

## Product goal

Let a person save a physical item, link, or note quickly and find it again in under 10 seconds.

## MVP scope

The first version will support:

- Creating, viewing, editing, and deleting entries of type **Item**, **Link**, or **Note**.
- Recording an item's location, such as `Home → Kitchen → Top drawer`.
- Adding optional notes and tags.
- Searching entry titles, notes, locations, and tags.
- Filtering or browsing entries by type and tag.
- Saving data locally in the browser, without requiring an account.

Photos, cloud sync, accounts, reminders, browser extensions, and AI suggestions are possible future additions. They are outside the initial scope unless the MVP is completed early and user feedback supports them.

## User workflow

1. Choose **Add** and select Item, Link, or Note.
2. Enter a short title and any relevant details.
3. For an item, add its location. For a link or note, add the URL or useful context.
4. Optionally add tags; save immediately even if it is not organized yet.
5. Search or filter when the information is needed.
6. Open the saved link or use the recorded location to retrieve the physical item.
7. Update the entry if its location or details change.

## Success criteria

- A new user can understand what the app does without instructions.
- A user can save one item and one link, refresh the app, and still find both.
- Search returns relevant entries using words from the title, notes, location, or tags.
- The common save and find flows work on a phone-sized screen and with keyboard navigation.
- A user can complete the save-to-find task in under 10 seconds after becoming familiar with the app.

## Build with Codex: eight stages

This section is the project evidence log. Keep it honest and update it as work happens. Link prompts, plans, commits, screenshots, test output, review notes, and release artifacts where possible. Do not claim a stage is complete until its evidence exists.

### 1. Understand

**Goal:** Confirm the problem, intended user, and smallest useful outcome before building.

**Questions to answer:**

- Who is the first person this should help?
- What do they currently use to remember storage locations and saved information?
- Which real examples should the first version handle?
- What information should never be stored in this app?

**Evidence to record:**

- Short problem statement and target-user description.
- Notes from conversations or personal examples that informed the scope (remove identifying or sensitive information).
- The initial success criteria and any assumptions still to check.

**Status:** Not started  
**Evidence / notes:** _Add links or a concise summary._

### 2. Plan

**Goal:** Turn the understood problem into a small, reviewable build plan.

**Planned decisions:**

- Entry types: Item, Link, and Note.
- Shared fields: title, details, tags, and created/updated dates.
- Item-specific field: location.
- Link-specific field: URL.
- Initial storage: browser local storage; no sign-in or server required for the MVP.

**Evidence to record:**

- Screen sketches or wireframes for add, search/list, and detail/edit views.
- Data model and storage decision.
- Prioritized MVP tasks and explicit out-of-scope list.
- Accessibility, privacy, and failure-state considerations.

**Status:** In progress  
**Evidence / notes:** _Add plan, design, or issue links._

### 3. Build

**Goal:** Implement the MVP in small changes that are easy to inspect and explain.

**Build order:**

1. App shell and responsive layout.
2. Entry model and create/edit form.
3. Local persistence and list/detail views.
4. Search and type/tag filters.
5. Empty, invalid-input, and error states.
6. Keyboard and small-screen polish.

**Evidence to record:**

- Links to meaningful commits or pull requests.
- Notable implementation choices and why they were made.
- Codex capabilities used, such as code generation, terminal commands, or editor assistance.
- Models used, including model name/version when visible in Codex. If not known, write “not recorded” rather than guessing.

**Status:** Not started  
**Evidence / notes:** _Add commit/PR links and a brief build log._

### 4. Test

**Goal:** Check that the app behaves correctly for real save-and-find tasks.

**Core scenarios:**

- Create an item with a nested location, refresh, and find it by location text.
- Save a link with a note and find it by a word in the note.
- Search by title and tag; clear the search and see the full list again.
- Edit an entry and confirm the updated values persist.
- Delete an entry and confirm it no longer appears.
- Try blank titles, malformed URLs, empty search results, and a narrow viewport.
- Use the main flows with a keyboard.

**Evidence to record:**

- Test command(s), results, and date.
- Automated tests included in the repository.
- Manual checks performed and issues found.
- Bugs fixed or accepted limitations.

**Status:** Not started  
**Evidence / notes:** _Add test instructions and results._

### 5. Review

**Goal:** Inspect the change for correctness, usability, maintainability, privacy, and scope.

**Review checklist:**

- Can a new user tell how to add and find an entry?
- Does search include the fields promised by the interface?
- Are local data and user input handled safely?
- Are labels, focus states, contrast, and responsive behavior adequate?
- Are there unused features or avoidable dependencies that should be removed?
- Do setup instructions match the actual project?

**Evidence to record:**

- Reviewer or review method (self-review, peer feedback, or Codex review).
- Important findings, their disposition, and linked fixes.
- If using Codex review, record the prompt/context and relevant findings; do not present an unverified review as a pass.

**Status:** Not started  
**Evidence / notes:** _Add review notes or links._

### 6. Document

**Goal:** Make the project understandable and runnable by someone other than its author.

**Documentation checklist:**

- Keep this README accurate and include setup, run, and test commands once the stack is chosen.
- Add an `AGENTS.md` describing project conventions and how Codex should work in this repository.
- Explain local data behavior, backup limitations, and known issues.
- Include screenshots or a short demo link after the interface exists.
- Maintain a Codex evidence pack with the lifecycle stages, capabilities used, and models used.
- Never include credentials, private data, or confidential employer/customer material.

**Status:** In progress  
**Evidence / notes:** _Add documentation links._

### 7. Ship

**Goal:** Publish a working project and make it possible to run or inspect.

**Release checklist:**

- Use the private GitHub repository for the source code, commit history, `AGENTS.md`, and tests.
- Add clear prerequisites, install, development, and test commands below.
- Deploy the app or publish a runnable release.
- Verify the public URL or release from a clean browser/environment.
- Confirm the repository contains no secrets or confidential material.
- Add a release/tag and summarize what works and what remains limited.

**Status:** Not started  
**Live URL:** _Add after deployment._  
**Release:** _Add link and version._

### 8. Automate

**Goal:** Add a small repeatable check that protects project quality or reduces maintenance.

**Candidate automation:** Run formatting/lint checks and the test suite on each pull request with GitHub Actions. Consider a scheduled dependency update only if it is useful and manageable for this project.

**Evidence to record:**

- Workflow file or automation link.
- What triggers it and what it checks.
- A successful run link, plus how failures are handled.
- Any Codex scheduled task or skill used, if applicable; these are optional.

**Status:** Not started  
**Evidence / notes:** _Add workflow and run links, or explain why automation was not added._

## Tech stack

_Choose and fill this in during planning._

- Frontend: _TBD_
- Language: _TBD_
- Styling: _TBD_
- Persistence: Browser local storage for the MVP (confirm during implementation)
- Hosting: _TBD_

## Run locally

_Replace these placeholders with verified commands after choosing the stack._

```bash
# Prerequisites: TBD
# Install dependencies: TBD
# Start development server: TBD
# Run tests: TBD
```

## Privacy and limitations

The MVP is intended for personal, non-sensitive reminders. If it uses browser local storage, entries remain in that browser profile and may be lost when browser data is cleared. Local storage is not encrypted or synced, and this project should not be used for passwords, access codes, confidential information, or sensitive personal data. Add export/backup support or a different storage design if user feedback makes it necessary.

## Project evidence

| Evidence | Link |
|---|---|
| GitHub repository | https://github.com/J-esli-n/Build |
| Codex evidence pack | _Add link or path_ |
| Live project / runnable release | _Add link_ |
| Demo or screenshots | _Add link_ |
| GitHub Actions run | _Add link if used_ |

## License

_Choose a license before public release and add its file here._
