---
name: Refreshing static assets
description: Cache-busting and build checks for cravr's static preview and deployment.
---

When frontend updates do not appear in cravr's static preview, version the CSS and JavaScript URLs in the source HTML, rebuild `dist/`, and verify the served asset contents. The preview workflow can also leave an older server process occupying port 5000 after a failed restart.

**Why:** The preview continued to show old UI after source and deployment files contained the updated behavior; versioned asset URLs force clients to fetch the current files.

**How to apply:** After static UI changes, update the shared asset version, copy the current source assets into `dist/`, check the served HTML and versioned assets, and clear any stale port-5000 process before retrying a failed workflow restart.
