import type { AddOn, CurriculumItem, FeePlan, ScheduleItem } from '../lib/tfsData';

export interface SyllabusLevel {
  levelCode: string;
  tier: 'Basic' | 'Technique' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  techniques: string[];
  theoryFocus: string;
  milestone: string;
}

export interface InstrumentPathway {
  id: 'guitar' | 'ukulele_standard' | 'ukulele_dotara';
  label: string;
  formatNote: string;
  tuning: string;
  levels: SyllabusLevel[];
}

export const SITE_INSTRUMENT_PATHWAYS: InstrumentPathway[] = [
  {
    id: 'guitar',
    label: 'Guitar',
    formatNote: 'Online ₹900/mo · Home Tuition ₹1,300/mo · Home Visit ₹1,500/mo',
    tuning: 'Standard E-A-D-G-B-E (Acoustic)',
    levels: [
      {
        levelCode: 'Level 01',
        tier: 'Basic',
        title: 'Foundations, Open Chords & Rhythm',
        summary: 'Establish tension-free left-hand posture, clean fretting, and steady right-hand groove.',
        techniques: [
          'Ergonomic fretting hand geometry & pick grip',
          'Open major, minor, and dominant 7th chord families',
          '4/4 & 3/4 strumming subdivisions with metronome',
          'Zero-hesitation chord transitions & muted percussive strums',
        ],
        theoryFocus: 'Musical alphabet, fret-to-note mapping, and basic rhythm notation',
        milestone: 'Perform 5 full acoustic songs cleanly with steady tempo and dynamics.',
      },
      {
        levelCode: 'Level 02',
        tier: 'Technique',
        title: 'Fingerstyle & Right-Hand Independence',
        summary: 'Unlock polyphonic acoustic playing with thumb-and-finger control.',
        techniques: [
          'P-I-M-A right-hand finger allocation & rest/free strokes',
          'Travis picking & alternating bassline independence',
          'Arpeggio fluidity across string skips',
          'Hammer-ons, pull-offs, slides, and subtle palm muting',
        ],
        theoryFocus: 'Triad inversions, chord-tone targeting, and rhythmic syncopation',
        milestone: 'Arrange and perform fingerstyle accompaniments with simultaneous bass & melody.',
      },
      {
        levelCode: 'Level 03',
        tier: 'Intermediate',
        title: 'CAGED Neck Mapping & Hybrid Playing',
        summary: 'Connect chords and scales seamlessly across every fret position.',
        techniques: [
          'Full CAGED chord & arpeggio visualization',
          'Movable E-shape and A-shape barre chord fluency',
          'Blending flatpicking/strumming with fingerstyle motifs',
          'Major, natural minor, and pentatonic scale phrasing',
        ],
        theoryFocus: 'Diatonic harmony, Nashville number system, and interval ear training',
        milestone: 'Transpose songs into any key on the spot and improvise melodic fills.',
      },
      {
        levelCode: 'Level 04',
        tier: 'Advanced',
        title: 'Extended Harmony, Reharmonization & Soloing',
        summary: 'Master jazz/neo-acoustic chord colors, modal phrasing, and solo arrangement.',
        techniques: [
          'Maj7, m7, add9, sus, and altered chord voicings',
          'Chord-melody arrangement for solo acoustic guitar',
          'Modal interchange, secondary dominants, and voice leading',
          'Dynamic phrasing, harmonics, and percussive acoustic techniques',
        ],
        theoryFocus: 'Modes of the major scale, tritone substitutions, and functional harmony',
        milestone: 'Compose or reharmonize a complete solo instrumental arrangement.',
      },
    ],
  },
  {
    id: 'ukulele_standard',
    label: 'Ukulele (Standard)',
    formatNote: 'Online ₹900/mo · Home Tuition ₹1,300/mo · Home Visit ₹1,500/mo',
    tuning: 'Standard Re-Entrant G-C-E-A',
    levels: [
      {
        levelCode: 'Level 01',
        tier: 'Basic',
        title: '4-String Foundations & Island/Pop Strums',
        summary: 'Build effortless chord shapes, clean wrist motion, and bright rhythmic accompaniment.',
        techniques: [
          'Balanced instrument hold without neck drop',
          'Essential open chords (C, G, Am, F, D, Em, G7)',
          'Island strum, calypso groove, and chucking/muted percussive hits',
          'Vocal-and-ukulele coordination & tempo stability',
        ],
        theoryFocus: 'Re-entrant G-C-E-A tuning logic and I-V-vi-IV progressions',
        milestone: 'Play and accompany 5 contemporary songs with rhythmic chucking.',
      },
      {
        levelCode: 'Level 02',
        tier: 'Technique',
        title: 'Ukulele Fingerstyle & Campanella Picking',
        summary: 'Use the re-entrant high-G string for harp-like cascading melodies.',
        techniques: [
          '4-finger picking patterns & thumb-melody balance',
          'Campanella technique (letting notes ring across adjacent strings)',
          'Clean arpeggios, slurs, and melodic phrasing',
          'Dynamic thumb sweeps & expressive vibrato',
        ],
        theoryFocus: 'C major & A minor scale positions and interval leaps on 4 strings',
        milestone: 'Perform a 2-minute solo fingerstyle piece using campanella ringing.',
      },
      {
        levelCode: 'Level 03',
        tier: 'Intermediate',
        title: 'Movable Voicings & Chord-Melody Integration',
        summary: 'Break out of the first three frets into full-neck accompaniment.',
        techniques: [
          'Movable barre shapes up to the 12th fret',
          'Combining strummed chords with single-note melody lines',
          'Syncopated funk, reggae skank, and ballad grooves',
          'Reading standard ukulele tabs and lead sheets fluently',
        ],
        theoryFocus: 'Circle of fifths, transposition, and diatonic 7th chords',
        milestone: 'Play a full chord-melody solo arrangement across the upper frets.',
      },
      {
        levelCode: 'Level 04',
        tier: 'Advanced',
        title: 'Jazz Voicings, Extensions & Solo Mastery',
        summary: 'Command rich harmonic textures and concert-ready solo arrangements.',
        techniques: [
          '6th, maj7, m9, and diminished passing voicings',
          'Walking basslines simulated on re-entrant tuning',
          'Artificial harmonics, rasgueado, and tremolo picking',
          'Reharmonizing melodies with close-position voicings',
        ],
        theoryFocus: 'Voice leading, modal soloing, and harmonic substitution',
        milestone: 'Arrange an original or standard tune as a standalone concert solo.',
      },
    ],
  },
  {
    id: 'ukulele_dotara',
    label: 'Ukulele (Dotara Style)',
    formatNote: 'Bengaluru Home Tuition Exclusive ₹1,500/mo',
    tuning: 'Dotara-Inspired Open Folk Tuning & Drone Voicing',
    levels: [
      {
        levelCode: 'Level 01',
        tier: 'Basic',
        title: 'Folk Rhythm, Open Drones & Dotara Strums',
        summary: 'Capture the earthy resonance and hypnotic pulse of traditional Bengali & Baul folk.',
        techniques: [
          'Dotara-style plectrum/finger strike angles for resonant attack',
          'Open drone string anchoring while fretting melodies',
          'Authentic Kaharwa (4/4) and Dadra (6/8) folk strum patterns',
          'Clean open-position folk accompaniment & tempo lock',
        ],
        theoryFocus: 'Thaat & pentatonic folk scales (Bhupali, Khamaj, Bilawal)',
        milestone: 'Accompany classic Baul & Bengali folk melodies with steady drone pulse.',
      },
      {
        levelCode: 'Level 02',
        tier: 'Intermediate',
        title: 'Melody-Drone Interplay & Folk Ornamentation',
        summary: 'Weave vocal-like bends and rhythmic accents into every phrase.',
        techniques: [
          'Meend (micro-tonal string bends) and Kan (grace-note ornaments)',
          'Alternating melody plucks against continuous rhythmic drone strikes',
          'Syncopated Jhumur and Bhatiali rhythmic variations',
          'Dynamic palm-damping for percussive folk groove',
        ],
        theoryFocus: 'Swar-to-fret mapping (Sa-Re-Ga-Ma-Pa-Dha-Ni) & taal phrasing',
        milestone: 'Perform an ornamented folk instrumental mixing melody and rhythmic strums.',
      },
      {
        levelCode: 'Level 03',
        tier: 'Advanced',
        title: 'Advanced Dotara Tabs, Taal Cycles & Fusion',
        summary: 'Master intricate tab reading, rapid ornamentations, and contemporary folk-fusion.',
        techniques: [
          'Complex Dotara-style tablature reading & rapid motif execution',
          'Cross-string trill patterns and double-stop folk harmonies',
          'Odd-meter folk grooves & acoustic fusion arrangements',
          'Improvising modal interludes between song verses',
        ],
        theoryFocus: 'Raga-inspired phrasing on fretboard & folk-fusion harmonic layering',
        milestone: 'Execute an original or traditional folk-fusion arrangement from tab & ear.',
      },
    ],
  },
];

