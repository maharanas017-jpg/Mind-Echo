import React from 'react';
import { Mail, Shield, Info, Heart, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from './Localization';

interface AboutPrivacyProps {
  onBack: () => void;
  language?: string;
}

const SECTION_TRANSLATIONS: Record<Language, {
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  madeWithLove: string;
  privacyTitle: string;
  effectiveDate: string;
  privacyIntro: string;
  sec1Title: string;
  sec1Desc: string;
  sec2Title: string;
  sec2Desc: string;
  sec3Title: string;
  sec3Desc: string;
  sec4Title: string;
  sec4Desc: string;
  backText: string;
}> = {
  en: {
    aboutTitle: "About Mind Echo",
    aboutP1: "Mind Echo is an original, state-of-the-art HTML5 grid puzzle game. Built for thinkers, innovators, and dreamers, it challenges the core mechanics of memory, prediction, and causation.",
    aboutP2: "In this universe, every step you take resonates. After exactly 5 seconds, a quantum duplicate—your Echo—appears and performs your exact actions. You must collaborate with your past self to activate remote terminals, bypass automated security lasers, slide heavy cargo boxes, and unlock secure passages.",
    aboutP3: "Explore handcrafted challenges in Story Mode, experience offline infinite procedurally generated chambers in Endless Mode, and test your skills daily. Styled with sleek cybernetic accents and sound synthesized via Web Audio API.",
    madeWithLove: "Created with passion for the Google AI Studio build challenge.",
    privacyTitle: "Privacy Policy",
    effectiveDate: "Effective Date: July 17, 2026",
    privacyIntro: "Your privacy is of paramount importance to us. This Privacy Policy details how Mind Echo manages, stores, and protects your information.",
    sec1Title: "1. Data Storage & Local Storage",
    sec1Desc: "Mind Echo operates completely client-side in your web browser. Your gameplay stats, levels unlocked, high scores, coins, and settings are saved locally on your device via LocalStorage. We do not transmit or store your save data on any external cloud servers.",
    sec2Title: "2. Permissions & Offline Play",
    sec2Desc: "This application does not request access to your device camera, microphone, contacts, or location. It works 100% offline and requires no active network connection to play once loaded.",
    sec3Title: "3. Third-Party Analytics",
    sec3Desc: "We do not use tracking cookies, pixel tags, or third-party advertising analytics software that monitor your browsing behavior.",
    sec4Title: "4. Contact Information",
    sec4Desc: "If you have questions, feedback, or need support regarding Mind Echo, please contact the developer via email:",
    backText: "Back to Menu"
  },
  hi: {
    aboutTitle: "माइंड इको के बारे में",
    aboutP1: "माइंड इको एक मौलिक, अत्याधुनिक HTML5 ग्रिड पहेली गेम है। विचारकों, नए प्रयोग करने वालों और सपना देखने वालों के लिए निर्मित, यह स्मृति, पूर्वानुमान और कार्य-कारण के मूलभूत नियमों को चुनौती देता है।",
    aboutP2: "इस ब्रह्मांड में, आपका हर कदम गूंजता है। ठीक 5 सेकंड के बाद, एक क्वांटम प्रतिरूप—आपका इको—दिखाई देता है और आपके सटीक कार्यों को दोहराता है। आपको रिमोट टर्मिनलों को सक्रिय करने, स्वचालित सुरक्षा लेजरों से बचने, भारी बक्से खिसकाने और सुरक्षित द्वारों को अनलॉक करने के लिए अपने पिछले स्वरूप के साथ मिलकर काम करना होगा।",
    aboutP3: "कहानी विधा में हस्तनिर्मित चुनौतियों का अन्वेषण करें, एंडलेस मोड में ऑफ़लाइन असीमित प्रक्रियात्मक रूप से उत्पन्न कमरों का अनुभव करें, और दैनिक स्तर पर अपने कौशल का परीक्षण करें। वेब ऑडियो एपीआई के माध्यम से संश्लेषित ध्वनि प्रभावों और शानदार साइबरनेटिक फिनिश के साथ डिजाइन किया गया है।",
    madeWithLove: "गूगल एआई स्टूडियो बिल्ड चैलेंज के लिए उत्साह के साथ बनाया गया।",
    privacyTitle: "गोपनीयता नीति",
    effectiveDate: "प्रभावी तिथि: 17 जुलाई, 2026",
    privacyIntro: "आपकी गोपनीयता हमारे लिए अत्यंत महत्वपूर्ण है। यह गोपनीयता नीति बताती है कि माइंड इको आपकी जानकारी का प्रबंधन, भंडारण और सुरक्षा कैसे करता है।",
    sec1Title: "1. डेटा भंडारण और स्थानीय भंडारण",
    sec1Desc: "माइंड इको आपके वेब ब्राउज़र में पूरी तरह से क्लाइंट-साइड संचालित होता है। आपके गेमप्ले के आँकड़े, अनलॉक किए गए स्तर, उच्च स्कोर, सिक्के और सेटिंग्स लोकलस्टोरेज (LocalStorage) के माध्यम से आपके डिवाइस पर स्थानीय रूप से सहेजे जाते हैं। हम आपके सहेजे गए डेटा को किसी बाहरी सर्वर पर नहीं भेजते हैं।",
    sec2Title: "2. अनुमतियां और ऑफ़लाइन खेल",
    sec2Desc: "यह एप्लिकेशन आपके डिवाइस कैमरे, माइक्रोफ़ोन, संपर्क या स्थान तक पहुंच का अनुरोध नहीं करता है। यह 100% ऑफ़लाइन काम करता है और एक बार लोड होने के बाद खेलने के लिए किसी सक्रिय इंटरनेट कनेक्शन की आवश्यकता नहीं होती है।",
    sec3Title: "3. तृतीय-पक्ष विश्लेषिकी",
    sec3Desc: "हम ट्रैकिंग कुकीज़, पिक्सेल टैग या तीसरे पक्ष के विज्ञापन विश्लेषिकी सॉफ़्टवेयर का उपयोग नहीं करते हैं जो आपके ब्राउज़िंग व्यवहार की निगरानी करते हैं।",
    sec4Title: "4. संपर्क जानकारी",
    sec4Desc: "यदि आपके पास माइंड इको के संबंध में प्रश्न, प्रतिक्रिया या सहायता की आवश्यकता है, तो कृपया ईमेल के माध्यम से डेवलपर से संपर्क करें:",
    backText: "मुख्य मेनू"
  },
  ta: {
    aboutTitle: "மைண்ட் எக்கோ பற்றி",
    aboutP1: "மைண்ட் எக்கோ என்பது ஒரு தனித்துவமான, அதிநவீன HTML5 கிரிட் புதிர் விளையாட்டு. சிந்தனையாளர்கள், கண்டுபிடிப்பாளர்கள் மற்றும் கனவு காண்பவர்களுக்காக உருவாக்கப்பட்டது, இது நினைவகம், கணிப்பு மற்றும் காரணம் ஆகியவற்றின் அடிப்படை விதிகளை சவால் செய்கிறது.",
    aboutP2: "இந்த பிரபஞ்சத்தில், நீங்கள் எடுக்கும் ஒவ்வொரு அடியும் எதிரொலிக்கிறது. சரியாக 5 வினாடிகளுக்குப் பிறகு, ஒரு குவாண்டம் நகல்—உங்கள் எக்கோ—தோன்றி உங்கள் துல்லியமான செயல்களைச் செய்கிறது. ரிமோட் டெர்மினல்களை இயக்கவும், லேசர்களைத் தவிர்க்கவும், கனமான பெட்டிகளை நகர்த்தவும், கதவுகளைத் திறக்கவும் உங்கள் கடந்த கால சுயத்துடன் நீங்கள் ஒத்துழைக்க வேண்டும்.",
    aboutP3: "ஸ்டோரி மோடில் கைவினை சவால்களை ஆராயுங்கள், எண்ட்லெஸ் பயன்முறையில் ஆஃப்லைனில் எல்லையற்ற உருவாக்கப்படும் அறைகளை அனுபவிக்கவும், தினமும் உங்கள் திறமைகளை சோதிக்கவும். வெப் ஆடியோ ஏபிஐ மற்றும் நேர்த்தியான சைபர்நெடிக் வடிவமைப்புகளுடன் வடிவமைக்கப்பட்டுள்ளது.",
    madeWithLove: "கூகிள் ஏஐ ஸ்டுடியோ பில்ட் சவாலுக்காக ஆர்வத்துடன் உருவாக்கப்பட்டது.",
    privacyTitle: "தனியுரிமைக் கொள்கை",
    effectiveDate: "அமலுக்கு வரும் தேதி: ஜூலை 17, 2026",
    privacyIntro: "உங்கள் தனியுரிமை எங்களுக்கு மிகவும் முக்கியமானது. மைண்ட் எக்கோ உங்கள் தகவலை எவ்வாறு நிர்வகிக்கிறது, சேமிக்கிறது மற்றும் பாதுகாக்கிறது என்பதை இந்த தனியுரிமைக் கொள்கை விவரிக்கிறது.",
    sec1Title: "1. தரவு சேமிப்பு & உள்ளூர் சேமிப்பு",
    sec1Desc: "மைண்ட் எக்கோ உங்கள் இணைய உலாவியில் முற்றிலும் கிளையன்ட் பக்கத்தில் இயங்குகிறது. உங்கள் விளையாட்டு புள்ளிவிவரங்கள், திறக்கப்பட்ட நிலைகள், நாணயங்கள் மற்றும் அமைப்புகள் உள்ளூர் சேமிப்பகம் (LocalStorage) வழியாக உங்கள் சாதனத்தில் சேமிக்கப்படும். நாங்கள் உங்கள் தரவை வெளி கிளவுட் சேவையகங்களுக்கு அனுப்பவோ சேமிக்கவோ மாட்டோம்.",
    sec2Title: "2. அனுமதிகள் & ஆஃப்லைன் விளையாட்டு",
    sec2Desc: "இந்த பயன்பாடு உங்கள் சாதன கேமரா, மைக்ரோஃபோன், தொடர்புகள் அல்லது இருப்பிடத்திற்கான அணுகலைக் கோராது. இது 100% ஆஃப்லைனில் வேலை செய்கிறது மற்றும் ஏற்றப்பட்டவுடன் விளையாட இணைய இணைப்பு தேவையில்லை.",
    sec3Title: "3. மூன்றாம் தரப்பு பகுப்பாய்வு",
    sec3Desc: "உங்கள் உலாவல் நடத்தை கண்காணிக்கும் குக்கீகள் அல்லது மூன்றாம் தரப்பு விளம்பர பகுப்பாய்வு மென்பொருளை நாங்கள் பயன்படுத்த மாட்டோம்.",
    sec4Title: "4. தொடர்பு தகவல்",
    sec4Desc: "மைண்ட் எக்கோ தொடர்பாக உங்களுக்கு கேள்விகள், கருத்துகள் அல்லது ஆதரவு தேவைப்பட்டால், மின்னஞ்சல் மூலம் டெவலப்பரைத் தொடர்பு கொள்ளவும்:",
    backText: "முதன்மை மெனு"
  },
  ur: {
    aboutTitle: "مائنڈ ایکو کے بارے میں",
    aboutP1: "مائنڈ ایکو ایک اصل اور جدید ترین HTML5 گرڈ پزل گیم ہے۔ یہ مفکرین اور جدت پسندوں کے لیے بنائی گئی ہے، جو یادداشت اور پیش گوئی کے بنیادی اصولوں کو چیلنج کرتی ہے۔",
    aboutP2: "اس کائنات میں، آپ کا ہر قدم گونجتا ہے۔ ٹھیک 5 سیکنڈ کے بعد، ایک کوانٹم ہمزاد—آپ کا ایکو—ظاہر ہوتا ہے اور آپ کے عین مطابق اعمال کو دہراتا ہے۔ آپ کو سوئچز کو چالو کرنے، حفاظتی لیزرز سے بچنے، بھاری کریٹس کو سلائیڈ کرنے اور دروازے کھولنے کے لیے اپنے ماضی کے ساتھ مل کر کام کرنا ہو گا۔",
    aboutP3: "اسٹوری موڈ میں چیلنجز دریافت کریں، اینڈ لیس موڈ میں آف لائن لامتناہی کمروں کا تجربہ کریں، اور روزانہ اپنی صلاحیتوں کی جانچ کریں۔ ویب آڈیو API کے ذریعے تیار کردہ آوازوں اور شاندار ڈیزائن کے ساتھ آراستہ۔",
    madeWithLove: "گوگل اے آئی اسٹوڈیو بلڈ چیلنج کے لیے جوش و خروش سے بنایا گیا ہے۔",
    privacyTitle: "رازداری کی پالیسی",
    effectiveDate: "مؤثر تاریخ: 17 جولائی، 2026",
    privacyIntro: "آپ کی رازداری ہمارے لیے انتہائی اہم ہے۔ یہ رازداری کی پالیسی بتاتی ہے کہ مائنڈ ایکو آپ کی معلومات کو کیسے محفوظ اور منظم کرتا ہے۔",
    sec1Title: "1. ڈیٹا اسٹوریج اور لوکل اسٹوریج",
    sec1Desc: "مائنڈ ایکو مکمل طور پر آپ کے ویب براؤزر میں کلائنٹ سائڈ پر چلتا ہے۔ آپ کے کھیل کے اعداد و شمار، کھلے ہوئے لیولز، سکے اور ترتیبات لوکل اسٹوریج (LocalStorage) کے ذریعے محفوظ کی جاتی ہیں۔ ہم آپ کا ڈیٹا کسی بیرونی کلاؤڈ سرور پر نہیں بھیجتے۔",
    sec2Title: "2. اجازتیں اور آف لائن گیم پلے",
    sec2Desc: "یہ ایپلیکیشن آپ کے کیمرے، مائیکروفون یا لوکیشن تک رسائی کی درخواست نہیں کرتی ہے۔ یہ 100% آف لائن کام کرتی ہے اور لوڈ ہونے کے بعد انٹرنیٹ کی ضرورت نہیں ہوتی۔",
    sec3Title: "3. تھرڈ پارٹی اینالیٹکس",
    sec3Desc: "ہم ٹریکنگ کوکیز یا تھرڈ پارٹی اینالیٹکس سافٹ ویئر استعمال نہیں کرتے جو آپ کے براؤزنگ رویے کی نگرانی کریں۔",
    sec4Title: "4. رابطہ کی معلومات",
    sec4Desc: "اگر آپ کے پاس مائنڈ ایکو کے بارے میں سوالات یا تاثرات ہیں، تو براہ کرم ای میل کے ذریعے ڈویلپر سے رابطہ کریں:",
    backText: "مین مینو"
  },
  pa: {
    aboutTitle: "ਮਾਈਂਡ ਈਕੋ ਬਾਰੇ",
    aboutP1: "ਮਾਈਂਡ ਈਕੋ ਇੱਕ ਮੌਲਿਕ, ਅਤਿ-ਆਧੁਨਿਕ HTML5 ਗ੍ਰਿਡ ਪਹੇਲੀ ਗੇਮ ਹੈ। ਚਿੰਤਕਾਂ ਅਤੇ ਨਵੇਂ ਪ੍ਰਯੋਗ ਕਰਨ ਵਾਲਿਆਂ ਲਈ ਤਿਆਰ ਕੀਤੀ ਗਈ, ਇਹ ਯਾਦਦਾਸ਼ਤ, ਪੂਰਵ-ਅਨੁਮਾਨ ਅਤੇ ਕਾਰਜ-ਕਾਰਨ ਦੇ ਬੁਨਿਆਦੀ ਨਿਯਮਾਂ ਨੂੰ ਚੁਣੌਤੀ ਦਿੰਦੀ ਹੈ।",
    aboutP2: "ਇਸ ਬ੍ਰਹਿਮੰਡ ਵਿੱਚ, ਤੁਹਾਡਾ ਹਰ ਕਦਮ ਗੂੰਜਦਾ ਹੈ। ਠੀਕ 5 ਸਕਿੰਟਾਂ ਬਾਅਦ, ਇੱਕ ਕੁਆਂਟਮ ਪ੍ਰਤਿਰੂਪ—ਤੁਹਾਡਾ ਈਕੋ—ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਸਹੀ ਕੰਮਾਂ ਨੂੰ ਦੁਹਰਾਉਂਦਾ ਹੈ। ਤੁਹਾਨੂੰ ਸਵਿੱਚਾਂ ਨੂੰ ਚਾਲੂ ਕਰਨ, ਸੁਰੱਖਿਆ ਲੇਜ਼ਰਾਂ ਤੋਂ ਬਚਣ, ਭਾਰੀ ਬਕਸੇ ਖਿਸਕਾਉਣ ਅਤੇ ਦਰਵਾਜ਼ੇ ਖੋਲ੍ਹਣ ਲਈ ਆਪਣੇ ਪਿਛਲੇ ਰੂਪ ਨਾਲ ਮਿਲ ਕੇ ਕੰਮ ਕਰਨਾ ਪਵੇਗਾ।",
    aboutP3: "ਕਹਾਣੀ ਮੋਡ ਵਿੱਚ ਹੱਥੀਂ ਬਣਾਈਆਂ ਚੁਣੌਤੀਆਂ ਦੀ ਖੋਜ ਕਰੋ, ਐਂਡਲੇਸ ਮੋਡ ਵਿੱਚ ਔਫਲਾਈਨ ਅਸੀਮਤ ਰੂਪ ਵਿੱਚ ਤਿਆਰ ਕੀਤੇ ਕਮਰਿਆਂ ਦਾ ਅਨੁਭਵ ਕਰੋ, ਅਤੇ ਰੋਜ਼ਾਨਾ ਆਪਣੇ ਹੁਨਰਾਂ ਦੀ ਜਾਂਚ ਕਰੋ। ਵੈੱਬ ਆਡੀਓ API ਰਾਹੀਂ ਸੰਸ਼ਲੇਸ਼ਿਤ ਧੁਨੀ ਪ੍ਰਭਾਵਾਂ ਨਾਲ ਬਣਾਈ ਗਈ ਹੈ।",
    madeWithLove: "ਗੂਗਲ ਏਆਈ ਸਟੂਡੀਓ ਬਿਲਡ ਚੈਲੇਂਜ ਲਈ ਉਤਸ਼ਾਹ ਨਾਲ ਬਣਾਈ ਗਈ।",
    privacyTitle: "ਪਰਦੇਦਾਰੀ ਨੀਤੀ",
    effectiveDate: "ਪ੍ਰਭਾਵੀ ਮਿਤੀ: 17 ਜੁਲਾਈ, 2026",
    privacyIntro: "ਤੁਹਾਡੀ ਪਰਦੇਦਾਰੀ ਸਾਡੇ ਲਈ ਬਹੁਤ ਮਹੱਤਵਪੂਰਨ ਹੈ। ਇਹ ਨੀਤੀ ਦੱਸਦੀ ਹੈ ਕਿ ਮਾਈਂਡ ਈਕੋ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਨੂੰ ਕਿਵੇਂ ਸੁਰੱਖਿਅਤ ਰੱਖਦਾ ਹੈ।",
    sec1Title: "1. ਡੇਟਾ ਸਟੋਰੇਜ ਅਤੇ ਸਥਾਨਕ ਸਟੋਰੇਜ",
    sec1Desc: "ਮਾਈਂਡ ਈਕੋ ਤੁਹਾਡੇ ਵੈੱਬ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਪੂਰੀ ਤਰ੍ਹਾਂ ਕਲਾਇੰਟ-ਸਾਈਡ ਚੱਲਦਾ ਹੈ। ਤੁਹਾਡੀਆਂ ਗੇਮਿੰਗ ਸੈਟਿੰਗਾਂ, ਅਨਲੌਕ ਕੀਤੇ ਪੱਧਰ ਅਤੇ ਸਿੱਕੇ ਲੋਕਲਸਟੋਰੇਜ (LocalStorage) ਰਾਹੀਂ ਤੁਹਾਡੀ ਡਿਵਾਈਸ 'ਤੇ ਸੁਰੱਖਿਅਤ ਕੀਤੇ ਜਾਂਦੇ ਹਨ। ਅਸੀਂ ਤੁਹਾਡਾ ਡੇਟਾ ਕਿਸੇ ਬਾਹਰੀ ਸਰਵਰ 'ਤੇ ਨਹੀਂ ਭੇਜਦੇ।",
    sec2Title: "2. ਇਜਾਜ਼ਤਾਂ ਅਤੇ ਔਫਲਾਈਨ ਖੇਡ",
    sec2Desc: "ਇਹ ਐਪਲੀਕੇਸ਼ਨ ਤੁਹਾਡੇ ਕੈਮਰੇ, ਮਾਈਕ੍ਰੋਫੋਨ ਜਾਂ ਲੋਕੇਸ਼ਨ ਤੱਕ ਪਹੁੰਚ ਦੀ ਬੇਨਤੀ ਨਹੀਂ ਕਰਦੀ। ਇਹ 100% ਔਫਲਾਈਨ ਕੰਮ ਕਰਦੀ ਹੈ ਅਤੇ ਖੇਡਣ ਲਈ ਕਿਸੇ ਇੰਟਰਨੈਟ ਕਨੈਕਸ਼ਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ।",
    sec3Title: "3. ਤੀਜੀ-ਧਿਰ ਵਿਸ਼ਲੇਸ਼ਣ",
    sec3Desc: "ਅਸੀਂ ਟ੍ਰੈਕਿੰਗ ਕੂਕੀਜ਼ ਜਾਂ ਕਿਸੇ ਤੀਜੀ ਧਿਰ ਦੇ ਵਿਸ਼ਲੇਸ਼ਣ ਸੌਫਟਵੇਅਰ ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰਦੇ ਜੋ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਿੰਗ ਵਿਵਹਾਰ ਦੀ ਨਿਗਰਾਨੀ ਕਰਦੇ ਹਨ।",
    sec4Title: "4. ਸੰਪਰਕ ਜਾਣਕਾਰੀ",
    sec4Desc: "ਜੇਕਰ ਤੁਹਾਡੇ ਕੋਲ ਮਾਈਂਡ ਈਕੋ ਬਾਰੇ ਕੋਈ ਸਵਾਲ ਜਾਂ ਸੁਝਾਅ ਹਨ, ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਈਮੇਲ ਰਾਹੀਂ ਡਿਵੈਲਪਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ:",
    backText: "ਮੁੱਖ ਮੇਨੂ"
  }
};

export default function AboutPrivacy({ onBack, language = 'en' }: AboutPrivacyProps) {
  const currentLang = (language as Language) || 'en';
  const t = SECTION_TRANSLATIONS[currentLang] || SECTION_TRANSLATIONS['en'];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-100 font-sans">
      <button
        onClick={onBack}
        id="btn_back_from_about"
        className="flex items-center gap-2 px-4 py-2 mb-8 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg border border-cyan-500/30 transition-all cursor-pointer shadow-lg hover:shadow-cyan-500/10"
      >
        <ArrowLeft size={18} />
        {t.backText}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        {/* About Section */}
        <div id="section_about" className="bg-slate-900/80 backdrop-blur-md p-8 rounded-2xl border border-slate-800 shadow-2xl">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <Info className="text-cyan-400" size={28} />
            <h2 className="text-2xl font-bold font-mono tracking-wide text-cyan-400">{t.aboutTitle}</h2>
          </div>
          
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>{t.aboutP1}</p>
            <p>{t.aboutP2}</p>
            <p>{t.aboutP3}</p>
            <div className="pt-4 flex items-center gap-2 text-slate-400 font-mono text-sm">
              <Heart className="text-red-500 fill-red-500 animate-pulse" size={16} />
              <span>{t.madeWithLove}</span>
            </div>
          </div>
        </div>

        {/* Privacy Policy Section */}
        <div id="section_privacy" className="bg-slate-900/80 backdrop-blur-md p-8 rounded-2xl border border-slate-800 shadow-2xl">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
            <Shield className="text-cyan-400" size={28} />
            <h2 className="text-2xl font-bold font-mono tracking-wide text-cyan-400">{t.privacyTitle}</h2>
          </div>

          <div className="space-y-4 text-slate-300 leading-relaxed text-sm">
            <p className="text-slate-400 font-mono text-xs">{t.effectiveDate}</p>
            <p>{t.privacyIntro}</p>
            
            <h3 className="text-lg font-semibold text-cyan-300 font-mono mt-4">{t.sec1Title}</h3>
            <p>{t.sec1Desc}</p>

            <h3 className="text-lg font-semibold text-cyan-300 font-mono mt-4">{t.sec2Title}</h3>
            <p>{t.sec2Desc}</p>

            <h3 className="text-lg font-semibold text-cyan-300 font-mono mt-4">{t.sec3Title}</h3>
            <p>{t.sec3Desc}</p>

            <h3 className="text-lg font-semibold text-cyan-300 font-mono mt-4">{t.sec4Title}</h3>
            <p>{t.sec4Desc}</p>
            
            <div className="flex items-center gap-2 p-3 bg-slate-950/60 rounded-lg border border-slate-800 mt-2 w-fit">
              <Mail className="text-cyan-400" size={18} />
              <a href="mailto:maharanas017@gmail.com" className="text-cyan-300 hover:underline font-mono text-base select-all">
                maharanas017@gmail.com
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

