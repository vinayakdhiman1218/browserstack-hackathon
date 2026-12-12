# 04 · VIP payment

[Original WebdriverIO test](vip-booking-payment.spec.js)

Continue as a guest, select VIP seat A1, proceed to payment and tap **Pay Now**. The mocked payment should open confirmation immediately.

During a manual replay on a Samsung Galaxy S23, the disabled button still showed “Processing payment” after 30 seconds. Confirmation never appeared during the observation period.

The manual replay supports an app defect. The automated session was unmarked and supplied no root-cause analysis. The test remains unchanged.
