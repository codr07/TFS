const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME_PATHS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const browserPath = CHROME_PATHS.find((p) => fs.existsSync(p));
if (!browserPath) {
  console.error('Could not find Chrome or Edge executable to render share images.');
  process.exit(1);
}

const rootDir = path.resolve(__dirname, '..');
const heroImgBase64 = fs.readFileSync(path.join(rootDir, 'public', 'images', 'Hero.png')).toString('base64');
const logoImgBase64 = fs.readFileSync(path.join(rootDir, 'public', 'images', 'logo_t.png')).toString('base64');

const outShareDir = path.join(rootDir, 'public', 'images', 'share');
const outSquareDir = path.join(rootDir, 'public', 'images', 'share', 'square');
if (!fs.existsSync(outShareDir)) fs.mkdirSync(outShareDir, { recursive: true });
if (!fs.existsSync(outSquareDir)) fs.mkdirSync(outSquareDir, { recursive: true });

const PAGES = [
  {
    file: 'share/home-share.jpg',
    route: 'thefretboardsociety.netlify.app',
    title: 'The Fretboard Society',
    subtitle: 'Acoustic Guitar, Fingerstyle & Ukulele Mastery',
    description: '1-on-1 weekly sessions bridging mechanical precision, fretboard harmony, and repertoire across Kolkata and online.',
    specs: ['1-on-1 Weekly', 'Guitar & Ukulele', 'Kolkata & Online'],
    accent: '#d4af37',
  },
  {
    file: 'share/about-share.jpg',
    route: 'thefretboardsociety.netlify.app/about',
    title: 'About The Academy',
    subtitle: 'Where Technique Meets Musical Theory',
    description: 'Founded by Sankha Saha to turn mechanical practice into expressive playing through structured ear training and harmony.',
    specs: ['Personal Mentorship', 'Theory First', 'All Skill Levels'],
    accent: '#ebd082',
  },
  {
    file: 'share/classes-share.jpg',
    route: 'thefretboardsociety.netlify.app/classes',
    title: 'Classes & Learning Modes',
    subtitle: 'Home Visit, Home Tuition & Online',
    description: 'Choose the format that fits your week: in-person Home Visit, Kolkata Studio Home Tuition, or live HD Online 1-on-1 lessons.',
    specs: ['Home Visit', 'Home Tuition', 'Live Online HD'],
    accent: '#5dd37a',
  },
  {
    file: 'share/curriculum-share.jpg',
    route: 'thefretboardsociety.netlify.app/curriculum',
    title: 'The TFS Curriculum',
    subtitle: 'Basic to Masterclass Pathways',
    description: 'Complete structured roadmaps for Acoustic Guitar, Standard Ukulele, Dotara Ukulele, plus Songwriting & Composing add-ons.',
    specs: ['Acoustic Guitar', 'Standard Ukulele', 'Dotara Ukulele'],
    accent: '#d4af37',
  },
  {
    file: 'share/schedule-share.jpg',
    route: 'thefretboardsociety.netlify.app/schedule',
    title: 'Weekend Class Schedule',
    subtitle: 'Friday, Saturday & Sunday Windows',
    description: 'Dedicated weekend slots built for school students and working professionals with flexible 1-on-1 slot booking.',
    specs: ['Fri 8–11 PM', 'Sat 10 AM–11 PM', 'Sun 10 AM–1 PM'],
    accent: '#ebd082',
  },
  {
    file: 'share/fees-share.jpg',
    route: 'thefretboardsociety.netlify.app/fees',
    title: 'Transparent Fee Structure',
    subtitle: 'Monthly Tuition & Add-On Modules',
    description: 'Clear monthly pricing for Online, Home Tuition, and Home Visit tracks, with optional Songwriting and Composing modules.',
    specs: ['Online ₹900/mo', 'Tuition ₹1,300/mo', 'Home Visit ₹1,500/mo'],
    accent: '#5dd37a',
  },
  {
    file: 'share/faq-share.jpg',
    route: 'thefretboardsociety.netlify.app/faq',
    title: 'Frequently Asked Questions',
    subtitle: 'Instruments, Age, Practice & Plans',
    description: 'Everything you need to know before your first lesson—choosing a guitar or ukulele, practice routine, and rescheduling.',
    specs: ['Beginner Friendly', 'Instrument Guide', 'Clear Policies'],
    accent: '#d4af37',
  },
  {
    file: 'share/contact-share.jpg',
    route: 'thefretboardsociety.netlify.app/contact',
    title: 'Contact & Inquiries',
    subtitle: 'Kolkata Studio & Direct Support',
    description: 'Reach The Fretboard Society by phone, WhatsApp, or email to book a trial session or discuss your learning path.',
    specs: ['Kolkata Studio', 'WhatsApp Support', 'Trial Sessions'],
    accent: '#ebd082',
  },
  {
    file: 'admission-share.jpg',
    route: 'thefretboardsociety.netlify.app/admissionform',
    title: 'Student Admission Form',
    subtitle: 'Official Academy Enrollment',
    description: 'Select your instrument track, tuition format, and weekend slot with instant UPI fee verification and digital registration.',
    specs: ['Instant Enrollment', 'UPI Verification', 'Digital ID Issued'],
    accent: '#d4af37',
  },
  {
    file: 'fee-share.jpg',
    route: 'thefretboardsociety.netlify.app/feepayment',
    title: 'Monthly Fee Payment',
    subtitle: 'Verified Tuition & Digital Receipt',
    description: 'Pay your monthly tuition securely via UPI with pre-filled plan details, instant reference tracking, and receipt download.',
    specs: ['Secure UPI', 'Instant Receipt', 'Portal Synced'],
    accent: '#5dd37a',
  },
  {
    file: 'share/student-portal-share.jpg',
    route: 'thefretboardsociety.netlify.app/tfs-students',
    title: 'Student Corner Portal',
    subtitle: 'Schedule, Progress, ID Card & AI Tutor',
    description: 'Track module progress, view your Sunday batch slot, download your Digital Student ID Card, and ask the AI Music Tutor.',
    specs: ['Progress Tracker', 'Digital ID Card', 'AI Music Tutor'],
    accent: '#ebd082',
  },
  {
    file: 'share/admin-share.jpg',
    route: 'thefretboardsociety.netlify.app/tfscontrol',
    title: 'TFS Control Center',
    subtitle: 'Academy Roster & Fee Verification',
    description: 'Centralized workspace for student accounts, admission approvals, fee verification, and two-way spreadsheet sync.',
    specs: ['Student Roster', 'Fee Verification', 'Sheet Sync'],
    accent: '#d4af37',
  },
  {
    file: 'share/terms-share.jpg',
    route: 'thefretboardsociety.netlify.app/terms',
    title: 'Terms & Conditions',
    subtitle: 'Enrollment, Attendance & Conduct',
    description: 'Clear guidelines on monthly tuition billing, Sunday batch attendance, rescheduling windows, and academy membership.',
    specs: ['Fair Billing', 'Reschedule Rules', 'Academy Policy'],
    accent: '#ebd082',
  },
  {
    file: 'share/privacy-share.jpg',
    route: 'thefretboardsociety.netlify.app/privacypolicy',
    title: 'Privacy Policy',
    subtitle: 'Student Data Security & Transparency',
    description: 'How The Fretboard Society protects student profiles, payment references, and contact details with strict access controls.',
    specs: ['Encrypted Storage', 'Zero Spam', 'Student Privacy'],
    accent: '#5dd37a',
  },
];

