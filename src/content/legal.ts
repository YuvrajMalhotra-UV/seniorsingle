// Central read-only Legal Awareness content & fact configuration for Will and RTI guides.
// Edit facts, fees, deadlines, and official portal URLs here without touching page layouts.
// TODO: Ask a native Hindi speaker to review all Hindi guide text before launch.

export interface BilingualText {
  en: string;
  hi: string;
}

export interface GuideStep {
  number: number;
  title: BilingualText;
  summary: BilingualText;
  moreDetails: BilingualText;
}

export interface GuideFaq {
  q: BilingualText;
  a: BilingualText;
}

export interface GuideSection {
  id: string;
  label: BilingualText;
}

// Single config value for "Last checked: <Month Year>" on both pages
export const LEGAL_LAST_CHECKED: BilingualText = {
  en: 'November 2026',
  hi: 'नवंबर 2026',
};

// TODO: Re-check all fees, appeal timelines, and official portal URLs before launch.
export const RTI_FACTS = {
  centralFeeRs: '10', // TODO: Verify Central Government RTI application fee (currently ₹10)
  normalReplyDays: '30', // TODO: Verify standard reply deadline (currently 30 days)
  urgentReplyHours: '48', // TODO: Verify life-or-liberty deadline (currently 48 hours)
  firstAppealDays: '30', // TODO: Verify First Appeal filing window (currently 30 days)
  secondAppealDays: '90', // TODO: Verify Second Appeal filing window (currently 90 days)
  appealFeeRs: '0', // TODO: Verify Central RTI appeal fee (currently ₹0)
  portalUrl: 'https://rtionline.gov.in', // TODO: Re-check official Central RTI Online portal URL
  cicUrl: 'https://cic.gov.in', // TODO: Re-check official Central Information Commission URL
};

export const LEGAL_SHARED_COPY = {
  disclaimerTitle: {
    en: 'Important Note',
    hi: 'महत्वपूर्ण सूचना',
  } satisfies BilingualText,
  disclaimerBody: {
    en: 'This page gives general information in simple words. It is not legal advice. Laws and fees can change and differ by state. For your own situation please speak to a qualified lawyer.',
    hi: 'यह पेज केवल सरल शब्दों में सामान्य जानकारी देता है। यह कानूनी सलाह नहीं है। कानून और शुल्क बदल सकते हैं और राज्य के अनुसार अलग हो सकते हैं। अपनी व्यक्तिगत स्थिति के लिए कृपया किसी योग्य वकील से बात करें।',
  } satisfies BilingualText,
  inPersonHeading: {
    en: 'Need someone to explain this in person?',
    hi: 'क्या आप चाहते हैं कि कोई इसे आपको आमने-सामने या फोन पर समझाए?',
  } satisfies BilingualText,
  inPersonBody: {
    en: 'Our volunteers are happy to explain these general steps in simple language. We do not draft wills, file RTIs, or collect your documents—please read, download, or talk to us if you need guidance.',
    hi: 'हमारे स्वयंसेवक आपको ये सामान्य चरण सरल भाषा में समझाने के लिए हमेशा तैयार हैं। हम वसीयत नहीं लिखते, RTI दाखिल नहीं करते और आपके कागज़ात जमा नहीं करते—आप यहाँ पढ़ सकते हैं, डाउनलोड कर सकते हैं, या मार्गदर्शन के लिए हमसे बात कर सकते हैं।',
  } satisfies BilingualText,
  callUs: { en: 'Call us', hi: 'हमें कॉल करें' } satisfies BilingualText,
  whatsappUs: { en: 'WhatsApp us', hi: 'व्हाट्सएप करें' } satisfies BilingualText,
  onThisPage: { en: 'On this page:', hi: 'इस पेज पर:' } satisfies BilingualText,
  moreDetails: { en: 'More details', hi: 'अधिक जानकारी' } satisfies BilingualText,
  hideDetails: { en: 'Hide details', hi: 'जानकारी छिपाएँ' } satisfies BilingualText,
  lastCheckedPrefix: { en: 'Last checked:', hi: 'अंतिम जाँच:' } satisfies BilingualText,
  listenBtn: { en: 'Listen to this page', hi: 'यह पेज सुनें' } satisfies BilingualText,
  downloadBtn: { en: 'Download this page', hi: 'यह पेज डाउनलोड करें' } satisfies BilingualText,
  downloadedMsg: { en: 'Downloaded!', hi: 'डाउनलोड हो गया!' } satisfies BilingualText,
  checklistNote: {
    en: 'For your own reference only. Nothing is sent or saved anywhere.',
    hi: 'यह केवल आपकी अपनी सुविधा के लिए है। यहाँ से कोई जानकारी कहीं भेजी या सेव नहीं की जाती।',
  } satisfies BilingualText,
};

