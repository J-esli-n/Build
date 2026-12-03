# FindLater contributor guidance

## Project shape

- This is a dependency-free browser app served by a small Node.js static server.
- Keep entry validation and search logic in `domain.js`; keep persistence in `storage.js`.
- Keep UI rendering and event handling in `app.js`.
- Preserve the local-first behavior. Do not add accounts, network calls, analytics, or third-party services without a clear product decision.

## Product behavior

- Support Item, Link, and Note entries.
- Search title, location, URL, details, and tags.
- Treat tags as optional and saving as the fast path.
- Use text nodes/textContent for user-entered content; do not inject entry data as HTML.
- Provide visible labels, keyboard-operable controls, and responsive layouts.

## Development

- Start the app with `npm run dev`.
- Run automated tests with `npm test`.
- Use Node.js built-in modules and test runner unless a dependency is justified and documented.
- Keep setup and privacy guidance current in `README.md`.

## Safety

- Never commit credentials, tokens, customer data, employer code, or private user examples.
- Local storage is not encrypted or synced. Do not describe it as secure storage.
