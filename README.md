# BrowserStack Hackathon · Encore Android

Each ticket has its own folder with the available test code, results or reproduction steps. The Google Form contains the submitted answers. Start with the ticket number to review the supporting work.

| Ticket | Area | Contents |
| --- | --- | --- |
| [01](ticket-1/) | Booking coverage | Same-venue test design |
| [02](ticket-2/) | SAVE10 | Mixed-tier pricing regression test |
| [03](ticket-3/) | Event time | Four-device comparison and session links |
| [04](ticket-4/) | VIP payment | Original failing test and reproduction |
| [05](ticket-5/) | Accessibility | Seat label contrast and scan summary |
| [06](ticket-6/) | Guest checkout | Three-seat payment reproduction |
| [07](ticket-7/) | Event list | Python locator fix and passing rerun |
| [08](ticket-8/) | Seat availability | Cross-event isolation check |
| [09](ticket-9/) | Seat count | Phone and tablet comparison procedure |

## Run the Android tests

Use the Encore APK from the [shared test suite](https://github.com/pujagani/encore-test-suite). Upload it to App Automate and set `BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY`, `BROWSERSTACK_APP_ID`, `BROWSERSTACK_DEVICE` and `BROWSERSTACK_OS_VERSION` in your shell. Use the uploaded app's bs:// identifier.

With Node.js 20 and npm, run one test at a time from the repository root.

```sh
npm ci
npm test -- --spec ticket-2/discount-save10-vip-boundary.spec.js
npm test -- --spec ticket-3/event-date-display.spec.js
npm test -- --spec ticket-4/vip-booking-payment.spec.js
```

Use a fresh app session for each scenario. Tickets 2 and 4 exercise known failures. Ticket 3 records displayed text for comparison across devices. [Ticket 7](ticket-7/) uses Python and Appium.

The shared suite supplies the baseline scripts for Tickets 3 and 4 and the original locator test for Ticket 7. BrowserStack dashboard links may require sign-in.
