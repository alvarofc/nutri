/**
 * Online booking runs on Google Calendar appointment schedules with Stripe
 * payments enabled inside Google Calendar — no backend required.
 *
 * Only the initial assessment is published on the site. The personalized plan,
 * follow-up and bundle schedules are shared privately with patients (email /
 * WhatsApp) so new patients can't book the wrong session. See BOOKING_SETUP.md.
 *
 * Paste the `src` of the iframe from:
 * Google Calendar → appointment schedule → Share → Website embed → Inline booking page
 * e.g. https://calendar.google.com/calendar/appointments/schedules/AcZssZ...?gv=true
 *
 * While empty, the booking page shows a contact fallback instead of the calendar.
 */
export const INITIAL_ASSESSMENT_SCHEDULE_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1zvyrpZg8K4-kY_FTPN3Qr6O3LYyAUu5-GR16VDq3J8KqjWjsotQ007jVOWfjd3tBygM0Iy3tC?gv=true';

export const INITIAL_ASSESSMENT_PRICE = '75 €';

/**
 * Follow-up schedule (45 min, paid at booking). Same steps as above: create a second appointment
 * schedule called "Seguimiento", require payment, copy its embed `src` here.
 * It appears in the "Seguimiento" tab of /booking (also reachable at /booking#seguimiento).
 * While empty that tab shows a contact fallback.
 */
export const FOLLOW_UP_SCHEDULE_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ23P-HOTNoGeb9-Otfoy5fdkvCJ04Bz1g4DxFsx2T_5e717pdUyLaBp4ig0t3DDKxcDWhOkOj6n?gv=true';

export const FOLLOW_UP_PRICE = '65 €';

/**
 * Stripe Payment Link for the bundle of 4 follow-ups (240 €).
 * Stripe Dashboard → Payment Links → New. While empty, no "Buy bundle" button is shown.
 */
export const BONO_PAYMENT_URL = 'https://book.stripe.com/3cI8wQ3ENbyRgCg4RP3ks00';
export const BONO_PRICE = '240 €';
