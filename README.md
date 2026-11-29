# ReviewSync

ReviewSync is a shopping research prototype. It combines public reviews with feedback from trusted friends so shoppers can make more informed decisions.

## Features

| Feature | What it does |
| --- | --- |
| ReviewVerify | Displays verified-purchase badges when reviews match trusted purchase records. Shoppers can filter for verified reviews. |
| PeerCircle | Adds mutual follows to PeerCircle and lets them share recommendations or private messages. |
| ReviewMatch | Compares rating averages and review counts from PeerCircle and other shoppers. |
| SmartDecision | Summarizes the strengths and weaknesses that each group of reviewers mentions. |

The app also includes a 30-product sample catalog, search, favorites, private notes, an illustrated walkthrough, and checkout that records order requests. Example reviews are labeled and excluded from customer aggregates. Live TikTok Shop checkout and delivery require a separate merchant integration.

## Project files

- index.html defines the page and loads the app.
- styles.css contains application styles.
- app.js handles navigation, interactions, and Supabase calls.
- assets/ contains the catalog photos and supplied shop logo.
- vendor/ contains the browser dependencies.
- supabase/schema.sql is the complete database setup.
- supabase/catalog-update.sql upgrades an existing ReviewSync database for the expanded catalog.

## Hosted edition

[Open ReviewSync](https://asterisk-ui.github.io/ReviewSync/)

## Run locally

1. In your Supabase project, turn on email authentication.
2. Open the Supabase SQL Editor and run the complete supabase/schema.sql script. If the full ReviewSync schema is already installed and you only need the catalog upgrade, run supabase/catalog-update.sql instead.
3. To use your own Supabase project, update config.js using config.example.js as a reference. Use a public publishable key and keep privileged keys out of browser files.
4. Serve the project folder using a static server such as `python -m http.server 8000`. Open `http://localhost:8000` in your browser.
5. Create an account, confirm your email, and sign in. Use Shop → View circle → Find people to follow another account. Follow back from the circle to make the connection mutual.

Set the appropriate site URL and redirect settings in Supabase if you host the app. The hosted edition uses the public Supabase configuration in config.js. To connect a different Supabase project in a local copy, replace the URL and publishable key with the values from your own project.

## Demo notes

Purchase verification requires real purchase evidence from a trusted seller source. Public account creation alone cannot grant a verified badge. Checkout records an order request inside ReviewSync without charging the user or arranging shipment.
Existing deployments with name search can switch to mutual follows by running supabase/peer-mutuals.sql. Accepted connections carry over as mutuals.
For You recommends products whose submitted reviews from mutual follows average at least four stars. Existing installations can add the feed with supabase/for-you.sql.
For You includes people search by name or @handle. Existing projects should run supabase/profile-search.sql to enable unique handles and editable display names. To support immediate signup, turn off Confirm email in the Supabase Email provider settings.
Existing installations can run supabase/catalog-30.sql to enable checkout, reviews, and recommendations for products 15–30.
