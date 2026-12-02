// Original content and structured data for Seniors Single NGO.
// TODO: Replace all placeholder contact numbers, addresses, trust registration IDs,
// bank details, team names/photos, and event dates marked with "TODO" before production launch.

import { IMAGES } from './images';

export interface BilingualText {
  en: string;
  hi: string;
}

export const SITE_INFO = {
  name: { en: 'Seniors Single', hi: 'सीनियर्स सिंगल' },
  tagline: {
    en: 'Care • Welfare • Empowerment • Entertainment for Single Seniors',
    hi: 'अकेले रहने वाले वरिष्ठ नागरिकों के लिए देखभाल, कल्याण, सशक्तिकरण और मनोरंजन',
  },
  // TODO: Replace with verified NGO phone number and WhatsApp helpline
  phoneDisplay: '+91 98100 00000',
  phoneHref: 'tel:+919810000000',
  whatsappHref: 'https://wa.me/919810000000?text=Namaste%20Seniors%20Single%2C%20I%20would%20like%20to%20know%20more.',
  // TODO: Replace with verified trustee emergency phone & confirm national elder line
  trusteeEmergencyDisplay: '+91 98100 11111',
  trusteeEmergencyHref: 'tel:+919810011111',
  nationalHelplineDisplay: '14567 (National Elder Line)',
  nationalHelplineHref: 'tel:14567',
  email: 'care@seniorssingle.org', // TODO: Replace with real NGO email
  address: {
    // TODO: Replace with actual NGO office address
    en: '42 Shanti Vihar Community Centre, Sector 14, New Delhi – 110092, India',
    hi: '42 शांति विहार कम्युनिटी सेंटर, सेक्टर 14, नई दिल्ली – 110092, भारत',
  },
  officeHours: {
    en: 'Monday to Saturday, 10:00 AM to 5:00 PM',
    hi: 'सोमवार से शनिवार, सुबह 10:00 बजे से शाम 5:00 बजे तक',
  },
  registration: {
    // TODO: Replace with official Trust / Society / 80G / 12A / Darpan registration numbers
    trustNumber: 'REG/TRUST/DL/2023/00482 (Placeholder)',
    foundedDate: 'October 2022',
    registeredDate: 'March 2023',
    section80G: '80G Tax Exemption Certificate No: AAATS0000A/2023 (Placeholder)',
    nitiDarpan: 'NITI Aayog NGO Darpan ID: DL/2023/0000000 (Placeholder)',
  },
};

export const IMPACT_STATS = [
  {
    id: 'members',
    value: 420,
    suffix: '+',
    label: { en: 'Single Senior Members', hi: 'अकेले वरिष्ठ सदस्य' },
    detail: { en: 'Across Delhi-NCR & partner chapters', hi: 'दिल्ली-एनसीआर और सहयोगी केंद्रों में' },
  },
  {
    id: 'years',
    value: 4,
    suffix: '+',
    label: { en: 'Years of Service', hi: 'सेवा के वर्ष' },
    detail: { en: 'Serving warmly since October 2022', hi: 'अक्टूबर 2022 से निरंतर सेवा' },
  },
  {
    id: 'events',
    value: 145,
    suffix: '+',
    label: { en: 'Community Gatherings Held', hi: 'सामुदायिक कार्यक्रम' },
    detail: { en: 'Music evenings, picnics, birthdays & outings', hi: 'संगीत संध्या, पिकनिक और जन्मदिन समारोह' },
  },
  {
    id: 'camps',
    value: 52,
    suffix: '+',
    label: { en: 'Health & Legal Awareness Camps', hi: 'स्वास्थ्य व कानूनी जागरूकता शिविर' },
    detail: { en: 'Will clinics, RTI sessions & doctor check-ups', hi: 'वसीयत, आरटीआई जानकारी और स्वास्थ्य जांच शिविर' },
  },
];