export const WILL_GUIDE_DATA = {
  title: {
    en: 'How to Write a Will (Vasiyatnama)',
    hi: 'वसीयत (वसीयतनामा) कैसे लिखें',
  },
  summary: {
    en: 'A simple, step-by-step guide explaining who can write a will, how to make one on plain paper, and common mistakes to avoid.',
    hi: 'सादे कागज पर वसीयत कौन लिख सकता है, इसे सही तरीके से कैसे बनाएँ और किन गलतियों से बचें—पूरी सरल जानकारी।',
  },
  sectionsNav: [
    { id: 'what-is-will', label: { en: 'What & Why', hi: 'वसीयत क्या है' } },
    { id: 'who-can-write', label: { en: 'Who Can Write', hi: 'कौन लिख सकता है' } },
    { id: 'will-steps', label: { en: 'Step by Step', hi: 'कदम-दर-कदम' } },
    { id: 'will-ready', label: { en: 'Keep Ready', hi: 'तैयारी सूची' } },
    { id: 'will-mistakes', label: { en: 'Mistakes', hi: 'आम गलतियाँ' } },
    { id: 'will-faq', label: { en: 'FAQ', hi: 'अक्सर पूछे सवाल' } },
  ] satisfies GuideSection[],

  whatIsWill: {
    heading: { en: '1. What is a will?', hi: '1. वसीयत (वसीयतनामा) क्या है?' },
    paragraphs: {
      en: [
        'A will (vasiyatnama) is a written statement of who should receive your money, house and belongings after you pass away.',
        'It only takes effect after your death, and you can change it any time while you are alive.',
      ],
      hi: [
        'वसीयत (वसीयतनामा) एक लिखित बयान है जिसमें आप बताते हैं कि आपके बाद आपका पैसा, घर और सामान किसे मिलना चाहिए।',
        'यह केवल आपके जीवन के बाद लागू होती है, और आप जब तक जीवित हैं, तब तक इसे कभी भी बदल सकते हैं।',
      ],
    },
  },

  whyMakeOne: {
    heading: { en: '2. Why make one?', hi: '2. वसीयत बनाना क्यों ज़रूरी है?' },
    paragraphs: {
      en: [
        'Without a will, your property goes by the law of inheritance that applies to your religion, which may not match your wishes.',
        'This matters most for people who live alone, because a clear will saves your loved ones, or the people you care about, from confusion and disputes.',
      ],
      hi: [
        'वसीयत न होने पर आपकी संपत्ति आपके धर्म पर लागू होने वाले उत्तराधिकार कानून के अनुसार बँटती है, जो आपकी इच्छा से अलग हो सकता है।',
        'अकेले रहने वाले वरिष्ठ नागरिकों के लिए यह और भी ज़रूरी है, क्योंकि स्पष्ट वसीयत आपके अपनों या उन लोगों को उलझन और विवाद से बचाती है जिनकी आप परवाह करते हैं।',
      ],
    },
  },

  whoCanWrite: {
    heading: { en: '3. Who can write a will?', hi: '3. वसीयत कौन लिख सकता है?' },
    bullets: {
      en: [
        'Anyone who is 18 or older and of sound mind, meaning you understand what you are doing.',
        'You must make it freely, without pressure, fear, fraud or undue influence from anyone.',
        'You do not need a lawyer to write a valid will, although getting one to look at it is wise.',
        'Illness or old age alone does not stop you from making a will, as long as you understand what you are doing. For seniors, a doctor’s certificate that you are of sound mind at the time of signing is recommended, as it can help prevent disputes later.',
      ],
      hi: [
        '18 वर्ष या उससे अधिक उम्र का कोई भी व्यक्ति जो स्वस्थ दिमाग (साउंड माइंड) का हो, यानी जो समझता हो कि वह क्या कर रहा है।',
        'वसीयत पूरी तरह अपनी मर्जी से लिखी जानी चाहिए—बिना किसी दबाव, डर, धोखे या जोर-जबरदस्ती के।',
        'वैध वसीयत लिखने के लिए वकील होना ज़रूरी नहीं है, हालांकि एक बार किसी वकील को दिखा लेना समझदारी है।',
        'सिर्फ बीमारी या बढ़ती उम्र आपको वसीयत लिखने से नहीं रोकती, जब तक आप अपनी बात ठीक से समझते हैं। वरिष्ठ जनों के लिए हस्ताक्षर के समय डॉक्टर का मानसिक स्वास्थ्य प्रमाणपत्र साथ रखना अच्छा रहता है, ताकि बाद में कोई विवाद न हो।',
      ],
    },
    religionNoteTitle: {
      en: 'Religion & Inheritance Law Note',
      hi: 'धर्म और उत्तराधिकार कानून की ज़रूरी बात',
    },
    religionNoteBody: {
      en: 'The Indian Succession Act, 1925 covers Hindus, Sikhs, Jains, Buddhists, Christians and Parsis. For Muslims, personal law applies and generally allows willing away only up to one third of the property without the heirs’ consent. Muslim readers should ask a qualified person about their rules.',
      hi: 'भारतीय उत्तराधिकार अधिनियम, 1925 हिंदू, सिख, जैन, बौद्ध, ईसाई और पारसी नागरिकों पर लागू होता है। मुस्लिम नागरिकों पर उनका पर्सनल लॉ लागू होता है, जिसमें आमतौर पर वारिसों की सहमति के बिना केवल एक-तिहाई संपत्ति की ही वसीयत की जा सकती है। मुस्लिम पाठकों को सलाह है कि वे अपने नियमों के लिए किसी जानकार व्यक्ति से अवश्य पूछें।',
    },
  },

  stepsHeading: {
    en: '4. Step by step: Writing a will',
    hi: '4. कदम-दर-कदम: वसीयत कैसे बनाएँ',
  },
  steps: [
    {
      number: 1,
      title: {
        en: 'List what you own and any loans',
        hi: 'अपनी संपत्ति और किसी भी कर्ज की सूची बनाएँ',
      },
      summary: {
        en: 'Make a list of your house or land, bank accounts, FDs, insurance, jewellery, other valuables and any loans.',
        hi: 'अपने घर या ज़मीन, बैंक खातों, एफडी, बीमा, गहनों, अन्य कीमती सामान और यदि कोई कर्ज है तो उसकी सूची लिख लें।',
      },
      moreDetails: {
        en: 'Write down clear account numbers, branch names, and property addresses so nothing is missed or confused with someone else’s assets. Remember that a bank nominee only collects funds temporarily—your will decides the real owner.',
        hi: 'खाता संख्या, बैंक शाखा और घर का पूरा पता साफ लिखें ताकि बाद में कोई भ्रम न रहे। याद रखें कि बैंक नॉमिनी केवल अस्थायी देखभाल करता है—असली हकदार वसीयत से तय होता है।',
      },
    },
    {
      number: 2,
      title: {
        en: 'Decide who gets what',
        hi: 'तय करें कि किसे क्या मिलेगा',
      },
      summary: {
        en: 'Decide clearly who receives each item, and name who should receive anything left over.',
        hi: 'साफ-साफ तय करें कि कौन-सी चीज़ किसे मिलेगी, और बची हुई संपत्ति किसे जाएगी उसका भी नाम लिखें।',
      },
      moreDetails: {
        en: 'You can leave assets to relatives, friends, caretakers, or a trusted charity. Adding a clear "residue" sentence for anything not named separately avoids leftover disputes.',
        hi: 'आप अपनी संपत्ति रिश्तेदारों, दोस्तों, देखभाल करने वालों या किसी विश्वसनीय धर्मार्थ संस्था को दे सकते हैं। यदि कुछ अलग से न लिखा हो तो "बाकी बची हुई संपत्ति किसे मिलेगी" यह एक वाक्य जरूर जोड़ें।',
      },
    },
    {
      number: 3,
      title: {
        en: 'Choose a trusted executor',
        hi: 'एक भरोसेमंद निष्पादक (Executor) चुनें',
      },
      summary: {
        en: 'Choose an executor, a person you trust to carry out your wishes, and ask them first.',
        hi: 'एक ऐसे भरोसेमंद व्यक्ति को चुनें जो आपके बाद आपकी इच्छाएँ पूरी करा सके, और पहले उनसे पूछ लें।',
      },
      moreDetails: {
        en: 'An executor handles paperwork, pays any bills, and hands assets to the people you named. Choosing someone reliable who is younger than you and willing to take the responsibility is helpful.',
        hi: 'निष्पादक कागज़ी काम पूरा करके संपत्ति सही लोगों तक पहुँचाने में मदद करता है। अच्छा होगा कि यह व्यक्ति आपसे उम्र में छोटा हो, भरोसेमंद हो और इसके लिए तैयार हो।',
      },
    },
    {
      number: 4,
      title: {
        en: 'Write the will clearly on plain paper',
        hi: 'सादे कागज पर सरल शब्दों में वसीयत लिखें',
      },
      summary: {
        en: 'It can be handwritten or typed on plain paper. Write the date and place, state that you are of sound mind and making it willingly, and cancel any earlier will.',
        hi: 'यह हाथ से लिखी या टाइप की हुई हो सकती है। तारीख और जगह लिखें, यह लिखें कि आप स्वस्थ दिमाग से और अपनी मर्जी से लिख रहे हैं, और पुरानी सभी वसीयतों को रद्द करें।',
      },
      moreDetails: {
        en: 'Stamp paper and notary stamps are not required by law. Number every page (for example "Page 1 of 3") and put your short signature on each page so pages cannot be swapped.',
        hi: 'कानूनन स्टांप पेपर या नोटरी मोहर ज़रूरी नहीं है। हर पेज पर पेज नंबर (जैसे 1/3, 2/3) और अपने छोटे हस्ताक्षर लिखना बहुत सुरक्षित रहता है।',
      },
    },
    {
      number: 5,
      title: {
        en: 'Sign in front of at least two witnesses',
        hi: 'कम से कम दो गवाहों के सामने हस्ताक्षर करें',
      },
      summary: {
        en: 'Both witnesses must see you sign, and then sign themselves in your presence.',
        hi: 'दोनों गवाह आपको हस्ताक्षर करते हुए देखें, और फिर आपकी मौजूदगी में खुद भी हस्ताक्षर करें।',
      },
      moreDetails: {
        en: 'Each witness should write their full name, address, phone number, and date clearly below their signature. All three people (you and both witnesses) should ideally sign at the same sitting.',
        hi: 'हर गवाह को अपने हस्ताक्षर के नीचे अपना पूरा नाम, पता, फोन नंबर और तारीख साफ लिखनी चाहिए। बेहतर है कि आप और दोनों गवाह एक ही समय बैठकर हस्ताक्षर करें।',
      },
    },
    {
      number: 6,
      title: {
        en: 'Pick independent witnesses',
        hi: 'निष्पक्ष और स्वतंत्र गवाह चुनें',
      },
      summary: {
        en: 'Choose witnesses who will not receive anything from the will, and ideally who are younger than you, so they can be reached later.',
        hi: 'ऐसे गवाह चुनें जिन्हें इस वसीयत से कुछ भी नहीं मिल रहा हो, और जो उम्र में आपसे छोटे हों ताकि ज़रूरत पड़ने पर उनसे संपर्क हो सके।',
      },
      moreDetails: {
        en: 'A person (or their spouse) who receives a gift in your will should never be a witness, because that can invalidate their gift or invite challenges.',
        hi: 'जिस व्यक्ति (या उनके जीवनसाथी) को वसीयत में कुछ मिल रहा है, वह कभी गवाह न बने—इससे उनका हिस्सा अमान्य हो सकता है या विवाद हो सकता है।',
      },
    },
    {
      number: 7,
      title: {
        en: 'Optional: Register the will',
        hi: 'वैकल्पिक लेकिन उपयोगी: वसीयत का पंजीकरण कराएँ',
      },
      summary: {
        en: 'You can register the will at the local Sub-Registrar’s office for a small fee. An unregistered will is still valid, but registering makes it harder to challenge.',
        hi: 'आप स्थानीय सब-रजिस्ट्रार दफ्तर में मामूली शुल्क देकर वसीयत पंजीकृत करा सकते हैं। बिना पंजीकरण वाली वसीयत भी वैध होती है, पर पंजीकृत वसीयत को चुनौती देना मुश्किल होता है।',
      },
      moreDetails: {
        en: 'Government registration fees vary slightly by state (TODO: check your state Sub-Registrar fee). You, both witnesses, and ID proofs are normally needed when registering.',
        hi: 'सरकारी पंजीकरण शुल्क राज्य के हिसाब से थोड़ा अलग होता है (TODO: अपने राज्य के सब-रजिस्ट्रार शुल्क की जाँच करें)। पंजीकरण के समय आपका और दोनों गवाहों का पहचान पत्र के साथ जाना ज़रूरी होता है।',
      },
    },
    {
      number: 8,
      title: {
        en: 'Store the original safely and tell your executor',
        hi: 'असली वसीयत सुरक्षित रखें और निष्पादक को बताएँ',
      },
      summary: {
        en: 'Keep the original safe (home locker, bank locker, or the registrar’s office) and tell your executor and one trusted person where it is.',
        hi: 'असली कागज सुरक्षित जगह (घर की अलमारी, बैंक लॉकर या रजिस्ट्रार दफ्तर) में रखें और अपने निष्पादक व एक भरोसेमंद व्यक्ति को जगह जरूर बताएँ।',
      },
      moreDetails: {
        en: 'A will nobody can find after you are gone cannot help anyone. Never keep the only copy sealed in a single-holder locker without anyone knowing who to contact.',
        hi: 'यदि आपके बाद किसी को वसीयत मिले ही नहीं, तो उसका कोई लाभ नहीं होगा। हमेशा किसी एक भरोसेमंद व्यक्ति को बताकर रखें कि मूल प्रति कहाँ रखी है।',
      },
    },
    {
      number: 9,
      title: {
        en: 'Review and update after life changes',
        hi: 'जीवन में बदलाव आने पर वसीयत दोबारा देखें',
      },
      summary: {
        en: 'Review your will whenever life changes (marriage, a death, new property), and make a new will if you want changes. The newest signed will replaces the older one.',
        hi: 'जीवन में बड़े बदलाव (शादी, किसी का निधन, नई संपत्ति खरीदना) होने पर वसीयत देखें और ज़रूरत हो तो नई वसीयत बनाएँ। सबसे नई हस्ताक्षरित वसीयत पुरानी की जगह ले लेती है।',
      },
      moreDetails: {
        en: 'Instead of scratching out words on an old will, it is much cleaner to write a fresh short will clearly stating that it cancels all earlier wills.',
        hi: 'पुरानी वसीयत पर काट-छाँट करने के बजाय नई साफ वसीयत लिखना और उसमें पुरानी वसीयत रद्द करने की बात लिखना सबसे सुरक्षित तरीका है।',
      },
    },
  ] satisfies GuideStep[],

  checklistHeading: {
    en: '5. Keep these ready',
    hi: '5. यह सामान और जानकारी तैयार रखें',
  },
  checklist: [
    { en: 'Your ID proof (Aadhaar, PAN, or Passport)', hi: 'आपका पहचान पत्र (आधार, पैन या पासपोर्ट)' },
    { en: 'List of property and bank accounts with account numbers', hi: 'संपत्ति और बैंक खातों की सूची (खाता संख्या सहित)' },
    { en: 'Full names and addresses of the people you want to give things to', hi: 'जिन लोगों को आप हिस्सा देना चाहते हैं उनके पूरे नाम व पते' },
    { en: 'Name and consent of your chosen executor', hi: 'आपके चुने हुए निष्पादक (Executor) का नाम और सहमति' },
    { en: 'Two independent witnesses (with their ID details)', hi: 'दो स्वतंत्र गवाह (उनके नाम व पते सहित)' },
    { en: 'A doctor’s sound-mind certificate (recommended for seniors)', hi: 'डॉक्टर का मानसिक स्वास्थ्य प्रमाणपत्र (वरिष्ठ जनों के लिए अनुशंसित)' },
  ] satisfies BilingualText[],

  mistakesHeading: {
    en: '6. Common mistakes to avoid',
    hi: '6. इन आम गलतियों से बचें',
  },
  mistakes: {
    en: [
      'Forgetting to write the date or missing your signature.',
      'Having only one witness instead of at least two witnesses.',
      'Choosing a witness who is also receiving something in the will.',
      'Writing vague property descriptions (for example "my flat" without the flat number and full address).',
      'Never telling anyone where the signed original will is kept.',
      'Forgetting to update the will after selling a property or losing a loved one.',
    ],
    hi: [
      'तारीख या अपने हस्ताक्षर लिखना भूल जाना।',
      'कम से कम दो गवाहों के बजाय केवल एक गवाह के हस्ताक्षर कराना।',
      'ऐसे व्यक्ति को गवाह बनाना जिसे खुद वसीयत में हिस्सा मिल रहा है।',
      'संपत्ति का अधूरा विवरण लिखना (जैसे पूरा पता और नंबर लिखे बिना सिर्फ "मेरा फ्लैट" लिख देना)।',
      'असली वसीयत कहाँ रखी है, यह किसी भरोसेमंद व्यक्ति को न बताना।',
      'संपत्ति बेचने या किसी प्रियजन के जाने के बाद वसीयत अपडेट न करना।',
    ],
  },

  faqHeading: {
    en: '7. Frequently asked questions',
    hi: '7. अक्सर पूछे जाने वाले प्रश्न',
  },
  faqs: [
    {
      q: { en: 'Do I need a lawyer?', hi: 'क्या वसीयत लिखने के लिए वकील ज़रूरी है?' },
      a: {
        en: 'No. Any adult of sound mind can write a valid will in simple words on plain paper without a lawyer. Still, having a qualified lawyer check it once is wise if you own property or want extra certainty.',
        hi: 'नहीं। स्वस्थ दिमाग का कोई भी वयस्क बिना वकील के सादे कागज पर सरल शब्दों में वैध वसीयत लिख सकता है। फिर भी, यदि आपके पास मकान/ज़मीन है तो एक बार वकील को दिखा लेना समझदारी है।',
      },
    },
    {
      q: { en: 'Do I need to register it?', hi: 'क्या वसीयत का पंजीकरण कराना ज़रूरी है?' },
      a: {
        en: 'No, registration is optional under Indian law. An unregistered will signed properly with two witnesses is valid. However, registering at the Sub-Registrar’s office gives extra safety and makes disputes less likely.',
        hi: 'नहीं, भारतीय कानून में पंजीकरण वैकल्पिक है। दो गवाहों के सामने सही ढंग से हस्ताक्षरित अपंजीकृत वसीयत भी पूरी तरह वैध होती है। हालांकि, सब-रजिस्ट्रार दफ्तर में पंजीकरण कराने से इसकी विश्वसनीयता बहुत बढ़ जाती है।',
      },
    },
    {
      q: { en: 'Can I change my will?', hi: 'क्या मैं बाद में अपनी वसीयत बदल सकता/सकती हूँ?' },
      a: {
        en: 'Yes, you can change or cancel your will as many times as you like during your lifetime, as long as you are of sound mind. A newer signed will replaces all earlier ones.',
        hi: 'जी हाँ, जब तक आप जीवित और स्वस्थ दिमाग के हैं, आप जितनी बार चाहें अपनी वसीयत बदल या रद्द कर सकते हैं। सबसे नई हस्ताक्षरित वसीयत पुरानी सभी वसीयतों को रद्द कर देती है।',
      },
    },
    {
      q: {
        en: 'Can I leave property to a friend or a charity?',
        hi: 'क्या मैं किसी दोस्त या धर्मार्थ संस्था को संपत्ति दे सकता/सकती हूँ?',
      },
      a: {
        en: 'Yes, under the Indian Succession Act, 1925 you may generally leave your self-acquired assets to a friend, caretaker, or registered charity. Note that Muslim personal law follows different rules (up to one third without heirs’ consent).',
        hi: 'जी हाँ, भारतीय उत्तराधिकार अधिनियम, 1925 के अंतर्गत आप अपनी स्व-अर्जित संपत्ति किसी मित्र, देखभाल करने वाले या विश्वसनीय संस्था को दे सकते हैं। मुस्लिम पर्सनल लॉ में नियम अलग हैं (वारिसों की सहमति के बिना आमतौर पर एक-तिहाई हिस्सा)।',
      },
    },
    {
      q: { en: 'What happens if I do not make a will?', hi: 'अगर मैं वसीयत न बनाऊँ तो क्या होगा?' },
      a: {
        en: 'Your property and savings will be distributed according to the statutory inheritance law applicable to your religion, which may take longer for family members and may not match who you actually wanted to care for.',
        hi: 'आपकी संपत्ति और बचत आपके धर्म पर लागू होने वाले कानूनी उत्तराधिकार नियमों के अनुसार बँटेगी। इसमें समय व कागज़ी परेशानी अधिक हो सकती है और शायद आपकी असली इच्छा पूरी न हो।',
      },
    },
    {
      q: { en: 'Does a notary stamp make a will valid?', hi: 'क्या नोटरी की मोहर से वसीयत वैध बनती है?' },
      a: {
        en: 'No. Notarisation is not required for a will and does not replace the legal requirement of your signature plus two independent witnesses. What makes a will valid is your clear wish, your signature, and two proper witnesses.',
        hi: 'नहीं। वसीयत के लिए नोटरी मोहर की आवश्यकता नहीं होती और न ही यह दो गवाहों के हस्ताक्षर की जगह ले सकती है। वसीयत को वैध आपका स्पष्ट निर्णय, आपके हस्ताक्षर और दो स्वतंत्र गवाह बनाते हैं।',
      },
    },
  ] satisfies GuideFaq[],
};

