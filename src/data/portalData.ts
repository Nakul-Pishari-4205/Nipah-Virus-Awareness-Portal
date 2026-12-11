import type {
  IndiaLocation,
  MythFactItem,
  OfficialResource,
  PageMeta,
  PreventionItem,
  SearchableItem,
  TimelineEvent,
} from '../types/portal';

export const PORTAL_PAGES: PageMeta[] = [
  {
    id: 'home',
    path: '/',
    number: '01',
    category: 'Overview',
    title: {
      en: 'Home',
      hi: 'मुख्य पृष्ठ',
      te: 'హోమ్',
      ml: 'ഹോം',
    },
    shortTitle: {
      en: 'Home',
      hi: 'होम',
      te: 'హోమ్',
      ml: 'ഹോം',
    },
    description: {
      en: 'Welcome overview, key awareness messages, prevention highlights, and portal directory.',
      hi: 'पोर्टल परिचय, मुख्य जन-स्वास्थ्य संदेश, रोकथाम की झलक और सभी अनुभागों की मार्गदर्शिका।',
      te: 'పోర్టల్ పరిచయం, ప్రధాన ప్రజారోగ్య సందేశాలు, నివారణ ముఖ్యాంశాలు మరియు అన్ని పేజీల జాబితా.',
      ml: 'പോർട്ടൽ ആമുഖം, പ്രധാന പൊതുജനാരോഗ്യ സന്ദേശങ്ങൾ, പ്രതിരോധ സംഗ്രഹം, പേജ് ഡയറക്ടറി.',
    },
    keywords: ['home', 'overview', 'welcome', 'nipah awareness', 'summary'],
  },
  {
    id: 'introduction',
    path: '/introduction',
    number: '02',
    category: 'Science & Health',
    title: {
      en: 'Introduction to Nipah Virus',
      hi: 'निपाह वायरस का परिचय',
      te: 'నిపా వైరస్ పరిచయం',
      ml: 'നിപ വൈറസ് ആമുഖം',
    },
    shortTitle: {
      en: 'Introduction',
      hi: 'परिचय',
      te: 'పరిచయం',
      ml: 'ആമുഖം',
    },
    description: {
      en: 'Virology, NiV classification (Paramyxoviridae, Henipavirus), zoonotic reservoirs, and Pteropus bats.',
      hi: 'विषाणु विज्ञान, NiV वर्गीकरण (Paramyxoviridae, Henipavirus), जूनोटिक रोग और Pteropus फ्रूट बैट।',
      te: 'వైరాలజీ, NiV వర్గీకరణ (Paramyxoviridae, Henipavirus), జూనోటిక్ వ్యాధులు మరియు Pteropus గబ్బిలాలు.',
      ml: 'വൈറോളജി, NiV വർഗ്ഗീകരണം (Paramyxoviridae, Henipavirus), ജന്തുജന്യ രോഗങ്ങൾ, Pteropus വവ്വാലുകൾ.',
    },
    keywords: ['introduction', 'niv', 'paramyxoviridae', 'henipavirus', 'zoonotic', 'pteropus', 'fruit bat', 'classification'],
  },
  {
    id: 'transmission',
    path: '/causes-transmission',
    number: '03',
    category: 'Science & Health',
    title: {
      en: 'Causes and Transmission',
      hi: 'कारण और संचरण',
      te: 'కారణాలు మరియు వ్యాప్తి',
      ml: 'കാരണങ്ങളും പകരുന്ന രീതികളും',
    },
    shortTitle: {
      en: 'Transmission',
      hi: 'संचरण',
      te: 'వ్యాప్తి',
      ml: 'പകർച്ച',
    },
    description: {
      en: 'Spillover pathways, contaminated raw date palm sap or fruit, animal hosts, and close-contact spread.',
      hi: 'संक्रमण चक्र, दूषित फल या कच्चा खजूर रस, पशु मेजबान और निकट संपर्क से संचरण।',
      te: 'వ్యాప్తి చక్రం, కలుషిత పండ్లు లేదా ఖర్జూర రసం, జంతు వాహకాలు మరియు సన్నిహిత సంపర్కం.',
      ml: 'രോഗവ്യാപന ചക്രം, മലിനമായ പഴങ്ങളും പനനീരും, മൃഗങ്ങൾ വഴിയുള്ള പകർച്ച, അടുത്ത സമ്പർക്കം.',
    },
    keywords: ['transmission', 'causes', 'bats', 'pigs', 'date palm sap', 'food contamination', 'human-to-human', 'healthcare'],
  },
  {
    id: 'symptoms',
    path: '/signs-symptoms',
    number: '04',
    category: 'Science & Health',
    title: {
      en: 'Signs and Symptoms',
      hi: 'लक्षण और संकेत',
      te: 'సంకేతాలు మరియు లక్షణాలు',
      ml: 'രോഗലക്ഷണങ്ങൾ',
    },
    shortTitle: {
      en: 'Symptoms',
      hi: 'लक्षण',
      te: 'లక్షణాలు',
      ml: 'ലക്ഷണങ്ങൾ',
    },
    description: {
      en: 'Incubation period, early febrile symptoms, respiratory distress, neurological signs, and encephalitis.',
      hi: 'ऊष्मायन अवधि, प्रारंभिक बुखार, श्वसन लक्षण, तंत्रिका संबंधी संकेत और एन्सेफलाइटिस।',
      te: 'పొదిగే కాలం, ప్రారంభ జ్వరం, శ్వాసకోశ లక్షణాలు, నాడీ సంబంధిత సంకేతాలు మరియు ఎన్సెఫలైటిస్.',
      ml: 'ഇൻകുബേഷൻ കാലയളവ്, പ്രാരംഭ പനി, ശ്വാസകോശ ലക്ഷണങ്ങൾ, നാഡീവ്യൂഹ ലക്ഷണങ്ങൾ, എൻസെഫലൈറ്റിസ്.',
    },
    keywords: ['symptoms', 'fever', 'headache', 'encephalitis', 'incubation', 'respiratory', 'neurological'],
  },
  {
    id: 'prevention',
    path: '/prevention',
    number: '05',
    category: 'Guidance & Tools',
    title: {
      en: 'Prevention and Public Awareness',
      hi: 'रोकथाम और जन जागरूकता',
      te: 'నివారణ మరియు ప్రజారోగ్య అవగాహన',
      ml: 'പ്രതിരോധവും പൊതുജന അവബോധവും',
    },
    shortTitle: {
      en: 'Prevention',
      hi: 'रोकथाम',
      te: 'నివారణ',
      ml: 'പ്രതിരോധം',
    },
    description: {
      en: 'Food hygiene, safe fruit washing, interactive checklist, myth-vs-fact guide, and community practices.',
      hi: 'खाद्य स्वच्छता, फलों को धोकर खाना, इंटरैक्टिव चेकलिस्ट, मिथक बनाम तथ्य और सामुदायिक सुरक्षा।',
      te: 'ఆహార పరిశుభ్రత, పండ్ల శుభ్రత, ఇంటరాక్టివ్ చెక్‌లిస్ట్, అపోహలు-వాస్తవాలు మరియు సామాజిక అవగాహన.',
      ml: 'ഭക്ഷ്യശുചിത്വം, പഴങ്ങൾ കഴുകി ഉപയോഗിക്കൽ, പ്രതിരോധ ചെക്ക്‌ലിസ്റ്റ്, മിഥ്യയും യാഥാർത്ഥ്യവും.',
    },
    keywords: ['prevention', 'food safety', 'handwashing', 'checklist', 'myths', 'facts', 'hygiene', 'wildlife'],
  },
  {
    id: 'diagnosis',
    path: '/diagnosis-research',
    number: '06',
    category: 'Science & Health',
    title: {
      en: 'Diagnosis and Medical Research',
      hi: 'निदान और चिकित्सा अनुसंधान',
      te: 'రోగనిర్ధారణ మరియు వైద్య పరిశోధన',
      ml: 'രോഗനിർണ്ണയവും വൈദ്യശാസ്ത്ര ഗവേഷണവും',
    },
    shortTitle: {
      en: 'Diagnosis & Research',
      hi: 'निदान व शोध',
      te: 'నిర్ధారణ & పరిశోధన',
      ml: 'ഗവേഷണം',
    },
    description: {
      en: 'Clinical evaluation, RT-PCR and ELISA testing concepts, supportive care, and vaccine/antiviral research.',
      hi: 'नैदानिक मूल्यांकन, RT-PCR और एंटीबॉडी जांच, सहायक देखभाल और वैक्सीन व एंटीवायरल शोध।',
      te: 'క్లినికల్ మూల్యాంకనం, RT-PCR మరియు యాంటీబాడీ పరీక్షలు, సహాయక సంరక్షణ, వ్యాక్సిన్ పరిశోధన.',
      ml: 'ക്ലിനിക്കൽ വിലയിരുത്തൽ, RT-PCR, ELISA പരിശോധനകൾ, സപ്പോർട്ടീവ് കെയർ, വാക്സിൻ ഗവേഷണം.',
    },
    keywords: ['diagnosis', 'rt-pcr', 'elisa', 'antibody', 'supportive care', 'vaccine research', 'antiviral'],
  },
  {
    id: 'india',
    path: '/nipah-in-india',
    number: '07',
    category: 'History & Region',
    title: {
      en: 'Nipah Virus in India',
      hi: 'भारत में निपाह वायरस',
      te: 'భారతదేశంలో నిపా వైరస్',
      ml: 'ഇന്ത്യയിലെ നിപ വൈറസ് ചരിത്രം',
    },
    shortTitle: {
      en: 'Nipah in India',
      hi: 'भारत में निपाह',
      te: 'భారత్‌లో నిపా',
      ml: 'ഇന്ത്യയിൽ നിപ',
    },
    description: {
      en: 'Historical West Bengal & Kerala events, NCDC & ICMR surveillance, interactive India map, and public cooperation.',
      hi: 'पश्चिम बंगाल और केरल के ऐतिहासिक प्रसंग, NCDC और ICMR निगरानी, संवादात्मक भारत मानचित्र।',
      te: 'పశ్చిమ బెంగాల్ మరియు కేరళ చారిత్రక సంఘటనలు, NCDC & ICMR నిఘా, భారత మ్యాప్.',
      ml: 'പശ്ചിമ ബംഗാളിലെയും കേരളത്തിലെയും ചരിത്ര സംഭവങ്ങൾ, NCDC, ICMR നിരീക്ഷണം, ഇന്ത്യ മാപ്പ്.',
    },
    keywords: ['india', 'kerala', 'west bengal', 'siliguri', 'nadia', 'kozhikode', 'malappuram', 'ernakulam', 'ncdc', 'icmr'],
  },
  {
    id: 'history',
    path: '/global-history',
    number: '08',
    category: 'History & Region',
    title: {
      en: 'Global History and Timeline',
      hi: 'वैश्विक इतिहास और समयरेखा',
      te: 'ప్రపంచ చరిత్ర మరియు కాలక్రమం',
      ml: 'ആഗോള ചരിത്രവും ടൈംലൈനും',
    },
    shortTitle: {
      en: 'Global History',
      hi: 'वैश्विक इतिहास',
      te: 'ప్రపంచ చరిత్ర',
      ml: 'ആഗോള ചരിത്രം',
    },
    description: {
      en: 'Interactive chronological timeline from 1998 Malaysia & Singapore through Bangladesh, Philippines, and India.',
      hi: '1998 मलेशिया और सिंगापुर से बांग्लादेश, फिलीपींस और भारत तक की ऐतिहासिक समयरेखा।',
      te: '1998 మలేషియా, సింగపూర్ నుండి బంగ్లాదేశ్, ఫిలిప్పీన్స్ మరియు భారతదేశం వరకు చారిత్రక కాలక్రమం.',
      ml: '1998 മലേഷ്യ, സിംഗപ്പൂർ മുതൽ ബംഗ്ലാദേശ്, ഫിലിപ്പീൻസ്, ഇന്ത്യ വരെയുള്ള ചരിത്ര ടൈംലൈൻ.',
    },
    keywords: ['history', 'timeline', '1998', 'malaysia', 'singapore', 'bangladesh', 'philippines', 'kerala'],
  },
  {
    id: 'faq',
    path: '/faq',
    number: '09',
    category: 'Guidance & Tools',
    title: {
      en: 'Frequently Asked Questions',
      hi: 'अक्सर पूछे जाने वाले प्रश्न',
      te: 'తరచుగా అడిగే ప్రశ్నలు',
      ml: 'പതിവ് ചോദ്യങ്ങൾ',
    },
    shortTitle: {
      en: 'FAQ',
      hi: 'प्रश्नोत्तर',
      te: 'ప్రశ్నలు',
      ml: 'ചോദ്യങ്ങൾ',
    },
    description: {
      en: '25+ verified answers covering virology, transmission, symptoms, testing, wildlife, and official guidance.',
      hi: 'विषाणु विज्ञान, संचरण, लक्षण, जांच, वन्यजीव संरक्षण और आधिकारिक स्रोतों पर 25+ प्रमाणित उत्तर।',
      te: 'వైరాలజీ, వ్యాప్తి, లక్షణాలు, పరీక్షలు, వన్యప్రాణుల రక్షణ మరియు అధికారిక వనరులపై 25+ సమాధానాలు.',
      ml: 'വൈറോളജി, പകർച്ച, ലക്ഷണങ്ങൾ, പരിശോധന, വന്യജീവി സംരക്ഷണം എന്നിവയെക്കുറിച്ച് 25+ ഉത്തരങ്ങൾ.',
    },
    keywords: ['faq', 'questions', 'answers', 'contact tracing', 'misinformation', 'wildlife', 'quiz'],
  },
  {
    id: 'resources',
    path: '/resources',
    number: '10',
    category: 'Guidance & Tools',
    title: {
      en: 'Educational Resources',
      hi: 'शैक्षिक संसाधन',
      te: 'విద్యా వనరులు',
      ml: 'വിദ്യാഭ്യാസ വിഭവങ്ങൾ',
    },
    shortTitle: {
      en: 'Resources',
      hi: 'संसाधन',
      te: 'వనరులు',
      ml: 'വിഭവങ്ങൾ',
    },
    description: {
      en: 'Verified reference library linking directly to WHO, CDC, NCDC, MoHFW India, and WOAH publications.',
      hi: 'WHO, CDC, NCDC, MoHFW भारत और WOAH के आधिकारिक दस्तावेज़ों और वेबसाइटों का संदर्भ पुस्तकालय।',
      te: 'WHO, CDC, NCDC, MoHFW ఇండియా మరియు WOAH అధికారిక ప్రచురణల రిఫరెన్స్ లైబ్రరీ.',
      ml: 'WHO, CDC, NCDC, MoHFW ഇന്ത്യ, WOAH എന്നിവയുടെ ഔദ്യോഗിക റഫറൻസ് ലൈബ്രറി.',
    },
    keywords: ['resources', 'who', 'cdc', 'ncdc', 'mohfw', 'woah', 'references', 'official links'],
  },
  {
    id: 'about',
    path: '/about',
    number: '11',
    category: 'Overview',
    title: {
      en: 'About the Project',
      hi: 'परियोजना के बारे में',
      te: 'ప్రాజెక్ట్ గురించి',
      ml: 'പ്രോജക്റ്റിനെക്കുറിച്ച്',
    },
    shortTitle: {
      en: 'About',
      hi: 'परिचय',
      te: 'గురించి',
      ml: 'വിവരണം',
    },
    description: {
      en: 'Educational objectives, target audience, scientific responsibility, and authorship by Pishari Nakul.',
      hi: 'शैक्षिक उद्देश्य, लक्षित दर्शक, वैज्ञानिक उत्तरदायित्व और निर्माता पिशारी नकुल का विवरण।',
      te: 'విద్యా లక్ష్యాలు, లక్ష్య ప్రేక్షకులు, శాస్త్రీయ బాధ్యత మరియు పిషారి నకుల్ రూపొందించిన ప్రాజెక్ట్ వివరాలు.',
      ml: 'വിദ്യാഭ്യാസ ലക്ഷ്യങ്ങൾ, ശാസ്ത്രീയ ഉത്തരവാദിത്തം, പിഷാരി നകുൽ രൂപകൽപ്പന ചെയ്ത പദ്ധതിയുടെ വിവരങ്ങൾ.',
    },
    keywords: ['about', 'pishari nakul', 'project', 'disclaimer', 'education', 'objectives'],
  },
];

