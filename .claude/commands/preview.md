---
description: Serve the Customer's Way Back dashboard locally and report the URL
allowed-tools: Bash
---

Start a local static server for the Customer's Way Back («عودة العميل»)
dashboard so it can be previewed in a browser.

Steps:
1. From the repository root, start the server **in the background** on
   port 8000: `python3 -m http.server 8000`
   (if 8000 is busy, try 8001, then 8080).
2. Confirm it is serving by checking `http://localhost:<port>/` returns
   the page (e.g. `curl -sI http://localhost:<port>/ | head -n1`).
3. Report the local URL to the user:
   **http://localhost:<port>/** and remind them the site is Arabic RTL,
   mock-data only, no backend.
4. Do not block the session waiting on the server; leave it running in
   the background and end the turn.
