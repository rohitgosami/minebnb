# MineBNB website prototype

A responsive, static front-end prototype using the supplied MineBNB logo and a black/gold theme.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static web server.

## Included
- Responsive landing page and navigation
- Feature overview sections
- Contribution amount input/range calculator (shows only the amount entered; it does not calculate yield)
- Demo registration/login modal using browser localStorage
- Supplied MineBNB logo asset

## Important limitations before production
The reference website currently displays a **Page Under Maintenance** notice. The JavaScript pasted separately is browser/network monitoring and wallet-library code, not the site's business rules, login backend, or calculator logic. Consequently, this prototype does not claim to reproduce Kanha Associates' exact private calculations or backend.

The registration/login is a browser-only demo. It stores demo credentials in localStorage and is **not secure or suitable for real users**. Before launch, replace it with a backend (e.g. FastAPI/Node), hashed passwords, verified email/phone OTP, session management, database, rate limiting, audit logs, role-based admin, and secure hosting.

No deposit, withdrawal, custody, blockchain transaction, APY, profit, referral commission or payout is implemented. Any real plan terms, rates, eligibility, fees, taxes, risk disclosures and legal compliance must be supplied and reviewed before implementation. Do not advertise guaranteed returns.