export interface ServiceItem {
  id: string;
  title: BilingualText;
  shortDesc: BilingualText;
  fullExplanation: BilingualText;
  whatYouGet: { en: string[]; hi: string[] };
  steps: { en: string[]; hi: string[] };
  actionLabel: BilingualText;
  actionHref: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'will-writing',
    title: { en: 'How to Write a Will (Learn How)', hi: 'वसीयत कैसे लिखें (सरल जानकारी)' },
    shortDesc: {
      en: 'Clear, step-by-step guide explaining who can write a Will (Vasiyatnama) and how to write one yourself.',
      hi: 'सरल शब्दों में समझें कि वसीयत (वसीयतनामा) कौन लिख सकता है और इसे कैसे लिखें।',
    },
    fullExplanation: {
      en: 'Writing a Will helps ensure your savings, home, and wishes are clearly recorded. Read our plain-language guide at your own pace, or talk to us by phone or WhatsApp if you want someone to explain the steps. We do not draft wills or collect personal documents.',
      hi: 'वसीयत लिखने से आपकी जमा पूंजी, घर और इच्छाएं स्पष्ट रहती हैं। हमारी सरल मार्गदर्शिका हर कदम को आसान भाषा में समझाती है। यदि आप चाहते हैं कि कोई आपको इसे आराम से समझाए, तो फोन या व्हाट्सएप पर हमसे बात करें। हम स्वयं वसीयत तैयार नहीं करते या कागजात नहीं लेते।',
    },
    whatYouGet: {
      en: [
        'Plain-language guide on who can write a Will and what to include',
        'Clear explanation of nominee vs. legal heir rules',
        'Tickable reference checklist of papers to keep ready at home',
        'Guidance on independent witnesses, doctor notes, and registration',
      ],
      hi: [
        'वसीयत कौन लिख सकता है और क्या लिखना चाहिए, इसकी सरल जानकारी',
        'नॉमिनी और कानूनी वारिस के बीच के अंतर की स्पष्ट समझ',
        'घर पर जरूरी कागजात सहेजने के लिए आसान चेकलिस्ट',
        'दो स्वतंत्र गवाहों, डॉक्टर प्रमाणपत्र और पंजीकरण की सामान्य जानकारी',
      ],
    },
    steps: {
      en: [
        'Read or download our "How to Write a Will" guide at home in English or Hindi.',
        'Tick the reference checklist to keep your bank and property papers organized.',
        'Call or message us if you would like a volunteer to explain the guide calmly.',
      ],
      hi: [
        'अपनी भाषा में "वसीयत कैसे लिखें" मार्गदर्शिका पढ़ें या डाउनलोड करें।',
        'दिए गए चेकलिस्ट से अपने बैंक और संपत्ति के कागजात की सूची व्यवस्थित रखें।',
        'यदि किसी बिंदु को समझना हो, तो मार्गदर्शन के लिए हमें फोन या व्हाट्सएप करें।',
      ],
    },
    actionLabel: { en: 'Learn How', hi: 'तरीका जानें' },
    actionHref: '/legal-awareness/will',
  },
  {
    id: 'rti-assistance',
    title: { en: 'How to File an RTI (Learn How)', hi: 'RTI कैसे दाखिल करें (सरल जानकारी)' },
    shortDesc: {
      en: 'Plain-language guide showing who can file an RTI, the 8 simple steps, fees, and a copy-ready sample letter.',
      hi: 'कौन RTI दाखिल कर सकता है, आवेदन के 8 आसान कदम, शुल्क नियम और नमूना पत्र की जानकारी।',
    },
    fullExplanation: {
      en: 'Under the RTI Act 2005, any Indian citizen can ask public offices for official updates on pensions, municipal repairs, or records. Our guide explains the process and includes a sample letter you can copy and adapt. Talk to us if you need someone to explain these steps—we do not file RTIs or collect documents.',
      hi: 'सूचना का अधिकार (RTI) कानून 2005 के तहत कोई भी नागरिक सरकारी दफ्तर से अपने काम या पेंशन की जानकारी मांग सकता है। हमारी गाइड में पूरी प्रक्रिया और एक तैयार नमूना पत्र दिया गया है। समझने के लिए आप हमसे बात कर सकते हैं—हम आवेदन दाखिल नहीं करते।',
    },
    whatYouGet: {
      en: [
        'Who can file an RTI and what questions you can ask a government office',
        'Ready-to-copy sample RTI letter in simple English and Hindi',
        'Clear 8-step explanation for postal or online RTI portal filing',
        'Fee rules (₹10 / free for BPL), 30-day timeline, and First Appeal basics',
      ],
      hi: [
        'कौन RTI दाखिल कर सकता है और क्या जानकारी मांगी जा सकती है',
        'हिंदी और अंग्रेजी में कॉपी करने योग्य आसान नमूना RTI पत्र',
        'डाक द्वारा या ऑनलाइन पोर्टल से आवेदन करने के 8 स्पष्ट कदम',
        '₹10 शुल्क नियम (BPL के लिए निःशुल्क), 30 दिन की समय-सीमा और प्रथम अपील',
      ],
    },
    steps: {
      en: [
        'Read our "How to File an RTI" guide and copy the sample letter if helpful.',
        'Check your office address details and fee method using the page checklist.',
        'Talk to us by phone or WhatsApp if you would like the steps explained clearly.',
      ],
      hi: [
        '"RTI कैसे दाखिल करें" गाइड पढ़ें और आवश्यकतानुसार नमूना पत्र कॉपी करें।',
        'पेज पर दी गई सूची की मदद से संबंधित दफ्तर का पता और शुल्क तरीका जांचें।',
        'किसी भी चरण को आसानी से समझने के लिए हमें फोन या व्हाट्सएप करें।',
      ],
    },
    actionLabel: { en: 'Learn How', hi: 'तरीका जानें' },
    actionHref: '/legal-awareness/rti',
  },
  {
    id: 'medical-help',
    title: { en: 'Medical Help and Guidance', hi: 'चिकित्सा सहायता एवं मार्गदर्शन' },
    shortDesc: {
      en: 'Monthly health check-up camps, hospital navigation guidance, and a caring buddy check-in during illness.',
      hi: 'मासिक स्वास्थ्य जांच शिविर, अस्पताल मार्गदर्शन और बीमारी के समय साथी सहायता।',
    },
    fullExplanation: {
      en: 'Living alone can feel hardest when you fall unwell. We arrange free monthly blood pressure, sugar, and eye camps, guide you on Senior Citizen health schemes, and connect nearby members to check in on you.',
      hi: 'अकेले रहते हुए बीमार पड़ना सबसे कठिन समय होता है। हम मासिक स्वास्थ्य शिविर लगाते हैं, सरकारी स्वास्थ्य योजनाओं की जानकारी देते हैं, और आसपास के सदस्यों से मदद का तालमेल रखते हैं।',
    },
    whatYouGet: {
      en: [
        'Free monthly doctor consultation, BP, sugar, and vision screening',
        'Guidance on Ayushman Bharat Vaya Vandana (70+) & CGHS paperwork',
        'Verified directory of home-visit physiotherapists & diagnostic labs',
        'Volunteer phone check-in when recovering at home',
      ],
      hi: [
        'निःशुल्क मासिक डॉक्टर परामर्श, बीपी, शुगर और आंखों की जांच',
        'आयुष्मान वय वंदना (70+) और स्वास्थ्य योजनाओं में कागजी मदद',
        'घर आकर जांच करने वाले विश्वसनीय लैब और फिजियोथेरेपिस्ट की सूची',
        'बीमारी के बाद घर पर आराम के समय नियमित फोन हाल-चाल',
      ],
    },
    steps: {
      en: [
        'Message us on WhatsApp or visit our monthly health camp.',
        'Share your medical card or doctor prescription if you need guidance.',
        'Receive a clear action plan and local volunteer support.',
      ],
      hi: [
        'व्हाट्सएप पर संदेश भेजें या हमारे मासिक स्वास्थ्य शिविर में आएँ।',
        'यदि सलाह चाहिए तो अपनी पुरानी पर्ची साथ लाएँ।',
        'स्पष्ट सलाह और स्थानीय स्वयंसेवक सहायता प्राप्त करें।',
      ],
    },
    actionLabel: { en: 'Contact Health Support', hi: 'स्वास्थ्य सहायता से संपर्क करें' },
    actionHref: '/contact',
  },
  {
    id: 'entertainment-cultural',
    title: { en: 'Entertainment and Cultural Programs', hi: 'मनोरंजन एवं सांस्कृतिक कार्यक्रम' },
    shortDesc: {
      en: 'Warm monthly birthday celebrations, old Hindi film music evenings, poetry circles, tambola, and day picnics.',
      hi: 'मासिक जन्मदिन समारोह, पुराने गीतों की महफिल, कविता पाठ, तंबोला और सामूहिक पिकनिक।',
    },
    fullExplanation: {
      en: 'Companionship is the heart of Seniors Single. Every month, we gather in a barrier-free hall with comfortable seating, good tea, music from the golden era, laughter, and friendly day trips.',
      hi: 'साथ और अपनापन सीनियर्स सिंगल की आत्मा है। हर महीने हम आरामदायक जगह पर मिलते हैं—जहाँ चाय, पुराने मधुर गीत, कविताएं, तंबोला और सुखद यात्राओं का आनंद होता है।',
    },
    whatYouGet: {
      en: [
        'Monthly community birthday celebration with cake and group lunch',
        'Harmonium and karaoke evenings featuring classic 1950s–80s songs',
        'Tambola, carrom, poetry (Kavi Goshthi), and storytelling afternoons',
        'Accessible one-day garden picnics and heritage tours with escort volunteers',
      ],
      hi: [
        'हर महीने सामूहिक जन्मदिन और स्नेह भोज',
        'हार्मोनियम और पुराने सदाबहार गीतों की संगीतमय शाम',
        'तंबोला, कैरम, कवि गोष्ठी और कहानी पाठ के कार्यक्रम',
        'स्वयंसेवकों की देखरेख में सुरक्षित एक-दिवसीय पिकनिक और भ्रमण',
      ],
    },
    steps: {
      en: [
        'Call us directly on +91 98100 00000 to become a member—no form needed.',
        'Browse our Past Gatherings page to see the kinds of events we celebrate together.',
        'Come alone or bring a senior friend—you will always be warmly welcomed.',
      ],
      hi: [
        'सदस्य बनने के लिए बस +91 98100 00000 पर कॉल करें—किसी फॉर्म की जरूरत नहीं है।',
        'हमारे द्वारा मनाए गए आयोजनों की झलक देखने के लिए पिछले कार्यक्रम पृष्ठ देखें।',
        'अकेले आएँ या किसी मित्र को लाएँ—आपका हमेशा स्नेह से स्वागत होगा।',
      ],
    },
    actionLabel: { en: 'See Past Gatherings', hi: 'पिछले कार्यक्रम देखें' },
    actionHref: '/activities',
  },
];