export const RTI_GUIDE_DATA = {
  title: {
    en: 'How to File an RTI',
    hi: 'सूचना का अधिकार (RTI) आवेदन कैसे करें',
  },
  summary: {
    en: 'Learn who can ask a government office for official updates under the RTI Act, 2005, how to write your letter, and what steps to follow.',
    hi: 'जानें कि RTI कानून 2005 के तहत कौन सरकारी दफ्तर से जानकारी माँग सकता है, पत्र कैसे लिखें और अपील कैसे करें।',
  },
  sectionsNav: [
    { id: 'what-is-rti', label: { en: 'What & Who', hi: 'RTI क्या है' } },
    { id: 'what-you-can-ask', label: { en: 'What to Ask', hi: 'क्या पूछें' } },
    { id: 'rti-steps', label: { en: 'Step by Step', hi: 'कदम-दर-कदम' } },
    { id: 'rti-sample', label: { en: 'Sample Letter', hi: 'नमूना पत्र' } },
    { id: 'rti-ready', label: { en: 'Keep Ready', hi: 'तैयारी सूची' } },
    { id: 'rti-links', label: { en: 'Official Links', hi: 'सरकारी लिंक' } },
    { id: 'rti-faq', label: { en: 'FAQ', hi: 'सवाल-जवाब' } },
  ] satisfies GuideSection[],

  whatIsRti: {
    heading: { en: '1. What is RTI?', hi: '1. सूचना का अधिकार (RTI) क्या है?' },
    body: {
      en: 'The Right to Information Act, 2005 lets any citizen ask a government office for information, such as the status of a pension, ration card, or application, or how public money was spent. You do not have to give a reason for asking.',
      hi: 'सूचना का अधिकार अधिनियम, 2005 किसी भी नागरिक को सरकारी दफ्तर से जानकारी माँगने का अधिकार देता है—जैसे आपकी पेंशन, राशन कार्ड या किसी आवेदन की स्थिति, या सरकारी पैसा कहाँ खर्च हुआ। आपको पूछने का कारण बताने की ज़रूरत नहीं है।',
    },
  },

  whoCanFile: {
    heading: { en: '2. Who can file?', hi: '2. RTI कौन दाखिल कर सकता है?' },
    body: {
      en: 'Any Indian citizen of any age. Senior citizens can file it themselves, or ask a family member or friend to help write or submit it.',
      hi: 'किसी भी उम्र का कोई भी भारतीय नागरिक। वरिष्ठ नागरिक इसे स्वयं दाखिल कर सकते हैं, या इसे लिखने व जमा करने में परिवार के किसी सदस्य या मित्र की मदद ले सकते हैं।',
    },
  },

  whatToAsk: {
    heading: {
      en: '3. What can you ask about—and what you cannot',
      hi: '3. आप क्या जानकारी माँग सकते हैं—और क्या नहीं',
    },
    canAskTitle: { en: 'What you can ask about', hi: 'आप क्या पूछ सकते हैं' },
    canAskText: {
      en: 'Records, files, decisions, reports, and the status of your own applications held by government offices and public bodies.',
      hi: 'सरकारी दफ्तरों और सार्वजनिक संस्थानों के पास मौजूद रिकॉर्ड, फाइलें, फैसले, रिपोर्ट और आपके अपने आवेदन की वर्तमान स्थिति।',
    },
    cannotAskTitle: { en: 'What you cannot get', hi: 'क्या जानकारी नहीं मिल सकती' },
    cannotAskText: {
      en: 'Some information protected by the law—for example matters of national security or other people’s private personal details.',
      hi: 'कानून द्वारा सुरक्षित कुछ गोपनीय बातें—जैसे देश की सुरक्षा से जुड़े मामले या किसी अन्य व्यक्ति की निजी जानकारी।',
    },
  },

  stepsHeading: {
    en: '4. Step by step: Filing an RTI',
    hi: '4. कदम-दर-कदम: RTI आवेदन कैसे करें',
  },
  steps: [
    {
      number: 1,
      title: {
        en: 'Decide the one thing you want to know and the office',
        hi: 'तय करें कि आप क्या जानना चाहते हैं और किस दफ्तर से',
      },
      summary: {
        en: 'Focus on one clear issue and identify which government department or office holds that record.',
        hi: 'एक बार में एक स्पष्ट विषय चुनें और पता करें कि वह जानकारी किस सरकारी विभाग के पास है।',
      },
      moreDetails: {
        en: 'For example, pension queries go to your pension sanctioning department or municipal body, not the local post office unless it is a postal issue.',
        hi: 'उदाहरण के लिए, पेंशन की जानकारी पेंशन विभाग या नगर निगम से पूछी जाती है। एक आवेदन में एक ही विभाग से प्रश्न पूछना सबसे सही रहता है।',
      },
    },
    {
      number: 2,
      title: {
        en: 'Find that office’s Public Information Officer (PIO)',
        hi: 'उस दफ्तर के जन सूचना अधिकारी (PIO) का पता लगाएँ',
      },
      summary: {
        en: 'Find the Public Information Officer (PIO) for that office. Every government department has one.',
        hi: 'संबंधित कार्यालय के जन सूचना अधिकारी (PIO) का पद और पता देखें। हर सरकारी विभाग में एक PIO होता है।',
      },
      moreDetails: {
        en: 'If you know the office address but not the officer’s name, simply address the envelope to "The Public Information Officer" followed by the department’s full address.',
        hi: 'यदि अधिकारी का नाम न पता हो, तो केवल "जन सूचना अधिकारी" लिखकर विभाग का पूरा पता लिख देना पर्याप्त है।',
      },
    },
    {
      number: 3,
      title: {
        en: 'Write a short, numbered application',
        hi: 'छोटा और क्रमांकित (Numbered) आवेदन लिखें',
      },
      summary: {
        en: 'Write in English, Hindi or the local official language. Give your name and address, number each question clearly, and keep it to one department per application.',
        hi: 'अंग्रेजी, हिंदी या स्थानीय राजभाषा में लिखें। अपना नाम व पता दें, हर सवाल नंबर डालकर साफ लिखें और एक आवेदन में एक ही विभाग से पूछें।',
      },
      moreDetails: {
        en: 'Questions asking for concrete facts ("Please state the date...", "Provide a copy of...") get better answers than asking "Why did you...".',
        hi: 'स्पष्ट तथ्यों वाले सवाल (जैसे "मेरे आवेदन पर किस तारीख को कार्यवाही हुई?") पूछने से सटीक जवाब मिलता है।',
      },
    },
    {
      number: 4,
      title: {
        en: 'Pay the application fee',
        hi: 'आवेदन शुल्क जमा करें',
      },
      summary: {
        en: `For central government offices the fee is Rs ${RTI_FACTS.centralFeeRs} (online payment, Indian Postal Order, Demand Draft or cash). State government fees differ, so check your state rules. BPL card holders pay Rs 0 with proof.`,
        hi: `केंद्र सरकार के दफ्तरों के लिए शुल्क ₹${RTI_FACTS.centralFeeRs} है (ऑनलाइन, पोस्टल ऑर्डर, डीडी या नकद)। राज्य सरकारों के शुल्क अलग हो सकते हैं, इसलिए अपने राज्य के नियम देखें। BPL कार्ड धारकों के लिए शुल्क माफ़ है (प्रमाणपत्र साथ लगाएँ)।`,
      },
      moreDetails: {
        en: `TODO: Verify current Rs ${RTI_FACTS.centralFeeRs} Central fee and your specific State RTI rules before sending. Keep a photocopy of your Postal Order or payment receipt.`,
        hi: `TODO: भेजने से पहले केंद्र सरकार का ₹${RTI_FACTS.centralFeeRs} शुल्क और अपने राज्य का नियम एक बार जाँच लें। पोस्टल ऑर्डर या भुगतान रसीद की एक फोटो कॉपी जरूर रखें।`,
      },
    },
    {
      number: 5,
      title: {
        en: 'Submit online, by post, or in person',
        hi: 'ऑनलाइन, डाक से या दफ्तर जाकर जमा करें',
      },
      summary: {
        en: 'Submit online at rtionline.gov.in for central offices (many states have their own portals), by post, or in person. Keep the receipt or registration number.',
        hi: 'केंद्रीय विभागों के लिए rtionline.gov.in पर ऑनलाइन भरें (कई राज्यों के अपने पोर्टल भी हैं), या स्पीड पोस्ट / हाथ से जमा करें। रसीद या पंजीकरण नंबर संभालकर रखें।',
      },
      moreDetails: {
        en: 'If sending by post, Speed Post or Registered Post AD works well so you have proof of delivery date.',
        hi: 'यदि डाक से भेज रहे हैं, तो स्पीड पोस्ट या रजिस्टर्ड डाक से भेजें ताकि पहुँचने की तारीख का सबूत रहे।',
      },
    },
    {
      number: 6,
      title: {
        en: `Wait up to ${RTI_FACTS.normalReplyDays} days for a reply`,
        hi: `जवाब के लिए ${RTI_FACTS.normalReplyDays} दिन तक प्रतीक्षा करें`,
      },
      summary: {
        en: `The office must reply within ${RTI_FACTS.normalReplyDays} days (${RTI_FACTS.urgentReplyHours} hours if the matter concerns someone’s life or liberty).`,
        hi: `विभाग को ${RTI_FACTS.normalReplyDays} दिनों के भीतर जवाब देना होता है (यदि मामला किसी के जीवन या स्वतंत्रता से जुड़ा हो तो ${RTI_FACTS.urgentReplyHours} घंटे में)।`,
      },
      moreDetails: {
        en: 'Count days from the date the office received your application. Keep the post tracking printout or online acknowledgement.',
        hi: 'दिनों की गिनती उस तारीख से होती है जब दफ्तर को आपका पत्र प्राप्त हुआ। ऑनलाइन रसीद या डाक की रसीद संभालकर रखें।',
      },
    },
    {
      number: 7,
      title: {
        en: `File a First Appeal within ${RTI_FACTS.firstAppealDays} days if needed`,
        hi: `जवाब न मिलने पर ${RTI_FACTS.firstAppealDays} दिन के भीतर प्रथम अपील करें`,
      },
      summary: {
        en: `If you get no reply or an unsatisfactory one, send a First Appeal to the First Appellate Authority (a senior officer in the same office) within ${RTI_FACTS.firstAppealDays} days. There is no fee.`,
        hi: `यदि जवाब न मिले या अधूरा मिले, तो उसी विभाग के वरिष्ठ अधिकारी (प्रथम अपीलीय प्राधिकारी) को ${RTI_FACTS.firstAppealDays} दिन के भीतर प्रथम अपील भेजें। इसका कोई शुल्क नहीं है।`,
      },
      moreDetails: {
        en: 'Attach copies of your original RTI application and postal receipt when sending your First Appeal.',
        hi: 'प्रथम अपील के साथ अपने मूल RTI आवेदन और रसीद की फोटो कॉपी जरूर लगाएँ।',
      },
    },
    {
      number: 8,
      title: {
        en: `Second Appeal within ${RTI_FACTS.secondAppealDays} days if still unresolved`,
        hi: `फिर भी समाधान न हो तो ${RTI_FACTS.secondAppealDays} दिन में द्वितीय अपील`,
      },
      summary: {
        en: `If it is still not resolved after the first appeal, you can file a Second Appeal to the Central or State Information Commission within ${RTI_FACTS.secondAppealDays} days. There is no fee for this either.`,
        hi: `यदि प्रथम अपील के बाद भी जानकारी न मिले, तो ${RTI_FACTS.secondAppealDays} दिनों के भीतर केंद्रीय या राज्य सूचना आयोग में द्वितीय अपील की जा सकती है। इसका भी कोई शुल्क नहीं है।`,
      },
      moreDetails: {
        en: 'Keep copies of your original RTI, fee receipt, First Appeal letter, and any replies received so far—the Information Commission asks for all four.',
        hi: 'अपना मूल RTI पत्र, रसीद, प्रथम अपील और मिले हुए जवाब की प्रतियाँ साथ रखें—सूचना आयोग इन्हें माँगता है।',
      },
    },
  ] satisfies GuideStep[],

  sampleHeading: {
    en: '5. Copy-ready sample RTI letter',
    hi: '5. कॉपी करने के लिए नमूना RTI पत्र',
  },
  sampleHint: {
    en: 'Replace the words in [square brackets] with your own details.',
    hi: 'नीचे [बड़े कोष्ठक] में लिखे शब्दों की जगह अपनी जानकारी भरें।',
  },
  sampleLetter: {
    en: `To,
The Public Information Officer,
[Name of office and address].

Subject: Application under the Right to Information Act, 2005.

Sir/Madam,

I request the following information:
1. [Your first question]
2. [Your second question]

I am enclosing the application fee of Rs [10 or as per your state] by [Postal Order / Draft number or online payment details]. Please provide the information within 30 days as required by the Act.

Name: [Your name]
Address: [Your address]
Phone: [Phone number]
Date: [Date]
Signature`,
    hi: `सेवा में,
जन सूचना अधिकारी,
[कार्यालय का नाम और पूरा पता]।

विषय: सूचना का अधिकार अधिनियम, 2005 के अंतर्गत आवेदन।

महोदय/महोदया,

कृपया मुझे निम्नलिखित जानकारी उपलब्ध कराएँ:
1. [आपका पहला प्रश्न]
2. [आपका दूसरा प्रश्न]

मैं आवेदन शुल्क के रूप में ₹[10 या अपने राज्य के अनुसार] का [पोस्टल ऑर्डर / ड्राफ्ट नंबर या ऑनलाइन भुगतान विवरण] संलग्न कर रहा/रही हूँ। कृपया अधिनियम के अनुसार 30 दिनों के भीतर जानकारी प्रदान करें।

नाम: [आपका नाम]
पता: [आपका पूरा पता]
फोन: [फोन नंबर]
दिनांक: [तारीख]
हस्ताक्षर`,
  },

  checklistHeading: {
    en: '6. Keep these ready',
    hi: '6. आवेदन से पहले यह तैयार रखें',
  },
  checklist: [
    { en: 'Your question written in one or two clear lines', hi: 'एक या दो साफ पंक्तियों में लिखा हुआ आपका प्रश्न' },
    { en: 'Correct name and address of the government office', hi: 'संबंधित सरकारी दफ्तर का सही नाम और पता' },
    { en: 'Fee payment method (online, Rs 10 IPO, or Demand Draft)', hi: 'शुल्क का तरीका (ऑनलाइन, ₹10 पोस्टल ऑर्डर या डीडी)' },
    { en: 'A copy of any earlier letter or receipt about the matter', hi: 'इस विषय से जुड़े पुराने पत्र या रसीद की कॉपी' },
    { en: 'BPL card / proof if applying without fee', hi: 'यदि निःशुल्क आवेदन कर रहे हैं तो BPL प्रमाणपत्र की कॉपी' },
    { en: 'An envelope and stamp if sending by post', hi: 'यदि डाक से भेज रहे हैं तो लिफाफा और डाक टिकट' },
  ] satisfies BilingualText[],

  officialLinksHeading: {
    en: '7. Helpful official links',
    hi: '7. उपयोगी आधिकारिक सरकारी वेबसाइट',
  },
  officialLinks: [
    {
      label: {
        en: 'RTI Online Portal — Central Government (rtionline.gov.in)',
        hi: 'RTI ऑनलाइन पोर्टल — केंद्र सरकार (rtionline.gov.in)',
      },
      description: {
        en: 'File and track RTI applications online for Central Government ministries and departments (TODO: verify link).',
        hi: 'केंद्र सरकार के विभागों के लिए ऑनलाइन RTI दर्ज करने और स्थिति देखने का आधिकारिक पोर्टल (TODO: लिंक जाँचें)।',
      },
      href: RTI_FACTS.portalUrl,
    },
    {
      label: {
        en: 'Central Information Commission (cic.gov.in)',
        hi: 'केंद्रीय सूचना आयोग (cic.gov.in)',
      },
      description: {
        en: 'Official portal for Second Appeals, Commission decisions, and public RTI orders (TODO: verify link).',
        hi: 'द्वितीय अपील, आयोग के आदेश और आधिकारिक जानकारी देखने के लिए वेबसाइट (TODO: लिंक जाँचें)।',
      },
      href: RTI_FACTS.cicUrl,
    },
  ],

  tipsHeading: {
    en: '8. Helpful tips',
    hi: '8. कुछ आसान सुझाव',
  },
  tips: {
    en: [
      'Ask specific, direct questions rather than long stories.',
      'Stick to one subject and one department per application.',
      'Keep photocopies of everything you send, including the fee receipt.',
      'Note the exact dates of sending, receiving, and the 30-day deadline.',
      'Keep your wording polite, clear, and respectful.',
    ],
    hi: [
      'लंबी कहानी लिखने के बजाय सीधे और सटीक सवाल पूछें।',
      'एक आवेदन में केवल एक विषय और एक ही विभाग से जुड़ा सवाल रखें।',
      'भेजे गए हर कागज और शुल्क रसीद की फोटो कॉपी अपने पास रखें।',
      'भेजने की तारीख और 30 दिन पूरे होने की तारीख डायरी में लिख लें।',
      'पत्र की भाषा सरल, स्पष्ट और विनम्र रखें।',
    ],
  },

  faqHeading: {
    en: '9. Frequently asked questions',
    hi: '9. अक्सर पूछे जाने वाले प्रश्न',
  },
  faqs: [
    {
      q: { en: 'Do I have to give a reason?', hi: 'क्या मुझे कारण बताना ज़रूरी है कि जानकारी क्यों चाहिए?' },
      a: {
        en: 'No. Under Section 6(2) of the RTI Act, you do not have to explain why you are asking for the information.',
        hi: 'नहीं। RTI अधिनियम की धारा 6(2) के अनुसार आपको यह कारण बताने की कोई आवश्यकता नहीं है कि आप जानकारी क्यों माँग रहे हैं।',
      },
    },
    {
      q: {
        en: 'What if I do not know which office holds the information?',
        hi: 'अगर मुझे न पता हो कि सही विभाग कौन-सा है तो क्या करें?',
      },
      a: {
        en: 'If you send your application to the closest related public office, the law requires their PIO to transfer it to the correct office within 5 days and inform you.',
        hi: 'यदि आप संबंधित माने जाने वाले विभाग को भेजते हैं, तो नियम के अनुसार उनके PIO को 5 दिनों के भीतर आवेदन सही विभाग को भेजकर आपको सूचित करना होता है।',
      },
    },
    {
      q: { en: 'What if they refuse or do not reply?', hi: 'अगर वे मना कर दें या जवाब न दें तो?' },
      a: {
        en: `Wait ${RTI_FACTS.normalReplyDays} days from delivery. If there is no reply or you disagree with a refusal, file a free First Appeal to the First Appellate Authority within ${RTI_FACTS.firstAppealDays} days.`,
        hi: `पत्र मिलने के ${RTI_FACTS.normalReplyDays} दिन प्रतीक्षा करें। जवाब न मिलने या असंतुष्ट होने पर ${RTI_FACTS.firstAppealDays} दिन के भीतर प्रथम अपीलीय अधिकारी को निःशुल्क प्रथम अपील भेजें।`,
      },
    },
    {
      q: { en: 'Can I file online?', hi: 'क्या मैं ऑनलाइन RTI भर सकता/सकती हूँ?' },
      a: {
        en: 'Yes. Central Government applications can be filed at rtionline.gov.in. Many states also provide state RTI portals; otherwise you can always send a paper letter by post.',
        hi: 'जी हाँ। केंद्र सरकार के लिए rtionline.gov.in पर ऑनलाइन आवेदन किया जा सकता है। कई राज्यों के अपने पोर्टल भी हैं; वरना आप हमेशा डाक द्वारा कागज़ी पत्र भेज सकते हैं।',
      },
    },
    {
      q: { en: 'Is there a fee for appeals?', hi: 'क्या प्रथम या द्वितीय अपील करने की कोई फीस है?' },
      a: {
        en: 'No. Under the Central RTI rules, there is zero fee for filing both the First Appeal and the Second Appeal. (Check your state rules if applying to a state office.)',
        hi: 'नहीं। केंद्र सरकार के नियमों के अनुसार प्रथम और द्वितीय अपील दोनों का कोई शुल्क नहीं है। (राज्य कार्यालयों के लिए अपने राज्य के नियम देख लें।)',
      },
    },
    {
      q: { en: 'Can someone file on my behalf?', hi: 'क्या कोई दूसरा व्यक्ति मेरी तरफ से लिखकर मदद कर सकता है?' },
      a: {
        en: 'Yes, a trusted family member or friend can help write or type your application, and you can sign it and send it in your own name as an Indian citizen.',
        hi: 'जी हाँ, परिवार का कोई सदस्य या मित्र आपका पत्र लिखने या ऑनलाइन भरने में मदद कर सकता है, और आप अपने नाम व हस्ताक्षर से आवेदन भेज सकते हैं।',
      },
    },
  ] satisfies GuideFaq[],
};