export const SEARCH_INDEX: SearchableItem[] = [
  ...PORTAL_PAGES.map((p) => ({
    id: `page-${p.id}`,
    title: p.title.en,
    excerpt: p.description.en,
    path: p.path,
    sectionLabel: `Page ${p.number} · ${p.category}`,
    keywords: p.keywords,
  })),
  {
    id: 'tool-quiz',
    title: '15-Question Nipah Awareness Quiz',
    excerpt: 'Test your public-health knowledge with 15 multiple-choice questions, instant scoring, and scientific explanations.',
    path: '/quiz',
    sectionLabel: 'Interactive Assessment',
    keywords: ['quiz', 'test', 'questions', 'score', 'learning'],
  },
  {
    id: 'topic-pteropus',
    title: 'Pteropus Fruit Bats (Natural Reservoir)',
    excerpt: 'Learn how fruit bats of the Pteropus genus carry Nipah virus naturally without becoming ill and why wildlife conservation matters.',
    path: '/introduction',
    sectionLabel: 'Virology & Ecology',
    keywords: ['pteropus', 'flying fox', 'bats', 'reservoir', 'ecology'],
  },
  {
    id: 'topic-sap',
    title: 'Raw Date Palm Sap & Food Hygiene',
    excerpt: 'Understand how covering collection pots, washing fruit, and discarding animal-bitten produce reduce spillover risk.',
    path: '/prevention',
    sectionLabel: 'Prevention Guide',
    keywords: ['date palm sap', 'fruit', 'washing', 'food safety', 'checklist'],
  },
  {
    id: 'topic-encephalitis',
    title: 'Acute Encephalitis & Neurological Signs',
    excerpt: 'Overview of early febrile symptoms, respiratory illness, and severe brain inflammation (encephalitis).',
    path: '/signs-symptoms',
    sectionLabel: 'Clinical Education',
    keywords: ['encephalitis', 'drowsiness', 'confusion', 'seizures', 'fever'],
  },
  {
    id: 'topic-rtpcr',
    title: 'RT-PCR & ELISA Laboratory Confirmation',
    excerpt: 'How specialized reference laboratories confirm NiV via molecular RT-PCR and antibody ELISA testing.',
    path: '/diagnosis-research',
    sectionLabel: 'Diagnosis & Research',
    keywords: ['rt-pcr', 'elisa', 'testing', 'diagnosis', 'vaccine', 'monoclonal'],
  },
  {
    id: 'topic-kerala',
    title: 'Kerala & West Bengal Historical Records',
    excerpt: 'Documented outbreaks in Siliguri (2001), Nadia (2007), and Kerala districts (2018–2024) with NCDC/ICMR insights.',
    path: '/nipah-in-india',
    sectionLabel: 'India Focus',
    keywords: ['kerala', 'kozhikode', 'malappuram', 'ernakulam', 'siliguri', 'nadia', 'india map'],
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: '1998-malaysia',
    year: '1998–1999',
    sortYear: 1998,
    region: 'Southeast Asia',
    country: 'Malaysia & Singapore',
    title: 'First Identification of Nipah Virus',
    background:
      'Nipah virus was first recognized during an outbreak of respiratory and neurological illness among pig farmers in Sungai Nipah, Perak, Malaysia, and abattoir workers in Singapore. Pteropus fruit bats were subsequently identified as the natural wildlife reservoir, with domestic pigs acting as intermediate amplifying hosts.',
    response:
      'Over one million pigs were culled in Malaysia alongside strict livestock movement controls, biosecurity reforms, and personal protective equipment protocols for farm and abattoir workers.',
    lessons:
      'Demonstrated how agricultural expansion near wildlife habitats can bridge bat reservoirs and livestock, establishing the One Health approach connecting human, animal, and environmental health.',
    source: 'WHO Fact Sheet on Nipah Virus; CDC Nipah Virus History',
  },
  {
    id: '2001-bangladesh-india',
    year: '2001',
    sortYear: 2001,
    region: 'South Asia',
    country: 'Bangladesh & India',
    title: 'First South Asian Outbreaks (Meherpur & Siliguri)',
    background:
      'In 2001, Nipah virus was identified in Meherpur District, Bangladesh, and in Siliguri, West Bengal, India. Retrospective investigations established that the Siliguri outbreak included transmission within healthcare settings before NiV was recognized as the causal pathogen.',
    response:
      'National public-health institutes and WHO teams investigated transmission chains, introduced barrier nursing and infection-prevention standards, and strengthened regional diagnostic surveillance.',
    lessons:
      'Showed that Nipah virus could transmit directly between people in close caregiving or healthcare settings without requiring pigs as an intermediate host.',
    source: 'WHO SEARO / NCDC India Historical Records',
  },
  {
    id: '2003-2015-bangladesh',
    year: '2003–Present',
    sortYear: 2004,
    region: 'South Asia',
    country: 'Bangladesh (Seasonal Pattern)',
    title: 'Recurrent Seasonal Outbreaks Linked to Date Palm Sap',
    background:
      'Since 2001, Bangladesh has documented near-annual seasonal NiV spillovers primarily during winter harvesting months (December to April). Epidemiological studies linked many initial cases to drinking raw date palm sap contaminated by foraging Pteropus bats at night.',
    response:
      'Public health campaigns promoted bamboo skirts ("bana") to cover sap collection pots, community education against raw sap consumption, and rapid hospital contact tracing.',
    lessons:
      'Low-cost, culturally respectful food-safety interventions—such as physical barriers on sap pots and boiling sap—substantially reduce bat-to-human spillover risk.',
    source: 'WHO Nipah Virus Fact Sheet; icddr,b & CDC Joint Studies',
  },
  {
    id: '2007-nadia',
    year: '2007',
    sortYear: 2007,
    region: 'South Asia',
    country: 'India (Nadia, West Bengal)',
    title: 'Localized Outbreak in Nadia District',
    background:
      'In April 2007, a small localized cluster of five fatal cases was reported in Nadia district, West Bengal, India, near the Bangladesh border.',
    response:
      'State health authorities, NCDC, and NIV Pune conducted rapid epidemiological containment, contact monitoring, and laboratory confirmation.',
    lessons:
      'Reinforced the importance of cross-border ecological awareness and rapid laboratory referral systems in eastern India.',
    source: 'NCDC India / WHO Disease Outbreak Archives',
  },
  {
    id: '2014-philippines',
    year: '2014',
    sortYear: 2014,
    region: 'Southeast Asia',
    country: 'Philippines (Sultan Kudarat)',
    title: 'Henipavirus Outbreak Linked to Horses',
    background:
      'In 2014, an outbreak of severe neurological and febrile illness in southern Philippines was linked to a Nipah-like henipavirus. Cases occurred among individuals who slaughtered or consumed meat from sick horses, alongside limited person-to-person spread to caregivers.',
    response:
      'Philippine Department of Health and WHO investigated equine and human exposures, issuing strict advisories against slaughtering sick livestock.',
    lessons:
      'Highlighted that other domestic mammals beyond pigs—such as horses—can occasionally act as spillover bridges in endemic bat regions.',
    source: 'WHO Western Pacific / CDC Emerging Infectious Diseases (2015)',
  },
  {
    id: '2018-kerala',
    year: '2018',
    sortYear: 2018,
    region: 'South Asia',
    country: 'India (Kozhikode & Malappuram, Kerala)',
    title: '2018 Kerala Outbreak & Rapid Containment',
    background:
      'In May 2018, Nipah virus was detected for the first time in South India in Kozhikode and Malappuram districts of Kerala. Eighteen confirmed cases (and 17 deaths including the index case) were documented, primarily involving close household and hospital contacts.',
    response:
      'Kerala Health Department, NCDC, and ICMR-NIV mounted rapid contact tracing of over 2,600 individuals, strict hospital isolation wards, PPE compliance, and transparent daily public briefings.',
    lessons:
      'Demonstrated how swift state-national coordination, disciplined hospital infection control, and transparent community communication can halt a high-consequence outbreak within weeks.',
    source: 'WHO Disease Outbreak News (May–Aug 2018); ICMR-NIV',
  },
  {
    id: '2019-2024-kerala',
    year: '2019–2024',
    sortYear: 2021,
    region: 'South Asia',
    country: 'India (Ernakulam, Kozhikode & Malappuram, Kerala)',
    title: 'Recurrent Isolated Events & Enhanced One Health Readiness',
    background:
      'Subsequent isolated or small-cluster NiV events were detected in Ernakulam (2019—single patient who fully recovered), Kozhikode (2021 and 2023), and Malappuram (2024). Each event was detected early through strengthened encephalitis surveillance.',
    response:
      'Mobile BSL-3 testing units from ICMR-NIV, immediate containment zones, targeted school/travel advisories, and community cooperation prevented widespread transmission in every instance.',
    lessons:
      'Continuous clinician awareness, point-of-region molecular diagnostics, and community trust allow rapid containment without panic.',
    source: 'WHO Disease Outbreak News (2021, 2023); MoHFW & NCDC India',
  },
];

