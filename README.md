# Probably Saturday

The store site for the Probably Saturday YouTube channel: https://trizzyanguizzy.github.io/probablysaturday/

Prices, checkout links, video links and the web address are all in `site.config.mjs`. Every commit to `main` checks the links and publishes the site.

**To put a plan on sale:** upload its PDF to Payhip, copy the product link, and paste it into that plan's `buyUrl`. Set `launched: true` when the first one is live.

**Never commit the plan PDFs.** This repository is public, so anyone could download them for free. `.gitignore` and `test.mjs` both guard against it.
