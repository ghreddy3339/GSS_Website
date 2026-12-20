export const IMAGES = {
  heroDawn: '/images/hero_gurukula_dawn_1796147890004.jpg',
  introCourtyard: '/images/intro_gurukula_courtyard_1796147879881.jpg',
  archeryKalari: '/images/gurukula_archery_kalari_1796147886763.jpg',
  yogaMeditation: '/images/gurukula_yoga_meditation_1796147922940.jpg',
  classicalArts: '/images/gurukula_classical_arts_1796147883637.jpg',
  equestrianField: '/images/gurukula_equestrian_field_1796147924009.jpg',
} as const;

export type NavRoute =
  | '/'
  | '/about'
  | '/philosophy'
  | '/activities'
  | '/experience'
  | '/gallery'
  | '/admissions'
  | '/contact';

export interface NavItem {
  label: string;
  route: NavRoute;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Our Philosophy', route: '/philosophy' },
  { label: 'Activities', route: '/activities' },
  { label: 'GSS Experience', route: '/experience' },
  { label: 'Gallery', route: '/gallery' },
  { label: 'Admissions', route: '/admissions' },
  { label: 'Contact', route: '/contact' },
];

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
  iconName: 'shield' | 'compass' | 'flame' | 'feather';
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Physical Excellence',
    description:
      'Yoga, martial arts, sports and physical coordination cultivated with strength, balance, and daily discipline.',
    iconName: 'shield',
  },
  {
    index: '02',
    title: 'Intellectual Development',
    description:
      'Vedic Mathematics, memory techniques, creativity and analytical thinking that sharpen clarity of mind.',
    iconName: 'compass',
  },
  {
    index: '03',
    title: 'Cultural & Spiritual Growth',
    description:
      'Indian heritage, traditional values, meditation and self-discipline that anchor children in timeless wisdom.',
    iconName: 'flame',
  },
  {
    index: '04',
    title: 'Life Skills & Creativity',
    description:
      'Communication, teamwork, artistic expression and practical abilities that prepare young minds for life.',
    iconName: 'feather',
  },
];

export type ActivityCategory =
  | 'All'
  | 'Physical Excellence'
  | 'Intellectual Development'
  | 'Cultural & Performing Arts'
  | 'Inner Development'
  | 'Traditional Skills'
  | 'Sports & Recreation';

export type PlateArtworkId =
  | 'kalari'
  | 'karate'
  | 'badminton'
  | 'table-tennis'
  | 'snooker'
  | 'chess'
  | 'cricket'
  | 'skating'
  | 'kuchipudi'
  | 'music'
  | 'vedic-math'
  | 'memory'
  | 'siddha';

export interface ActivityCategoryStyle {
  numeral: string;
  tagline: string;
  surfaceBg: string;
  accentRule: string;
  kickerColor: string;
}

export const ACTIVITY_CATEGORY_META: Record<
  Exclude<ActivityCategory, 'All'>,
  ActivityCategoryStyle
> = {
  'Traditional Skills': {
    numeral: 'I',
    tagline: 'Timeless martial poise & horsemanship',
    surfaceBg: 'bg-[#F7F1E7]',
    accentRule: 'bg-[#795640]',
    kickerColor: 'text-[#795640]',
  },
  'Inner Development': {
    numeral: 'II',
    tagline: 'Breath, stillness & contemplative clarity',
    surfaceBg: 'bg-[#EFE6D7]',
    accentRule: 'bg-[#B08A55]',
    kickerColor: 'text-[#6A4C2E]',
  },
  'Cultural & Performing Arts': {
    numeral: 'III',
    tagline: 'Classical rhythm, mudra & melody',
    surfaceBg: 'bg-[#F5EDE1]',
    accentRule: 'bg-[#8C5B3E]',
    kickerColor: 'text-[#7A4A30]',
  },
  'Intellectual Development': {
    numeral: 'IV',
    tagline: 'Vedic acuity, recall & strategic thought',
    surfaceBg: 'bg-[#F2E9DB]',
    accentRule: 'bg-[#4A3025]',
    kickerColor: 'text-[#4A3025]',
  },
  'Physical Excellence': {
    numeral: 'V',
    tagline: 'Agility, coordination & kinetic balance',
    surfaceBg: 'bg-[#F6EFE5]',
    accentRule: 'bg-[#6E4D3B]',
    kickerColor: 'text-[#6E4D3B]',
  },
  'Sports & Recreation': {
    numeral: 'VI',
    tagline: 'Precision, reflexes & spirited teamwork',
    surfaceBg: 'bg-[#F4ECE0]',
    accentRule: 'bg-[#8E6A43]',
    kickerColor: 'text-[#755333]',
  },
};

