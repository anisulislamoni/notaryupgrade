/** All copy, fees, lists and links. Facts come from the current notarybd.com pages. */
const site = 'https://notarybd.com/'

export const links = {
  register: site + 'RegistrationProcess.aspx',
  login: site + 'Sign-in.aspx',
  verify: site + 'DocumentVerification.aspx',
  signature: site + 'DigitalSigProcess.aspx',
  fees: site + 'price-schedule.aspx',
  faq: site + 'FAQ.aspx',
  sample: site + 'ServiceDetails.aspx?arg=44',
  recognition: site + 'about.aspx?arg=32',
  usa: 'https://onlinenotaryusa.com/',
  email: 'mailto:support@notarybd.com',
  whatsapp: 'https://wa.me/8801898364700',
}

export const nav = [
  { label: 'Fees', href: '#fees' },
  { label: 'How it works', href: '#how' },
  { label: 'Documents', href: '#documents' },
  { label: 'Verify', href: '#verify' },
  { label: 'Questions', href: '#questions' },
]

/** Fee by page count, from the current price schedule. */
export const fees = [
  { from: 1, to: 5, bd: 600, usd: 35 },
  { from: 6, to: 10, bd: 1200, usd: 50 },
  { from: 11, to: 25, bd: 2200, usd: 75 },
  { from: 26, to: 50, bd: 3300, usd: 100 },
  { from: 51, to: 75, bd: 5500, usd: 150 },
  { from: 76, to: 100, bd: 7500, usd: 200 },
]

/** `label` is the short name on the switch under the sample. */
export const samples = [
  { value: 'Birth certificate', label: 'Birth' },
  { value: 'Marriage certificate', label: 'Marriage' },
  { value: 'Academic certificate', label: 'Academic' },
  { value: 'Passport copy', label: 'Passport' },
  { value: 'Bank statement', label: 'Bank' },
]

export const steps = [
  { title: 'Prove who you are and upload', text: 'Register with your NID or passport, a photo, your mobile number and email. Then upload the document as a PDF or JPEG.' },
  { title: 'Meet the notary on video', text: 'You join a live two-way video session with a notary public appointed by the Bangladesh Government.' },
  { title: 'Receive it by email', text: 'The notary adds an electronic seal and a digital signature. The finished document arrives in your inbox and your account.' },
]

export const needs = [
  'A desktop or laptop computer with Google Chrome',
  'A camera, a microphone and a steady connection of about 15 Mbps',
  'Your NID card, or your passport if you live abroad',
  'A colour printer, if you need a paper copy',
]

/** `also`: other words people type for the same document. */
export const accepted: { name: string; also?: string }[] = [
  { name: 'Birth certificate' },
  { name: 'Death certificate' },
  { name: 'National ID card (NID)', also: 'voter card identity' },
  { name: 'Passport', also: 'attestation police clearance' },
  { name: 'Marriage certificate and Nikahnama', also: 'kabin nikah nama' },
  { name: 'Divorce documents', also: 'talaq' },
  { name: 'Unmarried certificate', also: 'single status' },
  { name: 'Academic certificates and transcripts', also: 'ssc hsc degree mark sheet marksheet university school education diploma' },
  { name: 'Employment documents', also: 'experience appointment letter job' },
  { name: 'Bank certificate and statement' },
  { name: 'Trade licence and business documents', also: 'license company incorporation memorandum export import invoice' },
  { name: 'TIN and VAT certificate', also: 'tax' },
  { name: 'Registered property documents', also: 'kabla khatian land deed' },
  { name: 'Utility bills', also: 'gas electric wasa phone internet' },
  { name: 'Driving licence', also: 'license' },
  { name: 'Vehicle documents', also: 'car registration fitness tax token' },
  { name: 'Insurance documents' },
  { name: 'Investment documents' },
  { name: 'Membership certificate', also: 'chamber of commerce club' },
  { name: 'Nationality or citizenship certificate', also: 'citizen' },
  { name: 'Succession certificate', also: 'heirship inheritance warish' },
  { name: 'Family certificate' },
  { name: 'Guardianship certificate' },
  { name: 'Character certificate' },
  { name: 'Police clearance certificate', also: 'pcc' },
  { name: 'Medical documents', also: 'hospital' },
  { name: 'General Diary (GD)', also: 'police report' },
  { name: 'Hajj and Umrah documents' },
  { name: 'Visa copy, for Bangladeshis abroad' },
  { name: 'Money remittance copy, for Bangladeshis abroad' },
  { name: 'Passport arrival and departure record, for Bangladeshis abroad', also: 'travel stamp' },
]