export interface QuickHelpOption {
  id: string;
  label: BilingualText;
  responseTitle: BilingualText;
  responseBody: BilingualText;
  primaryCtaLabel: BilingualText;
  primaryCtaHref: string;
  secondaryCtaLabel?: BilingualText;
  secondaryCtaHref?: string;
}

export const QUICK_HELP_OPTIONS: QuickHelpOption[] = [
  {
    id: 'will',
    label: { en: 'I need help with a Will', hi: 'मुझे वसीयत के बारे में जानना है' },
    responseTitle: {
      en: 'Read our clear, step-by-step Will (Vasiyatnama) guide.',
      hi: 'सरल कदमों में वसीयत (वसीयतनामा) लिखने की जानकारी पढ़ें।',
    },
    responseBody: {
      en: 'Our read-only guide explains who can write a Will, what to include, and how witnesses work—no forms or uploads needed. Talk to us by phone if you want someone to explain the steps calmly.',
      hi: 'हमारी मार्गदर्शिका बताती है कि वसीयत कौन लिख सकता है, क्या लिखना है और गवाह कैसे तय करें—कोई फॉर्म भरने की जरूरत नहीं है। समझने के लिए आप हमें कॉल भी कर सकते हैं।',
    },
    primaryCtaLabel: { en: 'Read: How to Write a Will', hi: 'पढ़ें: वसीयत कैसे लिखें' },
    primaryCtaHref: '/legal-awareness/will',
    secondaryCtaLabel: { en: 'Call Us', hi: 'हमें कॉल करें' },
    secondaryCtaHref: SITE_INFO.phoneHref,
  },
  {
    id: 'rti',
    label: { en: 'I need help with RTI', hi: 'मुझे RTI के बारे में जानना है' },
    responseTitle: {
      en: 'Learn how to file an RTI application step by step.',
      hi: 'चरण-दर-चरण RTI दाखिल करने का तरीका जानें।',
    },
    responseBody: {
      en: 'Our guide shows who can file an RTI, the 8 simple steps, ₹10 fee rules, and a copy-ready sample letter in English and Hindi. Call us if you would like someone to explain it.',
      hi: 'हमारी गाइड में बताया गया है कि RTI कौन कर सकता है, 8 आसान कदम क्या हैं और नमूना पत्र कैसे लिखें। अधिक समझने के लिए आप हमें कॉल कर सकते हैं।',
    },
    primaryCtaLabel: { en: 'Learn How to File an RTI', hi: 'जानें: RTI कैसे दाखिल करें' },
    primaryCtaHref: '/legal-awareness/rti',
    secondaryCtaLabel: { en: 'Call Us', hi: 'हमें कॉल करें' },
    secondaryCtaHref: SITE_INFO.phoneHref,
  },
  {
    id: 'lonely',
    label: { en: 'I feel lonely', hi: 'मैं अकेलापन महसूस करता/करती हूँ' },
    responseTitle: {
      en: 'You do not have to spend your days alone. A warm table is waiting for you.',
      hi: 'आपको अकेले रहने की ज़रूरत नहीं है। हमारा परिवार आपका स्वागत करता है।',
    },
    responseBody: {
      en: 'Join our weekly tea mornings, music evenings, or monthly birthday lunches. Even if you prefer just talking on the phone first, our volunteer coordinator will gladly call you.',
      hi: 'हमारे साप्ताहिक चाय मिलन, संगीत संध्या या मासिक जन्मदिन समारोह में आइए। यदि आप चाहें तो पहले फोन पर बात कर सकते हैं।',
    },
    primaryCtaLabel: { en: 'See Past Gatherings', hi: 'पिछले कार्यक्रम देखें' },
    primaryCtaHref: '/activities',
    secondaryCtaLabel: { en: 'Call Our Coordinator', hi: 'समन्वयक को कॉल करें' },
    secondaryCtaHref: SITE_INFO.phoneHref,
  },
  {
    id: 'medical',
    label: { en: 'I need medical help', hi: 'मुझे चिकित्सा सहायता चाहिए' },
    responseTitle: {
      en: 'Let us help you connect with doctors, camps, or local support.',
      hi: 'हम आपको डॉक्टर, स्वास्थ्य शिविर और स्थानीय सहायता से जोड़ सकते हैं।',
    },
    responseBody: {
      en: 'For an immediate medical emergency, please call 112 or our trustee emergency number right away. For routine check-up camps, hospital paperwork, or recovery check-ins, reach out to us.',
      hi: 'आपात स्थिति में कृपया तुरंत 112 या हमारे ट्रस्टी नंबर पर कॉल करें। नियमित जांच और अस्पताल मार्गदर्शन के लिए हमसे संपर्क करें।',
    },
    primaryCtaLabel: { en: 'Open Contact & Emergency Numbers', hi: 'संपर्क और आपात नंबर देखें' },
    primaryCtaHref: '/contact',
    secondaryCtaLabel: { en: 'See Medical Support Service', hi: 'स्वास्थ्य सहायता सेवा देखें' },
    secondaryCtaHref: '/services',
  },
  {
    id: 'join',
    label: { en: 'I want to join', hi: 'मैं सदस्य बनना चाहता/चाहती हूँ' },
    responseTitle: {
      en: 'Welcome to Seniors Single! Membership is open to single seniors aged 60+.',
      hi: 'सीनियर्स सिंगल में आपका स्वागत है! 60+ आयु के अकेले वरिष्ठ नागरिक सदस्य बन सकते हैं।',
    },
    responseBody: {
      en: 'Whether you are widowed, separated, divorced, or unmarried without children, you belong here. There is no form to fill—simply call us and our coordinator will warmly welcome you.',
      hi: 'चाहे आप विधवा/विधुर हों, अलग रहते हों या निःसंतान हों—आप इस परिवार का हिस्सा बन सकते हैं। कोई फॉर्म भरने की जरूरत नहीं है—बस हमें कॉल करें।',
    },
    primaryCtaLabel: { en: 'Call Us to Join', hi: 'जुड़ने के लिए कॉल करें' },
    primaryCtaHref: SITE_INFO.phoneHref,
    secondaryCtaLabel: { en: 'About Our Community', hi: 'हमारे बारे में जानें' },
    secondaryCtaHref: '/about',
  },
];