export function buildWillGuideDownload(language: 'en' | 'hi'): string {
  const lines: string[] = [
    `SENIORS SINGLE — ${WILL_GUIDE_DATA.title[language]}`,
    `${LEGAL_SHARED_COPY.lastCheckedPrefix[language]} ${LEGAL_LAST_CHECKED[language]}`,
    '',
    WILL_GUIDE_DATA.summary[language],
    '',
    WILL_GUIDE_DATA.whatIsWill.heading[language],
    ...WILL_GUIDE_DATA.whatIsWill.paragraphs[language],
    '',
    WILL_GUIDE_DATA.whyMakeOne.heading[language],
    ...WILL_GUIDE_DATA.whyMakeOne.paragraphs[language],
    '',
    WILL_GUIDE_DATA.whoCanWrite.heading[language],
    ...WILL_GUIDE_DATA.whoCanWrite.bullets[language].map((b) => `- ${b}`),
    `${WILL_GUIDE_DATA.whoCanWrite.religionNoteTitle[language]}: ${WILL_GUIDE_DATA.whoCanWrite.religionNoteBody[language]}`,
    '',
    WILL_GUIDE_DATA.stepsHeading[language],
    ...WILL_GUIDE_DATA.steps.flatMap((s) => [
      `${s.number}. ${s.title[language]}`,
      `   ${s.summary[language]}`,
      `   ${s.moreDetails[language]}`,
    ]),
    '',
    WILL_GUIDE_DATA.checklistHeading[language],
    ...WILL_GUIDE_DATA.checklist.map((item) => `[ ] ${item[language]}`),
    '',
    WILL_GUIDE_DATA.mistakesHeading[language],
    ...WILL_GUIDE_DATA.mistakes[language].map((m) => `- ${m}`),
    '',
    WILL_GUIDE_DATA.faqHeading[language],
    ...WILL_GUIDE_DATA.faqs.flatMap((f) => [`Q: ${f.q[language]}`, `A: ${f.a[language]}`, '']),
    `${LEGAL_SHARED_COPY.disclaimerTitle[language]}: ${LEGAL_SHARED_COPY.disclaimerBody[language]}`,
  ];
  return lines.join('\n');
}