export const INDIA_HISTORICAL_LOCATIONS: IndiaLocation[] = [
  {
    id: 'siliguri',
    name: 'Siliguri',
    state: 'West Bengal',
    years: '2001',
    cx: 412,
    cy: 232,
    summary:
      'Documented in January–February 2001 as India’s first recognized Nipah virus outbreak (66 suspected/identified cases historically reported in hospital clusters).',
    publicHealthAction:
      'Led to strengthened hospital infection-control practices and retrospective virological verification by national reference laboratories.',
    source: 'WHO SEARO & NCDC Historical Report',
  },
  {
    id: 'nadia',
    name: 'Nadia District',
    state: 'West Bengal',
    years: '2007',
    cx: 418,
    cy: 296,
    summary:
      'A small, localized five-case cluster documented in April 2007 in Nadia district near the eastern border.',
    publicHealthAction:
      'Prompt state surveillance, contact monitoring, and laboratory confirmation contained the cluster rapidly.',
    source: 'NCDC India / WHO Archives',
  },
  {
    id: 'kozhikode',
    name: 'Kozhikode District',
    state: 'Kerala',
    years: '2018, 2021, 2023',
    cx: 202,
    cy: 526,
    summary:
      'Site of the May 2018 outbreak (shared with Malappuram), a single-case event in 2021, and a 6-case contained cluster in September 2023.',
    publicHealthAction:
      'Activated rapid contact tracing, mobile ICMR-NIV molecular diagnostics, dedicated isolation units, and community-wide hygiene advisories.',
    source: 'WHO Disease Outbreak News (2018, 2023); MoHFW India',
  },
  {
    id: 'malappuram',
    name: 'Malappuram District',
    state: 'Kerala',
    years: '2018, 2024',
    cx: 215,
    cy: 542,
    summary:
      'Affected alongside Kozhikode in 2018 and recorded isolated verified spillover cases in 2024 with swift containment.',
    publicHealthAction:
      'Zero secondary community spread achieved in 2024 through immediate contact isolation and strict hospital infection-prevention protocols.',
    source: 'Kerala Health Dept / MoHFW & NCDC Press Briefs',
  },
  {
    id: 'ernakulam',
    name: 'Ernakulam District',
    state: 'Kerala',
    years: '2019',
    cx: 222,
    cy: 568,
    summary:
      'Single laboratory-confirmed case in June 2019; the patient made a full clinical recovery under intensive supportive care.',
    publicHealthAction:
      'Over 300 contacts monitored with zero secondary transmission, demonstrating the effectiveness of Kerala’s post-2018 preparedness protocol.',
    source: 'WHO SEARO / Kerala Dept. of Health Services (2019)',
  },
];