export interface ActivityEvent {
  id: string;
  title: BilingualText;
  type: 'Birthdays' | 'Music Evenings' | 'Poetry' | 'Tambola' | 'Tours & Picnics';
  month: string;
  dateDisplay: string;
  venue: BilingualText;
  attendance: BilingualText;
  description: BilingualText;
}

// Showcasing past community gatherings and milestones
// TODO: Update with real past event archives and attendance notes
export const ACTIVITIES_DATA: ActivityEvent[] = [
  {
    id: 'evt-1',
    title: {
      en: 'Foundation Day Gathering & 4th Anniversary',
      hi: 'स्थापना दिवस समारोह एवं चौथी वर्षगांठ',
    },
    type: 'Birthdays',
    month: 'October 2026',
    dateDisplay: 'Sunday, 11 October 2026',
    venue: {
      en: 'Shanti Vihar Community Courtyard, Sector 14, New Delhi',
      hi: 'शांति विहार कम्युनिटी आंगन, सेक्टर 14, नई दिल्ली',
    },
    attendance: { en: '160+ Senior Members Attended', hi: '160+ वरिष्ठ सदस्य शामिल हुए' },
    description: {
      en: 'Over 160 single seniors gathered to celebrate 4 years of Seniors Single with community lunch, member honours, and cultural performances.',
      hi: '160 से अधिक सदस्यों ने स्नेह भोज, सम्मान समारोह और सांस्कृतिक कार्यक्रमों के साथ सीनियर्स सिंगल की चौथी वर्षगांठ मनाई।',
    },
  },
  {
    id: 'evt-2',
    title: {
      en: 'Sharad Kavi Goshthi (Senior Poetry Circle)',
      hi: 'शरद कवि गोष्ठी (वरिष्ठ कविता पाठ)',
    },
    type: 'Poetry',
    month: 'October 2026',
    dateDisplay: 'Saturday, 24 October 2026',
    venue: {
      en: 'Shanti Vihar Community Hall, Sector 14, New Delhi',
      hi: 'शांति विहार कम्युनिटी हॉल, सेक्टर 14, नई दिल्ली',
    },
    attendance: { en: '65+ Members & 18 Poets', hi: '65+ सदस्य एवं 18 कवि' },
    description: {
      en: 'Eighteen senior members recited original Hindi, Urdu, and English poems on memory, resilience, and late-life friendship over warm ginger chai.',
      hi: '18 वरिष्ठ सदस्यों ने अदरक की चाय के साथ जीवन के अनुभवों, स्मृतियों और मित्रता पर अपनी स्वरचित कविताएँ सुनाईं।',
    },
  },
  {
    id: 'evt-3',
    title: {
      en: 'Golden Era Harmonium & Retro Songs Evening',
      hi: 'सुनहरे दौर के गीत एवं हार्मोनियम संध्या',
    },
    type: 'Music Evenings',
    month: 'September 2026',
    dateDisplay: 'Saturday, 19 September 2026',
    venue: {
      en: 'Madhuban Senior Centre, Preet Vihar, New Delhi',
      hi: 'मधुबन सीनियर सेंटर, प्रीत विहार, नई दिल्ली',
    },
    attendance: { en: '85+ Senior Members', hi: '85+ वरिष्ठ सदस्य' },
    description: {
      en: 'Members sang along to classic 1960s and 1970s melodies led by our senior harmonium players using large-print lyric booklets.',
      hi: 'बड़े अक्षरों वाली गीत पुस्तिकाओं की मदद से हमारे वरिष्ठ साथियों ने 1960-70 के सदाबहार गीतों का आनंद लिया।',
    },
  },
  {
    id: 'evt-4',
    title: {
      en: 'Morning Picnic & Heritage Walk at Lodhi Gardens',
      hi: 'लोधी गार्डन में प्रातःकालीन पिकनिक एवं सैर',
    },
    type: 'Tours & Picnics',
    month: 'August 2026',
    dateDisplay: 'Sunday, 23 August 2026',
    venue: {
      en: 'Lodhi Gardens Gate No. 1, New Delhi',
      hi: 'लोधी गार्डन गेट नंबर 1, नई दिल्ली',
    },
    attendance: { en: '70+ Members & 10 Volunteers', hi: '70+ सदस्य एवं 10 स्वयंसेवक' },
    description: {
      en: 'A gentle morning walk along shaded paved paths followed by home-style tiffin sharing and group storytelling on the lawns.',
      hi: 'पेड़ों की छाया में पक्के रास्तों पर धीमी सैर के बाद सभी ने मिल-बाँटकर भोजन और किस्सों का आनंद लिया।',
    },
  },
  {
    id: 'evt-5',
    title: {
      en: 'Monsoon Birthdays & Chai Celebration',
      hi: 'मानसून जन्मदिन समारोह एवं चाय मिलन',
    },
    type: 'Birthdays',
    month: 'August 2026',
    dateDisplay: 'Saturday, 8 August 2026',
    venue: {
      en: 'Shanti Vihar Community Hall, Sector 14, New Delhi',
      hi: 'शांति विहार कम्युनिटी हॉल, सेक्टर 14, नई दिल्ली',
    },
    attendance: { en: '92 Senior Members', hi: '92 वरिष्ठ सदस्य' },
    description: {
      en: 'Celebrated 14 members born in August with cake cutting, warm samosas, flowers, and cheerful group photographs.',
      hi: 'अगस्त में जन्मे 14 सदस्यों का केक, फूलों और सामूहिक तस्वीरों के साथ स्नेहपूर्ण अभिनंदन किया गया।',
    },
  },
  {
    id: 'evt-6',
    title: {
      en: 'Large-Print Tambola & Friendship Afternoon',
      hi: 'बड़े अक्षरों वाला तंबोला एवं मित्रता दोपहर',
    },
    type: 'Tambola',
    month: 'July 2026',
    dateDisplay: 'Saturday, 18 July 2026',
    venue: {
      en: 'Shanti Vihar Community Hall, Sector 14, New Delhi',
      hi: 'शांति विहार कम्युनिटी हॉल, सेक्टर 14, नई दिल्ली',
    },
    attendance: { en: '78 Senior Members', hi: '78 वरिष्ठ सदस्य' },
    description: {
      en: 'Played three lively rounds of large-print Tambola with useful household prizes, masala chai, and plenty of laughter.',
      hi: 'बड़े नंबरों वाले तंबोला टिकट और प्यारे उपहारों के साथ तीन रोचक राउंड खेले गए।',
    },
  },
];

