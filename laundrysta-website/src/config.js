// ─────────────────────────────────────────────────────────────
// COMPANY CONFIRMATION REQUIRED – fill these in when available.
// Nothing here is invented; empty values simply hide/redirect the related UI.
// ─────────────────────────────────────────────────────────────
export const CONFIG = {
  // Official existing franchise portal login URL. If empty, the footer buttons fall back to a mailto: link to partner support.
  FRANCHISE_PORTAL_URL: '',
  // Enquiry backend / CRM endpoint (POST, JSON). If empty, the form validates but reports honestly that nothing was sent.
  ENQUIRY_ENDPOINT: '',
  // Footer links with no confirmed destination are hidden until set.
  PRIVACY_POLICY_URL: '',
  // Empty store URLs show a "Coming soon" badge and are not clickable.
  APP_STORE_URLS: {
    GOOGLE_PLAY: 'https://play.google.com/store/apps/details?id=com.gathahospitality.laundrysta',
    APPLE: 'https://apps.apple.com/us/app/laundrysta/id6808895503',
  },
  // Details taken from the brief's footer reference.
  CONTACT: {
    addressLines: ['Shalan house Tanaji Chowk kavalapur Sangli', 'MAHARASHTRA SANGLI, 416306'],
    mobile: '9767906184',
    email: 'sawantdhiraj9@gmail.com',
    partnerSupport: 'partner@laundrysta.com',
  },
}
