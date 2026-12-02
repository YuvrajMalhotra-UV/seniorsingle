export interface BilingualText {
  en: string;
  hi: string;
}

export type QA = {
  id: string;
  q: { en: string; hi: string };
  a: { en: string; hi: string };
  keywords: string[];
  action?: { label: { en: string; hi: string }; href: string };
};

export const MITRA_COPY = {
  name: { en: 'Mitra', hi: 'मित्र' } satisfies BilingualText,
  subtitle: {
    en: 'Your friendly guide to Seniors Single',
    hi: 'सीनियर्स सिंगल में आपका साथी मार्गदर्शक',
  } satisfies BilingualText,
  buttonLabel: { en: 'Ask Mitra', hi: 'मित्र से पूछें' } satisfies BilingualText,
  buttonAria: { en: 'Chat with Mitra', hi: 'मित्र से बात करें' } satisfies BilingualText,
  teaser: {
    en: 'Hello! I am Mitra. Need help?',
    hi: 'नमस्ते! मैं मित्र हूँ। कोई मदद चाहिए?',
  } satisfies BilingualText,
  greeting: {
    en: 'Namaste! I am Mitra, your friend at Seniors Single. Tap a question below and I will answer it.',
    hi: 'नमस्ते! मैं मित्र हूँ, सीनियर्स सिंगल में आपका साथी। नीचे कोई भी प्रश्न चुनें, मैं उसका उत्तर दूँगा।',
  } satisfies BilingualText,
  fallback: {
    en: 'I am sorry, I can only answer questions about Seniors Single and this website. Please choose a question below, or talk to our team.',
    hi: 'क्षमा करें, मैं केवल सीनियर्स सिंगल और इस वेबसाइट से जुड़े प्रश्नों के उत्तर दे सकता हूँ। कृपया नीचे से कोई प्रश्न चुनें या हमारी टीम से बात करें।',
  } satisfies BilingualText,
  identityReply: {
    en: 'I am Mitra, the helper on this website. For personal help you can talk to our team.',
    hi: 'मैं मित्र हूँ, इस वेबसाइट का सहायक। व्यक्तिगत मदद के लिए आप हमारी टीम से बात कर सकते हैं।',
  } satisfies BilingualText,
  safetyHealthReply: {
    en: 'I cannot give medical advice or suggest medicines. Please speak with a doctor for medical care, and in an emergency please call 112 right away. Our volunteers can still help with monthly health check-up camps and hospital paperwork.',
    hi: 'मैं चिकित्सा सलाह या दवाई की जानकारी नहीं दे सकता हूँ। इलाज के लिए कृपया डॉक्टर से बात करें, और किसी भी आपात स्थिति में तुरंत 112 पर कॉल करें। हमारे स्वयंसेवक स्वास्थ्य जांच शिविर और अस्पताल के कागजी काम में मदद कर सकते हैं।',
  } satisfies BilingualText,
  safetyLegalFinancialReply: {
    en: 'I cannot give legal or financial advice. Our volunteers only explain general steps in plain language and guide you to our Legal Awareness guides or to speak with our team.',
    hi: 'मैं कानूनी या आर्थिक सलाह नहीं दे सकता हूँ। हमारे स्वयंसेवक केवल सरल भाषा में सामान्य जानकारी समझाते हैं और आपको हमारी कानूनी जागरूकता मार्गदर्शिका दिखाते हैं।',
  } satisfies BilingualText,
  grievanceReply: {
    en: 'Seniors Single does not have a grievance or legal complaint form. If you would like someone to explain our Will or RTI guides or talk with you calmly, please call or WhatsApp our team below.',
    hi: 'सीनियर्स सिंगल पर शिकायत या कानूनी आवेदन भरने का कोई फॉर्म नहीं है। यदि आप चाहते हैं कि कोई आपको वसीयत या RTI मार्गदर्शिका समझाए या आपसे बात करे, तो कृपया नीचे दिए गए नंबर पर कॉल या व्हाट्सएप करें।',
  } satisfies BilingualText,
  multiMatchIntro: {
    en: 'I found a few topics that match your question. Please tap the one you meant:',
    hi: 'आपके प्रश्न से मिलते-जुलते कुछ विषय नीचे दिए गए हैं। कृपया सही प्रश्न चुनें:',
  } satisfies BilingualText,
  talkToPersonIntro: {
    en: 'You can call our team directly or send a WhatsApp message using the buttons below:',
    hi: 'आप नीचे दिए गए विकल्पों से हमारी टीम को सीधे कॉल या व्हाट्सएप संदेश भेज सकते हैं:',
  } satisfies BilingualText,
  startOver: { en: 'Start over', hi: 'फिर से शुरू करें' } satisfies BilingualText,
  close: { en: 'Close', hi: 'बंद करें' } satisfies BilingualText,
  askAnother: { en: 'Ask another question', hi: 'एक और प्रश्न पूछें' } satisfies BilingualText,
  talkToPersonBtn: { en: 'Talk to a person', hi: 'किसी व्यक्ति से बात करें' } satisfies BilingualText,
  inputLabel: { en: 'Ask Mitra a question', hi: 'मित्र से कोई प्रश्न पूछें' } satisfies BilingualText,
  inputPlaceholder: { en: 'Ask Mitra a question', hi: 'मित्र से कोई प्रश्न पूछें' } satisfies BilingualText,
  send: { en: 'Send', hi: 'भेजें' } satisfies BilingualText,
  allQuestionsHeading: { en: 'Tap a question:', hi: 'कोई प्रश्न चुनें:' } satisfies BilingualText,
};