export interface MemberStory {
  id: string;
  name: string;
  ageAndCity: string;
  photo: string;
  photoAlt: BilingualText;
  quote: BilingualText;
}

// TODO: Replace with verified member stories and consent-approved photographs
export const MEMBER_STORIES: MemberStory[] = [
  {
    id: 'story-1',
    name: 'Shrimati Asha Kulkarni',
    ageAndCity: '71 years · East Delhi (Member since 2023)',
    photo: IMAGES.heroCommunity,
    photoAlt: {
      en: 'Senior members smiling together over afternoon tea in a sunlit garden.',
      hi: 'धूप से भरे बगीचे में चाय का आनंद लेते हुए वरिष्ठ सदस्य।',
    },
    quote: {
      en: 'After my husband passed away and my children settled abroad, my house felt painfully quiet. At Seniors Single, I found sisters and brothers who check on me every week and celebrate my birthday like real family.',
      hi: 'पति के जाने और बच्चों के विदेश बसने के बाद घर बहुत सूना लगता था। सीनियर्स सिंगल में मुझे ऐसे भाई-बहन मिले जो हर सप्ताह मेरा हाल पूछते हैं और परिवार की तरह मेरा जन्मदिन मनाते हैं।',
    },
  },
  {
    id: 'story-2',
    name: 'Shri Harish Chandra Verma',
    ageAndCity: '74 years · Noida (Member since 2022)',
    photo: IMAGES.teamLeader,
    photoAlt: {
      en: 'Portrait of a smiling senior Indian gentleman wearing spectacles and a cream kurta.',
      hi: 'चश्मा और क्रीम कुर्ता पहने मुस्कुराते वरिष्ठ नागरिक का चित्र।',
    },
    quote: {
      en: 'I joined when there were only twenty of us. The volunteers patiently sat with me to explain our Will guide and RTI rules in plain words, and today we meet every week like close family.',
      hi: 'मैं तब जुड़ा था जब हम केवल बीस लोग थे। यहाँ के स्वयंसेवकों ने बहुत सरल भाषा में वसीयत और आरटीआई के नियम समझाए, और आज हम सब एक परिवार की तरह हर सप्ताह मिलते हैं।',
    },
  },
  {
    id: 'story-3',
    name: 'Dr. Meenakshi Nair',
    ageAndCity: '68 years · South Delhi (Member since 2024)',
    photo: IMAGES.aboutPicnic,
    photoAlt: {
      en: 'Group of cheerful Indian senior citizens walking together along a shaded garden path.',
      hi: 'पेड़ों की छाया में पार्क की राह पर साथ चलते हुए खुश वरिष्ठ नागरिक।',
    },
    quote: {
      en: 'What makes this group special is dignity. Nobody treats us as helpless. We sing, walk together in the park, help each other with hospital visits, and share our life stories with pride.',
      hi: 'इस समूह की सबसे बड़ी बात यहाँ का सम्मान है। कोई हमें बेसहारा नहीं मानता। हम साथ गाते हैं, पार्क में टहलते हैं और एक-दूसरे के सुख-दुख में साथ खड़े रहते हैं।',
    },
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  category: 'Tea Gatherings' | 'Music & Poetry' | 'Garden Walks';
  title: BilingualText;
  caption: BilingualText;
  date: string;
}

// TODO: Replace with real high-resolution event photography from NGO gatherings
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: IMAGES.heroCommunity,
    category: 'Tea Gatherings',
    title: { en: 'Courtyard Afternoon Tea', hi: 'आंगन में स्नेह चाय मिलन' },
    caption: {
      en: 'Members sharing stories over masala chai at our Sector 14 courtyard gathering.',
      hi: 'सेक्टर 14 के आंगन में मसाला चाय के साथ बातचीत करते सदस्य।',
    },
    date: 'October 2026',
  },
  {
    id: 'gal-2',
    src: IMAGES.activityMusic,
    category: 'Music & Poetry',
    title: { en: 'Harmonium & Retro Melodies', hi: 'हार्मोनियम और सदाबहार गीत संध्या' },
    caption: {
      en: 'Shri Rajinder leading classic film songs on harmonium while friends clap along.',
      hi: 'राजिंदर जी के हार्मोनियम वादन पर ताली बजाकर साथ गाते वरिष्ठ मित्र।',
    },
    date: 'September 2026',
  },
  {
    id: 'gal-4',
    src: IMAGES.aboutPicnic,
    category: 'Garden Walks',
    title: { en: 'Morning Park Walk & Picnic', hi: 'प्रातःकालीन पार्क सैर एवं पिकनिक' },
    caption: {
      en: 'Sunday morning stroll under shaded trees with home-cooked tiffins and laughter.',
      hi: 'रविवार सुबह पेड़ों की छांव में टहलते और हंसी-खुशी समय बिताते सदस्य।',
    },
    date: 'August 2026',
  },
  {
    id: 'gal-5',
    src: IMAGES.teamLeader,
    category: 'Tea Gatherings',
    title: { en: 'Founder’s Welcome Desk', hi: 'संस्थापक स्वागत कक्ष' },
    caption: {
      en: 'Greeting new members personally before every monthly orientation tea.',
      hi: 'हर मासिक परिचय मिलन से पहले नए सदस्यों का व्यक्तिगत स्वागत।',
    },
    date: 'July 2026',
  },
  {
    id: 'gal-6',
    src: IMAGES.activityMusic,
    category: 'Music & Poetry',
    title: { en: 'Monsoon Kavi Goshthi', hi: 'मानसून कवि गोष्ठी' },
    caption: {
      en: 'A joyous indoor afternoon of Hindi poetry and community singing.',
      hi: 'हिंदी कविता पाठ और सामूहिक गायन की एक यादगार दोपहर।',
    },
    date: 'July 2026',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: BilingualText;
  bio: BilingualText;
  photo: string;
}

