# TestDriver tests

Short, sample end-to-end tests for the pages in this repo, driven with
[TestDriver](https://docs.testdriver.ai).

This repo is a set of static HTML/JS pages with no deployed production
environment, so the tests run against the repo's static files served over HTTP.
Each test provisions a real Chrome browser in a TestDriver sandbox and verifies
a page from a user's point of view.

| Test | Page | What it checks |
| --- | --- | --- |
| `maze.test.mjs` | `maze.html` | The maze heading and grid render on page load |
| `wordle.test.mjs` | `wordle.html` | Entering five-letter words and clicking **Rank the candidates** produces the Letter Counts / Candidate Words results |

## Running

The tests read the app location from two environment variables:

- `APP_URL` — base URL where the static pages are served
  (e.g. `https://<user>.github.io/maze` if GitHub Pages is enabled, or a tunnel
  URL for a locally-served copy).
- `TUNNEL_PASSWORD` — only needed when `APP_URL` is a
  [localtunnel](https://theboroer.github.io/localtunnel-www/) URL, which shows a
  one-time interstitial asking for the tunnel endpoint IP. When `APP_URL` points
  at a direct host, leave this empty and the interstitial step is skipped.

Serve the repo and run the tests, for example:

```bash
# 1. Serve the static pages
python3 -m http.server 8000

# 2. Expose them (any public URL works); for localtunnel the password is the
#    server's public IP, printed by:  curl https://loca.lt/mytunnelpassword
npx localtunnel --port 8000        # -> https://<something>.loca.lt

# 3. Run the tests against that URL
APP_URL="https://<something>.loca.lt" \
TUNNEL_PASSWORD="<public-ip>" \
  npx vitest run tests/
```

If you enable GitHub Pages for this repo, point the tests straight at it with no
tunnel password:

```bash
APP_URL="https://<user>.github.io/maze" npx vitest run tests/
```