// TODO: Replace 91XXXXXXXXXX with the verified NGO WhatsApp number (country code + 10 digits)
export const WHATSAPP_NUMBER_PLACEHOLDER = '91XXXXXXXXXX';

export function buildWhatsAppUrl(language: 'en' | 'hi'): string {
  const message =
    language === 'hi'
      ? 'नमस्ते, मैं सीनियर्स सिंगल के बारे में जानकारी चाहता/चाहती हूँ।'
      : 'Hello, I would like to know more about Seniors Single.';
  return `https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodeURIComponent(message)}`;
}

// Non-developers can freely edit the questions, answers, keywords, and links below.
export const MITRA_QA: QA[] = [
  {
    id: 'what-is-seniors-single',
    q: {
      en: 'What is Seniors Single?',
      hi: 'सीनियर्स सिंगल क्या है?',
    },
    a: {
      en: 'Seniors Single is a family-like community for single senior citizens (60+) who live alone. We share clear guides on writing a will and filing an RTI, and offer medical guidance and fun gatherings, so nobody feels alone.',
      hi: 'सीनियर्स सिंगल अकेले रहने वाले वरिष्ठ नागरिकों (60 वर्ष और अधिक) का एक परिवार जैसा समुदाय है। हम वसीयत और RTI की सरल मार्गदर्शिकाएँ साझा करते हैं, तथा स्वास्थ्य मार्गदर्शन व मिलन कार्यक्रमों में मदद करते हैं, ताकि कोई अकेला महसूस न करे।',
    },
    keywords: [
      'seniors single',
      'about us',
      'what is',
      'organization',
      'organisation',
      'ngo',
      'community',
      'trust',
      'kya hai',
      'sanstha',
      'सीनियर्स सिंगल',
      'क्या है',
      'संस्था',
      'समुदाय',
      'संगठन',
    ],
    action: {
      label: { en: 'Open About Us page', hi: 'हमारे बारे में पृष्ठ खोलें' },
      href: '/about',
    },
  },
  {
    id: 'who-can-join',
    q: {
      en: 'Who can become a member?',
      hi: 'सदस्य कौन बन सकता है?',
    },
    a: {
      en: 'Any single senior aged 60 or above can join, whether widowed, separated, divorced, unmarried or without children nearby.',
      hi: '60 वर्ष या उससे अधिक आयु का कोई भी अकेला वरिष्ठ नागरिक जुड़ सकता है, चाहे वह विधवा/विधुर हो, अलग रह रहा हो, तलाकशुदा हो, अविवाहित हो या पास में संतान न हो।',
    },
    keywords: [
      'who can join',
      'who can become',
      'eligible',
      'eligibility',
      'age limit',
      '60',
      'widow',
      'widower',
      'divorced',
      'separated',
      'unmarried',
      'kaun ban sakta',
      'sadasya kaun',
      'सदस्य कौन',
      'कौन बन सकता',
      'उम्र',
      'आयु',
      'विधवा',
      'विधुर',
      'अकेला',
    ],
  },
  {
    id: 'how-to-join',
    q: {
      en: 'How do I become a member?',
      hi: 'मैं सदस्य कैसे बनूँ?',
    },
    a: {
      en: 'There is no form to fill! To become a member, simply call us on +91 98100 00000 (or message us on WhatsApp) and our coordinator will warmly welcome you. [TODO: add membership fee details or "Membership is free"]',
      hi: 'कोई फॉर्म भरने की जरूरत नहीं है! सदस्य बनने के लिए बस हमें +91 98100 00000 पर कॉल करें (या व्हाट्सएप पर संदेश भेजें)—हमारा समन्वयक आपसे सीधे बात करके आपका स्वागत करेगा। [TODO: सदस्यता शुल्क की जानकारी जोड़ें]',
    },
    keywords: [
      'membership',
      'membership form',
      'form',
      'forms',
      'how to join',
      'become a member',
      'join',
      'register',
      'apply',
      'sign up',
      'sadasyata',
      'sadasya kaise',
      'kaise bane',
      'kaise jude',
      'फॉर्म',
      'सदस्यता',
      'सदस्य कैसे',
      'कैसे जुड़ें',
    ],
    action: {
      label: { en: 'Open Contact page to call', hi: 'कॉल करने के लिए संपर्क पृष्ठ खोलें' },
      href: '/contact',
    },
  },
  {
    id: 'services',
    q: {
      en: 'What services do you offer?',
      hi: 'आप कौन-कौन सी सेवाएँ देते हैं?',
    },
    a: {
      en: 'We offer plain-language guides on Writing a Will and Filing an RTI, Medical Help and Guidance, and Entertainment & Cultural Programs.',
      hi: 'हम वसीयत लिखने और RTI दाखिल करने की सरल मार्गदर्शिकाएँ, चिकित्सा मार्गदर्शन और मनोरंजन व सांस्कृतिक कार्यक्रम प्रदान करते हैं।',
    },
    keywords: [
      'services',
      'what do you do',
      'programs',
      'help available',
      'seva',
      'sevayen',
      'सेवा',
      'सेवाएँ',
      'सेवाएं',
      'क्या मदद',
    ],
    action: {
      label: { en: 'Open Services page', hi: 'सेवाएँ पृष्ठ खोलें' },
      href: '/services',
    },
  },
  {
    id: 'who-can-write-will',
    q: {
      en: 'Who can write a will?',
      hi: 'वसीयत कौन लिख सकता है?',
    },
    a: {
      en: 'Any adult aged 18 or older who is of sound mind can write a Will in India. You can write it yourself on plain paper and sign it in front of two independent witnesses. This is general information, not legal advice.',
      hi: 'भारत में 18 वर्ष या उससे अधिक आयु का कोई भी स्वस्थ मस्तिष्क वाला वयस्क वसीयत लिख सकता है। आप सादे कागज पर स्वयं लिखकर दो स्वतंत्र गवाहों के सामने हस्ताक्षर कर सकते हैं। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',
    },
    keywords: [
      'who can write a will',
      'who can write will',
      'will eligibility',
      'sound mind',
      'वसीयत कौन लिख सकता',
      'वसीयत कौन',
      'कौन वसीयत लिख सकता',
    ],
    action: {
      label: { en: 'Read the full guide', hi: 'पूरी मार्गदर्शिका पढ़ें' },
      href: '/legal-awareness/will',
    },
  },
  {
    id: 'how-to-write-will',
    q: {
      en: 'How do I write a will?',
      hi: 'वसीयत कैसे लिखें?',
    },
    a: {
      en: 'Write your full name and age, list your assets clearly, name who receives each item, choose an Executor, and sign before two independent witnesses. Read our step-by-step guide for full details and a checklist. This is general information, not legal advice.',
      hi: 'अपना पूरा नाम व आयु लिखें, अपनी संपत्तियों की सूची बनाएं, किसे क्या मिलेगा यह साफ लिखें, एक निष्पादक चुनें और दो स्वतंत्र गवाहों के सामने हस्ताक्षर करें। विस्तार से जानने के लिए हमारी गाइड पढ़ें। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',
    },
    keywords: [
      'will',
      'vasiyat',
      'vasiyatnama',
      'wasiyat',
      'wasiyatnama',
      'write a will',
      'how to write a will',
      'how to write will',
      'testament',
      'property will',
      'वसीयत',
      'वसीयतनामा',
      'वसीयत कैसे लिखें',
      'वसीयत कैसे',
    ],
    action: {
      label: { en: 'Read the full guide', hi: 'पूरी मार्गदर्शिका पढ़ें' },
      href: '/legal-awareness/will',
    },
  },
  {
    id: 'who-can-file-rti',
    q: {
      en: 'Who can file an RTI?',
      hi: 'RTI कौन दाखिल कर सकता है?',
    },
    a: {
      en: 'Any citizen of India can file an RTI application to ask government offices or public authorities for official information—no reason is needed. This is general information, not legal advice.',
      hi: 'भारत का कोई भी नागरिक सरकारी विभागों या सार्वजनिक संस्थाओं से आधिकारिक जानकारी पाने के लिए RTI आवेदन कर सकता है—इसके लिए कोई कारण बताना जरूरी नहीं है। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',
    },
    keywords: [
      'who can file rti',
      'who can file an rti',
      'rti eligibility',
      'citizen rti',
      'rti कौन दाखिल',
      'आरटीआई कौन',
      'सूचना का अधिकार कौन',
    ],
    action: {
      label: { en: 'Read the full guide', hi: 'पूरी मार्गदर्शिका पढ़ें' },
      href: '/legal-awareness/rti',
    },
  },
  {
    id: 'how-to-file-rti',
    q: {
      en: 'How do I file an RTI?',
      hi: 'RTI कैसे दाखिल करें?',
    },
    a: {
      en: 'Write a short application to the Public Information Officer (PIO) of the concerned office, include the ₹10 fee (free for BPL cardholders), and send it by Speed Post or online. Read our guide for the 8 steps and a sample letter. This is general information, not legal advice.',
      hi: 'संबंधित दफ्तर के जन सूचना अधिकारी (PIO) को संक्षिप्त पत्र लिखें, ₹10 शुल्क लगाएं (BPL कार्ड वालों के लिए निःशुल्क) और स्पीड पोस्ट या ऑनलाइन पोर्टल से भेजें। पूरे 8 कदम और नमूना पत्र हमारी गाइड में पढ़ें। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',
    },
    keywords: [
      'rti',
      'right to information',
      'how to file rti',
      'how to file an rti',
      'file rti',
      'rti fee',
      'rti letter',
      'pension query',
      'government office',
      'सूचना का अधिकार',
      'आरटीआई',
      'आरटीआई कैसे',
      'पेंशन',
    ],
    action: {
      label: { en: 'Read the full guide', hi: 'पूरी मार्गदर्शिका पढ़ें' },
      href: '/legal-awareness/rti',
    },
  },

  {
    id: 'medical-help',
    q: {
      en: 'I need medical help. What can you do?',
      hi: 'मुझे चिकित्सा सहायता चाहिए, आप क्या कर सकते हैं?',
    },
    a: {
      en: 'We help with monthly health check-up camps, hospital paperwork, finding trusted doctors and recovery check-ins. We do not give medical advice. In an emergency, call 112 immediately.',
      hi: 'हम मासिक स्वास्थ्य जांच शिविर, अस्पताल के कागजात, अच्छे डॉक्टर खोजने और बीमारी के बाद हाल-चाल रखने में मदद करते हैं। हम चिकित्सकीय सलाह नहीं देते। आपात स्थिति में कृपया तुरंत 112 पर कॉल करें।',
    },
    keywords: [
      'medical',
      'health',
      'doctor',
      'hospital',
      'checkup',
      'camp',
      'sick',
      'illness',
      'emergency',
      '112',
      'chikitsa',
      'dawai',
      'चिकित्सा',
      'स्वास्थ्य',
      'डॉक्टर',
      'अस्पताल',
      'बीमार',
      'शिविर',
    ],
    action: {
      label: { en: 'View emergency & contact numbers', hi: 'आपात व संपर्क नंबर देखें' },
      href: '/contact',
    },
  },
  {
    id: 'events',
    q: {
      en: 'What gatherings and events do you hold?',
      hi: 'आप किस तरह के कार्यक्रम आयोजित करते हैं?',
    },
    a: {
      en: 'We celebrate birthday gatherings, old music evenings, poetry circles, tambola, and gentle day picnics. Visit our Past Gatherings page to see what we have celebrated so far.',
      hi: 'हम जन्मदिन समारोह, पुराने गीतों की शाम, कविता गोष्ठी, तंबोला और पिकनिक आयोजित करते हैं। अब तक हुए आयोजनों की झलक देखने के लिए कृपया गतिविधियाँ पृष्ठ देखें।',
    },
    keywords: [
      'event',
      'events',
      'activities',
      'past',
      'picnic',
      'birthday',
      'music',
      'gathering',
      'gatherings',
      'karyakram',
      'कार्यक्रम',
      'गतिविधियाँ',
      'पिकनिक',
      'संगीत',
      'जन्मदिन',
    ],
    action: {
      label: { en: 'See Past Gatherings', hi: 'पिछले कार्यक्रम देखें' },
      href: '/activities',
    },
  },
  {
    id: 'donate',
    q: {
      en: 'How can I donate?',
      hi: 'मैं दान कैसे कर सकता/सकती हूँ?',
    },
    a: {
      en: 'UPI, bank transfer and QR code details are on our Donate page, and every rupee goes toward senior welfare activities. [TODO: add 80G details if applicable]',
      hi: 'UPI, बैंक ट्रांसफर और QR कोड की पूरी जानकारी हमारे दान पृष्ठ पर उपलब्ध है, और हर रुपया वरिष्ठ जनों के कल्याण कार्यों में लगता है। [TODO: यदि लागू हो तो 80G विवरण जोड़ें]',
    },
    keywords: [
      'donate',
      'donation',
      'daan',
      'bank transfer',
      'upi',
      'qr code',
      'contribute',
      '80g',
      'charity',
      'दान',
      'सहयोग',
      'यूपीआई',
      'खाता',
    ],
    action: {
      label: { en: 'Open Donate page', hi: 'दान पृष्ठ खोलें' },
      href: '/donate',
    },
  },
  {
    id: 'office-timings',
    q: {
      en: 'Where is your office and what are your timings?',
      hi: 'आपका कार्यालय कहाँ है और समय क्या है?',
    },
    a: {
      en: 'Our office is at 42 Shanti Vihar Community Centre, Sector 14, New Delhi – 110092, open Monday to Saturday, 10:00 AM to 5:00 PM. Call +91 98100 00000 or see the map on our Contact page. [TODO: real address and timings]',
      hi: 'हमारा कार्यालय 42 शांति विहार कम्युनिटी सेंटर, सेक्टर 14, नई दिल्ली – 110092 पर स्थित है और सोमवार से शनिवार, सुबह 10:00 बजे से शाम 5:00 बजे तक खुला रहता है। आप +91 98100 00000 पर कॉल कर सकते हैं या संपर्क पृष्ठ पर नक्शा देख सकते हैं। [TODO: असली पता और समय जोड़ें]',
    },
    keywords: [
      'office',
      'address',
      'location',
      'where',
      'timings',
      'hours',
      'open',
      'map',
      'karyalaya',
      'pata',
      'samay',
      'कार्यालय',
      'पता',
      'कहाँ',
      'समय',
      'मानचित्र',
      'नक्शा',
    ],
    action: {
      label: { en: 'Open Contact page & map', hi: 'संपर्क पृष्ठ और नक्शा खोलें' },
      href: '/contact',
    },
  },
  {
    id: 'text-size-hindi',
    q: {
      en: 'How do I listen to a page or choose Hindi/English again?',
      hi: 'मैं पेज कैसे सुनूँ या भाषा फिर से कैसे चुनूँ?',
    },
    a: {
      en: 'Every page already uses large, high-contrast letters for comfortable reading, and you can tap "Listen to Page" at the top to hear it aloud. Language is chosen at the start when the site opens—if you would like to choose again from the beginning, click the Seniors Single logo at the top.',
      hi: 'आसान पढ़ाई के लिए पूरी वेबसाइट पहले से ही बड़े और स्पष्ट अक्षरों में है, और आप ऊपर "पेज सुनें" दबाकर पेज सुन भी सकते हैं। भाषा वेबसाइट शुरू होते समय चुनी जाती है—यदि आप फिर से भाषा चुनना चाहते हैं, तो ऊपर सीनियर्स सिंगल लोगो पर क्लिक करें।',
    },
    keywords: [
      'text size',
      'bigger',
      'font',
      'large text',
      'contrast',
      'switch to hindi',
      'hindi',
      'language',
      'bhasha',
      'akshar',
      'bade',
      'listen',
      'read aloud',
      'अक्षर',
      'बड़े',
      'हिन्दी',
      'हिंदी',
      'भाषा',
      'सुनें',
    ],
  },
  {
    id: 'books-legal',
    q: {
      en: 'Do you have books and legal guides?',
      hi: 'क्या आपके पास किताबें और कानूनी जानकारी है?',
    },
    a: {
      en: 'Yes! Our Books page has easy large-print handbooks, and our Legal Awareness page explains wills, RTI, senior citizen rights and the Maintenance Act in simple words.',
      hi: 'जी हाँ! हमारे पुस्तकें पृष्ठ पर बड़े अक्षरों वाली आसान पुस्तिकाएँ हैं, और कानूनी जानकारी पृष्ठ पर वसीयत, RTI, वरिष्ठ नागरिक अधिकार व भरण-पोषण कानून सरल शब्दों में समझाए गए हैं।',
    },
    keywords: [
      'book',
      'books',
      'handbook',
      'reading',
      'legal',
      'guide',
      'guides',
      'rights',
      'maintenance act',
      'laws',
      'kitab',
      'kanooni',
      'किताब',
      'किताबें',
      'पुस्तक',
      'पुस्तकें',
      'कानूनी',
      'अधिकार',
    ],
    action: {
      label: { en: 'Open Legal Awareness page', hi: 'कानूनी जानकारी पृष्ठ खोलें' },
      href: '/legal-awareness',
    },
  },
  {
    id: 'talk-to-person',
    q: {
      en: 'Can I talk to a real person?',
      hi: 'क्या मैं किसी व्यक्ति से बात कर सकता/सकती हूँ?',
    },
    a: {
      en: 'Of course! I am Mitra, a website helper, but our team is happy to talk to you. Call or message us below. [TODO: add real number]',
      hi: 'ज़रूर! मैं मित्र हूँ, वेबसाइट का सहायक, लेकिन हमारी टीम आपसे बात करने के लिए तैयार है। नीचे दिए गए नंबर पर कॉल या संदेश करें। [TODO: असली नंबर जोड़ें]',
    },
    keywords: [
      'real person',
      'human',
      'talk to',
      'speak to',
      'call',
      'phone number',
      'helpline',
      'contact',
      'baat karna',
      'vyakti',
      'insaan',
      'व्यक्ति',
      'बात',
      'कॉल',
      'फोन',
      'नंबर',
      'संपर्क',
    ],
    action: {
      label: { en: 'Open Contact page', hi: 'संपर्क पृष्ठ खोलें' },
      href: '/contact',
    },
  },
];