function buildHtml(page) {
  const specsHtml = page.specs
    .map(
      (s) =>
        `<span style="display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;background:rgba(11,14,20,0.92);border:1px solid rgba(212,175,55,0.42);color:#ebd082;font-size:15px;font-weight:600;letter-spacing:0.01em;">
          <span style="width:7px;height:7px;border-radius:50%;background:${page.accent};display:inline-block;"></span>
          ${s}
        </span>`
    )
    .join('');

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #050608;
    font-family: 'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif;
    color: #ffffff;
  }
  .canvas {
    position: relative;
    width: 1200px;
    height: 630px;
    background-image: url('data:image/png;base64,${heroImgBase64}');
    background-size: cover;
    background-position: left center;
    overflow: hidden;
  }
  .scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(96deg, rgba(5,6,8,0.18) 0%, rgba(5,6,8,0.52) 34%, rgba(5,6,8,0.92) 56%, rgba(5,6,8,0.98) 100%),
      linear-gradient(180deg, rgba(5,6,8,0.45) 0%, rgba(5,6,8,0.1) 40%, rgba(5,6,8,0.75) 100%);
  }
  .frame {
    position: absolute;
    inset: 22px;
    border-radius: 22px;
    border: 1px solid rgba(212, 175, 55, 0.32);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.04);
    pointer-events: none;
  }
  .content {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 46px 56px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 8px 16px 8px 10px;
    border-radius: 999px;
    background: rgba(5, 6, 8, 0.8);
    border: 1px solid rgba(212, 175, 55, 0.38);
    backdrop-filter: blur(8px);
  }
  .brand-pill img {
    width: 34px;
    height: 34px;
    object-fit: contain;
  }
  .brand-pill span {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #ebd082;
  }
  .route-pill {
    padding: 8px 16px;
    border-radius: 999px;
    background: rgba(7, 20, 17, 0.92);
    border: 1px solid rgba(93, 211, 122, 0.35);
    color: #5dd37a;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  .main-block {
    margin-left: auto;
    width: 660px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .accent-bar {
    width: 64px;
    height: 4px;
    border-radius: 999px;
    background: linear-gradient(90deg, #ebd082, ${page.accent});
  }
  h1 {
    font-size: 52px;
    line-height: 1.06;
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #ffffff;
    text-shadow: 0 8px 28px rgba(0, 0, 0, 0.7);
  }
  h2 {
    font-size: 24px;
    line-height: 1.25;
    font-weight: 600;
    color: #ebd082;
    letter-spacing: -0.01em;
  }
  p {
    font-size: 19px;
    line-height: 1.52;
    color: rgba(255, 255, 255, 0.84);
    max-width: 620px;
  }
  .bottom-row {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="scrim"></div>
    <div class="frame"></div>
    <div class="content">
      <div class="top-row">
        <div class="brand-pill">
          <img src="data:image/png;base64,${logoImgBase64}" alt="TFS" />
          <span>THE FRETBOARD SOCIETY</span>
        </div>
        <div class="route-pill">${page.route}</div>
      </div>
      <div class="main-block">
        <div class="accent-bar"></div>
        <h1>${page.title}</h1>
        <h2>${page.subtitle}</h2>
        <p>${page.description}</p>
      </div>
      <div class="bottom-row">
        ${specsHtml}
      </div>
    </div>
  </div>
</body>
</html>`;
}

function buildSquareHtml(page) {
  const specsHtml = page.specs
    .slice(0, 2)
    .map(
      (s) =>
        `<span style="display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;background:rgba(11,14,20,0.94);border:1px solid rgba(212,175,55,0.45);color:#ebd082;font-size:13px;font-weight:600;">
          <span style="width:6px;height:6px;border-radius:50%;background:${page.accent};display:inline-block;"></span>
          ${s}
        </span>`
    )
    .join('');

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 800px;
    height: 800px;
    overflow: hidden;
    background: #050608;
    font-family: 'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif;
    color: #ffffff;
  }
  .canvas {
    position: relative;
    width: 800px;
    height: 800px;
    background-image: url('data:image/png;base64,${heroImgBase64}');
    background-size: cover;
    background-position: 22% top;
    overflow: hidden;
  }
  .scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, rgba(5,6,8,0.35) 0%, rgba(5,6,8,0.18) 28%, rgba(5,6,8,0.82) 56%, rgba(5,6,8,0.98) 78%, #050608 100%);
  }
  .frame {
    position: absolute;
    inset: 18px;
    border-radius: 20px;
    border: 1px solid rgba(212, 175, 55, 0.35);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.04);
    pointer-events: none;
  }
  .content {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 36px 40px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 7px 14px 7px 9px;
    border-radius: 999px;
    background: rgba(5, 6, 8, 0.85);
    border: 1px solid rgba(212, 175, 55, 0.4);
  }
  .brand-pill img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
  .brand-pill span {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.13em;
    color: #ebd082;
  }
  .route-pill {
    padding: 7px 13px;
    border-radius: 999px;
    background: rgba(7, 20, 17, 0.92);
    border: 1px solid rgba(93, 211, 122, 0.35);
    color: #5dd37a;
    font-size: 11px;
    font-weight: 600;
    max-width: 290px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bottom-block {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .accent-bar {
    width: 56px;
    height: 4px;
    border-radius: 999px;
    background: linear-gradient(90deg, #ebd082, ${page.accent});
  }
  h1 {
    font-size: 44px;
    line-height: 1.06;
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #ffffff;
    text-shadow: 0 6px 24px rgba(0, 0, 0, 0.75);
  }
  h2 {
    font-size: 21px;
    line-height: 1.25;
    font-weight: 600;
    color: #ebd082;
  }
  p {
    font-size: 16px;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.84);
  }
  .specs-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 4px;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="scrim"></div>
    <div class="frame"></div>
    <div class="content">
      <div class="top-row">
        <div class="brand-pill">
          <img src="data:image/png;base64,${logoImgBase64}" alt="TFS" />
          <span>THE FRETBOARD SOCIETY</span>
        </div>
        <div class="route-pill">${page.route}</div>
      </div>
      <div class="bottom-block">
        <div class="accent-bar"></div>
        <h1>${page.title}</h1>
        <h2>${page.subtitle}</h2>
        <p>${page.description}</p>
        <div class="specs-row">
          ${specsHtml}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

const tempHtmlPath = path.join(rootDir, 'scripts', '.tmp-share.html');
const tempPngPath = path.join(rootDir, 'scripts', '.tmp-share.png');

const saveJpegFromHtml = (html, width, height, outPath) => {
  fs.writeFileSync(tempHtmlPath, html, 'utf8');
  const fileUrl = `file:///${tempHtmlPath.replace(/\\/g, '/')}`;

  execFileSync(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      `--screenshot=${tempPngPath}`,
      fileUrl,
    ],
    { stdio: 'ignore' }
  );

  const psCmd = `Add-Type -AssemblyName System.Drawing; $img = [System.Drawing.Image]::FromFile('${tempPngPath.replace(/'/g, "''")}'); $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }; $ep = New-Object System.Drawing.Imaging.EncoderParameters(1); $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 86L); $img.Save('${outPath.replace(/'/g, "''")}', $enc, $ep); $img.Dispose();`;
  execFileSync('powershell', ['-NoProfile', '-Command', psCmd], { stdio: 'ignore' });
};

try {
  for (const page of PAGES) {
    const outPath = path.join(rootDir, 'public', 'images', page.file);
    const outDir = path.dirname(outPath);
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    saveJpegFromHtml(buildHtml(page), 1200, 630, outPath);

    const sqName = path.basename(page.file).replace('.jpg', '-sq.jpg');
    const sqPath = path.join(outSquareDir, sqName);
    saveJpegFromHtml(buildSquareHtml(page), 800, 800, sqPath);

    console.log(`Generated ${page.file} + share/square/${sqName}`);
  }
} finally {
  if (fs.existsSync(tempHtmlPath)) fs.unlinkSync(tempHtmlPath);
  if (fs.existsSync(tempPngPath)) fs.unlinkSync(tempPngPath);
}

console.log(`Done! Generated ${PAGES.length} share images.`);