export function buildRtiGuideDownload(language: 'en' | 'hi'): string {
  const lines: string[] = [
    `SENIORS SINGLE — ${RTI_GUIDE_DATA.title[language]}`,
    `${LEGAL_SHARED_COPY.lastCheckedPrefix[language]} ${LEGAL_LAST_CHECKED[language]}`,
    '',
    RTI_GUIDE_DATA.summary[language],
    '',
    RTI_GUIDE_DATA.whatIsRti.heading[language],
    RTI_GUIDE_DATA.whatIsRti.body[language],
    '',
    RTI_GUIDE_DATA.whoCanFile.heading[language],
    RTI_GUIDE_DATA.whoCanFile.body[language],
    '',
    RTI_GUIDE_DATA.whatToAsk.heading[language],
    `${RTI_GUIDE_DATA.whatToAsk.canAskTitle[language]}: ${RTI_GUIDE_DATA.whatToAsk.canAskText[language]}`,
    `${RTI_GUIDE_DATA.whatToAsk.cannotAskTitle[language]}: ${RTI_GUIDE_DATA.whatToAsk.cannotAskText[language]}`,
    '',
    RTI_GUIDE_DATA.stepsHeading[language],
    ...RTI_GUIDE_DATA.steps.flatMap((s) => [
      `${s.number}. ${s.title[language]}`,
      `   ${s.summary[language]}`,
      `   ${s.moreDetails[language]}`,
    ]),
    '',
    RTI_GUIDE_DATA.sampleHeading[language],
    RTI_GUIDE_DATA.sampleLetter[language],
    '',
    RTI_GUIDE_DATA.checklistHeading[language],
    ...RTI_GUIDE_DATA.checklist.map((item) => `[ ] ${item[language]}`),
    '',
    RTI_GUIDE_DATA.officialLinksHeading[language],
    ...RTI_GUIDE_DATA.officialLinks.map((l) => `- ${l.label[language]}: ${l.href} (${l.description[language]})`),
    '',
    RTI_GUIDE_DATA.tipsHeading[language],
    ...RTI_GUIDE_DATA.tips[language].map((t) => `- ${t}`),
    '',
    RTI_GUIDE_DATA.faqHeading[language],
    ...RTI_GUIDE_DATA.faqs.flatMap((f) => [`Q: ${f.q[language]}`, `A: ${f.a[language]}`, '']),
    `${LEGAL_SHARED_COPY.disclaimerTitle[language]}: ${LEGAL_SHARED_COPY.disclaimerBody[language]}`,
  ];
  return lines.join('\n');
}