export type MatchResult =
  | { kind: 'identity' }
  | { kind: 'safety-health' }
  | { kind: 'safety-legal-financial' }
  | { kind: 'grievance' }
  | { kind: 'single'; qa: QA }
  | { kind: 'multi'; options: QA[] }
  | { kind: 'none' };

const IDENTITY_PATTERNS = [
  'who are you',
  'what are you',
  'are you human',
  'are you a robot',
  'are you a bot',
  'are you ai',
  'tum kaun',
  'aap kaun',
  'kya ho tum',
  'कौन हो',
  'कौन हैं',
  'इंसान',
  'बॉट',
  'रोबोट',
];

const SAFETY_HEALTH_PATTERNS = [
  'medicine',
  'tablet',
  'capsule',
  'dosage',
  'dose',
  'prescription',
  'chest pain',
  'heart attack',
  'bleeding',
  'unconscious',
  'symptom',
  'dawai',
  'goli',
  'दवाई',
  'दवा',
  'गोली',
  'इलाज बताओ',
  'सीने में दर्द',
];

const SAFETY_FINANCIAL_PATTERNS = [
  'invest',
  'mutual fund',
  'stock market',
  'share market',
  'crypto',
  'loan interest',
  'tax return',
  'court case',
  'lawsuit',
  'निवेश',
  'शेयर बाजार',
  'मुकदमा',
];

