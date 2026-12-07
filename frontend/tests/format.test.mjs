import assert from "node:assert/strict";
import test from "node:test";

import { formatDate, formatDueDate } from "../lib/format.ts";

test("supports all account date formats without shifting a date-only deadline", () => {
  assert.equal(formatDate("2026-12-07"), "07.12.2026");
  assert.equal(formatDate("2026-12-07T23:45:00", "MM/DD/YYYY"), "12/07/2026");
  assert.equal(formatDueDate("2026-12-07", "—", "YYYY-MM-DD"), "2026-12-07");
});

test("renders missing and malformed dates safely", () => {
  assert.equal(formatDueDate(null, "No deadline"), "No deadline");
  assert.equal(formatDate("invalid", "MM/DD/YYYY"), "—");
});
