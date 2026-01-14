import { expect, test } from "vitest";

function timeToMinutes(t: string): number {
  const [hh, mm] = t.split(":").map(Number);
  return hh * 60 + mm;
}
function overlaps(
  aStart: string,
  aEnd: string,
  bStart: string,
  bEnd: string
): boolean {
  const as = timeToMinutes(aStart);
  const ae = timeToMinutes(aEnd);
  const bs = timeToMinutes(bStart);
  const be = timeToMinutes(bEnd);
  return as < be && bs < ae;
}

test("overlap logic", () => {
  expect(overlaps("10:00", "11:00", "10:30", "10:45")).toBe(true);
  expect(overlaps("10:00", "11:00", "11:00", "11:30")).toBe(false);
  expect(overlaps("10:00", "11:00", "09:00", "10:00")).toBe(false);
});
