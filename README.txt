# Noble Trust Financial — interface preview

This repository contains a responsive, illustrative banking-interface prototype. It is not a bank and does not provide real accounts, deposits, transfers, payments, custody, or financial services.

## Netlify deployment
Build command: `npm run build`
Publish directory: `dist`

The demo sign-in function requires Netlify environment variables:
- `DEMO_EMAIL`
- `DEMO_PASSWORD_SHA256` (SHA-256 digest of the demo password)

After changing these variables in Netlify, run a new production deploy for the changes to take effect.

Do not commit credentials or password hashes to this repository.
