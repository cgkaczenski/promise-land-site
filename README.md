# The Promised Land Orphanage

The website for The Promised Land, built with Next.js. There is no database or
admin app: content lives in this repo and donations are handled by Stripe.

## Editing content

| File | What it controls |
| :-- | :-- |
| `content/posts.json` | Activity posts, shown oldest first. `isFeatured` posts also appear on the homepage |
| `content/donations.json` | Donation options |
| `content/site.json` | Text on the Donate and Contact pages |

Images are Cloudinary URLs. Changes go live when the site is redeployed.

To add a donation option, create a recurring price in Stripe, then add an entry
with its `stripePriceId`. `price` is the amount shown on the site, so it must
match the amount in Stripe, which is what donors are charged.

Donations and subscribers are in the Stripe dashboard. If a donor enters a phone
number in the cart, it is saved in the subscription's metadata.

## Running locally

Copy `.env.example` to `.env`, fill it in (use a Stripe test key and test prices
to try out checkout), then:

```shell
npm install
npm run dev
```

The same variables must be set in the hosting environment.
