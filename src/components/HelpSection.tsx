import React from 'react';
import { HelpCircle, Sparkles, Move, Zap, RotateCw, ArrowLeft, RefreshCw, Key, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { Language } from './Localization';

interface HelpSectionProps {
  onBack: () => void;
  language?: string;
}

interface GuideDetail {
  title: string;
  desc: string;
}

const GUIDE_TRANSLATIONS: Record<Language, {
  backText: string;
  headerTitle: string;
  headerSubtitle: string;
  goldenRuleTitle: string;
  step1Num: string;
  step1Desc: string;
  step2Num: string;
  step2Desc: string;
  step3Num: string;
  step3Desc: string;
  desktopControlsTitle: string;
  moveText: string;
  rotateText: string;
  resetText: string;
  mobileWarning: string;
  guides: Record<string, GuideDetail>;
}> = {
  en: {
    backText: "Back to Menu",
    headerTitle: "HOW TO RESONATE",
    headerSubtitle: "Welcome to the quantum grid. Learn the fundamental laws of cause, effect, and Echo.",
    goldenRuleTitle: "The Golden Rule of Echo",
    step1Num: "STEP 1",
    step1Desc: "Walk to a remote switch, wait 1-2 seconds, and then walk towards the locked gate.",
    step2Num: "STEP 2",
    step2Desc: "At 5.0 seconds, your Echo spawns at your starting spot and recreates your exact footsteps.",
    step3Num: "STEP 3",
    step3Desc: "The Echo steps on the switch, opening the gate just as you arrive to enter the Goal vortex!",
    desktopControlsTitle: "Desktop Controls",
    moveText: "to Move",
    rotateText: "to Rotate Mirrors",
    resetText: "to Reset Room",
    mobileWarning: "*On mobile/tablet devices, fully responsive virtual d-pads and action buttons are rendered automatically.",
    guides: {
      echo: {
        title: "The Temporal Echo",
        desc: "Every move you make is recorded. After exactly 5 seconds, your holographic duplicate (Echo) spawns and plays back your exact moves, pushing blocks, activating plates, and crossing hazards."
      },
      blocks: {
        title: "Movable Blocks",
        desc: "Push crates (*) onto pressure plates to hold them down permanently, or block lethal lasers. Both you and your Echo can push crates!"
      },
      mirrors: {
        title: "Rotational Mirrors",
        desc: "Mirror Blocks (M) reflect glowing laser beams at right angles. Stand next to a Mirror Box and press Space (or tap) to rotate it and redirect the laser to a sensor receiver."
      },
      keys: {
        title: "Keys & Doors",
        desc: "Collect brass keys (k) to permanently unlock heavy key doors, or step on pressure plates (S) to open electronic gates (D) as long as you (or your Echo) stand on them."
      },
      dimensional: {
        title: "Dimensional Elements",
        desc: "Portals (P) teleport anything that enters. Gravity pads (V) invert the gravity direction of the room, and Rotators (O) spin the room 90 degrees."
      },
      hazards: {
        title: "Laser Security & Hazards",
        desc: "Crossing high-intensity lasers or stepping on pulsating floor spikes (H) will instantly disintegrate you or your Echo, resulting in a system reboot (reset)."
      }
    }
  },
  hi: {
    backText: "मुख्य मेनू",
    headerTitle: "खेलने का तरीका (How to Play)",
    headerSubtitle: "क्वांटम ग्रिड में आपका स्वागत है। कारण, प्रभाव और गूंज (Echo) के बुनियादी नियम सीखें।",
    goldenRuleTitle: "इको का स्वर्णिम नियम",
    step1Num: "चरण 1",
    step1Desc: "एक दूर के स्विच पर चलें, 1-2 सेकंड प्रतीक्षा करें, और फिर बंद दरवाजे की ओर चलें।",
    step2Num: "चरण 2",
    step2Desc: "ठीक 5.0 सेकंड पर, आपका इको आपके प्रारंभिक स्थान पर प्रकट होगा और आपके सटीक कदमों को दोहराएगा।",
    step3Num: "चरण 3",
    step3Desc: "इको स्विच पर कदम रखेगा, जिससे गेट ठीक उसी समय खुल जाएगा जब आप गोल (Goal) पोर्टल में प्रवेश करने पहुंचेंगे!",
    desktopControlsTitle: "डेस्कटॉप नियंत्रण",
    moveText: "चलने के लिए",
    rotateText: "दर्पण घुमाने के लिए",
    resetText: "कमरा रीसेट करने के लिए",
    mobileWarning: "*मोबाइल/टैबलेट उपकरणों पर, पूरी तरह से उत्तरदायी वर्चुअल डी-पैड और एक्शन बटन स्वचालित रूप से दिखाई देते हैं।",
    guides: {
      echo: {
        title: "अस्थायी प्रतिध्वनि (Temporal Echo)",
        desc: "आपके द्वारा की जाने वाली प्रत्येक चाल रिकॉर्ड की जाती है। ठीक 5 सेकंड के बाद, आपका होलोग्राम डुप्लिकेट (इको) प्रकट होता है और आपकी सटीक चालों को दोहराता है, ब्लॉक धकेलता है, प्लेटों को सक्रिय करता है।"
      },
      blocks: {
        title: "हिलने वाले ब्लॉक",
        desc: "क्रेट्स (*) को दबाव प्लेटों पर धकेलें ताकि वे स्थायी रूप से दबे रहें, या घातक लेजर को रोक सकें। आप और आपका इको दोनों बक्से धकेल सकते हैं!"
      },
      mirrors: {
        title: "घूमने वाले दर्पण (Rotational Mirrors)",
        desc: "दर्पण ब्लॉक (M) चमकदार लेजर किरणों को समकोण पर प्रतिबिंबित करते हैं। मिरर बॉक्स के बगल में खड़े हों और इसे घुमाने के लिए स्पेस दबाएं (या मोबाइल बटन पर टैप करें)।"
      },
      keys: {
        title: "चाबियां और दरवाजे",
        desc: "भारी दरवाजों को स्थायी रूप से अनलॉक करने के लिए पीतल की चाबियां (k) एकत्र करें, या इलेक्ट्रॉनिक द्वारों को तब तक खुला रखने के लिए दबाव प्लेटों (S) पर कदम रखें जब तक आप या आपका इको उस पर खड़े हैं।"
      },
      dimensional: {
        title: "आयामी तत्व",
        desc: "पोर्टल्स (P) प्रवेश करने वाली किसी भी चीज़ को तुरंत दूसरी तरफ भेज देते हैं। गुरुत्वाकर्षण पैड (V) कमरे की गुरुत्वाकर्षण दिशा को उलट देते हैं, और रोटेटर (O) पूरे कमरे को 90 डिग्री घुमाते हैं।"
      },
      hazards: {
        title: "लेजर सुरक्षा और खतरे",
        desc: "तीव्र लेजर को पार करने या स्पाइक्स (H) पर कदम रखने से आप या आपका इको तुरंत नष्ट हो जाएंगे, जिसके परिणामस्वरूप स्तर रीसेट हो जाएगा।"
      }
    }
  },
  ta: {
    backText: "முதன்மை மெனு",
    headerTitle: "விளையாடுவது எப்படி?",
    headerSubtitle: "குவாண்டம் கிரிட்டிற்கு வரவேற்கிறோம். காரணம், விளைவு மற்றும் எதிரொலி ஆகியவற்றின் அடிப்படை விதிகளை அறியுங்கள்.",
    goldenRuleTitle: "எக்கோவின் பொன்னான விதி",
    step1Num: "படி 1",
    step1Desc: "தொலைதூர சுவிட்சுக்கு நடந்து, 1-2 வினாடிகள் காத்திருந்து, பின்னர் பூட்டப்பட்ட கதவை நோக்கி நடக்கவும்.",
    step2Num: "படி 2",
    step2Desc: "சரியாக 5.0 வினாடிகளில், உங்கள் எக்கோ நீங்கள் தொடங்கிய இடத்தில் தோன்றி உங்கள் துல்லியமான படிகளை மீண்டும் செய்யும்.",
    step3Num: "படி 3",
    step3Desc: "நீங்கள் இலக்கு சுழலை அடைய வரும் அதே நேரத்தில் எக்கோ சுவிட்சை மிதித்து கதவைத் திறக்கும்!",
    desktopControlsTitle: "டெஸ்க்டாப் கட்டுப்பாடுகள்",
    moveText: "நகர",
    rotateText: "கண்ணாடியை சுழற்ற",
    resetText: "அறையை மீட்டமைக்க",
    mobileWarning: "*கைபேசி/டேப்லெட் சாதனங்களில், முழுமையாக பதிலளிக்கக்கூடிய மெய்நிகர் டி-பேடுகள் தானாகவே காட்டப்படும்.",
    guides: {
      echo: {
        title: "டெம்போரல் எக்கோ",
        desc: "நீங்கள் செய்யும் ஒவ்வொரு நகர்வும் பதிவு செய்யப்படுகிறது. சரியாக 5 வினாடிகளுக்குப் பிறகு, உங்கள் ஹோலோகிராஃபிக் நகல் (எக்கோ) தோன்றி உங்கள் நகர்வுகளை அப்படியே விளையாடுகிறது."
      },
      blocks: {
        title: "நகரக்கூடிய பெட்டிகள்",
        desc: "கதவுகளை நிரந்தரமாக திறந்து வைக்க பெட்டிகளை பிரஷர் பிளேட்டுகளின் மீது தள்ளுங்கள். நீங்களும் உங்கள் எக்கோவும் பெட்டிகளை தள்ளலாம்!"
      },
      mirrors: {
        title: "சுழலும் கண்ணாடிகள்",
        desc: "கண்ணாடி பெட்டிகள் லேசர் கற்றைகளை 90 டிகிரியில் பிரதிபலிக்கின்றன. கண்ணாடி பெட்டியின் அருகில் நின்று ஸ்பேஸ் பட்டனை (அல்லது மொபைல் ட্যাপை) அழுத்தி அதைச் சுழற்றவும்."
      },
      keys: {
        title: "சாவிகள் & கதவுகள்",
        desc: "கதவுகளைத் திறக்க சாவிகளை சேகரிக்கவும், அல்லது நீங்களோ உங்கள் எக்கோவோ பிரஷர் பிளேட்டின் மீது நின்று கதவுகளைத் திறந்து வைக்கவும்."
      },
      dimensional: {
        title: "பரிமாண கூறுகள்",
        desc: "போர்ட்டல்கள் (P) உள்ளே நுழைவதை உடனடியாக டெலிபோர்ட் செய்கின்றன. ஈர்ப்பு விசை பேடுகள் (V) அறையின் ஈர்ப்பு திசையை மாற்றுகின்றன."
      },
      hazards: {
        title: "லேசர் பாதுகாப்பு & ஆபத்துகள்",
        desc: "அதிவேக லேசர்கள் அல்லது கூர்மையான முட்களை மிதிப்பது உங்களையோ உங்கள் எக்கோவையோ உடனடியாக அழித்துவிடும்."
      }
    }
  },
  ur: {
    backText: "مین مینو",
    headerTitle: "کیسے کھیلیں؟ (How to Play)",
    headerSubtitle: "کوانٹم گرڈ میں خوش آمدید۔ وجہ، اثر اور ہمزاد (Echo) کے بنیادی قوانین سیکھیں۔",
    goldenRuleTitle: "ہمزاد کا سنہری اصول",
    step1Num: "مرحلہ 1",
    step1Desc: "ایک دور دراز سوئچ پر چلیں، 1-2 سیکنڈ انتظار کریں، اور پھر مقفل گیٹ کی طرف چلیں۔",
    step2Num: "مرحلہ 2",
    step2Desc: "ٹھیک 5.0 سیکنڈ پر، آپ کا ہمزاد آپ کے شروعاتی مقام پر ظاہر ہوگا اور آپ کے اقدامات کو دہرائے گا۔",
    step3Num: "مرحلہ 3",
    step3Desc: "ہمزاد سوئچ پر قدم رکھے گا، جس سے گیٹ بالکل اسی وقت کھل جائے گا جب آپ وہاں پہنچیں گے!",
    desktopControlsTitle: "ڈیسک ٹاپ کنٹرولز",
    moveText: "چلنے کے لیے",
    rotateText: "شیشے گھمانے کے لیے",
    resetText: "کمرہ ری سیٹ کرنے کے لیے",
    mobileWarning: "*موبائل اور ٹیبلٹ پر خودکار ورچوئل ڈی پیڈ اور کنٹرول بٹن ظاہر ہوں گے۔",
    guides: {
      echo: {
        title: "ٹیمپورل ایکو (Temporal Echo)",
        desc: "آپ کی ہر حرکت ریکارڈ کی جاتی ہے۔ ٹھیک 5 سیکنڈ کے بعد، آپ کا ہولوگرافک ہمزاد (ایکو) ظاہر ہوتا ہے اور آپ کے عین مطابق اقدامات کو دہراتا ہے۔"
      },
      blocks: {
        title: "حرکت پذیر بلاکس",
        desc: "کریٹس کو پریشر سوئچز پر دھکیلیں تاکہ وہ دبے رہیں، یا خطرناک لیزرز کو بلاک کریں۔ آپ اور آپ کا ہمزاد دونوں بکسے دھکیل سکتے ہیں۔"
      },
      mirrors: {
        title: "گھومنے والے شیشے",
        desc: "شیشے کے بلاکس لیزر شعاعوں کو منعکس کرتے ہیں۔ شیشے کے ساتھ کھڑے ہو کر اسپیس دبائیں (یا ٹیپ کریں) تاکہ اسے گھمایا جا سکے۔"
      },
      keys: {
        title: "چابیاں اور دروازے",
        desc: "دروازے کھولنے کے لیے پیتل کی چابیاں جمع کریں، یا سوئچز پر کھڑے ہو کر الیکٹرانک دروازے کھلے رکھیں۔"
      },
      dimensional: {
        title: "ابعادی عناصر",
        desc: "پورٹلز چیزوں کو فوری طور پر دوسری جگہ بھیجتے ہیں۔ گریویٹی پیڈ کمرے کی کشش ثقل کا رخ بدل دیتے ہیں۔"
      },
      hazards: {
        title: "لیزر سیکیورٹی اور خطرات",
        desc: "لیزر کو پار کرنا یا فرش کے کانٹوں پر قدم رکھنا آپ کو یا آپ کے ہمزاد کو فوری طور پر تباہ کر سکتا ہے۔"
      }
    }
  },
  pa: {
    backText: "ਮੁੱਖ ਮੇਨੂ",
    headerTitle: "ਖੇਡਣ ਦਾ ਤਰੀਕਾ (How to Play)",
    headerSubtitle: "ਕੁਆਂਟਮ ਗ੍ਰਿਡ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਕਾਰਨ, ਪ੍ਰਭਾਵ ਅਤੇ ਗੂੰਜ (Echo) ਦੇ ਬੁਨਿਆਦੀ ਨਿਯਮ ਸਿੱਖੋ।",
    goldenRuleTitle: "ਈਕੋ ਦਾ ਸੁਨਹਿਰੀ ਨਿਯਮ",
    step1Num: "ਕਦਮ 1",
    step1Desc: "ਇੱਕ ਦੂਰ ਦੇ ਸਵਿੱਚ 'ਤੇ ਚੱਲੋ, 1-2 ਸਕਿੰਟ ਉਡੀਕ ਕਰੋ, ਅਤੇ ਫਿਰ ਬੰਦ ਦਰਵਾਜ਼ੇ ਵੱਲ ਚੱਲੋ।",
    step2Num: "ਕਦਮ 2",
    step2Desc: "ਠੀਕ 5.0 ਸਕਿੰਟਾਂ 'ਤੇ, ਤੁਹਾਡਾ ਈਕੋ ਤੁਹਾਡੀ ਸ਼ੁਰੂਆਤੀ ਜਗ੍ਹਾ 'ਤੇ ਪ੍ਰਗਟ ਹੋਵੇਗਾ ਅਤੇ ਤੁਹਾਡੇ ਸਹੀ ਕਦਮਾਂ ਨੂੰ ਦੁਹਰਾਏਗਾ।",
    step3Num: "ਕਦਮ 3",
    step3Desc: "ਈਕੋ ਸਵਿੱਚ 'ਤੇ ਕਦਮ ਰੱਖੇਗਾ, ਜਿਸ ਨਾਲ ਗੇਟ ਠੀਕ ਉਸੇ ਸਮੇਂ ਖੁੱਲ੍ਹ ਜਾਵੇਗਾ ਜਦੋਂ ਤੁਸੀਂ ਉੱਥੇ ਪਹੁੰਚੋਗੇ!",
    desktopControlsTitle: "ਡੈਸਕਟੌਪ ਕੰਟਰੋਲ",
    moveText: "ਚੱਲਣ ਲਈ",
    rotateText: "ਸ਼ੀਸ਼ੇ ਘੁਮਾਉਣ ਲਈ",
    resetText: "ਕਮਰਾ ਰੀਸੈਟ ਕਰਨ ਲਈ",
    mobileWarning: "*ਮੋਬਾਈਲ/ਟੈਬਲੇਟ ਡਿਵਾਈਸਾਂ 'ਤੇ, ਪੂਰੀ ਤਰ੍ਹਾਂ ਕੰਮ ਕਰਨ ਵਾਲੇ ਵਰਚੁਅਲ ਡੀ-ਪੈਡ ਆਪਣੇ ਆਪ ਦਿਖਾਈ ਦਿੰਦੇ ਹਨ।",
    guides: {
      echo: {
        title: "ਟੈਂਪੋਰਲ ਈਕੋ (Temporal Echo)",
        desc: "ਤੁਹਾਡੀ ਹਰ ਚਾਲ ਰਿਕਾਰਡ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਠੀਕ 5 ਸਕਿੰਟਾਂ ਬਾਅਦ, ਤੁਹਾਡਾ ਹੋਲੋਗ੍ਰਾਮ ਈਕੋ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੀਆਂ ਸਹੀ ਚਾਲਾਂ ਨੂੰ ਦੁਹਰਾਉਂਦਾ ਹੈ।"
      },
      blocks: {
        title: "ਹਿੱਲਣ ਵਾਲੇ ਬਲਾਕ",
        desc: "ਬਕਸਿਆਂ ਨੂੰ ਪ੍ਰੈਸ਼ਰ ਪਲੇਟਾਂ 'ਤੇ ਧੱਕੋ ਤਾਂ ਜੋ ਉਹ ਦਬੇ ਰਹਿਣ, ਜਾਂ ਘਾਤਕ ਲੇਜ਼ਰਾਂ ਨੂੰ ਰੋਕ ਸਕਣ। ਤੁਸੀਂ ਅਤੇ ਤੁਹਾਡਾ ਈਕੋ ਦੋਵੇਂ ਬਕਸੇ ਧੱਕ ਸਕਦੇ ਹੋ।"
      },
      mirrors: {
        title: "ਘੁੰਮਣ ਵਾਲੇ ਸ਼ੀਸ਼ੇ",
        desc: "ਸ਼ੀਸ਼ੇ ਦੇ ਬਲਾਕ ਲੇਜ਼ਰ ਕਿਰਨਾਂ ਨੂੰ ਮੋੜਦੇ ਹਨ। ਸ਼ੀਸ਼ੇ ਦੇ ਕੋਲ ਖੜ੍ਹੇ ਹੋ ਕੇ ਸਪੇਸ (ਜਾਂ ਮੋਬਾਈਲ ਬਟਨ) ਦਬਾਓ।"
      },
      keys: {
        title: "ਚਾਬੀਆਂ ਅਤੇ ਦਰਵਾਜ਼ੇ",
        desc: "ਦਰਵਾਜ਼ੇ ਖੋਲ੍ਹਣ ਲਈ ਚਾਬੀਆਂ ਇਕੱਠੀਆਂ ਕਰੋ, ਜਾਂ ਸਵਿੱਚਾਂ 'ਤੇ ਖੜ੍ਹੇ ਹੋ ਕੇ ਦਰਵਾਜ਼ੇ ਖੁੱਲ੍ਹੇ ਰੱਖੋ।"
      },
      dimensional: {
        title: "ਆਯਾਮੀ ਤੱਤ",
        desc: "ਪੋਰਟਲ ਚੀਜ਼ਾਂ ਨੂੰ ਤੁਰੰਤ ਟੈਲੀਪੋਰਟ ਕਰਦੇ ਹਨ। ਗੁਰੂਤਾ ਪੈਡ ਕਮਰੇ ਦੀ ਗੁਰੂਤਾ ਦਿਸ਼ਾ ਨੂੰ ਬਦਲਦੇ ਹਨ।"
      },
      hazards: {
        title: "ਲੇਜ਼ਰ ਸੁਰੱਖਿਆ ਅਤੇ ਖਤਰੇ",
        desc: "ਤੇਜ਼ ਲੇਜ਼ਰ ਨੂੰ ਪਾਰ ਕਰਨਾ ਜਾਂ ਕੰਡਿਆਂ 'ਤੇ ਪੈਰ ਰੱਖਣਾ ਤੁਹਾਨੂੰ ਜਾਂ ਤੁਹਾਡੇ ਈਕੋ ਨੂੰ ਤੁਰੰਤ ਖਤਮ ਕਰ ਦੇਵੇਗਾ।"
      }
    }
  }
};

export default function HelpSection({ onBack, language = 'en' }: HelpSectionProps) {
  const currentLang = (language as Language) || 'en';
  const t = GUIDE_TRANSLATIONS[currentLang] || GUIDE_TRANSLATIONS['en'];

  const guideItems = [
    {
      icon: <Zap className="text-violet-400" size={24} />,
      title: t.guides.echo.title,
      desc: t.guides.echo.desc
    },
    {
      icon: <Move className="text-cyan-400" size={24} />,
      title: t.guides.blocks.title,
      desc: t.guides.blocks.desc
    },
    {
      icon: <RotateCw className="text-orange-400" size={24} />,
      title: t.guides.mirrors.title,
      desc: t.guides.mirrors.desc
    },
    {
      icon: <Key className="text-yellow-400" size={24} />,
      title: t.guides.keys.title,
      desc: t.guides.keys.desc
    },
    {
      icon: <RefreshCw className="text-emerald-400" size={24} />,
      title: t.guides.dimensional.title,
      desc: t.guides.dimensional.desc
    },
    {
      icon: <ShieldAlert className="text-red-400" size={24} />,
      title: t.guides.hazards.title,
      desc: t.guides.hazards.desc
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-100 font-sans">
      <button
        onClick={onBack}
        id="btn_back_from_help"
        className="flex items-center gap-2 px-4 py-2 mb-8 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg border border-cyan-500/30 transition-all cursor-pointer shadow-lg hover:shadow-cyan-500/10"
      >
        <ArrowLeft size={18} />
        {t.backText}
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-8"
      >
        <div id="help_header" className="text-center space-y-2 mb-8">
          <div className="inline-flex p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 mb-2">
            <HelpCircle size={32} />
          </div>
          <h2 className="text-3xl font-extrabold font-mono tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
            {t.headerTitle}
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            {t.headerSubtitle}
          </p>
        </div>

        {/* Core Tutorial Diagram */}
        <div id="help_core_tutorial" className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-lg font-bold font-mono tracking-wide text-cyan-400 mb-4 flex items-center gap-2">
            <Sparkles size={18} />
            {t.goldenRuleTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-300">
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
              <span className="text-xs font-mono font-semibold text-cyan-400 block mb-1">{t.step1Num}</span>
              <p>{t.step1Desc}</p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
              <span className="text-xs font-mono font-semibold text-violet-400 block mb-1">{t.step2Num}</span>
              <p>{t.step2Desc}</p>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
              <span className="text-xs font-mono font-semibold text-emerald-400 block mb-1">{t.step3Num}</span>
              <p>{t.step3Desc}</p>
            </div>
          </div>
        </div>

        {/* Mechanics Grid */}
        <div id="help_mechanics_grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guideItems.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 p-5 bg-slate-900/40 hover:bg-slate-900/60 transition-all rounded-xl border border-slate-800 shadow-lg hover:border-slate-700"
            >
              <div className="p-3 bg-slate-950/80 rounded-xl h-fit border border-slate-800 shadow-inner">
                {item.icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold font-mono text-slate-200">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Keyboards controls */}
        <div id="help_controls" className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 text-center space-y-4">
          <h3 className="text-lg font-bold font-mono text-cyan-400">{t.desktopControlsTitle}</h3>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-300 font-mono">
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="bg-slate-800 px-2 py-0.5 rounded text-cyan-400 border border-slate-700 shadow shadow-cyan-400/10">Arrow Keys</span> or
              <span className="bg-slate-800 px-2 py-0.5 rounded text-cyan-400 border border-slate-700 shadow shadow-cyan-400/10">WASD</span>
              <span>{t.moveText}</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="bg-slate-800 px-2.5 py-0.5 rounded text-orange-400 border border-slate-700 shadow shadow-orange-400/10">Spacebar</span>
              <span>{t.rotateText}</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="bg-slate-800 px-2 py-0.5 rounded text-red-400 border border-slate-700 shadow shadow-red-400/10">R</span>
              <span>{t.resetText}</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-mono">
            {t.mobileWarning}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