const GRIEVANCE_PATTERNS = [
  'grievance',
  'grievances',
  'complaint',
  'complaints',
  'shikayat',
  'शिकायत',
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesKeyword(query: string, keyword: string): boolean {
  const cleanKeyword = keyword.trim().toLowerCase();
  if (!cleanKeyword) return false;

  const isAscii = /^[\x00-\x7F]+$/.test(cleanKeyword);
  if (!isAscii) {
    return query.includes(cleanKeyword);
  }

  // Whole word/phrase match for ASCII keywords avoids false substring hits like "will" in "willing" or short noise
  const boundaryRegex = new RegExp(`(^|[^a-z0-9])${escapeRegex(cleanKeyword)}($|[^a-z0-9])`, 'i');
  if (boundaryRegex.test(query)) return true;

  // Allow prefix/contains matching for longer distinctive words (e.g. "vasiyat" <-> "vasiyatnama")
  if (cleanKeyword.length >= 5) {
    return query.includes(cleanKeyword);
  }

  return false;
}

export function matchMitraQuery(rawInput: string): MatchResult {
  const query = rawInput.trim().toLowerCase();
  if (!query) return { kind: 'none' };

  if (IDENTITY_PATTERNS.some((p) => matchesKeyword(query, p))) {
    return { kind: 'identity' };
  }

  if (SAFETY_HEALTH_PATTERNS.some((p) => matchesKeyword(query, p))) {
    return { kind: 'safety-health' };
  }

  if (SAFETY_FINANCIAL_PATTERNS.some((p) => matchesKeyword(query, p))) {
    return { kind: 'safety-legal-financial' };
  }

  if (GRIEVANCE_PATTERNS.some((p) => matchesKeyword(query, p))) {
    return { kind: 'grievance' };
  }

  // Reverse prefix check so e.g. user typing "vasiyat" also catches "vasiyatnama"
  const queryTokens = query.split(/[\s,?.!।/]+/).filter((t) => t.length >= 4);

  const scored = MITRA_QA.map((qa) => {
    let score = 0;

    for (const kw of qa.keywords) {
      const cleanKw = kw.toLowerCase();
      if (query === cleanKw) {
        score += 20;
      } else if (matchesKeyword(query, cleanKw)) {
        score += cleanKw.includes(' ') ? 12 : 8;
      } else if (
        queryTokens.some((tok) =>
          /^[\x00-\x7F]+$/.test(tok)
            ? tok.length >= 5 && cleanKw.includes(tok)
            : cleanKw.includes(tok)
        )
      ) {
        score += 5;
      }
    }

    // Light check against question wording itself
    const qEn = qa.q.en.toLowerCase();
    const qHi = qa.q.hi.toLowerCase();
    if (query.length >= 4 && (qEn.includes(query) || qHi.includes(query))) {
      score += 10;
    }

    return { qa, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return { kind: 'none' };
  }

  if (scored.length === 1) {
    return { kind: 'single', qa: scored[0].qa };
  }

  const topScore = scored[0].score;
  const secondScore = scored[1].score;

  // If the best match stands clearly ahead of the runner-up, answer it directly
  if (topScore >= secondScore + 4) {
    return { kind: 'single', qa: scored[0].qa };
  }

  return {
    kind: 'multi',
    options: scored.slice(0, 3).map((s) => s.qa),
  };
}
