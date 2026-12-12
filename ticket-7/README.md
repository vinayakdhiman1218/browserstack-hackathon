# Ticket 7 — Event List Reordering

## What's wrong
The test reused the original coordinates of Late Night Jazz after the list reordered. That position then opened City Derby Night.

## Fix and verification

The [corrected test](tests/test_event_list_locator.py) finds the sold-out card by resource ID `event-card-soldout-evt-17`, taps it and verifies the event title. The [baseline run](https://app-automate.browserstack.com/dashboard/v2/builds/044f6bd67695e9634fd52a9fa49390218a40ed12) failed. The rerun passed.

From this folder, install the dependencies in a virtual environment and copy the example configuration.

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp browserstack.example.yml browserstack.yml
```

Fill in the local BrowserStack credentials and uploaded app ID in the ignored `browserstack.yml`. Run `browserstack-sdk pytest tests/test_event_list_locator.py`.

## Severity
Major

## Call
Fix it

## Classification
Automation Issue

## Passing BrowserStack rerun
https://app-automate.browserstack.com/dashboard/v2/builds/a89a3828fc622c26b34b00425283e4ef25f7d7a5
