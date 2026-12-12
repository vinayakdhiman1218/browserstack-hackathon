# Ticket 2 — Discount Boundary Bug

## What's wrong
The SAVE10 promo code incorrectly discounts VIP seat A1. A1 changes from $120 to $108. For the two-seat booking (VIP A1 and Standard C6), the total is $166.50 instead of the PRD-expected $178.50.

## Severity
Major

## Call
Fix it

## Test
[WebdriverIO regression test](discount-save10-vip-boundary.spec.js)

Only C6 qualifies for the 10% discount. The expected total is $120 + $58.50. Discounting A1 as well reduces the total by another $12.
