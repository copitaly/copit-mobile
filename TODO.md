# COP Mobile TODO

This is the canonical native donor-app backlog for `copit-mobile`. The current
web checkout and backend verification flow should remain intact while native
capabilities are added.

## Native deep linking

**Status:** Open; required before real-device return-flow testing

- [ ] Add/configure Capacitor for iOS and Android.
- [ ] Register the `copit://` URL scheme on both platforms.
- [ ] Add the iOS URL scheme in `Info.plist`.
- [ ] Add the Android intent filter in `AndroidManifest.xml`.
- [ ] Add an app deep-link listener for verified success and cancel routes.
- [ ] Route deep links to `/donate/success` and `/donate/cancel`.
- [ ] Test Stripe → hosted redirect bridge → app → backend verification on a
  real device.

## Apple Pay and Google Pay

**Status:** Future native payment enhancement

- [ ] Inspect the existing `StripePaymentService` and PaymentSheet setup.
- [ ] Add the minimum merchant display-name and country-code configuration.
- [ ] Enable Apple Pay configuration on iOS and Google Pay configuration on
  Android without changing the existing payment flow.
- [ ] Add Google Pay Android manifest metadata if the plugin requires it.
- [ ] Complete manual Apple Merchant ID, Xcode capability and Stripe
  certificate setup.
- [ ] Add concise configuration logs and document device testing requirements.
- [ ] Confirm payment-policy eligibility before shipping in-app payment
  options.

## Donor experience

**Status:** Future enhancement

- [ ] Add recent/last-selected branches and a pinned “My branch” entry.
- [ ] Add a Home “Give again” card using remembered branch, category and
  amount context.
- [ ] Prefill the last category, amount and donor email where appropriate.
- [ ] Add category-specific amount presets while preserving custom amounts.
- [ ] Make Success “Give again” reuse the prior donation context.
- [ ] Show branch availability states and block checkout for unavailable
  branches.
- [ ] Keep branch identity visible because Stripe Connect payout routing is
  branch-specific.

## Future donor features

**Status:** Optional future work

- [ ] Saved churches.
- [ ] Recently donated history.
- [ ] My local church shortcut.
- [ ] Make recurring donations a complete supported feature rather than a
  placeholder.

## Ownership notes

Backend checkout verification, connected-account routing and donation
eligibility remain API-owned. Browser/admin frontend work belongs in
`copit-web/TODO.md`.
