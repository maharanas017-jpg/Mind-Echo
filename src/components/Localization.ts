export type Language = 'en' | 'hi' | 'ta' | 'ur' | 'pa';

export interface TranslationSet {
  title: string;
  subtitle: string;
  storyMode: string;
  quantumLabs: string;
  systemConfig: string;
  firstStepsDesc: string;
  doubleTroubleDesc: string;
  keyToSuccessDesc: string;
  portalShiftDesc: string;
  chamberOfLocksDesc: string;
  howToPlay: string;
  aboutPrivacy: string;
  exit: string;
  reset: string;
  rotate: string;
  victory: string;
  defeat: string;
  parTime: string;
  parMoves: string;
  offlineStatus: string;
  soundToggle: string;
  musicToggle: string;
  profile: string;
  coins: string;
  dailyStreak: string;
  completedLevels: string;
  starsEarned: string;
  howToResonate: string;
  goldenRule: string;
  backToMenu: string;
  selectLanguage: string;
}

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    title: "MIND ECHO",
    subtitle: "Every step you make resonates through space and time. Coordinate with your past Echo.",
    storyMode: "Story Mode",
    quantumLabs: "Quantum Labs",
    systemConfig: "System Config",
    firstStepsDesc: "Walk to the pressure plate, wait a moment, then walk to the door. 5 seconds later, your Echo repeats your steps.",
    doubleTroubleDesc: "Two switches must be pressed simultaneously to open the final door. Work with your past self.",
    keyToSuccessDesc: "Push the box onto the switch to keep the door open indefinitely.",
    portalShiftDesc: "Portals teleport anything that enters them—including you, your Echo, and boxes!",
    chamberOfLocksDesc: "Collect the key to unlock the golden gate. Plan your movements carefully.",
    howToPlay: "Help Manual",
    aboutPrivacy: "About & Privacy",
    exit: "Exit",
    reset: "RESET (R)",
    rotate: "ROTATE (SPC)",
    victory: "LEVEL COMPLETE",
    defeat: "SYSTEM ERROR",
    parTime: "Par Time",
    parMoves: "Par Moves",
    offlineStatus: "OFFLINE SECURE STATUS",
    soundToggle: "Synthesized Sound Effects",
    musicToggle: "Ambient Background Chords",
    profile: "Profile",
    coins: "Chronos Coins",
    dailyStreak: "Daily Streak",
    completedLevels: "Completed Levels",
    starsEarned: "Stars Earned",
    howToResonate: "HOW TO RESONATE",
    goldenRule: "The Golden Rule of Echo",
    backToMenu: "Back to Menu",
    selectLanguage: "Select Language"
  },
  hi: {
    title: "माइंड इको (Mind Echo)",
    subtitle: "आपका हर कदम समय और स्थान में गूंजता है। अपने पुराने स्वरूप (Echo) के साथ मिलकर पहेली सुलझाएं।",
    storyMode: "कहानी विधा (Story Mode)",
    quantumLabs: "क्वांटम लैब्स",
    systemConfig: "सिस्टम सेटिंग्स",
    firstStepsDesc: "दबाव प्लेट पर चलें, थोड़ी देर प्रतीक्षा करें, फिर दरवाजे पर जाएं। 5 सेकंड बाद, आपका इको आपके कदमों को दोहराएगा।",
    doubleTroubleDesc: "अंतिम द्वार खोलने के लिए दो स्विचों को एक साथ दबाया जाना चाहिए। अपने पुराने स्वरूप के साथ काम करें।",
    keyToSuccessDesc: "दरवाजे को अनिश्चित काल के लिए खुला रखने के लिए बक्से को स्विच पर धकेलें।",
    portalShiftDesc: "पोर्टल्स प्रवेश करने वाली किसी भी चीज़ को टेलीपोर्ट करते हैं—आप, आपका इको और बक्से!",
    chamberOfLocksDesc: "सुनहरे द्वार को अनलॉक करने के लिए चाबी एकत्र करें। अपनी गतिविधियों की सावधानीपूर्वक योजना बनाएं।",
    howToPlay: "खेलने का तरीका",
    aboutPrivacy: "हमारे बारे में",
    exit: "बाहर निकलें",
    reset: "रीसेट (R)",
    rotate: "घुमाएं (SPC)",
    victory: "स्तर पूरा हुआ!",
    defeat: "सिस्टम खराबी",
    parTime: "निर्धारित समय",
    parMoves: "निर्धारित चालें",
    offlineStatus: "ऑफ़लाइन सुरक्षित स्थिति",
    soundToggle: "ध्वनि प्रभाव (SFX)",
    musicToggle: "पृष्ठभूमि संगीत (Music)",
    profile: "प्रोफ़ाइल",
    coins: "क्रोनोस सिक्के",
    dailyStreak: "दैनिक रिकॉर्ड",
    completedLevels: "पूरे किए गए स्तर",
    starsEarned: "अर्जित सितारे",
    howToResonate: "गूंजना कैसे सीखें",
    goldenRule: "इको का स्वर्णिम नियम",
    backToMenu: "मुख्य मेनू",
    selectLanguage: "भाषा चुनें"
  },
  ta: {
    title: "மைண்ட் எக்கோ (Mind Echo)",
    subtitle: "உங்கள் ஒவ்வொரு அடியும் விண்வெளியிலும் நேரத்திலும் எதிரொலிக்கிறது. உங்கள் கடந்த கால எக்கோவுடன் ஒருங்கிணைக்கவும்.",
    storyMode: "கதை முறை",
    quantumLabs: "குவாண்டம் ஆய்வகங்கள்",
    systemConfig: "அமைப்பு அமைப்புகள்",
    firstStepsDesc: "பிரஷர் பிளேட்டிற்கு நடந்து, சிறிது நேரம் காத்திருந்து, பின் கதவுக்குச் செல்லவும். 5 விநாடிகளுக்குப் பிறகு, உங்கள் எக்கோ உங்கள் படிகளை மீண்டும் செய்யும்.",
    doubleTroubleDesc: "இறுதி கதவைத் திறக்க இரண்டு சுவிட்சுகள் ஒரே நேரத்தில் அழுத்தப்பட வேண்டும். உங்கள் கடந்த கால சுயத்துடன் இணைந்து பணியாற்றுங்கள்.",
    keyToSuccessDesc: "கதவை எப்போதும் திறந்து வைக்க பெட்டியை சுவிட்சின் மீது தள்ளுங்கள்.",
    portalShiftDesc: "போர்ட்டல்கள் நுழைவதை டெலிபோர்ட் செய்யும்—உங்களை, உங்கள் எக்கோவை மற்றும் பெட்டிகளை!",
    chamberOfLocksDesc: "தங்க வாயிலைத் திறக்க சாவியைச் சேகரிக்கவும். உங்கள் அசைவுகளை கவனமாக திட்டமிடுங்கள்.",
    howToPlay: "எப்படி விளையாடுவது",
    aboutPrivacy: "பற்றி மற்றும் தனியுரிமை",
    exit: "வெளியேறு",
    reset: "மீட்டமை (R)",
    rotate: "சுழற்று (SPC)",
    victory: "நிலை முடிந்தது!",
    defeat: "கணினி பிழை",
    parTime: "இலக்கு நேரம்",
    parMoves: "இலக்கு நகர்வுகள்",
    offlineStatus: "ஆஃப்லைன் பாதுகாப்பு நிலை",
    soundToggle: "ஒலி விளைவுகள்",
    musicToggle: "பின்னணி இசை",
    profile: "சுயவிவரம்",
    coins: "குரோனோஸ் நாணயங்கள்",
    dailyStreak: "தினசரி தொடர்",
    completedLevels: "முடிந்த நிலைகள்",
    starsEarned: "நட்சத்திரங்கள்",
    howToResonate: "எதிரொலிப்பது எப்படி",
    goldenRule: "எக்கோவின் பொன்னான விதி",
    backToMenu: "முதன்மை மெனு",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்"
  },
  ur: {
    title: "مائنڈ ایکو (Mind Echo)",
    subtitle: "آپ کا ہر قدم وقت اور جگہ میں گونجتا ہے۔ اپنے ماضی کے ہمزاد (Echo) کے ساتھ مل کر کام کریں۔",
    storyMode: "کہانی کا طریقہ",
    quantumLabs: "کوانٹم لیبز",
    systemConfig: "سسٹم کنفیگ",
    firstStepsDesc: "پریشر پلیٹ پر چلیں، تھوڑی دیر انتظار کریں، پھر دروازے کی طرف جائیں۔ 5 سیکنڈ بعد آپ کا ہمزاد آپ کے اقدامات کو دہرائے گا۔",
    doubleTroubleDesc: "آخری دروازہ کھولنے کے لیے دو سوئچ ایک ساتھ دبانے ہوں گے۔ اپنے ماضی کے ساتھ مل کر کام کریں۔",
    keyToSuccessDesc: "دروازے کو ہمیشہ کے لیے کھلا رکھنے کے لیے باکس کو سوئچ پر دھکیلیں۔",
    portalShiftDesc: "پورٹل داخل ہونے والی کسی بھی چیز کو ٹیلی پورٹ کرتے ہیں—بشمول آپ، آپ کا ایکو اور بکسے!",
    chamberOfLocksDesc: "سنہری گیٹ کھولنے کے لیے چابی جمع کریں۔ احتیاط سے منصوبہ بندی کریں۔",
    howToPlay: "کیسے کھیلیں؟",
    aboutPrivacy: "بارے میں اور رازداری",
    exit: "باہر نکلیں",
    reset: "دوبارہ شروع (R)",
    rotate: "گھمائیں (SPC)",
    victory: "لیول مکمل ہو گیا!",
    defeat: "سسٹم کی خرابی",
    parTime: "مقررہ وقت",
    parMoves: "مقررہ چالیں",
    offlineStatus: "آف لائن محفوظ حیثیت",
    soundToggle: "آواز کے اثرات",
    musicToggle: "بیک گراؤنڈ میوزک",
    profile: "پروفائل",
    coins: "کرونوس سکے",
    dailyStreak: "روزانہ کا سلسلہ",
    completedLevels: "مکمل شدہ لیولز",
    starsEarned: "حاصل کردہ ستارے",
    howToResonate: "کیسے گونجیں",
    goldenRule: "ہمزاد کا سنہری اصول",
    backToMenu: "مین مینو",
    selectLanguage: "زبان منتخب کریں"
  },
  pa: {
    title: "ਮਾਈਂਡ ਈਕੋ (Mind Echo)",
    subtitle: "ਤੁਹਾਡਾ ਹਰ ਕਦਮ ਸਮੇਂ ਅਤੇ ਸਥਾਨ ਵਿੱਚ ਗੂੰਜਦਾ ਹੈ। ਆਪਣੇ ਪੁਰਾਣੇ ਰੂਪ (Echo) ਨਾਲ ਮਿਲ ਕੇ ਪਹੇਲੀ ਸੁਲਝਾਓ।",
    storyMode: "ਕਹਾਣੀ ਮੋਡ",
    quantumLabs: "ਕੁਆਂਟਮ ਲੈਬਜ਼",
    systemConfig: "ਸਿਸਟਮ ਸੈਟਿੰਗਜ਼",
    firstStepsDesc: "ਪ੍ਰੈਸ਼ਰ ਪਲੇਟ 'ਤੇ ਚੱਲੋ, ਕੁਝ ਸਮਾਂ ਉਡੀਕ ਕਰੋ, ਫਿਰ ਦਰਵਾਜ਼ੇ 'ਤੇ ਜਾਓ। 5 ਸਕਿੰਟ ਬਾਅਦ ਤੁਹਾਡਾ ਈਕੋ ਤੁਹਾਡੇ ਕਦਮਾਂ ਨੂੰ ਦੁਹਰਾਏਗਾ।",
    doubleTroubleDesc: "ਆਖਰੀ ਦਰਵਾਜ਼ਾ ਖੋਲ੍ਹਣ ਲਈ ਦੋ ਸਵਿੱਚ ਇਕੱਠੇ ਦਬਾਉਣੇ ਪੈਣਗੇ। ਆਪਣੇ ਪੁਰਾਣੇ ਰੂਪ ਨਾਲ ਕੰਮ ਕਰੋ।",
    keyToSuccessDesc: "ਦਰਵਾਜ਼ੇ ਨੂੰ ਹਮੇਸ਼ਾ ਲਈ ਖੁੱਲ੍ਹਾ ਰੱਖਣ ਲਈ ਬਕਸੇ ਨੂੰ ਸਵਿੱਚ 'ਤੇ ਧੱਕੋ।",
    portalShiftDesc: "ਪੋਰਟਲ ਪ੍ਰਵੇਸ਼ ਕਰਨ ਵਾਲੀ ਕਿਸੇ ਵੀ ਚੀਜ਼ ਨੂੰ ਟੈਲੀਪੋਰਟ ਕਰਦੇ ਹਨ—ਤੁਹਾਨੂੰ, ਤੁਹਾਡੇ ਈਕੋ ਨੂੰ ਅਤੇ ਬਕਸੇ ਨੂੰ!",
    chamberOfLocksDesc: "ਸੁਨਹਿਰੀ ਦਰਵਾਜ਼ੇ ਨੂੰ ਖੋਲ੍ਹਣ ਲਈ ਚਾਬੀ ਇਕੱਠੀ ਕਰੋ। ਆਪਣੀ ਯੋਜਨਾ ਧਿਆਨ ਨਾਲ ਬਣਾਓ।",
    howToPlay: "ਕਿਵੇਂ ਖੇਡਣਾ ਹੈ?",
    aboutPrivacy: "ਬਾਰੇ ਅਤੇ ਪਰਦੇਦਾਰੀ",
    exit: "ਬਾਹਰ ਨਿਕਲੋ",
    reset: "ਰੀਸੈਟ (R)",
    rotate: "ਘੁਮਾਓ (SPC)",
    victory: "ਪੱਧਰ ਪੂਰਾ ਹੋਇਆ!",
    defeat: "ਸਿਸਟਮ ਗੜਬੜੀ",
    parTime: "ਨਿਰਧਾਰਤ ਸਮਾਂ",
    parMoves: "ਨਿਰਧਾਰਤ ਚਾਲਾਂ",
    offlineStatus: "ਆਫ਼ਲਾਈਨ ਸੁਰੱਖਿਅਤ ਸਥਿਤੀ",
    soundToggle: "ਧੁਨੀ ਪ੍ਰਭਾਵ (SFX)",
    musicToggle: "ਬੈਕਗ੍ਰਾਊਂਡ ਮਿਊਜ਼ਿਕ",
    profile: "ਪ੍ਰੋਫਾਈਲ",
    coins: "ਕਰੋਨੋਸ ਸਿੱਕੇ",
    dailyStreak: "ਰੋਜ਼ਾਨਾ ਰਿਕਾਰਡ",
    completedLevels: "ਪੂਰੇ ਕੀਤੇ ਪੱਧਰ",
    starsEarned: "ਪ੍ਰਾਪਤ ਸਿਤਾਰੇ",
    howToResonate: "ਗੂੰਜਣਾ ਕਿਵੇਂ ਸਿੱਖੀਏ",
    goldenRule: "ਈਕੋ ਦਾ ਸੁਨਹਿਰੀ ਨਿਯਮ",
    backToMenu: "ਮੁੱਖ ਮੇਨੂ",
    selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ"
  }
};
