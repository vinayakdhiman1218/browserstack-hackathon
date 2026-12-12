# BrowserStack Ticket 7 Fix

This repository contains only the Ticket 7 automation fix and its result.

## Problem

The original test captured screen coordinates for `Late Night Jazz`, then reused those coordinates after the event list re-sorted sold-out events. The coordinate pointed to `City Derby Night`, producing a false failure.

## Fix

The test now re-locates `event-card-soldout-evt-17` by stable resource ID after the re-sort and clicks that element directly.

## Result

The baseline failure was reproduced on Samsung Galaxy S23, Android 13. The corrected test is ready for a BrowserStack rerun. The original failed build is documented here:

https://app-automate.browserstack.com/dashboard/v2/builds/044f6bd67695e9634fd52a9fa49390218a40ed12

The rerun could not be started from the local shell because BrowserStack credentials were unavailable.