// TODO: Replace with verified office-bearers, trustees, and real portraits
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Shri Raghavendra Joshi',
    role: { en: 'Founder & Managing Trustee', hi: 'संस्थापक एवं प्रबंध न्यासी' },
    bio: {
      en: 'Retired civil engineer (age 69) who started Seniors Single in October 2022 with five friends after experiencing post-retirement isolation firsthand.',
      hi: 'सेवानिवृत्त सिविल इंजीनियर (आयु 69 वर्ष), जिन्होंने अक्टूबर 2022 में पांच मित्रों के साथ सीनियर्स सिंगल की शुरुआत की।',
    },
    photo: IMAGES.teamLeader,
  },
  {
    id: 'tm-2',
    name: 'Smt. Kavita Deshmukh',
    role: { en: 'Secretary & Member Care Lead', hi: 'सचिव एवं सदस्य देखभाल प्रमुख' },
    bio: {
      en: 'Former school principal (age 66) who coordinates monthly birthday gatherings, new member home calls, and hospital buddy check-ins.',
      hi: 'पूर्व प्रधानाध्यापिका (आयु 66 वर्ष), जो मासिक जन्मदिन कार्यक्रम, नए सदस्यों से संपर्क और स्वास्थ्य देखभाल तालमेल संभालती हैं।',
    },
    photo: IMAGES.heroCommunity,
  },
  {
    id: 'tm-3',
    name: 'Adv. Suresh Malhotra',
    role: { en: 'Honorary Legal & RTI Advisor', hi: 'मानद कानूनी एवं आरटीआई सलाहकार' },
    bio: {
      en: 'Senior advocate (age 72) dedicating two afternoons a week to Will & RTI awareness sessions and Senior Citizens Act guidance.',
      hi: 'वरिष्ठ अधिवक्ता (आयु 72 वर्ष), जो सप्ताह में दो दिन वसीयत, आरटीआई और वरिष्ठ नागरिक अधिकार जागरूकता में मार्गदर्शन देते हैं।',
    },
    photo: IMAGES.activityMusic,
  },
];

export interface BookGuide {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  pages: string;
  languages: string;
  accentColor: string;
  downloadContent: string;
}