export interface AddOnDetail {
  id: string;
  name: string;
  tag: string;
  amount: number;
  billingPeriod: string;
  summary: string;
  modules: string[];
  deliverable: string;
}

export const SITE_ADDON_DETAILS: AddOnDetail[] = [
  {
    id: 'addon-song-writing',
    name: 'Song Writing',
    tag: 'Lyric Craft & Song Architecture',
    amount: 500,
    billingPeriod: 'month',
    summary: 'Turn personal ideas and chord progressions into complete, singable songs with strong emotional phrasing.',
    modules: [
      'Verse, pre-chorus, chorus, and bridge structural pacing',
      'Prosody: aligning lyric syllables and stress to rhythmic grooves',
      'Functional chord progressions, tension chords, and hook writing',
      'Vocal melody phrasing over acoustic strumming and fingerstyle',
    ],
    deliverable: 'Complete 1 original song with finalized lyrics, chord chart, and accompaniment groove.',
  },
  {
    id: 'addon-music-composing',
    name: 'Music Composing',
    tag: 'Harmony, Motifs & Arrangement',
    amount: 500,
    billingPeriod: 'month',
    summary: 'Develop original riffs, instrumental themes, and rich multi-section arrangements directly on the fretboard.',
    modules: [
      'Motif and riff development using interval shapes and dynamics',
      'Modal interchange, secondary dominants, and reharmonization',
      'Counter-melody layering and acoustic bassline movement',
      'Structuring intros, thematic transitions, and solo sections',
    ],
    deliverable: 'Compose and perform an original multi-section instrumental piece.',
  },
];

