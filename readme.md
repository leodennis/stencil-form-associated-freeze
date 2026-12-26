# Page freezes when the chunk of a form-associated component fails to load

```sh
npm install
npm start
```

Open http://localhost:3333. `server.mjs` answers every request for a `*.entry.js` file with a 404.

The page counts the seconds since it was loaded. It also reconnects `<my-input>` after 3 and after 6 seconds, so that Stencil uses up its three attempts to load the component.

- Expected: errors in the console, and the counter goes on.
- Actual: the counter stops at 7 or a little before, and the tab does not respond any more.

Remove `formAssociated: true` from `src/components/my-input/my-input.tsx` and the counter goes on.
