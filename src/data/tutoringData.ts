export interface AcademicLevel {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface SubjectOption {
  id: string;
  name: string;
  shortDesc: string;
  levelsLabel: string;
  topics: string;
  accentBg: string;
}

export interface TuitionMode {
  id: 'home' | 'online';
  label: string;
  shortLabel: string;
  detail: string;
}

export const CONTACT_INFO = {
  brandName: 'Expert Tutors Karachi',
  academyName: 'Expert Tutor Karachi Academy',
  phoneDisplay: '0305-2283703',
  phoneHref: 'tel:+923052283703',
  whatsappHref: 'https://wa.me/923052283703',
  email: 'info@experttutorskarachi.pk',
  address:
    '5th Floor, Office 506, Al-Khaleej Tower, Shaheed-e-Millat Rd, Bihar Muslim Society BMCHS Sharafabad, Karachi, 74200, Pakistan',
  responsePromise: 'We reply within 2 hours',
  demoPromise: 'Free demo class · No fees until you are happy',
};

export const KARACHI_AREAS = [
  'DHA (Defence)',
  'Clifton',
  'Gulshan-e-Iqbal',
  'Gulistan-e-Jauhar',
  'North Nazimabad',
  'PECHS',
  'Bahadurabad',
  'Malir',
  'Cantt',
  'Sharafabad',
];

export const ACADEMIC_LEVELS: AcademicLevel[] = [
  {
    id: 'o-level',
    label: 'O Level (Cambridge / Edexcel)',
    shortLabel: 'O Level',
    description: 'Latest Cambridge & Edexcel syllabi with past paper practice.',
  },
  {
    id: 'a-level',
    label: 'A Level (AS & A2)',
    shortLabel: 'A Level',
    description: 'Advanced concept mastery and structured exam preparation.',
  },
  {
    id: 'igcse',
    label: 'IGCSE / GCSE',
    shortLabel: 'IGCSE / GCSE',
    description: 'Targeted syllabus coverage and exam technique.',
  },
  {
    id: 'matric',
    label: 'Matric (Science & Arts)',
    shortLabel: 'Matric',
    description: 'Strong conceptual foundation and board exam readiness.',
  },
  {
    id: 'intermediate',
    label: 'Intermediate (FSc / ICS / ICom / FA)',
    shortLabel: 'Intermediate',
    description: 'Personalized one-to-one preparation for college boards.',
  },
  {
    id: 'university',
    label: 'University / ACCA / IELTS',
    shortLabel: 'University & ACCA',
    description: 'Specialized academic, accounting, and English exam coaching.',
  },
];

export const SUBJECT_OPTIONS: SubjectOption[] = [
  {
    id: 'maths',
    name: 'Mathematics & Further Maths',
    shortDesc: 'Algebra, geometry, calculus, and advanced problem-solving.',
    levelsLabel: 'O/A Level · IGCSE · Matric · Inter',
    topics: 'Algebra, geometry, calculus, statistics, and past paper drills.',
    accentBg: '#FFF3B0',
  },
  {
    id: 'sciences',
    name: 'Physics, Chemistry & Biology',
    shortDesc: 'Clear scientific concepts with school and Cambridge exam prep.',
    levelsLabel: 'O/A Level · IGCSE · FSc · Matric',
    topics: 'Concept clarity, practical preparation, and structured past papers.',
    accentBg: '#D6E4FF',
  },
  {
    id: 'english',
    name: 'English & IELTS',
    shortDesc: 'Grammar, reading, literature, academic writing, and spoken English.',
    levelsLabel: 'O/A Level · IGCSE · IELTS',
    topics: 'Essay structure, comprehension, vocabulary, and IELTS band prep.',
    accentBg: '#CFE7D6',
  },
  {
    id: 'economics',
    name: 'Economics, Accounting & Business',
    shortDesc: 'Microeconomics, macroeconomics, accounting, and business studies.',
    levelsLabel: 'O/A Level · ACCA · University',
    topics: 'Real-world examples, essay evaluation, and quantitative papers.',
    accentBg: '#F3B6AE',
  },
];

export const ALL_SUBJECTS_LIST = [
  { name: 'Mathematics', levels: 'O/A Level, IGCSE, Matric, Inter', formats: 'Home & Online' },
  { name: 'Further Mathematics', levels: 'A Level & University', formats: 'Home & Online' },
  { name: 'Physics', levels: 'O/A Level, IGCSE, FSc, Matric', formats: 'Home & Online' },
  { name: 'Chemistry', levels: 'O/A Level, IGCSE, FSc, Matric', formats: 'Home & Online' },
  { name: 'Biology', levels: 'O/A Level, IGCSE, FSc, Matric', formats: 'Home & Online' },
  { name: 'English & IELTS', levels: 'O/A Level, IGCSE, Spoken, IELTS', formats: 'Home & Online' },
  { name: 'Economics', levels: 'O/A Level, IGCSE, University', formats: 'Home & Online' },
  { name: 'Accounting & Business', levels: 'O/A Level, ICom, ACCA', formats: 'Home & Online' },
  { name: 'Computer Science', levels: 'O/A Level, ICS, University', formats: 'Home & Online' },
  { name: 'Law, Psychology & Sociology', levels: 'A Level & University', formats: 'Home & Online' },
];

export const TUITION_MODES: TuitionMode[] = [
  {
    id: 'home',
    label: 'Home Tuition in Karachi',
    shortLabel: 'Home Tuition',
    detail: 'One-to-one male or female tutor visiting your home across Karachi.',
  },
  {
    id: 'online',
    label: 'Online Tuition',
    shortLabel: 'Online Tuition',
    detail: 'Structured 1-to-1 live classes via Zoom and interactive digital whiteboards.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Qualified Subject Specialists',
    body: 'Every home tutor, O Level, A Level, IGCSE, and subject specialist is carefully selected based on academic qualifications, teaching experience, and subject mastery.',
  },
  {
    num: '02',
    title: 'Personalized Home & Online Tuition',
    body: 'We offer flexible one-to-one home tuition across Karachi and structured online classes with customized study plans for Cambridge, Edexcel, Matric, Intermediate, and University students.',
  },
  {
    num: '03',
    title: 'Flexible & Transparent Scheduling',
    body: 'Schedule regular weekly classes, targeted revision blocks, or intensive past paper practice around your school timetable—with a free demo class before you commit.',
  },
  {
    num: '04',
    title: 'Trusted Across Karachi',
    body: 'Dedicated male and female tutors available across DHA, Clifton, Gulshan-e-Iqbal, Gulistan-e-Jauhar, North Nazimabad, PECHS, Bahadurabad, Cantt, and Malir.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    tag: 'Contact Us',
    title: 'Call, WhatsApp, or submit the form',
    desc: 'Reach out by phone, WhatsApp, or our short demo request form. We respond within 2 hours.',
  },
  {
    step: '02',
    tag: 'Free Consultation',
    title: 'Share your syllabus & goals',
    desc: 'Tell us the student’s academic level, subjects, preferred male or female tutor, and Karachi area or online schedule.',
  },
  {
    step: '03',
    tag: 'Tutor Selection',
    title: 'Matched with a subject specialist',
    desc: 'We carefully match you with an experienced home or online tutor suited to your exact curriculum and pace.',
  },
  {
    step: '04',
    tag: 'Trial Class',
    title: 'Experience a free demo first',
    desc: 'Take a free demo session so parent and student can evaluate teaching clarity before confirming regular tuition.',
  },
  {
    step: '05',
    tag: 'Start Learning',
    title: 'Regular classes & parent updates',
    desc: 'Begin structured one-to-one sessions with ongoing syllabus tracking, past paper drills, and parental feedback.',
  },
];

export const SPECIALIST_TRACKS = [
  {
    title: 'O Level & A Level Tutors',
    subtitle: 'Cambridge & Edexcel',
    subjects: 'Maths, Further Maths, Sciences, Business, Law & Humanities',
    availability: 'Home & Online · Free Demo',
    image: '/src/assets/images/hero_home_tutoring_1795859743913.jpg',
    imageAlt: 'One-to-one O Level and A Level home tutoring session at a study desk',
  },
  {
    title: 'Online Tuition Specialists',
    subtitle: 'Zoom & Digital Whiteboards',
    subjects: 'Live interactive 1-to-1 lessons with screen-shared past papers',
    availability: 'Flexible Hours · Free Demo',
    image: '/src/assets/images/online_tuition_session_1795859745749.jpg',
    imageAlt: 'Student learning in a structured online tuition session on a laptop',
  },
  {
    title: 'Maths & Science Tutors',
    subtitle: 'Physics, Chemistry & Biology',
    subjects: 'Concept building, numericals, practicals & exam technique',
    availability: 'Karachi-wide · Free Demo',
    image: '/src/assets/images/science_exam_prep_1795859747896.jpg',
    imageAlt: 'Cambridge past paper booklets, calculator, and flashcards on a study desk',
  },
  {
    title: 'English, Economics & ACCA',
    subtitle: 'Essay, Case Study & IELTS Prep',
    subjects: 'Grammar, literature, micro/macroeconomics, accounting & ACCA',
    availability: 'Male & Female Tutors',
    image: '/src/assets/images/study_desk_notebook_1795859746889.jpg',
    imageAlt: 'Open notebook with geometry sketches, flashcards, and yellow highlighter',
  },
];

export const PARENT_REVIEWS = [
  {
    tag: 'O-Level · Defence Phase 5',
    quote:
      "My son's O-Level grades improved from D to B in just 2 months! The home tutor from Expert Tutors Karachi is incredibly knowledgeable and patient. Highly recommend to any parent in DHA.",
    author: 'Sara Raza',
    location: 'Defence, Phase 5',
    badgeColor: '#FFF3B0',
  },
  {
    tag: 'A-Level Chemistry · Gulshan-e-Iqbal',
    quote:
      'We needed a female home tutor for A-Level Chemistry. Expert Tutors Karachi found a perfect lady tutor within 24 hours. She cleared her AS exams with straight As!',
    author: 'Asma Khan',
    location: 'Gulshan-e-Iqbal',
    badgeColor: '#CFE7D6',
  },
  {
    tag: 'IELTS & O-Level · Clifton Block 8',
    quote:
      'Quick replies on WhatsApp. Needed an IELTS tutor on short notice — they arranged a demo within a day. Score went from 5.5 to 7.5. Outstanding!',
    author: 'Farrukh Hussain',
    location: 'Clifton, Block 8',
    badgeColor: '#D6E4FF',
  },
];

export const TUITION_PACKAGES = [
  {
    id: 'home',
    name: 'Home Tuition in Karachi',
    badge: 'One-to-One at Home',
    headline: 'Free Demo',
    sublabel: 'Then flexible monthly packages',
    summary: 'Experienced male or female tutors visiting your home on your preferred schedule.',
    features: [
      'Free trial class before regular sessions',
      'Personalized 1-to-1 pace and study plan',
      'Male and female home tutors available',
      'Coverage across DHA, Clifton, Gulshan, PECHS & more',
    ],
    cta: 'Request Home Tutor',
    highlighted: false,
  },
  {
    id: 'online',
    name: 'Online Tuition',
    badge: 'Most Flexible',
    headline: 'Free Demo',
    sublabel: 'Live 1-to-1 Zoom & Whiteboard',
    summary: 'Structured interactive online classes from the comfort of home anywhere in Karachi or abroad.',
    features: [
      'Free online demo session confirmed in hours',
      'Interactive digital whiteboard & screen sharing',
      'Digital past papers and annotated PDFs',
      'Ideal for O/A Level, IGCSE, ACCA & IELTS',
    ],
    cta: 'Request Online Tutor',
    highlighted: true,
  },
  {
    id: 'exam',
    name: 'O/A Level & Exam Prep',
    badge: 'Past Paper Focused',
    headline: 'Free Demo',
    sublabel: 'Tailored revision & exam drills',
    summary: 'Focused Cambridge, Edexcel, Matric, and Intermediate exam preparation built around weak topics.',
    features: [
      'Latest Cambridge & Edexcel syllabus coverage',
      'Timed past paper practice & marking guidance',
      'Topic-by-topic concept reinforcement',
      'Regular parental feedback and progress checks',
    ],
    cta: 'Book Exam Prep Demo',
    highlighted: false,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How does the free demo class work?',
    a: 'Once you submit the inquiry form, call 0305-2283703, or message us on WhatsApp, we contact you within 2 hours to understand the student’s subjects and level. We then arrange a free trial class with a matched tutor so you can evaluate the teaching style before confirming regular tuition. There are no fees until you are satisfied.',
  },
  {
    q: 'Do you provide female home tutors in Karachi?',
    a: 'Yes. We provide both qualified female home tutors and male home tutors across Karachi, as well as female and male online tutors depending on your family’s preference.',
  },
  {
    q: 'Which areas of Karachi do your home tutors cover?',
    a: 'Our home tutors serve all major Karachi neighborhoods, including DHA (Defence), Clifton, Gulshan-e-Iqbal, Gulistan-e-Jauhar, North Nazimabad, PECHS, Bahadurabad, Malir, Cantt, and Sharafabad.',
  },
  {
    q: 'Which curricula and academic levels do you teach?',
    a: 'We provide specialized tutors for Cambridge O Level, A Level (AS & A2), IGCSE, GCSE, Edexcel, IB, Matric, Intermediate (FSc, ICS, ICom, FA), University courses, ACCA, and IELTS.',
  },
  {
    q: 'How do your online tuition classes work?',
    a: 'Online tuition is conducted one-to-one using Zoom, video calls, and interactive virtual whiteboards. Tutors share past papers, solve equations step-by-step live on screen, and assign structured practice between classes.',
  },
  {
    q: 'How quickly can you arrange a tutor?',
    a: 'We respond to every inquiry within 2 hours and typically confirm a free demo class within a few hours to 24 hours based on your subject, level, and location.',
  },
];
