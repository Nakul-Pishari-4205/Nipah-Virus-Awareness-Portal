import type { LanguageCode, LocalizedText } from '../types/portal';

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; nativeName: string }[] = [
  { code: 'en', label: 'English', nativeName: 'English' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'te', label: 'Telugu', nativeName: 'తెలుగు' },
];

export const UI_STRINGS = {
  portalName: {
    en: 'Nipah Virus Awareness Portal',
    hi: 'निपाह वायरस जागरूकता पोर्टल',
    te: 'నిపా వైరస్ అవగాహన పోర్టల్',
    ml: 'നിപ വൈറസ് അവബോധന പോർട്ടൽ',
  },
  shortBrand: {
    en: 'Nipah Awareness Portal',
    hi: 'निपाह जागरूकता पोर्टल',
    te: 'నిపా అవగాహన పోర్టల్',
    ml: 'നിപ അവബോധന പോർട്ടൽ',
  },
  tagline: {
    en: 'Learn. Understand. Stay Informed.',
    hi: 'सीखें। समझें। जागरूक रहें।',
    te: 'తెలుసుకోండి. అర్థం చేసుకోండి. అప్రమత్తంగా ఉండండి.',
    ml: 'പഠിക്കുക. മനസ്സിലാക്കുക. ജാഗ്രത പാലിക്കുക.',
  },
  creatorCredit: {
    en: 'Created by Pishari Nakul',
    hi: 'निर्माता: पिशारी नकुल (Created by Pishari Nakul)',
    te: 'రూపొందించినవారు: పిషారి నకుల్ (Created by Pishari Nakul)',
    ml: 'രൂപകൽപ്പന: പിഷാരി നകുൽ (Created by Pishari Nakul)',
  },
  lastReviewed: {
    en: 'Information last reviewed: December 2026',
    hi: 'जानकारी की अंतिम समीक्षा: दिसंबर 2026',
    te: 'సమాచారం చివరిగా సమీక్షించబడినది: డిసెంబర్ 2026',
    ml: 'വിവരങ്ങൾ അവസാനമായി അവലോകനം ചെയ്തത്: ഡിസംബർ 2026',
  },
  educationalDisclaimer: {
    en: 'Educational Notice: This portal provides public-health education based on WHO, CDC, NCDC, and MoHFW records. It is not a medical diagnosis, clinical service, or treatment guide. Consult qualified healthcare professionals for medical concerns.',
    hi: 'शैक्षिक सूचना: यह पोर्टल WHO, CDC, NCDC और स्वास्थ्य एवं परिवार कल्याण मंत्रालय (MoHFW) के अभिलेखों पर आधारित जन-स्वास्थ्य शिक्षा प्रदान करता है। यह चिकित्सा निदान या उपचार मार्गदर्शिका नहीं है। स्वास्थ्य संबंधी चिंता होने पर योग्य चिकित्सक से परामर्श लें।',
    te: 'విద్యాపరమైన గమనిక: ఈ పోర్టల్ WHO, CDC, NCDC మరియు MoHFW రికార్డుల ఆధారంగా ప్రజారోగ్య అవగాహనను అందిస్తుంది. ఇది వైద్య నిర్ధారణ లేదా చికిత్స సేవ కాదు. ఆరోగ్య సమస్యలకు అర్హత కలిగిన వైద్యులను సంప్రదించండి.',
    ml: 'വിദ്യാഭ്യാസ അറിയിപ്പ്: ഈ പോർട്ടൽ WHO, CDC, NCDC, MoHFW രേഖകൾ അടിസ്ഥാനമാക്കിയുള്ള പൊതുജനാരോഗ്യ ബോധവൽക്കരണം നൽകുന്നു. ഇതൊരു വൈദ്യശാസ്ത്ര രോഗനിർണയമോ ചികിത്സാ സേവനമോ അല്ല. ആരോഗ്യ സംശയങ്ങൾക്ക് യോഗ്യരായ ഡോക്ടർമാരെ സമീപിക്കുക.',
  },
  nav: {
    overview: {
      en: 'Overview',
      hi: 'परिचय',
      te: 'పరిచయం',
      ml: 'ആമുഖം',
    },
    scienceHealth: {
      en: 'Health Guide',
      hi: 'स्वास्थ्य मार्गदर्शिका',
      te: 'ఆరోగ్య మార్గదర్శి',
      ml: 'ആരോഗ്യ വിവരങ്ങൾ',
    },
    indiaHistory: {
      en: 'India & History',
      hi: 'भारत और इतिहास',
      te: 'భారత్ & చరిత్ర',
      ml: 'ഇന്ത്യയും ചരിത്രവും',
    },
    faqQuiz: {
      en: 'FAQ & Quiz',
      hi: 'प्रश्नोत्तर और क्विज़',
      te: 'ప్రశ్నలు & క్విజ్',
      ml: 'ചോദ്യങ്ങളും ക്വിസ്സും',
    },
    resources: {
      en: 'Resources',
      hi: 'संसाधन',
      te: 'వనరులు',
      ml: 'വിഭവങ്ങൾ',
    },
    searchButton: {
      en: 'Search Topics',
      hi: 'विषय खोजें',
      te: 'విషయాలను వెతకండి',
      ml: 'വിഷയങ്ങൾ തിരയുക',
    },
  },
  actions: {
    exploreTopics: {
      en: 'Explore Topics',
      hi: 'विषय देखें',
      te: 'విషయాలను అన్వేషించండి',
      ml: 'വിഷയങ്ങൾ കാണുക',
    },
    learnPrevention: {
      en: 'Learn Prevention',
      hi: 'रोकथाम जानें',
      te: 'నివారణ తెలుసుకోండి',
      ml: 'പ്രതിരോധം പഠിക്കുക',
    },
    takeQuiz: {
      en: 'Take Awareness Quiz',
      hi: 'जागरूकता क्विज़ लें',
      te: 'అవగాహన క్విజ్ రాయండి',
      ml: 'അവബോധന ക്വിസ് എടുക്കുക',
    },
    bookmarkPage: {
      en: 'Save Page',
      hi: 'पृष्ठ सहेजें',
      te: 'పేజీ సేవ్ చేయండి',
      ml: 'പേജ് സേവ് ചെയ്യുക',
    },
    bookmarked: {
      en: 'Saved',
      hi: 'सहेजा गया',
      te: 'సేవ్ చేయబడింది',
      ml: 'സേവ് ചെയ്തു',
    },
    sharePage: {
      en: 'Share',
      hi: 'साझा करें',
      te: 'షేర్ చేయండి',
      ml: 'പങ്കിടുക',
    },
    copiedLink: {
      en: 'Link copied',
      hi: 'लिंक कॉपी हुआ',
      te: 'లింక్ కాపీ చేయబడింది',
      ml: 'ലിങ്ക് പകർത്തി',
    },
    backHome: {
      en: 'Back to Home',
      hi: 'मुख्य पृष्ठ पर लौटें',
      te: 'హోమ్ పేజీకి తిరిగి వెళ్ళండి',
      ml: 'ഹോം പേജിലേക്ക് മടങ്ങുക',
    },
    readMore: {
      en: 'Open Section',
      hi: 'अनुभाग खोलें',
      te: 'విభాగాన్ని తెరవండి',
      ml: 'വിഭാഗം തുറക്കുക',
    },
  },
  homeHero: {
    headline: {
      en: 'Understanding Nipah Virus: Knowledge for a Safer Community',
      hi: 'निपाह वायरस को समझना: सुरक्षित समुदाय के लिए ज्ञान',
      te: 'నిపా వైరస్‌ను అర్థం చేసుకోవడం: సురక్షిత సమాజం కోసం అవగాహన',
      ml: 'നിപ വൈറസിനെ മനസ്സിലാക്കാം: സുരക്ഷിത സമൂഹത്തിനായുള്ള അറിവ്',
    },
    subtitle: {
      en: 'An accessible, evidence-based public health education portal explaining Nipah virus (NiV) biology, transmission pathways, prevention habits, clinical research, and official global and Indian health records.',
      hi: 'निपाह वायरस (NiV) के विज्ञान, संचरण के तरीकों, रोकथाम की आदतों, चिकित्सा अनुसंधान और आधिकारिक वैश्विक व भारतीय स्वास्थ्य अभिलेखों को समझाने वाला एक विश्वसनीय जन-स्वास्थ्य शिक्षा पोर्टल।',
      te: 'నిపా వైరస్ (NiV) జీవశాస్త్రం, వ్యాప్తి మార్గాలు, నివారణ పద్ధతులు, వైద్య పరిశోధన మరియు అధికారిక ప్రపంచ, భారత ఆరోగ్య వివరాలను అందించే విశ్వసనీయ ప్రజారోగ్య విద్యా పోర్టల్.',
      ml: 'നിപ വൈറസ് (NiV) ശാസ്ത്രം, പകരുന്ന രീതികൾ, പ്രതിരോധ ശീലങ്ങൾ, വൈദ്യശാസ്ത്ര ഗവേഷണം, ഔദ്യോഗിക ആഗോള-ഇന്ത്യൻ ആരോഗ്യ രേഖകൾ എന്നിവ ലളിതമായി വിശദീകരിക്കുന്ന പൊതുജനാരോഗ്യ വിദ്യാഭ്യാസ പോർട്ടൽ.',
    },
  },
  searchModal: {
    placeholder: {
      en: 'Search pages, symptoms, Pteropus bats, Kerala, RT-PCR, prevention...',
      hi: 'पेज, लक्षण, फ्रूट बैट, केरल, RT-PCR, रोकथाम खोजें...',
      te: 'పేజీలు, లక్షణాలు, గబ్బిలాలు, కేరళ, RT-PCR, నివారణ వెతకండి...',
      ml: 'പേജുകൾ, ലക്ഷണങ്ങൾ, വവ്വാലുകൾ, കേരളം, RT-PCR, പ്രതിരോധം തിരയുക...',
    },
    noResults: {
      en: 'No matching educational topics found. Try searching for "symptoms", "bats", "Kerala", "RT-PCR", or "prevention".',
      hi: 'कोई संबंधित विषय नहीं मिला। "symptoms", "bats", "Kerala", या "prevention" खोजने का प्रयास करें।',
      te: 'సరిపోయే అంశాలు కనుగొనబడలేదు. "symptoms", "bats", "Kerala", లేదా "prevention" అని ప్రయత్నించండి.',
      ml: 'അനുയോജ്യമായ വിഷയങ്ങൾ കണ്ടെത്തിയില്ല. "symptoms", "bats", "Kerala", അല്ലെങ്കിൽ "prevention" തിരയുക.',
    },
  },
} satisfies Record<string, any>;

export const PAGE_TITLES_PREFIX: LocalizedText = {
  en: 'Nipah Virus Awareness Portal',
  hi: 'निपाह वायरस जागरूकता पोर्टल',
  te: 'నిపా వైరస్ అవగాహన పోర్టల్',
  ml: 'നിപ വൈറസ് അവബോധന പോർട്ടൽ',
};