export const PREVENTION_CHECKLIST: PreventionItem[] = [
  {
    id: 'wash-fruit',
    category: 'Food Safety',
    title: {
      en: 'Wash and peel fresh fruit thoroughly before eating',
      hi: 'खाने से पहले ताजे फलों को अच्छी तरह धोएं और छीलें',
      te: 'తినడానికి ముందు తాజా పండ్లను శుభ్రంగా కడిగి తొక్క తీయండి',
      ml: 'കഴിക്കുന്നതിന് മുമ്പ് പഴങ്ങൾ നന്നായി കഴുകി തൊലി കളയുക',
    },
    detail: {
      en: 'Use clean running water and inspect surfaces carefully, especially during local fruit harvest seasons.',
      hi: 'साफ बहते पानी से धोएं और छिलके पर किसी भी खरोंच या काटने के निशान की जांच करें।',
      te: 'శుభ్రమైన నీటితో కడిగి, పండ్లపై గాయాలు లేదా కొరికిన గుర్తులు ఉన్నాయో లేదో చూడండి.',
      ml: 'ശുദ്ധജലത്തിൽ നന്നായി കഴുകുകയും പഴങ്ങളിൽ കടിച്ച പാടുകളില്ലെന്ന് ഉറപ്പുവരുത്തുകയും ചെയ്യുക.',
    },
  },
  {
    id: 'discard-bitten-fruit',
    category: 'Food Safety',
    title: {
      en: 'Discard any fruit found on the ground or showing animal/bat bite marks',
      hi: 'जमीन पर गिरे या पक्षी/चमगादड़ द्वारा कुतरे हुए फलों को न खाएं',
      te: 'నేలపై పడిన లేదా జంతువులు/గబ్బిలాలు కొరికిన పండ్లను పారవేయండి',
      ml: 'നിലത്തു വീണതോ വവ്വാലുകളോ മറ്റ് ജീവികളോ കടിച്ചതോ ആയ പഴങ്ങൾ ഒഴിവാക്കുക',
    },
    detail: {
      en: 'Partially eaten orchard fruits may carry bat saliva or urine and should never be eaten or fed to pets or livestock.',
      hi: 'आधे खाए हुए फलों पर चमगादड़ की लार या मूत्र हो सकता है; इन्हें स्वयं न खाएं और न ही पशुओं को दें।',
      te: 'సగం తిన్న పండ్లపై గబ్బిలాల లాలాజలం ఉండే అవకాశం ఉన్నందున వాటిని తినకూడదు.',
      ml: 'വവ്വാലുകളുടെ ഉമിനീരോ വിസർജ്യമോ പുരണ്ടേക്കാവുന്ന ഇത്തരം പഴങ്ങൾ കഴിക്കരുത്.',
    },
  },
  {
    id: 'avoid-raw-sap',
    category: 'Food Safety',
    title: {
      en: 'Avoid raw, unpasteurized date palm sap or uncovered toddy collected overnight',
      hi: 'रात भर खुले बर्तन में एकत्र कच्चा खजूर रस या ताड़ी पीने से बचें',
      te: 'రాత్రిపూట తెరిచి ఉంచిన పాత్రల్లో సేకరించిన పచ్చి ఖర్జూర రసాన్ని తాగకండి',
      ml: 'രാത്രികാലങ്ങളിൽ തുറന്ന പാത്രങ്ങളിൽ ശേഖരിക്കുന്ന പച്ച ഈന്തപ്പന നീര്/കള്ള് ഒഴിവാക്കുക',
    },
    detail: {
      en: 'Boiling sap thoroughly or using protective bamboo skirts ("bana") prevents contamination from nocturnal bats.',
      hi: 'रस को अच्छी तरह उबालना या बर्तन पर जाली/बांस का आवरण लगाना सुरक्षित रहता है।',
      te: 'రసాన్ని బాగా మరిగించడం లేదా రక్షణ కవచాలు వాడటం సురక్షితం.',
      ml: 'തിളപ്പിച്ച് ഉപയോഗിക്കുകയോ ശേഖരണ പാത്രങ്ങൾ സുരക്ഷിതമായി മൂടുകയോ ചെയ്യുക.',
    },
  },
  {
    id: 'handwashing',
    category: 'Personal Hygiene',
    title: {
      en: 'Wash hands regularly with soap and water for at least 20 seconds',
      hi: 'कम से कम 20 सेकंड तक साबुन और पानी से नियमित रूप से हाथ धोएं',
      te: 'కనీసం 20 సెకన్ల పాటు సబ్బు మరియు నీటితో క్రమం తప్పకుండా చేతులు కడుక్కోండి',
      ml: 'കുറഞ്ഞത് 20 സെക്കൻഡ് സോപ്പും വെള്ളവും ഉപയോഗിച്ച് കൈകൾ കഴുകുക',
    },
    detail: {
      en: 'Especially important before eating, after handling orchard produce, after caring for sick individuals, or after touching animals.',
      hi: 'भोजन से पहले, फलों को छूने के बाद, किसी बीमार व्यक्ति की देखभाल के बाद और पशुओं के संपर्क के बाद हाथ जरूर धोएं।',
      te: 'భోజనానికి ముందు, పండ్లు లేదా జంతువులను తాకిన తర్వాత, రోగులను చూసుకున్న తర్వాత చేతులు కడుక్కోవాలి.',
      ml: 'ഭക്ഷണത്തിന് മുമ്പും പഴങ്ങളോ മൃഗങ്ങളെയോ തൊട്ട ശേഷവും രോഗികളെ പരിചരിച്ച ശേഷവും കൈ കഴുകുക.',
    },
  },
  {
    id: 'animal-safety',
    category: 'Animal & Wildlife',
    title: {
      en: 'Avoid touching sick livestock or disturbing bat roosting habitats',
      hi: 'बीमार मवेशियों को छूने या चमगादड़ों के आवास को छेड़ने से बचें',
      te: 'అనారోగ్యంతో ఉన్న పశువులను తాకకండి మరియు గబ్బిలాల ఆవాసాలకు భంగం కలిగించకండి',
      ml: 'രോഗബാധിതരായ വളർത്തുമൃഗങ്ങളെ തൊടുന്നതും വവ്വാലുകളുടെ ആവാസവ്യവസ്ഥ നശിപ്പിക്കുന്നതും ഒഴിവാക്കുക',
    },
    detail: {
      en: 'Maintain safe distance from sick pigs or livestock, wear protective gear when handling animals, and protect bat ecosystems rather than harming wildlife.',
      hi: 'बीमार पशुओं से दूरी रखें और वन्यजीवों को नुकसान पहुँचाने के बजाय उनके प्राकृतिक आवास का सम्मान करें।',
      te: 'వన్యప్రాణులకు హాని చేయకుండా వాటి ఆవాసాలను గౌరవించాలి; అనారోగ్య పశువుల వద్ద రక్షణ చర్యలు పాటించాలి.',
      ml: 'വന്യജീവികളെ ഉപദ്രവിക്കാതെ അവയുടെ ആവാസവ്യവസ്ഥ സംരക്ഷിക്കുക; രോഗലക്ഷണമുള്ള മൃഗങ്ങളിൽ നിന്ന് അകലം പാലിക്കുക.',
    },
  },
  {
    id: 'verify-advisories',
    category: 'Community & Info',
    title: {
      en: 'Follow official MoHFW, NCDC, State Health, and WHO advisories',
      hi: 'केवल MoHFW, NCDC, राज्य स्वास्थ्य विभाग और WHO की आधिकारिक सलाह का पालन करें',
      te: 'అధికారిక MoHFW, NCDC, రాష్ట్ర ఆరోగ్య శాఖ మరియు WHO సూచనలను మాత్రమే పాటించండి',
      ml: 'MoHFW, NCDC, സംസ്ഥാന ആരോഗ്യ വകുപ്പ്, WHO എന്നിവയുടെ ഔദ്യോഗിക നിർദ്ദേശങ്ങൾ മാത്രം പിന്തുടരുക',
    },
    detail: {
      en: 'Check dates and primary sources before forwarding health messages on social media to prevent rumors and community panic.',
      hi: 'सोशल मीडिया पर स्वास्थ्य संदेश साझा करने से पहले उनकी तिथि और आधिकारिक स्रोत अवश्य जांचें।',
      te: 'సోషల్ మీడియాలో ఆరోగ్య సందేశాలను పంపే ముందు వాటి అధికారిక మూలాన్ని నిర్ధారించుకోండి.',
      ml: 'സോഷ്യൽ മീഡിയ സന്ദേശങ്ങൾ പങ്കുവയ്ക്കുന്നതിന് മുമ്പ് ഔദ്യോഗിക ഉറവിടങ്ങൾ പരിശോധിക്കുക.',
    },
  },
];

