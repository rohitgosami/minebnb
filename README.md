# MineBNB — Front-end demo ZIP

This is a static, browser-only prototype based on the plan details supplied in the conversation.

## Run it
1. Extract the ZIP.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Use the calculator and demo login.

## Demo login
- Admin: `admin` / `demo123`
- Member: `member` / `demo123`

## What works
- Responsive landing page
- BNB ecosystem information section
- Proposed plan overview
- Interactive direct-income and binary-pair calculator
- Eight-level qualification display
- Local-only admin/member demo login
- Admin announcement saved in the current browser's local storage

## Important limitations
This is **not a production application**. Authentication is simulated in JavaScript and can be bypassed. There is no backend, real database, user registration, password security, API, payment processing, wallet connection, blockchain mining, or actual BNB distribution. Do not use real customer information or money with this demo.

The plan's matching-volume unit was not explicitly defined. For demonstration, the calculator assumes one pair for each `$50` on both sides and uses the lower side's volume. Change the pair-unit field to test other assumptions. Level thresholds are checked against the entered left and right volumes independently. These assumptions must be confirmed before any real implementation.

All earnings/reward numbers are user-provided plan figures and are unverified. The site must not be presented as promising or guaranteeing investment returns. Obtain qualified legal, financial, and smart-contract review before operating any real-money or token-reward programme.

## Deploy as a static preview
You can upload the extracted files to a GitHub repository and enable GitHub Pages, or deploy the folder as a static site on Render / Netlify. This ZIP is front-end only; a real secure login/admin system requires a server and database.