export interface ActivityItem {
  id: string;
  title: string;
  category: Exclude<ActivityCategory, 'All'>;
  shortDescription: string;
  detailedDescription: string;
  focusAreas: string[];
  image?: string;
  imageAlt?: string;
  plateId?: PlateArtworkId;
  plateTone?: 'parchment' | 'walnut';
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'All',
  'Traditional Skills',
  'Inner Development',
  'Cultural & Performing Arts',
  'Intellectual Development',
  'Physical Excellence',
  'Sports & Recreation',
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'dhanur-vidya',
    title: 'Dhanur Vidya / Archery',
    category: 'Traditional Skills',
    shortDescription:
      'Ancient archery training cultivating unwavering focus, steady breath, posture, and precision.',
    detailedDescription:
      'Rooted in classical Bharatiya martial traditions, Dhanur Vidya teaches far more than hitting a mark. Children learn breath steadiness, stillness of gaze, shoulder alignment, and calm mental presence under guidance.',
    focusAreas: ['Single-pointed concentration', 'Posture & breath control', 'Patience & aim'],
    image: IMAGES.archeryKalari,
    imageAlt: 'Gurukula students practicing traditional Dhanur Vidya archery with bamboo bows',
    featuredSpan: 'wide',
  },
  {
    id: 'horse-riding',
    title: 'Horse Riding',
    category: 'Traditional Skills',
    shortDescription:
      'Equestrian discipline fostering courage, balance, empathy, and confident poise outdoors.',
    detailedDescription:
      'Guided equestrian sessions introduce students to horsemanship, core balance, and gentle non-verbal communication. Working alongside horses builds fearlessness tempered with kindness and respect.',
    focusAreas: ['Courage & self-assurance', 'Core balance & rhythm', 'Empathy & responsibility'],
    image: IMAGES.equestrianField,
    imageAlt: 'Young student riding a horse along a sunlit Gurukulam avenue',
    featuredSpan: 'standard',
  },
  {
    id: 'yoga-meditation',
    title: 'Yoga & Meditation',
    category: 'Inner Development',
    shortDescription:
      'Structured asana, pranayama, and quiet dhyana practices nurturing flexibility and inward calm.',
    detailedDescription:
      'Each day begins grounded in mindful movement and breath awareness. Age-appropriate yogic postures and seated stillness help young learners build vitality alongside emotional equanimity.',
    focusAreas: ['Flexibility & vitality', 'Breath regulation', 'Inward stillness'],
    image: IMAGES.yogaMeditation,
    imageAlt: 'Children practicing morning yoga and seated meditation on woven grass mats',
    featuredSpan: 'wide',
  },
  {
    id: 'kalari-payattu',
    title: 'Kalari Payattu',
    category: 'Traditional Skills',
    shortDescription:
      'India’s timeless martial art uniting agility, bodily intelligence, and respectful discipline.',
    detailedDescription:
      'Practised with reverence and precision, Kalari Payattu develops extraordinary footwork, flexibility, reflexes, and spatial awareness while instilling deep humility and self-control.',
    focusAreas: ['Agility & reflexes', 'Dynamic balance', 'Respectful martial etiquette'],
    plateId: 'kalari',
    plateTone: 'walnut',
    featuredSpan: 'standard',
  },
  {
    id: 'karate',
    title: 'Karate',
    category: 'Physical Excellence',
    shortDescription:
      'Structured martial discipline building self-defence awareness, coordination, and perseverance.',
    detailedDescription:
      'Through foundational forms, stances, and structured drills, Karate strengthens physical coordination, self-restraint, situational awareness, and quiet confidence.',
    focusAreas: ['Coordination & stamina', 'Self-restraint', 'Goal-oriented perseverance'],
    plateId: 'karate',
    plateTone: 'parchment',
    featuredSpan: 'standard',
  },
  {
    id: 'bharatanatyam',
    title: 'Bharatanatyam',
    category: 'Cultural & Performing Arts',
    shortDescription:
      'Timeless temple dance discipline cultivating geometric alignment, mudra vocabulary, and devotion.',
    detailedDescription:
      'Bharatanatyam harmonizes body geometry, tala, and emotional expression. Young learners build stamina, stage poise, and an intimate appreciation for classical Indian aesthetics.',
    focusAreas: ['Postural alignment', 'Mudra & rhythm mastery', 'Artistic poise'],
    image: IMAGES.classicalArts,
    imageAlt: 'Young learners practicing classical Bharatanatyam dance mudras beside a brass lamp',
    featuredSpan: 'wide',
  },
  {
    id: 'kuchipudi',
    title: 'Kuchipudi',
    category: 'Cultural & Performing Arts',
    shortDescription:
      'Graceful classical dance-drama uniting expressive storytelling, rhythm, and sculptural poise.',
    detailedDescription:
      'Through expressive abhinaya, crisp footwork, and classical narratives, Kuchipudi nurtures cultural pride, rhythmic precision, and joyous artistic expression.',
    focusAreas: ['Rhythmic grace', 'Expressive storytelling', 'Cultural rootedness'],
    plateId: 'kuchipudi',
    plateTone: 'parchment',
    featuredSpan: 'standard',
  },
  {
    id: 'musical-instruments',
    title: 'Musical Instruments',
    category: 'Cultural & Performing Arts',
    shortDescription:
      'Hands-on exploration of traditional melody and percussion, awakening listening and rhythmic sensitivity.',
    detailedDescription:
      'Guided musical practice trains attentive listening, finger dexterity, and rhythmic harmony—offering children a soulful medium for creative discipline and joy.',
    focusAreas: ['Attentive listening', 'Rhythmic coordination', 'Creative discipline'],
    plateId: 'music',
    plateTone: 'walnut',
    featuredSpan: 'standard',
  },
  {
    id: 'vedic-mathematics',
    title: 'Vedic Mathematics',
    category: 'Intellectual Development',
    shortDescription:
      'Ancient Bharatiya sutras making numerical thinking intuitive, agile, joyful, and deeply logical.',
    detailedDescription:
      'Vedic Mathematics replaces mechanical calculation with elegant mental patterns. Children discover multiple pathways to solve problems swiftly, sparking genuine confidence in mathematics.',
    focusAreas: ['Mental calculation agility', 'Pattern fluency', 'Mathematical confidence'],
    image: IMAGES.introCourtyard,
    imageAlt: 'Children seated in a sunlit Gurukulam veranda learning traditional wisdom and mathematics',
    featuredSpan: 'wide',
  },
  {
    id: 'memory-techniques',
    title: 'Memory Techniques',
    category: 'Intellectual Development',
    shortDescription:
      'Structured recall methods rooted in visualization, association, and attentive listening.',
    detailedDescription:
      'Drawing from traditional Indian mnemonic disciplines, children practice visualization, structured retention, and mindful listening skills that support lifelong learning.',
    focusAreas: ['Visual recall', 'Structured retention', 'Sustained attention'],
    plateId: 'memory',
    plateTone: 'parchment',
    featuredSpan: 'standard',
  },
  {
    id: 'chess',
    title: 'Chess',
    category: 'Intellectual Development',
    shortDescription:
      'Inspired by ancient Chaturanga, strengthening logical foresight, pattern memory, and calm decision-making.',
    detailedDescription:
      'Descending from India’s ancient game of Chaturanga, Chess cultivates analytical patience, consequence evaluation, and disciplined concentration across every stage of the game.',
    focusAreas: ['Analytical foresight', 'Pattern recognition', 'Calm decision-making'],
    plateId: 'chess',
    plateTone: 'walnut',
    featuredSpan: 'standard',
  },
  {
    id: 'siddha-samadhi',
    title: 'Siddha Samadhi',
    category: 'Inner Development',
    shortDescription:
      'Gentle contemplative discipline guiding children toward breath awareness, clarity, and inner steadiness.',
    detailedDescription:
      'Through quiet seated contemplation and restorative awareness, Siddha Samadhi nurtures emotional balance, self-observation, and peaceful resilience amidst modern distractions.',
    focusAreas: ['Inner steadiness', 'Emotional clarity', 'Restorative mindfulness'],
    plateId: 'siddha',
    plateTone: 'walnut',
    featuredSpan: 'standard',
  },
  {
    id: 'skating',
    title: 'Skating',
    category: 'Physical Excellence',
    shortDescription:
      'Dynamic movement training that elevates equilibrium, rhythm, and fearless physical mastery.',
    detailedDescription:
      'Skating teaches children to find stability in motion. Progressive drills build ankle strength, kinetic rhythm, fall-recovery confidence, and fluid momentum.',
    focusAreas: ['Dynamic equilibrium', 'Lower-body strength', 'Kinetic confidence'],
    plateId: 'skating',
    plateTone: 'walnut',
    featuredSpan: 'standard',
  },
  {
    id: 'badminton',
    title: 'Badminton',
    category: 'Sports & Recreation',
    shortDescription:
      'Fast-paced racquet play refining footwork, hand-eye precision, and spirited sportsmanship.',
    detailedDescription:
      'Badminton sharpens visual tracking, lateral speed, and strategic placement while encouraging healthy camaraderie and graceful competition on court.',
    focusAreas: ['Hand-eye coordination', 'Swift footwork', 'Sportsmanship'],
    plateId: 'badminton',
    plateTone: 'parchment',
    featuredSpan: 'standard',
  },
  {
    id: 'table-tennis',
    title: 'Table Tennis',
    category: 'Sports & Recreation',
    shortDescription:
      'High-speed reflex training enhancing mental alertness, wrist dexterity, and quick judgement.',
    detailedDescription:
      'Table Tennis trains rapid anticipation and micro-motor control. Students learn to read spin, respond within fractions of a second, and stay composed during intense rallies.',
    focusAreas: ['Split-second reflexes', 'Tactical anticipation', 'Fine motor dexterity'],
    plateId: 'table-tennis',
    plateTone: 'walnut',
    featuredSpan: 'standard',
  },
  {
    id: 'snooker',
    title: 'Snooker',
    category: 'Sports & Recreation',
    shortDescription:
      'A discipline of geometry, patience, steady hands, and composed strategic calculation.',
    detailedDescription:
      'Snooker invites children into quiet precision—evaluating angles, controlling cue force, planning several shots ahead, and maintaining composure at the table.',
    focusAreas: ['Spatial geometry', 'Fine hand steadiness', 'Patience & foresight'],
    plateId: 'snooker',
    plateTone: 'parchment',
    featuredSpan: 'standard',
  },
  {
    id: 'cricket',
    title: 'Cricket',
    category: 'Sports & Recreation',
    shortDescription:
      'Outdoor team sport cultivating athletic endurance, collective strategy, and shared leadership.',
    detailedDescription:
      'On the open field, Cricket brings children together in teamwork, communication, resilience, and shared responsibility—celebrating effort and integrity over individual display.',
    focusAreas: ['Teamwork & communication', 'Field endurance', 'Collective leadership'],
    plateId: 'cricket',
    plateTone: 'parchment',
    featuredSpan: 'standard',
  },
];