export interface PracticeCycleStage {
  step: string;
  title: string;
  focus: string;
  detail: string;
  cadence: string;
}

export const SITE_PRACTICE_CYCLE: PracticeCycleStage[] = [
  {
    step: '01',
    title: 'Learn',
    focus: 'Guided 1-on-1 Demonstration',
    detail: 'Each concept is introduced in person or live online with exact left-hand posture, picking mechanics, and listening cues.',
    cadence: 'Weekly 1-on-1 Lesson',
  },
  {
    step: '02',
    title: 'Understand',
    focus: 'Interval & Harmonic Logic',
    detail: 'Break down the intervals, chord formula, and rhythmic subdivision behind what you play so nothing relies on blind memorization.',
    cadence: 'Theory on the Fretboard',
  },
  {
    step: '03',
    title: 'Practise',
    focus: 'Targeted Daily Routines',
    detail: 'Follow a focused 20-minute metronome routine engineered to build clean tone, muscle memory, and zero-hesitation transitions.',
    cadence: '20 Mins / Day',
  },
  {
    step: '04',
    title: 'Play',
    focus: 'Musical Repertoire Application',
    detail: 'Apply the technique inside complete songs, rhythmic grooves, and dynamic performance phrasing.',
    cadence: 'Song & Groove Integration',
  },
  {
    step: '05',
    title: 'Create',
    focus: 'Improvisation & Composition',
    detail: 'Reharmonize progressions, improvise melodic fills, and write original riffs or songs using the mastered concept.',
    cadence: 'Personal Musical Voice',
  },
];

