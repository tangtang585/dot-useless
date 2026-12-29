# The Million Square

A global pixel-wall project: **1,000 × 1,000 = 1,000,000 squares**, listed at **$1 USD per square**.

## Current status

This repository contains the responsive wall interface and square-selection preview. It is **not accepting payments yet**. Checkout is intentionally disabled until a real backend, payment provider, database, and webhook verification are configured. The preview does not reserve squares or persist sales.

## Features

- Canvas-based million-square grid (avoids creating one million DOM elements)
- Pointer/touch square selection
- $1 USD price calculation
- Country/region, display name, website, and image fields
- Responsive layout

## Run

Open `index.html` in a browser, or deploy the repository as a static site.

## Before launch

1. Choose a payment provider that can legally serve the seller's country and the intended buyer countries. International card acceptance, taxes, fees, refunds, and currency conversion vary.
2. Set up a server-side checkout endpoint. Never put secret payment keys in browser code.
3. Add a database with a unique constraint on each square coordinate (x, y), and atomic reservations to prevent two buyers purchasing the same square.
4. Confirm payment only from verified provider webhooks; never trust a browser success redirect.
5. Add image upload/storage, moderation, abuse reporting, privacy/terms/refund policies, and an admin process.
6. Configure environment secrets on the hosting provider and test successful, failed, duplicate, and refunded payments before launch.

The full board represents a theoretical gross total of $1,000,000 if all one million squares sell at the listed price, before fees, taxes, refunds, and other costs.
