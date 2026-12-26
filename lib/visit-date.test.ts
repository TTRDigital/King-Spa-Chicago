// The e-coupon form's visiting date: read month first, sent as year-month-day. Run: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { isoDate } from "./visit-date.ts";

test("a date is read month first, with a day above and below 12", () => {
  for (const [typed, iso] of [["12/31/2026", "2026-12-31"], ["01/05/2027", "2027-01-05"], ["1/5/27", "2027-01-05"], ["12-31-2026", "2026-12-31"], ["02/29/2028", "2028-02-29"]])
    assert.equal(isoDate(typed), iso, typed);
});

test("anything else is left to the caller, never turned into another day", () => {
  for (const typed of ["", "31/12/2026", "02/30/2027", "00/05/2027", "12/31", "New Year's Eve", "2026-12-31", "12/31/20265"]) assert.equal(isoDate(typed), "", typed);
});
