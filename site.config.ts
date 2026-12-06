/**
 * One place for the settings that change at launch.
 * Edit here; every page (English and Spanish) reads from this file.
 */
export const site = {
  /** Public address. Used for canonical links, hreflang, sitemap and the partner badge code. */
  url: "https://sapservicestoday.com",
  name: "SAP Services Today",
  practice: "All Minds Clear Family Therapy, Inc.",
  practiceUrl: "https://allmindsclear.com",
  phoneDisplay: "(951) 763-8688",
  phoneTel: "+19517638688",
  email: "admin@allmindsclear.com",
  address: {
    street: "7121 Magnolia Avenue, Ste. J",
    city: "Riverside",
    region: "CA",
    zip: "92504",
  },

  /**
   * Where every "Request an Appointment" button goes.
   * Option A only had a generic SimplePractice placeholder, so this points to the
   * practice's current booking path. Alternative already live on the practice site:
   * https://allmindsclear.com/sap/ola/services/15-min-free-sap-consultation
   */
  bookingUrl: "https://allmindsclear.com/contact",

  /**
   * Where the "Rather we call you?" form sends its data (e.g. a GoHighLevel form webhook).
   * Empty = not connected. In review mode the form shows a "not connected yet" note;
   * with review mode off and no endpoint, the form is replaced by the phone number.
   */
  callbackEndpoint: "",

  /**
   * Review mode shows the same review markers Mabel saw on Option A: the top ribbon,
   * the orange "confirm" tags, photo-slot notes and builder notes.
   * Turn OFF for launch, after every "confirm" item is answered in content/en.ts and content/es.ts.
   */
  review: true,

  /** The yellow "review copy" ribbon at the top of every page. Removed Dec 6, 2026 at Charity's request; other review markers stay until launch. */
  reviewRibbon: false,
};