export const refused: { name: string; also?: string }[] = [
  { name: 'Will', also: 'testament' },
  { name: 'Power of attorney', also: 'poa' },
  { name: 'Deed of gift', also: 'heba' },
  { name: 'Partnership agreement' },
  { name: 'Contracts and other agreements', also: 'rental rent' },
  { name: 'Passport application form' },
  { name: 'Unregistered Baynanama or Kabala', also: 'bainanama biananama khabla property land' },
  { name: 'Foreign documents', also: 'usa uk canada us' },
  { name: 'Declarations' },
]

export const services = [
  { title: 'Certified translation', text: 'Bengali to English, by a government-certified translator. From ৳500 a page in Bangladesh or $50 abroad.', href: site + 'ServiceDetails.aspx?arg=39' },
  { title: 'Passport attestation for police clearance', text: 'The attested passport copy you upload with your online application.', href: site + 'ServiceDetails.aspx?arg=40' },
  { title: 'Notarizing for Apostille', text: 'Get documents notarized before you upload them to your MyGov dashboard.', href: site + 'ServiceDetails.aspx?arg=43' },
  { title: 'Affidavits', text: 'Name or date of birth corrections, sponsorship, unmarried status. Ask us about availability and the current fee.', href: site + 'ServiceDetails.aspx?arg=42' },
  { title: 'Foreign and U.S. documents', text: 'Our sister platform in Dallas, OnlineNotaryUSA.com, notarizes these online.', href: links.usa },
]

export const accreditors = [
  { src: '/images/a2i.webp', alt: 'a2i', w: 248, h: 260 },
  { src: '/images/doict.webp', alt: 'Department of ICT', w: 165, h: 260 },
  { src: '/images/cca.webp', alt: 'Controller of Certifying Authorities', w: 216, h: 108 },
  { src: '/images/dsa.webp', alt: 'Digital Security Agency', w: 400, h: 181 },
]

export const questions = [
  { q: 'Is online notarization legal in Bangladesh?', a: 'Yes. Electronic records, electronic signatures and digital signatures are recognised under the Information and Communication Technology Act, 2006. Our notaries are appointed by the Bangladesh Government.' },
  { q: 'Do I pay if the notarization doesn’t go through?', a: 'No. We charge only for successful notarizations. If a document can’t be processed, the session ends at no cost to you. The full fee applies only if someone deliberately disrupts a notary’s session.' },
  { q: 'Can someone in Bangladesh order for me while I’m abroad?', a: 'No. If you live abroad, you must register, complete your profile and place the order yourself, from where you live. Using a third party or a different location can lead to an allegation of identity fraud. A parent or legal guardian can order for a minor.' },
  { q: 'How does an embassy check my document?', a: 'Every notarized document has a unique ID and a QR code. The officer scans the code or enters the ID on our verification page to see the record and the notary’s details.' },
  { q: 'Can I print it in black and white?', a: 'No. Notarized documents must be printed in colour.' },
]

export const offices = [
  { city: 'Dhaka', lines: ['4 Mohakhali C/A, 3rd floor', 'Opposite Bhan Bhaban', 'Dhaka 1212'] },
  { city: 'Chattogram', lines: ['51/D Amirbag', 'Mehedibag Road', 'Chattogram 4000'] },
  { city: 'Dallas', lines: ['539 W. Commerce St #5015', 'Dallas, TX 75208', 'USA'] },
]

export const footerLinks = [
  {
    title: 'Notarybd',
    links: [
      { label: 'About us', href: site + 'about.aspx?arg=3' },
      { label: 'Recognition', href: links.recognition },
      { label: 'Press', href: site + 'press.aspx?page=1&pp=9' },
      { label: 'Blog', href: site + 'Blog.aspx?page=1&pp=9' },
      { label: 'eBooks', href: site + 'ebooks.aspx' },
      { label: 'Career', href: site + 'Career.aspx' },
      { label: 'Become an enlisted notary', href: site + 'Becomeanotarypublic.aspx?arg=0' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Service delivery', href: site + 'servicedeliverypolicy.aspx' },
      { label: 'Terms of service', href: site + 'TermCondition.aspx' },
      { label: 'Privacy', href: site + 'PrivacyPolicy.aspx' },
      { label: 'Refunds', href: site + 'RefundPolicy.aspx' },
    ],
  },
  {
    title: 'Follow us',
    links: [
      { label: 'Facebook', href: 'https://www.facebook.com/notarybdservices' },
      { label: 'YouTube', href: 'https://www.youtube.com/@notarybd' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/notarybd/about/' },
      { label: 'X', href: 'https://twitter.com/notarybd' },
    ],
  },
]
