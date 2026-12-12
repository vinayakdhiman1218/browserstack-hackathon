# Ticket 3 — Event Date Display

## Finding
The EventDateDisplayTest passed on all four devices. The date is consistent, but the time format differs: Samsung Galaxy S21 (Android 11), Samsung Galaxy Tab S8 (Android 12), and Motorola Moto G71 5G (Android 11) show 24-hour `19:30`; Google Pixel 8 (Android 14) shows 12-hour `7:30 PM`.

## Why
The app may be following the device's 12/24-hour locale setting or applying different formatting on newer Android. This is a product consistency finding, not a test failure.

## Severity
Minor

## Call
Ship it with a workaround

## BrowserStack sessions
- Samsung Galaxy S21: https://app-automate.browserstack.com/builds/de6f2093aba3b7596993cae9fd1bf880560e9bc3/sessions/b7194cd7985f5cc23f631509504843a5cef3aa40?auth_token=ed9464a5b4d56fb011202f7b0e2ba668da41dd8c5f9cf271e130f62a5d3ee3f6
- Google Pixel 8: https://app-automate.browserstack.com/builds/de6f2093aba3b7596993cae9fd1bf880560e9bc3/sessions/98552d02c99857f743bb41da7dcd2804886eef97?auth_token=7838f5b50aa94b74bf0d3d284648ff0573b7793dc1b598041d7b5c8de8ad60a3
- Samsung Galaxy Tab S8: https://app-automate.browserstack.com/builds/de6f2093aba3b7596993cae9fd1bf880560e9bc3/sessions/f20241fcdbe2b6ebfc61e56b310c646e1653524f?auth_token=2af7f262034bd022d98cc53003345733393d9dc011325f65e83ffaf73f16e0fb
- Motorola Moto G71 5G: https://app-automate.browserstack.com/builds/de6f2093aba3b7596993cae9fd1bf880560e9bc3/sessions/62ec1c654fea03813822c0a4963ff3decc3d69f2?auth_token=91d91541d51813cb4c2d4c1685de55e0c6022710a86021252d5a22563a161703