export const SITE_CURRICULUM_ITEMS: CurriculumItem[] = [
  {
    id: 'curr-guitar-beginner',
    title: 'Beginner (Chords)',
    description: 'Build foundational chords, clean transitions, rhythm control and confident song accompaniment.',
    category: 'foundation',
    instrument: 'guitar',
    icon_name: 'target',
    sort_order: 1,
    active: true,
  },
  {
    id: 'curr-guitar-fingerstyle',
    title: 'Fingerstyle',
    description: 'Develop thumb-and-finger independence, picking patterns, coordination and musical expression.',
    category: 'technique',
    instrument: 'guitar',
    icon_name: 'guitar',
    sort_order: 2,
    active: true,
  },
  {
    id: 'curr-guitar-intermediate',
    title: 'Intermediate — Chords & Fingerstyle',
    description: 'Combine the beginner chord pathway and fingerstyle pathway into fluent musical playing.',
    category: 'core',
    instrument: 'guitar',
    icon_name: 'music',
    sort_order: 3,
    active: true,
  },
  {
    id: 'curr-guitar-advanced',
    title: 'Advanced (Advance Chords)',
    description: 'Master advanced chord shapes, extensions, reharmonization and harmonic control.',
    category: 'advanced',
    instrument: 'guitar',
    icon_name: 'book',
    sort_order: 4,
    active: true,
  },
  {
    id: 'curr-ukulele-std-beginner',
    title: 'Beginner (Chords)',
    description: 'Build foundational chords, clean transitions, rhythm control and confident song accompaniment.',
    category: 'foundation',
    instrument: 'ukulele_standard',
    icon_name: 'target',
    sort_order: 5,
    active: true,
  },
  {
    id: 'curr-ukulele-std-fingerstyle',
    title: 'Fingerstyle',
    description: 'Develop thumb-and-finger independence, picking patterns, coordination and expressive accompaniment.',
    category: 'technique',
    instrument: 'ukulele_standard',
    icon_name: 'guitar',
    sort_order: 6,
    active: true,
  },
  {
    id: 'curr-ukulele-std-intermediate',
    title: 'Intermediate — Chords & Fingerstyle',
    description: 'Combine the beginner chord pathway and fingerstyle pathway into fluent Standard Ukulele playing.',
    category: 'core',
    instrument: 'ukulele_standard',
    icon_name: 'music',
    sort_order: 7,
    active: true,
  },
  {
    id: 'curr-ukulele-std-advanced',
    title: 'Advanced (Advance Chords)',
    description: 'Master advanced chord shapes, extensions and harmonic control on Standard Ukulele.',
    category: 'advanced',
    instrument: 'ukulele_standard',
    icon_name: 'book',
    sort_order: 8,
    active: true,
  },
  {
    id: 'curr-ukulele-dotara-beginner',
    title: 'Beginner (Strumming)',
    description: 'Master traditional Dotara-style strumming, rhythm patterns and song accompaniment.',
    category: 'foundation',
    instrument: 'ukulele_dotara',
    icon_name: 'music',
    sort_order: 9,
    active: true,
  },
  {
    id: 'curr-ukulele-dotara-advanced',
    title: 'Advanced (Tabs)',
    description: 'Develop advanced Dotara fingerpicking, tab reading and traditional technique.',
    category: 'advanced',
    instrument: 'ukulele_dotara',
    icon_name: 'target',
    sort_order: 10,
    active: true,
  },
];

export const SITE_FEE_PLANS: FeePlan[] = [
  {
    id: 'plan-home-visit',
    name: 'Home Visit',
    amount: 1500,
    description: 'Personalized one-to-one guitar or Standard Ukulele instruction at your location in Bengaluru.',
    billing_period: 'month',
    category: 'In-Person',
    instrument: 'Guitar / Ukulele (Standard)',
    sort_order: 1,
    active: true,
  },
  {
    id: 'plan-home-tuition',
    name: 'Home Tuition',
    amount: 1300,
    description: 'One-to-one guitar or Standard Ukulele instruction at the designated TFS learning studio.',
    billing_period: 'month',
    category: 'Studio',
    instrument: 'Guitar / Ukulele (Standard)',
    sort_order: 2,
    active: true,
  },
  {
    id: 'plan-online-tuition',
    name: 'Online Tuition',
    amount: 900,
    description: 'Structured live one-to-one guitar or Standard Ukulele lessons online from anywhere.',
    billing_period: 'month',
    category: 'Online',
    instrument: 'Guitar / Ukulele (Standard)',
    sort_order: 3,
    active: true,
  },
  {
    id: 'plan-dotara-home-tuition',
    name: 'Ukulele (Dotara) Home Tuition',
    amount: 1500,
    description: 'Specialized Dotara Ukulele instruction. Home Tuition only; online classes are not available.',
    billing_period: 'month',
    category: 'Specialty',
    instrument: 'Ukulele (Dotara)',
    sort_order: 4,
    active: true,
  },
];

export const SITE_ADD_ONS: AddOn[] = [
  {
    id: 'addon-song-writing',
    name: 'Song Writing',
    description: 'Learn lyric craft, chord progression logic, melody phrasing, and complete song structuring.',
    amount: 500,
    billing_period: 'month',
    sort_order: 1,
    active: true,
  },
  {
    id: 'addon-music-composing',
    name: 'Music Composing',
    description: 'Harmony arrangement, riff building, modal coloration, and original composition mentoring.',
    amount: 500,
    billing_period: 'month',
    sort_order: 2,
    active: true,
  },
];