// TODO: Replace downloadContent with real hosted PDF links once books are uploaded
export const BOOKS_DATA: BookGuide[] = [
  {
    id: 'book-1',
    title: {
      en: 'A Clear Guide to Writing Your Will (Vasiyatnama)',
      hi: 'सरल भाषा में अपनी वसीयत (वसीयतनामा) कैसे लिखें',
    },
    subtitle: { en: 'Handbook 01 · Legal Dignity', hi: 'पुस्तिका 01 · कानूनी सम्मान' },
    description: {
      en: 'Explains in plain words why every single senior needs a clear Will, how to list bank accounts and property, who can be a witness, and sample wording.',
      hi: 'सरल शब्दों में समझाती है कि हर अकेले वरिष्ठ नागरिक के लिए वसीयत क्यों आवश्यक है, संपत्ति का विवरण कैसे लिखें और गवाह कौन बन सकता है।',
    },
    pages: '32 Pages (Large 16pt Print)',
    languages: 'English & Hindi',
    accentColor: '#144D2B',
    downloadContent:
      'SENIORS SINGLE - HANDBOOK 01: WRITING YOUR WILL (SUMMARY CHECKLIST)\n\n1. List your bank accounts, fixed deposits, mutual funds, and locker details.\n2. Confirm nominees on every bank account (remember: a nominee holds funds temporarily; a Will decides final ownership).\n3. Write your full name, age, address, and state you are of sound mind.\n4. Clearly name who receives each asset.\n5. Name an Executor (a trusted person who carries out your wishes).\n6. Sign in the presence of TWO independent witnesses (not beneficiaries) who also sign.\n7. Optional: Attach a doctor fitness certificate and register at the Sub-Registrar office.\n\nNeed help? Call Seniors Single at +91 98100 00000.',
  },
  {
    id: 'book-2',
    title: {
      en: 'Your Rights Under the Senior Citizens Act, 2007',
      hi: 'वरिष्ठ नागरिक भरण-पोषण एवं कल्याण अधिनियम 2007 के अधिकार',
    },
    subtitle: { en: 'Handbook 02 · Welfare Rights', hi: 'पुस्तिका 02 · कल्याणकारी अधिकार' },
    description: {
      en: 'Understand the Maintenance and Welfare of Parents and Senior Citizens Act, Tribunal procedures without expensive lawyers, and protection of your residence.',
      hi: 'अभिभावक और वरिष्ठ नागरिक भरण-पोषण अधिनियम के तहत अपने कानूनी अधिकारों, ट्रिब्यूनल आवेदन और आवास सुरक्षा को सरल भाषा में जानें।',
    },
    pages: '28 Pages (Large 16pt Print)',
    languages: 'English & Hindi',
    accentColor: '#B83B08',
    downloadContent:
      'SENIORS SINGLE - HANDBOOK 02: SENIOR CITIZENS ACT 2007 (QUICK REFERENCE)\n\n- Applies to citizens aged 60+ across India.\n- You have the right to seek maintenance from children or legal heirs who inherit property.\n- Senior Citizen Tribunals (SDM office) handle applications quickly without requiring expensive lawyers.\n- Conditional property gifts given with a promise of care can be revoked if care is denied.\n- National Elder Line Helpline: 14567 (Toll-Free).\n\nFor guidance, visit Seniors Single Legal Awareness Desk.',
  },
  {
    id: 'book-4',
    title: {
      en: 'Living Well Alone: Daily Health & Emergency Folder',
      hi: 'अकेले रहते हुए स्वस्थ जीवन एवं आपातकालीन दस्तावेज फाइल',
    },
    subtitle: { en: 'Handbook 04 · Daily Care', hi: 'पुस्तिका 04 · दैनिक देखभाल' },
    description: {
      en: 'A practical workbook to organize your blood group, medicines, doctor contacts, neighbour key-holder, and emergency folder inside your home.',
      hi: 'अपने घर में ब्लड ग्रुप, दवाइयों की सूची, डॉक्टर के नंबर और पड़ोसी के संपर्क की एक सुरक्षित आपातकालीन फाइल बनाने की कार्यपुस्तिका।',
    },
    pages: '24 Pages (Large 16pt Print)',
    languages: 'English & Hindi',
    accentColor: '#144D2B',
    downloadContent:
      'SENIORS SINGLE - HANDBOOK 04: HOME EMERGENCY FOLDER CHECKLIST\n\nKeep one green folder near your front door containing:\n- Photocopy of Aadhaar, PAN, and Health Insurance / CGHS / Ayushman Card.\n- Current prescription list with dosage and medicine timings.\n- Known allergies and blood group.\n- Phone numbers of your family doctor, nearest hospital, and 2 trusted neighbours.\n- Phone number of Seniors Single Coordinator.\n',
  },
];

export interface LegalGuideSection {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  points: { en: string[]; hi: string[] };
}