export const MYTHS_VS_FACTS: MythFactItem[] = [
  {
    id: 'mf-1',
    myth: {
      en: 'Myth: All bats should be killed or driven away from trees to stop Nipah virus.',
      hi: 'मिथक: निपाह वायरस रोकने के लिए सभी चमगादड़ों को मार देना या पेड़ों से भगा देना चाहिए।',
      te: 'అపోహ: నిపా వైరస్‌ను ఆపడానికి గబ్బిలాలన్నింటినీ చంపేయాలి లేదా తరిమేయాలి.',
      ml: 'മിഥ്യ: നിപ തടയാൻ എല്ലാ വവ്വാലുകളെയും കൊല്ലുകയോ ഓടിക്കുകയോ വേണം.',
    },
    fact: {
      en: 'Fact: Harming bats is ecologically damaging and increases stress-related viral shedding. Fruit bats are vital pollinators and seed dispersers; safe food hygiene and habitat respect prevent spillover.',
      hi: 'तथ्य: चमगादड़ों को नुकसान पहुँचाना पारिस्थितिकी के लिए हानिकारक है और तनाव से वायरस उत्सर्जन बढ़ सकता है। सुरक्षित खाद्य आदतें और आवास संरक्षण ही सही उपाय हैं।',
      te: 'వాస్తవం: గబ్బిలాలకు హాని చేయడం పర్యావరణానికి నష్టం కలిగిస్తుంది మరియు ఒత్తిడి వల్ల వైరస్ వ్యాప్తి పెరగవచ్చు. పండ్ల పరిశుభ్రత మరియు ఆవాస రక్షణే సరైన మార్గం.',
      ml: 'യാഥാർത്ഥ്യം: വവ്വാലുകളെ ഉപദ്രവിക്കുന്നത് പരിസ്ഥിതിയെ ദോഷകരമായി ബാധിക്കുകയും വൈറസ് വ്യാപന സാധ്യത വർദ്ധിപ്പിക്കുകയും ചെയ്യും. ഭക്ഷ്യശുചിത്വമാണ് ശരിയായ പ്രതിരോധം.',
    },
    source: 'WHO & Wildlife Conservation Health Guidance',
  },
  {
    id: 'mf-2',
    myth: {
      en: 'Myth: Nipah virus spreads effortlessly across entire cities through casual airborne breezes.',
      hi: 'मिथक: निपाह वायरस हवा के झोंकों से पूरे शहर में आसानी से फैल जाता है।',
      te: 'అపోహ: నిపా వైరస్ గాలి ద్వారా నగరమంతా సులభంగా వ్యాపిస్తుంది.',
      ml: 'മിഥ്യ: നിപ വൈറസ് കാറ്റിലൂടെ നഗരങ്ങളിലാകെ എളുപ്പത്തിൽ പടരുന്നു.',
    },
    fact: {
      en: 'Fact: Human-to-human spread requires close, unprotected contact with bodily fluids or respiratory secretions of an infected person—most often among household caregivers or unprotected healthcare settings.',
      hi: 'तथ्य: एक व्यक्ति से दूसरे व्यक्ति में संचरण के लिए संक्रमित व्यक्ति के शारीरिक तरल पदार्थ या श्वसन स्राव के निकट, असुरक्षित संपर्क की आवश्यकता होती है।',
      te: 'వాస్తవం: మనుషుల నుండి మనుషులకు వ్యాప్తి చెందాలంటే వ్యాధిగ్రస్తుల శరీర ద్రవాలతో అత్యంత సన్నిహిత, అసురక్షిత సంపర్కం అవసరం.',
      ml: 'യാഥാർത്ഥ്യം: മനുഷ്യരിൽ നിന്ന് മനുഷ്യരിലേക്ക് പകരാൻ രോഗിയുടെ ശരീരസ്രവങ്ങളുമായി അടുത്ത, സുരക്ഷിതമല്ലാത്ത സമ്പർക്കം ആവശ്യമാണ്.',
    },
    source: 'WHO Fact Sheet & CDC Transmission Guidance',
  },
  {
    id: 'mf-3',
    myth: {
      en: 'Myth: Eating any market fruit is unsafe and must be avoided completely.',
      hi: 'मिथक: बाज़ार के किसी भी फल को खाना असुरक्षित है और फलों से पूरी तरह बचना चाहिए।',
      te: 'అపోహ: మార్కెట్లో దొరికే ఏ పండ్లూ తినడం సురక్షితం కాదు.',
      ml: 'മിഥ്യ: വിപണിയിൽ നിന്നുള്ള ഒരു പഴവും കഴിക്കുന്നത് സുരക്ഷിതമല്ല.',
    },
    fact: {
      en: 'Fact: Fresh, intact fruits that are thoroughly washed with clean water and peeled before eating remain safe and nutritious. Only fallen or animal-bitten fruits should be discarded.',
      hi: 'तथ्य: साफ पानी से अच्छी तरह धोए और छीले गए साबुत फल खाना पूरी तरह सुरक्षित है। केवल गिरे हुए या कुतरे हुए फलों को त्यागें।',
      te: 'వాస్తవం: శుభ్రమైన నీటితో కడిగి, తొక్క తీసి తినే తాజా పండ్లు పూర్తిగా సురక్షితం. నేలపై పడిన లేదా కొరికిన పండ్లను మాత్రమే వదిలేయాలి.',
      ml: 'യാഥാർത്ഥ്യം: ശുദ്ധജലത്തിൽ നന്നായി കഴുകി തൊലി കളഞ്ഞ് കഴിക്കുന്ന നല്ല പഴങ്ങൾ സുരക്ഷിതമാണ്. നിലത്തു വീണതോ കടിച്ചതോ ആയവ മാത്രം ഒഴിവാക്കുക.',
    },
    source: 'MoHFW India & State Health Department Advisories',
  },
  {
    id: 'mf-4',
    myth: {
      en: 'Myth: Herbal home remedies or over-the-counter antibiotics can cure Nipah virus.',
      hi: 'मिथक: घरेलू जड़ी-बूटियां या सामान्य एंटीबायोटिक्स निपाह वायरस को ठीक कर सकते हैं।',
      te: 'అపోహ: ఇంటి చిట్కాలు లేదా సాధారణ యాంటీబయాటిక్స్ నిపా వైరస్‌ను నయం చేస్తాయి.',
      ml: 'മിഥ്യ: നാട്ടുവൈദ്യമോ സാധാരണ ആന്റിബയോട്ടിക്കുകളോ നിപ വൈറസിനെ സുഖപ്പെടുത്തും.',
    },
    fact: {
      en: 'Fact: Nipah is a viral infection, not bacterial, so antibiotics do not treat it. There is currently no approved specific antiviral cure; early hospital-based supportive medical care is essential.',
      hi: 'तथ्य: निपाह एक वायरल संक्रमण है, इसलिए एंटीबायोटिक्स इस पर काम नहीं करते। वर्तमान में कोई स्वीकृत विशिष्ट एंटीवायरल दवा नहीं है; समय पर अस्पताल में सहायक चिकित्सा देखभाल आवश्यक है।',
      te: 'వాస్తవం: నిపా ఒక వైరల్ ఇన్ఫెక్షన్, కాబట్టి యాంటీబయాటిక్స్ పనిచేయవు. ఆసుపత్రిలో సకాలంలో అందించే సహాయక వైద్య సంరక్షణే కీలకం.',
      ml: 'യാഥാർത്ഥ്യം: നിപ ഒരു വൈറസ് അണുബാധയായതിനാൽ ആന്റിബയോട്ടിക്കുകൾ ഫലപ്രദമല്ല. ആശുപത്രിയിലെ സമയബന്ധിതമായ സപ്പോർട്ടീവ് പരിചരണമാണ് പ്രധാനം.',
    },
    source: 'WHO & CDC Clinical Management Overview',
  },
];

