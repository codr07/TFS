const fs = require('fs');

// Read the BUILT dist/index.html so we keep the correct hashed bundle references
// (e.g. /assets/index-XXXX.js and /assets/index-XXXX.css).
const template = fs.readFileSync('dist/index.html', 'utf8');

function generateHtml(options) {
  let content = template;
  const squareUrl = options.squareImage || options.image;
  content = content.replace(/<title>[\s\S]*?<\/title>/, `<title>${options.title}</title>`);
  content = content.replace(/<meta name="description" content="[\s\S]*?" \/>/, `<meta name="description" content="${options.description}" />`);
  if (options.keywords) {
    content = content.replace(/<meta name="keywords" content="[\s\S]*?" \/>/, `<meta name="keywords" content="${options.keywords}" />`);
  }
  content = content.replace(/<link rel="canonical" href="[\s\S]*?" \/>/, `<link rel="canonical" href="${options.url}" />`);
  content = content.replace(/<meta property="og:title" content="[\s\S]*?" \/>/, `<meta property="og:title" content="${options.title}" />`);
  content = content.replace(/<meta property="og:description" content="[\s\S]*?" \/>/, `<meta property="og:description" content="${options.description}" />`);
  content = content.replace(/<meta property="og:url" content="[\s\S]*?" \/>/, `<meta property="og:url" content="${options.url}" />`);
  content = content.replace(/https:\/\/thefretboardsociety\.netlify\.app\/images\/share\/square\/home-share-sq\.jpg\?v=3/g, squareUrl);
  content = content.replace(/https:\/\/thefretboardsociety\.netlify\.app\/images\/share\/home-share\.jpg\?v=3/g, options.image);
  content = content.replace(/<meta property="og:image:alt" content="[\s\S]*?" \/>/, `<meta property="og:image:alt" content="${options.title}" />`);
  content = content.replace(/<meta name="twitter:title" content="[\s\S]*?" \/>/, `<meta name="twitter:title" content="${options.title}" />`);
  content = content.replace(/<meta name="twitter:description" content="[\s\S]*?" \/>/, `<meta name="twitter:description" content="${options.description}" />`);
  content = content.replace(/<meta name="twitter:url" content="[\s\S]*?" \/>/, `<meta name="twitter:url" content="${options.url}" />`);
  return content;
}

