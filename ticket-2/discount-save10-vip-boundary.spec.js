// SAVE10 boundary: mixed-tier booking (1 VIP + 1 Standard).
// PRD fn1: SAVE10 = 10% off Standard-tier seats only; VIP seats are NOT discounted.
// Event "Neon Skyline" (evt-01): A1 = VIP $120, C6 = Standard $65. Subtotal $185.00.
// Expected: A1 $120.00, C6 $58.50, discount -$6.50, total USD 178.50.

const EVENT_RESOURCE_ID = "event-card-evt-01";
const VIP_SEAT = "seat-A1";
const STANDARD_SEAT = "seat-C6";
const DISCOUNT_CODE = "save10"; // also covers case-insensitive matching

const EXPECTED = {
  subtotal: "$185.00",
  vipLine: "$120.00",
  standardLine: "$58.50",
  discount: "-$6.50",
  total: "USD 178.50",
};

const byResourceId = (id) => `android=new UiSelector().resourceId("${id}")`;

async function tap(id, timeout = 15000) {
  const el = await $(byResourceId(id));
  await el.waitForDisplayed({ timeout });
  await el.click();
}

describe("SAVE10 discount boundary (VIP + Standard)", () => {
  it("applies SAVE10 to the Standard seat only and totals USD 178.50 TC-SAVE10-VIP-BOUNDARY", async () => {
    await tap("continue-as-guest-button");

    const eventList = await $(byResourceId("event-list-screen"));
    await eventList.waitForExist({ timeout: 20000 });
    const eventCard = await $(
      `android=new UiScrollable(new UiSelector().resourceId("event-list").scrollable(true)).scrollIntoView(new UiSelector().resourceId("${EVENT_RESOURCE_ID}"))`
    );
    await eventCard.waitForExist({ timeout: 20000 });
    await eventCard.click();

    await tap("select-seat-button");
    await tap(VIP_SEAT);
    await tap(STANDARD_SEAT);
    await tap("seat-selection-continue-button");

    const input = await $(byResourceId("discount-input"));
    await input.waitForDisplayed({ timeout: 15000 });
    await input.setValue(DISCOUNT_CODE);
    await tap("discount-apply-button");
    const removeBtn = await $(byResourceId("discount-remove-button"));
    await removeBtn.waitForDisplayed({ timeout: 15000 });
    await tap("discount-continue-button");

    const text = async (id) => {
      const el = await $(byResourceId(id));
      await el.waitForDisplayed({ timeout: 15000 });
      return el.getText();
    };

    expect(await text("payment-subtotal")).toBe(EXPECTED.subtotal);
    expect(await text("payment-line-price-A1")).toBe(EXPECTED.vipLine);
    expect(await text("payment-line-price-C6")).toBe(EXPECTED.standardLine);
    expect(await text("payment-discount-amount")).toBe(EXPECTED.discount);
    expect(await text("payment-total")).toBe(EXPECTED.total);
  });
});
