/**
 * Holiday effects (falling snow + Santa's sleigh fly-by)
 * =======================================================
 *
 * - Turn it off early:      enabled: false
 * - Change the end date:    endsAt (ISO 8601 WITH a timezone offset)
 *
 * The check runs in the visitor's browser, so the effects switch off on
 * their own at `endsAt` without a redeploy.
 */
export const HOLIDAY_CONFIG = {
  enabled: true,
  /** Midnight on Jan 1, 2027 in Carol Stream, IL (CST, -06:00). */
  endsAt: "2027-01-01T00:00:00-06:00",
  /** How long after arriving Santa takes off (ms). Lands before the intro offer popup (7s). */
  santaDelayMs: 1200,
};

export function isHolidaySeason(now: number = Date.now()): boolean {
  return HOLIDAY_CONFIG.enabled && now < Date.parse(HOLIDAY_CONFIG.endsAt);
}