const pages = [
  {
    dir: 'dist/about',
    title: 'About TFS | The Fretboard Society',
    description: 'Discover the story, philosophy, and pedagogy of The Fretboard Society. Bridging mechanical technique and deep musical theory.',
    keywords: 'about fretboard society, guitar instructor kolkata, sankha saha guitar, music philosophy',
    url: 'https://thefretboardsociety.netlify.app/about',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/about-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/about-share.jpg?v=3'
  },
  {
    dir: 'dist/classes',
    title: 'Our Classes | Acoustic Guitar & Ukulele Modules | TFS',
    description: 'Explore tailored class pathways: Beginner Chords, Fingerstyle, Intermediate, Advanced extensions, and Dotara Ukulele modules.',
    keywords: 'guitar classes kolkata, fingerstyle guitar lessons, home visit guitar, online ukulele classes',
    url: 'https://thefretboardsociety.netlify.app/classes',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/classes-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/classes-share.jpg?v=3'
  },
  {
    dir: 'dist/curriculum',
    title: 'Comprehensive Curriculum | The Fretboard Society',
    description: 'Review the modular learning map for Acoustic Guitar, Standard Ukulele, and Dotara Ukulele from foundational chords to masterclass fingerstyle.',
    keywords: 'guitar curriculum, ukulele syllabus, dotara ukulele, fretboard harmony, songwriting module',
    url: 'https://thefretboardsociety.netlify.app/curriculum',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/curriculum-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/curriculum-share.jpg?v=3'
  },
  {
    dir: 'dist/schedule',
    title: 'Class Schedule & Slot Booking | The Fretboard Society',
    description: 'View active class windows and book your personalized session for Home Visit, Home Tuition, or Online Tuition across Friday, Saturday, and Sunday.',
    keywords: 'weekend guitar classes, guitar slot booking, sunday music batch, kolkata guitar schedule',
    url: 'https://thefretboardsociety.netlify.app/schedule',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/schedule-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/schedule-share.jpg?v=3'
  },
  {
    dir: 'dist/fees',
    title: 'Fee Structure & Plans | The Fretboard Society',
    description: 'Transparent pricing for Home Visit, Home Tuition, and Online guitar and ukulele training. Includes Songwriting and Composing add-ons.',
    keywords: 'guitar class fees kolkata, ukulele tuition fees, home visit guitar fee, online guitar tuition',
    url: 'https://thefretboardsociety.netlify.app/fees',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/fees-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/fees-share.jpg?v=3'
  },
  {
    dir: 'dist/faq',
    title: 'Frequently Asked Questions | The Fretboard Society',
    description: 'Find clear answers regarding instruments, age eligibility, practice commitments, online options, and acoustic guitar training at TFS.',
    keywords: 'guitar lessons faq, beginner guitar questions, ukulele learning faq, age for guitar',
    url: 'https://thefretboardsociety.netlify.app/faq',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/faq-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/faq-share.jpg?v=3'
  },
  {
    dir: 'dist/contact',
    title: 'Contact Us | The Fretboard Society',
    description: 'Get in touch with The Fretboard Society. Connect via phone, WhatsApp, email, or visit our central Kolkata location for inquiries.',
    keywords: 'contact the fretboard society, guitar teacher kolkata, music academy contact, book guitar trial',
    url: 'https://thefretboardsociety.netlify.app/contact',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/contact-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/contact-share.jpg?v=3'
  },
  {
    dir: 'dist/admissionform',
    title: 'Student Admission Form | The Fretboard Society',
    description: 'Official digital admission form for new students enrolling into acoustic guitar or ukulele programs at The Fretboard Society.',
    keywords: 'guitar admission form, enroll music class, TFS student registration',
    url: 'https://thefretboardsociety.netlify.app/admissionform',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/admission-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/admission-share.jpg?v=3'
  },
  {
    dir: 'dist/feepayment',
    title: 'Monthly Fee Payment | The Fretboard Society',
    description: 'Secure student portal for monthly tuition fee payments with instant UPI verification and digital receipt generation.',
    keywords: 'pay guitar fee, TFS monthly fee, student tuition upi payment',
    url: 'https://thefretboardsociety.netlify.app/feepayment',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/fee-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/fee-share.jpg?v=3'
  },
  {
    dir: 'dist/terms',
    title: 'Terms & Conditions | The Fretboard Society',
    description: 'Comprehensive policies, enrollment rules, attendance guidelines, and code of conduct for The Fretboard Society.',
    keywords: 'terms and conditions, enrollment policy, attendance rules, TFS academy terms',
    url: 'https://thefretboardsociety.netlify.app/terms',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/terms-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/terms-share.jpg?v=3'
  },
  {
    dir: 'dist/privacypolicy',
    title: 'Privacy Policy | The Fretboard Society',
    description: 'Our commitment to data protection, transparency, and secure handling of student information.',
    keywords: 'privacy policy, student data security, data protection TFS',
    url: 'https://thefretboardsociety.netlify.app/privacypolicy',
    squareImage: 'https://thefretboardsociety.netlify.app/images/share/square/privacy-share-sq.jpg?v=3',
    image: 'https://thefretboardsociety.netlify.app/images/share/privacy-share.jpg?v=3'
  }
];

for (const p of pages) {
  if (!fs.existsSync(p.dir)) fs.mkdirSync(p.dir, { recursive: true });
  fs.writeFileSync(`${p.dir}/index.html`, generateHtml(p));
  console.log(`Generated pre-rendered meta in ${p.dir}/index.html`);
}
