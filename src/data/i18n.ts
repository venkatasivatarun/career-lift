import type { LanguageCode } from '../types/careerlift';

export const LANGUAGES: Array<{ code: LanguageCode; label: string; native: string }> = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
];

type TranslationKeys = {
  navDashboard: string;
  navResources: string;
  navCareers: string;
  navSkillGap: string;
  navRoadmap: string;
  navProjects: string;
  navOpportunities: string;
  navPortfolio: string;
  navMentor: string;
  navCommunity: string;
  navProfile: string;
  navAdmin: string;
  heroTitle: string;
  heroSubtitle: string;
  startJourney: string;
  exploreFeatures: string;
  welcomeBack: string;
  todaysPlan: string;
  progressOverview: string;
  smartHubTitle: string;
  smartHubSubtitle: string;
  addResource: string;
  generateGuide: string;
};

const TRANSLATIONS: Record<LanguageCode, TranslationKeys> = {
  en: {
    navDashboard: 'Dashboard',
    navResources: 'Smart Resources',
    navCareers: 'Career Compass',
    navSkillGap: 'Skill Gap',
    navRoadmap: 'My Roadmap',
    navProjects: 'Project Lab',
    navOpportunities: 'Opportunities',
    navPortfolio: 'Portfolio',
    navMentor: 'AI Mentor',
    navCommunity: 'Community',
    navProfile: 'Profile',
    navAdmin: 'Admin',
    heroTitle: 'Your Resources Are Everywhere. Your Career Path Starts Here.',
    heroSubtitle:
      'Discover the right resources, learn how to use them, build practical skills and transform your ambitions into career opportunities.',
    startJourney: 'Start Your Journey',
    exploreFeatures: 'Explore Features',
    welcomeBack: 'Welcome back',
    todaysPlan: "Today's Action Plan",
    progressOverview: 'Progress Overview',
    smartHubTitle: 'Smart Resource Hub',
    smartHubSubtitle: 'Organize tutorials, docs, and portals — then generate a step-by-step plan to actually finish and apply them.',
    addResource: 'Add Resource',
    generateGuide: 'Generate AI Guide',
  },
  te: {
    navDashboard: 'డ్యాష్‌బోర్డ్',
    navResources: 'స్మార్ట్ రిసోర్సెస్',
    navCareers: 'కెరీర్ కంపాస్',
    navSkillGap: 'స్కిల్ గ్యాప్',
    navRoadmap: 'నా రోడ్‌మ్యాప్',
    navProjects: 'ప్రాజెక్ట్ ల్యాబ్',
    navOpportunities: 'అవకాశాలు',
    navPortfolio: 'పోర్ట్‌ఫోలియో',
    navMentor: 'AI మెంటార్',
    navCommunity: 'కమ్యూనిటీ',
    navProfile: 'ప్రొఫైల్',
    navAdmin: 'అడ్మిన్',
    heroTitle: 'మీ వనరులు అంతటా ఉన్నాయి. మీ కెరీర్ మార్గం ఇక్కడే మొదలవుతుంది.',
    heroSubtitle:
      'సరైన రిసోర్సెస్‌ని కనుగొనండి, వాటిని ఎలా ఉపయోగించాలో నేర్చుకోండి, ప్రాక్టికల్ నైపుణ్యాలను పెంచుకుని కెరీర్ అవకాశాలను అందుకోండి.',
    startJourney: 'ప్రయాణం ప్రారంభించండి',
    exploreFeatures: 'ఫీచర్స్ చూడండి',
    welcomeBack: 'తిరిగి స్వాగతం',
    todaysPlan: 'ఈరోజు యాక్షన్ ప్లాన్',
    progressOverview: 'ప్రగతి సారాంశం',
    smartHubTitle: 'స్మార్ట్ రిసోర్స్ హబ్',
    smartHubSubtitle: 'ట్యుటోరియల్స్ మరియు డాక్స్‌ను సేవ్ చేసి, వాటిని పూర్తిగా వినియోగించుకునే స్టెప్-బై-స్టెప్ గైడ్ పొందండి.',
    addResource: 'రిసోర్స్ జోడించండి',
    generateGuide: 'AI గైడ్ రూపొందించండి',
  },
  hi: {
    navDashboard: 'डैशबोर्ड',
    navResources: 'स्मार्ट रिसोर्स',
    navCareers: 'करियर कम्पास',
    navSkillGap: 'स्किल गैप',
    navRoadmap: 'मेरा रोडमैप',
    navProjects: 'प्रोजेक्ट लैब',
    navOpportunities: 'अवसर',
    navPortfolio: 'पोर्टफोलियो',
    navMentor: 'AI मेंटर',
    navCommunity: 'कम्युनिटी',
    navProfile: 'प्रोफ़ाइल',
    navAdmin: 'एडमिन',
    heroTitle: 'आपके संसाधन हर जगह हैं। आपका करियर पथ यहाँ से शुरू होता है।',
    heroSubtitle:
      'सही संसाधन खोजें, उनका सही उपयोग सीखें, व्यावहारिक कौशल बनाएं और अपने लक्ष्यों को करियर अवसरों में बदलें।',
    startJourney: 'अपनी यात्रा शुरू करें',
    exploreFeatures: 'फ़ीचर्स देखें',
    welcomeBack: 'वापसी पर स्वागत है',
    todaysPlan: 'आज की कार्य योजना',
    progressOverview: 'प्रगति अवलोकन',
    smartHubTitle: 'स्मार्ट रिसोर्स हब',
    smartHubSubtitle: 'ट्यूटोरियल, डॉक्स और पोर्टल सहेजें — और उन्हें सही तरीके से पूरा करने का स्पष्ट एक्शन प्लान बनाएं।',
    addResource: 'रिसोर्स जोड़ें',
    generateGuide: 'AI गाइड बनाएं',
  },
};

export function t(lang: LanguageCode, key: keyof TranslationKeys): string {
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key];
}