export interface WhyChooseItem {
  number: string;
  heading: string;
  subtitle: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    heading: 'Beyond Screen Time',
    subtitle: 'Presence in the real world',
    description:
      'Encourage meaningful, active and hands-on experiences—replacing passive digital habits with sunlight, movement, craft, and attentive human connection.',
  },
  {
    number: '02',
    heading: 'Beyond Academic Learning',
    subtitle: 'Clarity, curiosity & capability',
    description:
      'Develop independent thinking and practical abilities that complement formal schooling with real-world judgement, creative curiosity, and self-reliance.',
  },
  {
    number: '03',
    heading: 'Beyond Physical Fitness',
    subtitle: 'Strength governed by stillness',
    description:
      'Balance physical strength with inner discipline—uniting athletic dexterity and martial poise with breath awareness, patience, and self-mastery.',
  },
  {
    number: '04',
    heading: 'Beyond Individual Achievement',
    subtitle: 'Character in community',
    description:
      'Build teamwork, respect and responsibility through shared routines, reverence for teachers, and genuine care for peers and surroundings.',
  },
];

export interface LifeMoment {
  figure: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const LIFE_MOMENTS: LifeMoment[] = [
  {
    figure: 'Fig. 01',
    category: 'Traditional Learning',
    title: 'Morning Veranda Discourses',
    caption: 'Interactive learning under carved timber colonnades with acharyas and peers.',
    image: IMAGES.introCourtyard,
    alt: 'Children learning attentively in an open-air traditional Gurukulam veranda',
    spanClass: 'lg:col-span-7',
  },
  {
    figure: 'Fig. 02',
    category: 'Yoga & Meditation',
    title: 'Dawn Stillness & Pranayama',
    caption: 'Beginning each day in collective silence, breath awareness, and mindful posture.',
    image: IMAGES.yogaMeditation,
    alt: 'Students practicing synchronized morning yoga and meditation in a stone courtyard',
    spanClass: 'lg:col-span-5',
  },
  {
    figure: 'Fig. 03',
    category: 'Group Activities',
    title: 'Discipline on the Courtyard',
    caption: 'Practicing Dhanur Vidya and focused stillness beneath the shade of ancient banyan trees.',
    image: IMAGES.heroDawn,
    alt: 'Gurukula students participating in group archery and seated meditation beneath a banyan tree',
    spanClass: 'lg:col-span-5',
  },
  {
    figure: 'Fig. 04',
    category: 'Cultural Performances',
    title: 'Classical Rhythm & Grace',
    caption: 'Exploring Bharatanatyam, Kuchipudi, and classical percussion beside the brass lamp.',
    image: IMAGES.classicalArts,
    alt: 'Students practicing classical Indian dance and musical instruments in a wooden hall',
    spanClass: 'lg:col-span-7',
  },
  {
    figure: 'Fig. 05',
    category: 'Sports & Recreation',
    title: 'Equestrian Poise & Outdoor Vitality',
    caption: 'Developing fearlessness, athletic rhythm, and joy across open natural grounds.',
    image: IMAGES.equestrianField,
    alt: 'Young student practicing horse riding on a tree-lined Gurukulam avenue',
    spanClass: 'lg:col-span-6',
  },
  {
    figure: 'Fig. 06',
    category: 'Community Experiences',
    title: 'Shared Effort & Reverence',
    caption: 'Growing together in mutual encouragement, guided by elders and timeless values.',
    image: IMAGES.archeryKalari,
    alt: 'Group of students practicing archery together on red-earth Gurukulam grounds',
    spanClass: 'lg:col-span-6',
  },
];

export interface ExperienceMilestone {
  step: string;
  phase: string;
  title: string;
  summary: string;
  takeaway: string;
  image: string;
  alt: string;
}

export const EXPERIENCE_TIMELINE: ExperienceMilestone[] = [
  {
    step: '01',
    phase: 'Dawn Stillness',
    title: 'Awakening With Breath & Silence',
    summary:
      'Mornings open in serene unison—seated meditation, Surya Namaskar, and Siddha Samadhi practices grounding young minds before the day unfolds.',
    takeaway: 'Inward Calm & Focus',
    image: IMAGES.yogaMeditation,
    alt: 'Students seated in rows practicing dawn meditation on woven grass mats',
  },
  {
    step: '02',
    phase: 'Living Inquiry',
    title: 'Veranda Dialogues & Vedic Intellect',
    summary:
      'Under sunlit carved pillars, acharyas guide children through Vedic Mathematics, memory craft, and open conversation rooted in Bharatiya wisdom.',
    takeaway: 'Clarity & Curiosity',
    image: IMAGES.introCourtyard,
    alt: 'Children seated cross-legged listening attentively to an acharya in a traditional veranda',
  },
  {
    step: '03',
    phase: 'Martial Poise',
    title: 'Dhanur Vidya & Bodily Discipline',
    summary:
      'Out on the red-earth training grounds, archery, Kalari Payattu, and Karate unite steady breath with agile, respectful physical dexterity.',
    takeaway: 'Poise & Self-Mastery',
    image: IMAGES.archeryKalari,
    alt: 'Students practicing traditional bamboo bow archery on sunlit grounds',
  },
  {
    step: '04',
    phase: 'Open Grounds',
    title: 'Equestrian Courage & Outdoor Sports',
    summary:
      'Horse riding, cricket, badminton, skating, and strategy games invite children into healthy exertion, fearlessness, and genuine sportsmanship.',
    takeaway: 'Vitality & Resilience',
    image: IMAGES.equestrianField,
    alt: 'Young student riding a horse at golden hour along a Gurukulam meadow',
  },
  {
    step: '05',
    phase: 'Classical Expression',
    title: 'Rhythm, Mudra & Musical Harmony',
    summary:
      'Beside the glowing brass deepam, Bharatanatyam, Kuchipudi, and traditional instruments awaken aesthetic grace and cultural pride.',
    takeaway: 'Grace & Heritage',
    image: IMAGES.classicalArts,
    alt: 'Young learners practicing classical Indian dance mudras beside tabla and brass lamp',
  },
  {
    step: '06',
    phase: 'Shared Fellowship',
    title: 'Community Beneath the Banyan',
    summary:
      'Through collective routines, shared meals, and twilight reflection, children discover gratitude, teamwork, and responsibility toward one another.',
    takeaway: 'Character & Belonging',
    image: IMAGES.heroDawn,
    alt: 'Gurukula students gathered beneath an ancient banyan tree in golden morning light',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Activities'
  | 'Sports'
  | 'Cultural Events'
  | 'Learning'
  | 'Group Moments';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Activities',
  'Sports',
  'Cultural Events',
  'Learning',
  'Group Moments',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Banyan Courtyard Assembly',
    category: 'Group Moments',
    caption:
      'Morning light across sandstone arches as students gather for Dhanur Vidya and quiet dhyana.',
    image: IMAGES.heroDawn,
    alt: 'Cinematic morning view of Gurukula students practicing archery and meditation beneath a banyan tree',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Dhanur Vidya — The Way of the Bow',
    category: 'Activities',
    caption:
      'Steadiness of breath, clear sight, and calm focus on the sunlit red-earth training ground.',
    image: IMAGES.archeryKalari,
    alt: 'Students practicing bamboo bow archery outdoors at the Gurukulam',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-3',
    title: 'Acharya–Shishya Dialogue',
    category: 'Learning',
    caption:
      'Seated on woven reed mats, children explore Vedic Mathematics, memory craft, and open inquiry.',
    image: IMAGES.introCourtyard,
    alt: 'Children seated on woven mats learning from an acharya in a wooden-pillared veranda',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Equestrian Poise at Golden Hour',
    category: 'Sports',
    caption:
      'Confidence, rhythm, and gentle mastery developed through guided horse riding sessions.',
    image: IMAGES.equestrianField,
    alt: 'Student riding a horse along a sunlit Gurukulam avenue',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-5',
    title: 'Natya & Tala Study',
    category: 'Cultural Events',
    caption:
      'Classical Bharatanatyam mudras, Kuchipudi rhythm, tabla, and bamboo flute beside the brass deepam.',
    image: IMAGES.classicalArts,
    alt: 'Young dancers practicing classical Bharatanatyam mudras beside tabla and oil lamp',
    aspectClass: 'aspect-[5/4]',
  },
  {
    id: 'gal-6',
    title: 'Sunrise Dhyana in the Mandapam',
    category: 'Group Moments',
    caption:
      'Harmonious morning yoga and seated meditation framed by ancient stone pillars and jasmine.',
    image: IMAGES.yogaMeditation,
    alt: 'Students seated in rows practicing dawn meditation on natural mats',
    aspectClass: 'aspect-[16/11]',
  },
];

export interface AdmissionInfoItem {
  number: string;
  title: string;
  summary: string;
  details: string[];
}

export const ADMISSION_INFO_ITEMS: AdmissionInfoItem[] = [
  {
    number: '01',
    title: 'Eligibility',
    summary:
      'Thoughtfully structured for school-going children and young learners ready to embrace holistic, experiential learning.',
    details: [
      'Open to students across foundational, middle, and senior school cohorts.',
      'Age-appropriate groupings are arranged upon enquiry so every child learns comfortably.',
    ],
  },
  {
    number: '02',
    title: 'Programme Details',
    summary:
      'An immersive Gurukula Samskriti Shibir journey integrating 17 confirmed disciplines across body, intellect, and culture.',
    details: [
      'Balanced daily rhythm combining yoga, martial skills, sports, classical arts, and Vedic intellect.',
      'Upcoming batch calendars and daily schedule outlines are shared directly with registered parents.',
    ],
  },
  {
    number: '03',
    title: 'Registration Process',
    summary:
      'A personal, transparent admissions pathway guided by the Ekacharya Foundation office.',
    details: [
      'Step 1: Submit the Admissions Enquiry Form below with parent and child details.',
      'Step 2: Receive a personal consultation regarding cohort fit, schedule, and orientation.',
      'Step 3: Complete formal registration as guided by the admissions office.',
    ],
  },
  {
    number: '04',
    title: 'Fee Information',
    summary:
      'Official fee details are communicated directly by Ekacharya Foundation prior to enrolment confirmation.',
    details: [
      'Official fee structure placeholder — updated batch-wise by the Admissions Office.',
      'Please submit an enquiry below to receive the official prospectus and contribution schedule.',
    ],
  },
  {
    number: '05',
    title: 'Important Instructions',
    summary:
      'To preserve the authentic Gurukula atmosphere, parents and participants observe simple shared guidelines.',
    details: [
      'Screen-free learning environment: mobile phones and personal digital gadgets are discouraged.',
      'Comfortable traditional or modest athletic attire guidance is provided ahead of commencement.',
      'Prior health or dietary notes may be shared with our team in the enquiry message.',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Gurukula Samskriti Shibir?',
    answer:
      'Gurukula Samskriti Shibir (GSS), presented by Ekacharya Foundation, is an immersive holistic development programme inspired by traditional Indian Gurukula values. It brings together physical disciplines, classical arts, Vedic intellectual training, meditation, and practical life skills in a serene, screen-free environment.',
  },
  {
    question: 'Who can participate?',
    answer:
      'Gurukula Samskriti Shibir is thoughtfully designed for school-going children and young learners eager to explore heritage, discipline, sports, arts, and self-discovery. Parents may share their child’s age and current class through the Admissions Enquiry form to receive guidance on the most suitable cohort.',
  },
  {
    question: 'What activities are included?',
    answer:
      'Participants experience a curated spectrum of confirmed disciplines including Dhanur Vidya (Archery), Horse Riding, Yoga & Meditation, Kalari Payattu, Karate, Badminton, Table Tennis, Snooker, Chess, Cricket, Skating, Kuchipudi, Bharatanatyam, Musical Instruments, Vedic Mathematics, Memory Techniques, and Siddha Samadhi.',
  },
  {
    question: 'Where is the programme conducted?',
    answer:
      'The programme is hosted in an authentic Gurukulam environment curated by Ekacharya Foundation, offering open courtyards, natural surroundings, and dedicated spaces for physical, artistic, and contemplative practice. Specific venue and schedule details for upcoming batches are shared directly with parents upon enquiry.',
  },
  {
    question: 'How can parents register?',
    answer:
      'Parents can initiate the admissions process by submitting the Enquiry Form in the Admissions section below with parent and child details. Our admissions team will personally connect to share upcoming batch schedules, programme guidance, and registration formalities.',
  },
  {
    question: 'What makes GSS different?',
    answer:
      'Unlike conventional camps or exam-driven coaching centres, Gurukula Samskriti Shibir is anchored in the living ethos of "Inward Silence. Outward Dexterity." Rather than merely occupying a child’s time, GSS nurtures character, focus, cultural rootedness, physical grace, and inner stillness that stay with the child long after the programme concludes.',
  },
];
