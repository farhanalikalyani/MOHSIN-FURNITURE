/**
 * MOHSIN FURNITURE: business details
 * ---------------------------------------------------------------
 * This is the only file to edit when the real details arrive.
 * Leave a field as '' until it is confirmed. Empty fields are shown
 * on the site as "to be added" and are left out of structured data.
 */
export interface SocialLink {
  label: string
  url: string
}

export interface Business {
  name: string
  tagline: string
  experience: string
  experienceYears: string
  phone: string
  whatsapp: string
  email: string
  address: string
  city: string
  country: string
  workingHours: string
  mapEmbedUrl: string
  mapLink: string
  siteUrl: string
  social: SocialLink[]
  enquiry: { endpoint: string; extraFields: Record<string, string>; acceptsAttachments: boolean }
  showPlaceholderNotices: boolean
}

export const business: Business = {
  // Confirmed
  name: 'Mohsin Furniture',
  tagline: 'Crafted with Precision. Built to Inspire.',
  experience: '15+ Years',
  experienceYears: '15+',

  // TODO: to be supplied by the business
  phone: '', // shown as written, with country code
  whatsapp: '', // digits only, with country code and no "+" or spaces
  email: '',
  address: '', // street address
  city: '',
  country: '', // two-letter code, used in structured data
  workingHours: '',
  mapEmbedUrl: '', // Google Maps > Share > Embed a map > the src="..." link
  mapLink: '', // Google Maps > Share > Copy link

  // Final domain, e.g. "https://www.example.com" (no trailing slash).
  // Needed for canonical links, the sitemap and social previews.
  siteUrl: '',

  // Leave url as '' to show the name as a placeholder.
  social: [
    { label: 'Instagram', url: '' },
    { label: 'Facebook', url: '' },
  ],

  enquiry: {
    // Any form service or API that accepts a POST and answers 2xx.
    // While empty, enquiries go through WhatsApp instead.
    endpoint: '',
    // Extra values some services ask for, such as { access_key: '...' } for
    // Web3Forms. These are visible to visitors, so never put a private key here.
    extraFields: {},
    // Turn on only if the endpoint accepts multipart file uploads.
    acceptsAttachments: false,
  },

  // Labels stock photography and sample content. Set to false only when
  // every photo, project and contact detail on the site is genuine.
  showPlaceholderNotices: true,
}