export const LEGAL_AWARENESS_GUIDES: LegalGuideSection[] = [
  {
    id: 'will-guide',
    title: {
      en: '1. Writing a Valid Will (Vasiyatnama) in India',
      hi: '1. भारत में वैध वसीयत (वसीयतनामा) लिखने के नियम',
    },
    summary: {
      en: 'A Will written on plain paper with two witnesses is legally valid. Registration is optional but recommended for immovable property.',
      hi: 'सादे कागज पर दो गवाहों के हस्ताक्षर के साथ लिखी वसीयत भी कानूनी रूप से वैध होती है। मकान/ज़मीन के लिए पंजीकरण कराना बेहतर रहता है।',
    },
    points: {
      en: [
        'Who can write a Will: Any adult (18+) of sound mind. You do not need stamp paper—plain white paper is valid.',
        'Witnesses: You must sign in front of at least two independent witnesses who are NOT receiving anything in the Will.',
        'Nominee vs. Legal Heir: A bank nominee is only a temporary caretaker of funds after death; a Will decides who truly owns the money.',
        'Doctor Certificate: For seniors 70+, attaching a brief doctor note confirming sound mind prevents future disputes.',
        'Updating your Will: You can change or rewrite your Will any number of times during your lifetime.',
      ],
      hi: [
        'कौन लिख सकता है: 18 वर्ष से अधिक उम्र का कोई भी स्वस्थ मस्तिष्क वाला व्यक्ति सादे कागज पर वसीयत लिख सकता है। स्टांप पेपर जरूरी नहीं है।',
        'दो गवाह जरूरी: ऐसे दो गवाहों के सामने हस्ताक्षर करें जिन्हें वसीयत से कोई लाभ नहीं मिल रहा हो।',
        'नॉमिनी बनाम वारिस: बैंक नॉमिनी केवल अस्थायी देखरेख करता है; असली मालिक कौन होगा, यह वसीयत तय करती है।',
        'डॉक्टर प्रमाणपत्र: 70+ आयु में डॉक्टर से मानसिक स्वास्थ्य का प्रमाणपत्र जोड़ना बहुत सुरक्षित रहता है।',
        'बदलाव संभव: आप अपने जीवनकाल में कभी भी नई वसीयत लिखकर पुरानी को बदल सकते हैं।',
      ],
    },
  },
  {
    id: 'rti-guide',
    title: {
      en: '2. Using the Right to Information (RTI Act, 2005)',
      hi: '2. सूचना का अधिकार (आरटीआई अधिनियम 2005) का उपयोग',
    },
    summary: {
      en: 'Ask any government department, municipality, or public bank why a pension, refund, or service is delayed—and receive a written answer in 30 days.',
      hi: 'पेंशन, सरकारी बैंक या नगर निगम में अटके काम की लिखित जानकारी 30 दिनों में प्राप्त करने का सरल कानूनी अधिकार।',
    },
    points: {
      en: [
        'Address your letter to the Public Information Officer (PIO) of the concerned government department.',
        'Keep questions short and factual (e.g., "Please inform the current status of my pension revision application dated...").',
        'Attach a ₹10 Indian Postal Order (IPO) or Demand Draft (BPL card holders pay ₹0 fee).',
        'Send by Registered Post or Speed Post and keep the receipt safely.',
        'If no reply comes within 30 days, file a First Appeal to the Appellate Authority at no extra fee.',
      ],
      hi: [
        'अपना पत्र संबंधित विभाग के जन सूचना अधिकारी (PIO) के नाम लिखें।',
        'सवाल छोटे और सीधे रखें (जैसे—"मेरे पेंशन आवेदन की वर्तमान स्थिति क्या है?")।',
        'आवेदन के साथ ₹10 का भारतीय पोस्टल ऑर्डर लगाएं (बीपीएल कार्ड धारकों के लिए निःशुल्क)।',
        'स्पीड पोस्ट या रजिस्टर्ड डाक से भेजें और रसीद संभाल कर रखें।',
        '30 दिन में जवाब न मिलने पर बिना किसी शुल्क के प्रथम अपील की जा सकती है।',
      ],
    },
  },
  {
    id: 'senior-rights-guide',
    title: {
      en: '3. Everyday Rights & Police Safety for Single Seniors',
      hi: '3. अकेले रहने वाले वरिष्ठ नागरिकों के दैनिक अधिकार व पुलिस सुरक्षा',
    },
    summary: {
      en: 'Know about local Senior Citizen Police Registration, priority banking queues, railway/healthcare desks, and cyber fraud helpline 1930.',
      hi: 'स्थानीय पुलिस का वरिष्ठ नागरिक पंजीकरण, बैंकों में प्राथमिकता सेवा और साइबर धोखाधड़ी हेल्पलाइन 1930 की जानकारी।',
    },
    points: {
      en: [
        'Senior Citizen Police Registration: Register with your local police station’s Senior Citizen Cell for periodic beat constable check-ins.',
        'Bank Doorstep & Priority Rules: RBI guidelines allow seniors (70+) and differently-abled elders to request doorstep cash, cheque pickup, and KYC update.',
        'National Elder Line: Call 14567 (toll-free, 8 AM to 8 PM) for emotional support, pension guidance, or abuse reporting.',
        'Cyber Crime Helpline: Dial 1930 immediately if you ever suspect an online banking fraud or scam call.',
      ],
      hi: [
        'पुलिस पंजीकरण: अपने नजदीकी थाने में वरिष्ठ नागरिक के रूप में नाम दर्ज कराएं ताकि बीट कांस्टेबल नियमित हाल-चाल लें।',
        'बैंक सुविधाएं: आरबीआई नियमों के तहत 70+ वरिष्ठ नागरिकों को घर बैठे बैंकिंग व केवाईसी सुविधा का अधिकार है।',
        'राष्ट्रीय हेल्पलाइन: किसी भी मदद या परामर्श के लिए टोल-फ्री नंबर 14567 पर कॉल करें।',
        'साइबर सुरक्षा: किसी भी ऑनलाइन ठगी की आशंका होने पर तुरंत 1930 पर कॉल करें।',
      ],
    },
  },
  {
    id: 'maintenance-act-guide',
    title: {
      en: '4. Maintenance & Welfare of Parents and Senior Citizens Act, 2007',
      hi: '4. माता-पिता और वरिष्ठ नागरिक भरण-पोषण एवं कल्याण अधिनियम, 2007',
    },
    summary: {
      en: 'Provides fast, affordable protection if a senior citizen is neglected, mistreated, or pressured over property.',
      hi: 'यदि किसी वरिष्ठ नागरिक की उपेक्षा हो रही हो या संपत्ति को लेकर दबाव बनाया जा रहा हो, तो यह कानून त्वरित सुरक्षा देता है।',
    },
    points: {
      en: [
        'A senior citizen (60+) unable to maintain themselves can seek monthly maintenance from adult children or relatives who would inherit their property.',
        'Applications are heard by the Maintenance Tribunal (usually Sub-Divisional Magistrate) without needing expensive lawyers.',
        'Under Section 23, if property was gifted on the condition of basic care and the recipient fails to provide care, the transfer can be declared void.',
        'This summary is general information only. Talk to us if you want our volunteers to explain these public rights in simple language.',
      ],
      hi: [
        '60+ वर्ष का कोई भी वरिष्ठ नागरिक जो स्वयं का भरण-पोषण करने में असमर्थ है, अपने बच्चों या उत्तराधिकारियों से गुजारा भत्ता मांग सकता है।',
        'यह सुनवाई एसडीएम कार्यालय के ट्रिब्यूनल में होती है, जहाँ महंगे वकील की आवश्यकता नहीं होती।',
        'धारा 23 के तहत यदि देखभाल की शर्त पर दी गई संपत्ति के बाद देखभाल न हो, तो वह हस्तांतरण रद्द किया जा सकता है।',
        'यह केवल सामान्य जानकारी है। इन अधिकारों को सरल भाषा में समझने के लिए आप हमसे बात कर सकते हैं।',
      ],
    },
  },
];

export const DONATION_INFO = {
  // TODO: Replace with verified NGO bank account, IFSC, UPI ID, and real QR image
  accountName: 'Seniors Single Welfare Trust (Placeholder)',
  bankName: 'State Bank of India, Shanti Vihar Branch (Placeholder)',
  accountNumber: '0000123456789012',
  ifscCode: 'SBIN0000000',
  upiId: 'seniorssingle@upi',
  fundAllocations: [
    {
      title: { en: 'Monthly Health & Eye Camps', hi: 'मासिक स्वास्थ्य एवं नेत्र शिविर' },
      detail: {
        en: 'Covers doctor visits, blood sugar & blood pressure screenings, and essential reading glasses for low-income single seniors.',
        hi: 'डॉक्टर परामर्श, शुगर-बीपी जांच और जरूरतमंद वरिष्ठों के लिए चश्मे की व्यवस्था।',
      },
    },
    {
      title: { en: 'Large-Print Legal Booklets', hi: 'बड़े अक्षरों वाली कानूनी पुस्तिकाएँ' },
      detail: {
        en: 'Supports large-print educational handbooks and community legal awareness sessions on Wills, RTI, and Senior Citizen rights.',
        hi: 'बड़े अक्षरों वाली ज्ञान पुस्तिकाओं और वसीयत, आरटीआई व वरिष्ठ नागरिक अधिकारों के जागरूकता सत्रों के लिए सहयोग।',
      },
    },
    {
      title: { en: 'Community Tea & Birthday Gatherings', hi: 'सामुदायिक चाय मिलन व जन्मदिन समारोह' },
      detail: {
        en: 'Funds accessible ground-floor hall rentals, nutritious refreshments, and transport support for elders with mobility needs.',
        hi: 'सुगम हॉल का किराया, सात्विक जलपान और चलने-फिरने में असमर्थ सदस्यों के लिए वाहन सहायता।',
      },
    },
  ],
};