export const OFFICIAL_RESOURCES: OfficialResource[] = [
  {
    id: 'who-fact-sheet',
    organization: 'World Health Organization (WHO)',
    acronym: 'WHO',
    title: 'Nipah Virus – Key Facts & Fact Sheet',
    url: 'https://www.who.int/news-room/fact-sheets/detail/nipah-virus',
    description:
      'Authoritative global overview covering NiV transmission, signs and symptoms, diagnostic methods, historical outbreaks, and public-health prevention guidance.',
    lastChecked: 'Verified reference link',
    focus: 'Global Fact Sheet',
  },
  {
    id: 'who-india',
    organization: 'World Health Organization – India',
    acronym: 'WHO India',
    title: 'Nipah Virus Infection – India Health Topic',
    url: 'https://www.who.int/india/health-topics/nipah-virus-infection',
    description:
      'India-specific public-health guidance, surveillance information, and technical support briefs curated by the WHO Country Office for India.',
    lastChecked: 'Verified reference link',
    focus: 'India Public Health',
  },
  {
    id: 'who-don',
    organization: 'World Health Organization (WHO)',
    acronym: 'WHO DON',
    title: 'Disease Outbreak News (Official Event Reports)',
    url: 'https://www.who.int/emergencies/disease-outbreak-news',
    description:
      'Official epidemiological situation reports and verified public-health response updates published when member states notify events.',
    lastChecked: 'Verified reference link',
    focus: 'Verified Event Archives',
  },
  {
    id: 'ncdc-india',
    organization: 'National Centre for Disease Control, India',
    acronym: 'NCDC',
    title: 'NCDC Official Portal & Epidemiology Resources',
    url: 'https://ncdc.mohfw.gov.in/',
    description:
      'India’s nodal agency under the Ministry of Health and Family Welfare for disease surveillance, outbreak investigation, and Integrated Disease Surveillance Programme (IDSP).',
    lastChecked: 'Verified reference link',
    focus: 'National Surveillance (India)',
  },
  {
    id: 'mohfw-india',
    organization: 'Ministry of Health and Family Welfare, Government of India',
    acronym: 'MoHFW',
    title: 'Official Health Advisories & Public Releases',
    url: 'https://mohfw.gov.in/',
    description:
      'Official public-health advisories, press releases, and national guidelines issued by the Government of India.',
    lastChecked: 'Verified reference link',
    focus: 'Government Advisories',
  },
  {
    id: 'cdc-nipah',
    organization: 'Centers for Disease Control and Prevention (CDC)',
    acronym: 'CDC',
    title: 'About Nipah Virus (NiV)',
    url: 'https://www.cdc.gov/nipah-virus/about/',
    description:
      'Detailed scientific education on Henipavirus biology, transmission mechanisms, clinical signs, diagnosis, and global prevention practices.',
    lastChecked: 'Verified reference link',
    focus: 'Scientific Reference',
  },
  {
    id: 'woah',
    organization: 'World Organisation for Animal Health (WOAH)',
    acronym: 'WOAH',
    title: 'One Health & Animal Disease Information',
    url: 'https://www.woah.org/',
    description:
      'Global standards on animal health, wildlife-livestock interfaces, and One Health surveillance for zoonotic pathogens including henipaviruses.',
    lastChecked: 'Verified reference link',
    focus: 'Animal & One Health',
  },
];