export const SITE_SCHEDULE_ITEMS: ScheduleItem[] = [
  {
    id: 'sched-fri-eve',
    title: 'Friday Evening Window',
    description: 'Core lessons, fretboard theory, and one-to-one sessions.',
    day_label: 'Friday',
    time_label: '8:00 PM – 11:00 PM',
    format: 'Home Tuition / Online',
    sort_order: 1,
    active: true,
  },
  {
    id: 'sched-sat-morn',
    title: 'Saturday Morning Window',
    description: 'Structured weekend sessions for chords, rhythm, and technique.',
    day_label: 'Saturday',
    time_label: '10:00 AM – 1:00 PM',
    format: 'Home Visit / Studio / Online',
    sort_order: 2,
    active: true,
  },
  {
    id: 'sched-sat-eve',
    title: 'Saturday Evening Window',
    description: 'Evening learning sessions, fingerstyle, and repertoire work.',
    day_label: 'Saturday',
    time_label: '7:00 PM – 11:00 PM',
    format: 'Home Tuition / Online',
    sort_order: 3,
    active: true,
  },
  {
    id: 'sched-sun-morn',
    title: 'Sunday Morning Window',
    description: 'Weekend practice, technique evaluation, and personalized 1-on-1.',
    day_label: 'Sunday',
    time_label: '10:00 AM – 1:00 PM',
    format: 'Home Visit / Studio / Online',
    sort_order: 4,
    active: true,
  },
  {
    id: 'sched-sun-eve',
    title: 'Sunday Evening Window',
    description: 'Evening learning sessions, songwriting, and harmonic mastery.',
    day_label: 'Sunday',
    time_label: '7:00 PM – 11:00 PM',
    format: 'Home Tuition / Online',
    sort_order: 5,
    active: true,
  },
];

export interface SiteFaqItem {
  q: string;
  a: string;
  category: 'Getting Started' | 'Curriculum' | 'Logistics';
}

export const SITE_FAQS: SiteFaqItem[] = [
  {
    q: 'Do I need previous guitar experience?',
    a: 'No. TFS accepts complete beginners as well as intermediate and advanced players. Every student starts with a tailored assessment.',
    category: 'Getting Started',
  },
  {
    q: 'Do you teach children?',
    a: 'Classes can be discussed based on the student’s age, interest, and learning readiness so the pacing stays enjoyable and productive.',
    category: 'Getting Started',
  },
  {
    q: 'Can complete beginners join?',
    a: 'Absolutely. We specialize in building strong, ergonomic foundations from day one so you never develop limiting habits.',
    category: 'Getting Started',
  },
  {
    q: 'Do you teach acoustic guitar?',
    a: 'Yes. The TFS curriculum is centred around acoustic guitar and includes chords, scales, theory, fingerstyle, finger-picking, and songwriting.',
    category: 'Curriculum',
  },
  {
    q: 'Do you teach Ukulele?',
    a: 'Yes. We offer dedicated training for both Standard Ukulele (chords & fingerstyle) and Dotara-style Ukulele.',
    category: 'Curriculum',
  },
  {
    q: 'Do I need to know music theory?',
    a: 'No. Music theory is taught progressively and practically on the fretboard as part of the curriculum.',
    category: 'Curriculum',
  },
  {
    q: 'Can I learn songs that I like?',
    a: 'Yes. Song learning is woven directly into the process—using songs you love to reinforce rhythm, harmony, and technique.',
    category: 'Curriculum',
  },
  {
    q: 'Are online classes available?',
    a: 'Yes. Live one-to-one online classes are available for Guitar and Standard Ukulele. Dotara Ukulele is taught in-person only.',
    category: 'Logistics',
  },
  {
    q: 'Are in-person classes available outside Bengaluru?',
    a: 'Currently, in-person Home Visit and Home Tuition classes are intended for students based in Bengaluru.',
    category: 'Logistics',
  },
  {
    q: 'Can I take one-on-one lessons?',
    a: 'Yes. One-on-one sessions are available in Home Visit, Home Tuition, and Online formats.',
    category: 'Logistics',
  },
  {
    q: 'How do I enrol?',
    a: 'You can apply directly online through our Admission Form, or reach out via WhatsApp, phone, or email to discuss available slots.',
    category: 'Logistics',
  },
];

export const SITE_DISCOUNTS: Array<{
  name: string;
  coupon_code: string;
  discount_type: 'percentage' | 'amount';
  discount_value: number;
  valid_until?: string;
  active: boolean;
}> = [];
