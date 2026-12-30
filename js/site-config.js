/* ==========================================================================
   SITE SETTINGS — the one place to change business details.
   ==========================================================================

   Everything here is used across the whole site: the header, the footer,
   and any spot on a page marked with  data-site="...".
   Change a value, save, refresh the browser — every page updates.

   Rules for editing:
   • Keep the quotes around text values:   name: "EASE",
   • Keep the comma at the end of each line.
   • Values in [square brackets] are placeholders still to be filled in.
   ========================================================================== */

window.SITE = {

  /* ---- Business identity ---- */
  business: {
    // Short name used in page text, the footer copyright, alt text, etc.
    name: "EASE",
    // What the letters stand for. Kept for reference only: NOT shown
    // anywhere on the site. The full name appears just once, typed into
    // the About page (the "EASE is an acronym for..." line).
    fullName: "Engbert & Associates Surveying and Engineering",
    tagline: "Surveying + Engineering",
    // Short line shown under the logo in the footer
    description: "Professional Surveying and Engineering services",
    // Street address: shown in the footer and on the Contact page
    street: "402 N Hickory Ave",
    city: "Bel Air",
    state: "MD",
    zip: "21014",
    // Footer shows "Serving " + this
    serviceArea: "all of Maryland",
  },

  /* ---- Contact ----
     phone.display is what people see; phone.tel is what the phone dials
     (digits only, with +1 for the US). */
  phone: {
    display: "(443) 267-8259",
    tel: "+14432678259",
  },
  email: "Info@EASEprofessionals.com",

  /* ---- Logo ----
     headerLogo: the navy logo, shown in the header (white background).
     footerLogo: the white version (gold propellers and "+" kept), shown
     on the navy footer, like the business card.
     Leave headerLogo empty ("") to show the text name instead.
     An SVG stays sharp at every size.                                 */
  headerLogo: "images/EASE-logo-cropped.svg",
  footerLogo: "images/EASE-logo-white.svg",

  /* ---- Main menu ----
     Order here = order on screen. To add a page, add a line like
     { label: "Projects", href: "projects.html" },                  */
  nav: [
    { label: "Home",     href: "index.html" },
    { label: "About",    href: "about.html" },
    { label: "Services", href: "services.html" },
  ],

  /* ---- The black button at the top right of the header ---- */
  cta: { label: "Contact", href: "contact.html" },

  /* ---- Contact form delivery ----
     The form is delivered by Web3Forms (web3forms.com), which emails
     each message to the inbox the access key was created with. To send
     messages to a different inbox, create a new key there and paste it
     below. The key is meant to be public, so it is safe in this file.
     If quoteEndpoint is emptied (""), pressing Send shows a note asking
     people to call or email instead.                                 */
  forms: {
    quoteEndpoint: "https://api.web3forms.com/submit",
    accessKey: "dcdf8e25-b6e2-4a6b-b930-4b18d49fcd23",
    subject: "New quote request from the EASE website",  // email subject line
    fromName: "EASE website",                            // sender name on the email
  },
};
