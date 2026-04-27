/* ═══════════════════════════════════════════════ */
/* KRISHIRENT AI — Complete App Logic              */
/* All 7 screens + Trigger Scroll + Voice Match    */
/* + Full i18n (6 languages) + Language Switcher   */
/* Google AI Solutions Hackathon 2026              */
/* ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  // ═══════════════════════════════════════
  // i18n — FULL TRANSLATION DICTIONARY
  // ═══════════════════════════════════════

  const translations = {
    kannada: {
      langLabel: 'ಕನ್ನಡ',
      heroTitle: 'ರೈತರಿಂದ<br> ರೈತರಿಗೆ .',
      heroSub: 'ನಿಮ್ಮ ಹತ್ತಿರದ ರೈತರಿಂದ.',
      searchPlaceholder: 'ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ',
      categories: 'ವಿಭಾಗಗಳು',
      nearbyEquipment: 'ಹತ್ತಿರದ ಉಪಕರಣ',
      aiPowered: 'AI ಚಾಲಿತ',
      ctaTitle: 'AI ಧ್ವನಿ ಹೊಂದಾಣಿಕೆ ಪ್ರಯತ್ನಿಸಿ',
      ctaDesc: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಏನು ಬೇಕು ಎಂದು ಹೇಳಿ.<br>Gemini AI ತಕ್ಷಣ ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆಯನ್ನು ಹುಡುಕುತ್ತದೆ.',
      poweredByGemini: 'GEMINI ನಿಂದ ಚಾಲಿತ',
      navHome: 'ಮನೆ',
      navSearch: 'ಹುಡುಕು',
      navBookings: 'ಬುಕಿಂಗ್',
      navProfile: 'ಪ್ರೊಫೈಲ್',
      voiceMatchTitle: 'AI ಧ್ವನಿ ಹೊಂದಾಣಿಕೆ',
      voicePrompt: 'ಏನು ಬೇಕು?',
      voicePromptEn: 'What do you need?',
      voiceInstruction: 'ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ',
      bookNow: 'ಈಗ ಬುಕ್ ಮಾಡಿ',
      chatWithOwner: 'ಮಾಲೀಕರೊಂದಿಗೆ ಚಾಟ್',
      myBookings: 'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು',
      active: 'ಸಕ್ರಿಯ',
      upcoming: 'ಮುಂಬರುವ',
      trackEquipment: 'ಉಪಕರಣ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
      contactOwner: 'ಮಾಲೀಕರನ್ನು ಸಂಪರ್ಕಿಸಿ',
      ownerDashboard: 'ಮಾಲೀಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      thisMonthEarnings: 'ಈ ತಿಂಗಳ ಗಳಿಕೆ',
      incomingRequests: 'ಒಳಬರುವ ವಿನಂತಿಗಳು',
      profile: 'ಪ್ರೊಫೈಲ್',
      switchToOwner: 'ಮಾಲೀಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಬದಲಿಸಿ',
      btnContinue: 'ಮುಂದುವರಿಸಿ',
      listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ...',
      processing: 'Gemini AI ಹೊಂದಾಣಿಕೆ ಮಾಡುತ್ತಿದೆ...',
      searchAgain: 'ಮತ್ತೆ ಹುಡುಕಿ',
      loginSubtitle: 'ಮುಂದುವರಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ',
      loginGoogle: 'Google ನೊಂದಿಗೆ ಮುಂದುವರಿಸಿ',
      loginOr: 'ಅಥವಾ',
      loginSendOtp: 'OTP ಕಳುಹಿಸಿ',
      loginVerify: 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಮುಂದುವರಿಸಿ',
      loginResend: 'OTP ಮರುಕಳುಹಿಸಿ',
      loginTerms: 'ಮುಂದುವರಿಸುವ ಮೂಲಕ, ನೀವು ನಮ್ಮ ಸೇವಾ ನಿಯಮಗಳಿಗೆ ಒಪ್ಪುತ್ತೀರಿ',
      agroFab: 'ಬೆಳೆ AI',
      agroTitle: 'KrishiRent AI ಕೃಷಿ ತಜ್ಞ',
      agroUploadText: 'ನಿಮ್ಮ ಬೆಳೆ, ಎಲೆ, ಮಣ್ಣು ಅಥವಾ ಹೊಲದ ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ',
      agroAskLabel: 'ನಿಮ್ಮ ಬೆಳೆ ಅಥವಾ ಹೊಲದ ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ',
      agroResponseTitle: 'AI ಕೃಷಿ ತಜ್ಞರ ಪ್ರತಿಕ್ರಿಯೆ',
      agroAnalyzing: 'Gemini ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...',
    },
    tamil: {
      langLabel: 'தமிழ்',
      heroTitle: 'எந்த விவசாய<br>கருவியும் வாடகைக்கு.',
      heroSub: 'அருகிலுள்ள விவசாயிகளிடமிருந்து.',
      searchPlaceholder: 'தமிழில் பேசுங்கள்',
      categories: 'வகைகள்',
      nearbyEquipment: 'அருகிலுள்ள உபகரணங்கள்',
      aiPowered: 'AI இயக்கப்படுகிறது',
      ctaTitle: 'AI குரல் பொருத்தம் முயற்சிக்கவும்',
      ctaDesc: 'உங்கள் மொழியில் என்ன வேண்டும் என்று பேசுங்கள்.<br>Gemini AI உடனடியாக சிறந்த பொருத்தத்தை கண்டறியும்.',
      poweredByGemini: 'GEMINI மூலம் இயக்கப்படுகிறது',
      navHome: 'முகப்பு',
      navSearch: 'தேடல்',
      navBookings: 'புக்கிங்',
      navProfile: 'சுயவிவரம்',
      voiceMatchTitle: 'AI குரல் பொருத்தம்',
      voicePrompt: 'என்ன வேண்டும்?',
      voicePromptEn: 'What do you need?',
      voiceInstruction: 'மைக் தட்டி பேசுங்கள்',
      bookNow: 'இப்போது புக் செய்',
      chatWithOwner: 'உரிமையாளருடன் சாட்',
      myBookings: 'என் புக்கிங்கள்',
      active: 'செயலில்',
      upcoming: 'வரவிருக்கும்',
      trackEquipment: 'உபகரணத்தை கண்காணி',
      contactOwner: 'உரிமையாளரை தொடர்பு கொள்',
      ownerDashboard: 'உரிமையாளர் டாஷ்போர்டு',
      thisMonthEarnings: 'இந்த மாத வருமானம்',
      incomingRequests: 'வரும் கோரிக்கைகள்',
      profile: 'சுயவிவரம்',
      switchToOwner: 'உரிமையாளர் டாஷ்போர்டுக்கு மாற',
      btnContinue: 'தொடரவும்',
      listening: 'கேட்கிறேன்...',
      processing: 'Gemini AI பொருத்துகிறது...',
      searchAgain: 'மீண்டும் தேடு',
      loginSubtitle: 'தொடர உள்நுழைக',
      loginGoogle: 'Google மூலம் தொடர்க',
      loginOr: 'அல்லது',
      loginSendOtp: 'OTP அனுப்பவும்',
      loginVerify: 'சரிபார்த்து தொடரவும்',
      loginResend: 'OTP மீண்டும் அனுப்பு',
      loginTerms: 'தொடர்வதன் மூலம், எங்களின் சேவை விதிமுறைகளை ஏற்கிறீர்கள்',
      agroFab: 'பயிர் AI',
      agroTitle: 'KrishiRent AI விவசாய நிபுணர்',
      agroUploadText: 'உங்கள் பயிர், இலை, மண் அல்லது வயலின் புகைப்படத்தை பதிவேற்றுங்கள்',
      agroAskLabel: 'உங்கள் பயிர் அல்லது வயல் பற்றி எதையும் கேளுங்கள்',
      agroResponseTitle: 'AI விவசாய நிபுணர் பதில்',
      agroAnalyzing: 'Gemini உங்கள் பயிரை பகுப்பாய்வு செய்கிறது...',
    },
    telugu: {
      langLabel: 'తెలుగు',
      heroTitle: 'ఏదైనా వ్యవసాయ<br>పరికరం అద్దెకు.',
      heroSub: 'మీ సమీపంలోని రైతుల నుండి.',
      searchPlaceholder: 'తెలుగులో మాట్లాడండి',
      categories: 'వర్గాలు',
      nearbyEquipment: 'సమీపంలోని పరికరాలు',
      aiPowered: 'AI ఆధారిత',
      ctaTitle: 'AI వాయిస్ మ్యాచ్ ప్రయత్నించండి',
      ctaDesc: 'మీ భాషలో మీకు ఏమి కావాలో చెప్పండి.<br>Gemini AI వెంటనే ఉత్తమ మ్యాచ్‌ని కనుగొంటుంది.',
      poweredByGemini: 'GEMINI ద్వారా ఆధారితం',
      navHome: 'హోమ్',
      navSearch: 'వెతకండి',
      navBookings: 'బుకింగ్‌లు',
      navProfile: 'ప్రొఫైల్',
      voiceMatchTitle: 'AI వాయిస్ మ్యాచ్',
      voicePrompt: 'ఏమి కావాలి?',
      voicePromptEn: 'What do you need?',
      voiceInstruction: 'మైక్ నొక్కి మాట్లాడండి',
      bookNow: 'ఇప్పుడు బుక్ చేయండి',
      chatWithOwner: 'యజమానితో చాట్',
      myBookings: 'నా బుకింగ్‌లు',
      active: 'సక్రియం',
      upcoming: 'రాబోయే',
      trackEquipment: 'పరికరాన్ని ట్రాక్ చేయండి',
      contactOwner: 'యజమానిని సంప్రదించండి',
      ownerDashboard: 'యజమాని డ్యాష్‌బోర్డ్',
      thisMonthEarnings: 'ఈ నెల ఆదాయం',
      incomingRequests: 'ఇన్‌కమింగ్ రిక్వెస్ట్‌లు',
      profile: 'ప్రొఫైల్',
      switchToOwner: 'యజమాని డ్యాష్‌బోర్డ్‌కు మారండి',
      btnContinue: 'కొనసాగించు',
      listening: 'వింటున్నాను...',
      processing: 'Gemini AI మ్యాచ్ చేస్తోంది...',
      searchAgain: 'మళ్ళీ వెతకండి',
      loginSubtitle: 'కొనసాగించడానికి సైన్ ఇన్ చేయండి',
      loginGoogle: 'Google తో కొనసాగించు',
      loginOr: 'లేదా',
      loginSendOtp: 'OTP పంపండి',
      loginVerify: 'ధృవీకరించి కొనసాగించండి',
      loginResend: 'OTP మళ్లీ పంపండి',
      loginTerms: 'కొనసాగించడం ద్వారా, మీరు మా సేవా నిబంధనలను అంగీకరిస్తున్నారు',
      agroFab: 'పంట AI',
      agroTitle: 'KrishiRent AI వ్యవసాయ నిపుణుడు',
      agroUploadText: 'మీ పంట, ఆకు, మట్టి లేదా పొలం ఫోటో అప్‌లోడ్ చేయండి',
      agroAskLabel: 'మీ పంట లేదా పొలం గురించి ఏదైనా అడగండి',
      agroResponseTitle: 'AI వ్యవసాయ నిపుణుల ప్రతిస్పందన',
      agroAnalyzing: 'Gemini మీ పంటను విశ్లేషిస్తోంది...',
    },
    malayalam: {
      langLabel: 'മലയാളം',
      heroTitle: 'ഏത് കൃഷി<br>ഉപകരണവും വാടകയ്ക്ക്.',
      heroSub: 'നിങ്ങളുടെ അടുത്തുള്ള കർഷകരിൽ നിന്ന്.',
      searchPlaceholder: 'മലയാളത്തിൽ സംസാരിക്കൂ',
      categories: 'വിഭാഗങ്ങൾ',
      nearbyEquipment: 'അടുത്തുള്ള ഉപകരണങ്ങൾ',
      aiPowered: 'AI പ്രവർത്തിതം',
      ctaTitle: 'AI വോയ്‌സ് മാച്ച് പരീക്ഷിക്കൂ',
      ctaDesc: 'നിങ്ങളുടെ ഭാഷയിൽ എന്ത് വേണമെന്ന് പറയൂ.<br>Gemini AI ഉടൻ ഏറ്റവും നല്ല മാച്ച് കണ്ടെത്തും.',
      poweredByGemini: 'GEMINI മൂലം പ്രവർത്തിതം',
      navHome: 'ഹോം',
      navSearch: 'തിരയൽ',
      navBookings: 'ബുക്കിംഗ്',
      navProfile: 'പ്രൊഫൈൽ',
      voiceMatchTitle: 'AI വോയ്‌സ് മാച്ച്',
      voicePrompt: 'എന്ത് വേണം?',
      voicePromptEn: 'What do you need?',
      voiceInstruction: 'മൈക്ക് ടാപ്പ് ചെയ്ത് സംസാരിക്കൂ',
      bookNow: 'ഇപ്പോൾ ബുക്ക് ചെയ്യൂ',
      chatWithOwner: 'ഉടമയുമായി ചാറ്റ്',
      myBookings: 'എന്റെ ബുക്കിംഗ്‌ങ്ങൾ',
      active: 'സജീവം',
      upcoming: 'വരാനിരിക്കുന്ന',
      trackEquipment: 'ഉപകരണം ട്രാക്ക് ചെയ്യൂ',
      contactOwner: 'ഉടമയെ ബന്ധപ്പെടൂ',
      ownerDashboard: 'ഉടമ ഡാഷ്‌ബോർഡ്',
      thisMonthEarnings: 'ഈ മാസ വരുമാനം',
      incomingRequests: 'വരുന്ന അഭ്യർത്ഥനകൾ',
      profile: 'പ്രൊഫൈൽ',
      switchToOwner: 'ഉടമ ഡാഷ്‌ബോർഡിലേക്ക് മാറൂ',
      btnContinue: 'തുടരുക',
      listening: 'കേൾക്കുന്നു...',
      processing: 'Gemini AI മാച്ച് ചെയ്യുന്നു...',
      searchAgain: 'വീണ്ടും തിരയൂ',
      loginSubtitle: 'തുടരാൻ സൈൻ ഇൻ ചെയ്യുക',
      loginGoogle: 'Google വഴി തുടരുക',
      loginOr: 'അല്ലെങ്കിൽ',
      loginSendOtp: 'OTP അയയ്‌ക്കുക',
      loginVerify: 'പരിശോധിച്ച് തുടരുക',
      loginResend: 'OTP വീണ്ടും അയയ്‌ക്കുക',
      loginTerms: 'തുടരുന്നതിലൂടെ, ഞങ്ങളുടെ സേവന നിബന്ധനകൾ നിങ്ങൾ അംഗീകരിക്കുന്നു',
      agroFab: 'വിള AI',
      agroTitle: 'KrishiRent AI കൃഷി വിദഗ്ധൻ',
      agroUploadText: 'നിങ്ങളുടെ വിള, ഇല, മണ്ണ് അല്ലെങ്കിൽ കൃഷിയിടത്തിന്റെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യൂ',
      agroAskLabel: 'നിങ്ങളുടെ വിള അല്ലെങ്കിൽ കൃഷിയിടം പറ്റി എന്തും ചോദിക്കൂ',
      agroResponseTitle: 'AI കൃഷി വിദഗ്ധൻ പ്രതികരണം',
      agroAnalyzing: 'Gemini നിങ്ങളുടെ വിള വിശകലനം ചെയ്യുന്നു...',
    },
    hindi: {
      langLabel: 'हिन्दी',
      heroTitle: 'कोई भी कृषि<br>उपकरण किराये पर.',
      heroSub: 'आपके नज़दीकी किसानों से.',
      searchPlaceholder: 'हिन्दी में बोलिए',
      categories: 'श्रेणियाँ',
      nearbyEquipment: 'नज़दीकी उपकरण',
      aiPowered: 'AI संचालित',
      ctaTitle: 'AI वॉइस मैच आज़माएं',
      ctaDesc: 'अपनी भाषा में बताएं क्या चाहिए.<br>Gemini AI तुरंत सबसे अच्छा मैच ढूंढेगा.',
      poweredByGemini: 'GEMINI द्वारा संचालित',
      navHome: 'होम',
      navSearch: 'खोज',
      navBookings: 'बुकिंग',
      navProfile: 'प्रोफाइल',
      voiceMatchTitle: 'AI वॉइस मैच',
      voicePrompt: 'क्या चाहिए?',
      voicePromptEn: 'What do you need?',
      voiceInstruction: 'माइक दबाकर बोलिए',
      bookNow: 'अभी बुक करें',
      chatWithOwner: 'मालिक से चैट',
      myBookings: 'मेरी बुकिंग',
      active: 'सक्रिय',
      upcoming: 'आगामी',
      trackEquipment: 'उपकरण ट्रैक करें',
      contactOwner: 'मालिक से संपर्क करें',
      ownerDashboard: 'मालिक डैशबोर्ड',
      thisMonthEarnings: 'इस महीने की कमाई',
      incomingRequests: 'आने वाले अनुरोध',
      profile: 'प्रोफाइल',
      switchToOwner: 'मालिक डैशबोर्ड पर जाएं',
      btnContinue: 'आगे बढ़ें',
      listening: 'सुन रहा हूँ...',
      processing: 'Gemini AI मैच कर रहा है...',
      searchAgain: 'फिर से खोजें',
      loginSubtitle: 'आगे बढ़ने के लिए साइन इन करें',
      loginGoogle: 'Google के साथ आगे बढ़ें',
      loginOr: 'या',
      loginSendOtp: 'OTP भेजें',
      loginVerify: 'सत्यापित करें और आगे बढ़ें',
      loginResend: 'OTP फिर से भेजें',
      loginTerms: 'आगे बढ़कर, आप हमारी सेवा की शर्तों से सहमत होते हैं',
      agroFab: 'फसल AI',
      agroTitle: 'KrishiRent AI कृषि विशेषज्ञ',
      agroUploadText: 'अपनी फसल, पत्ती, मिट्टी या खेत की फोटो अपलोड करें',
      agroAskLabel: 'अपनी फसल या खेत के बारे में कुछ भी पूछें',
      agroResponseTitle: 'AI कृषि विशेषज्ञ का जवाब',
      agroAnalyzing: 'Gemini आपकी फसल का विश्लेषण कर रहा है...',
    },
    english: {
      langLabel: 'English',
      heroTitle: 'Rent any<br>farm equipment.',
      heroSub: 'From farmers near you.',
      searchPlaceholder: 'Speak in your language',
      categories: 'Categories',
      nearbyEquipment: 'Nearby Equipment',
      aiPowered: 'AI POWERED',
      ctaTitle: 'Try AI Voice Match',
      ctaDesc: 'Speak what you need in your language.<br>Gemini AI finds the best match instantly.',
      poweredByGemini: 'POWERED BY GEMINI',
      navHome: 'Home',
      navSearch: 'Search',
      navBookings: 'Bookings',
      navProfile: 'Profile',
      voiceMatchTitle: 'AI Voice Match',
      voicePrompt: 'What do you need?',
      voicePromptEn: 'What do you need?',
      voiceInstruction: 'Tap the mic and speak',
      bookNow: 'Book Now',
      chatWithOwner: 'Chat with Owner',
      myBookings: 'My Bookings',
      active: 'Active',
      upcoming: 'Upcoming',
      trackEquipment: 'Track Equipment',
      contactOwner: 'Contact Owner',
      ownerDashboard: 'Owner Dashboard',
      thisMonthEarnings: 'This Month Earnings',
      incomingRequests: 'Incoming Requests',
      profile: 'Profile',
      switchToOwner: 'Switch to Owner Dashboard',
      btnContinue: 'Continue',
      listening: 'Listening...',
      processing: 'Gemini AI is matching...',
      searchAgain: 'Search again',
      loginSubtitle: 'Sign in to continue',
      loginGoogle: 'Continue with Google',
      loginOr: 'or',
      loginSendOtp: 'Send OTP',
      loginVerify: 'Verify & Continue',
      loginResend: 'Resend OTP',
      loginTerms: 'By continuing, you agree to our Terms of Service',
      agroFab: 'Crop AI',
      agroTitle: 'KrishiRent AI Agronomist',
      agroUploadText: 'Upload or capture a photo of your crop, leaf, soil, or farm',
      agroAskLabel: 'Ask anything about your crop or farm',
      agroResponseTitle: 'AI Agronomist Response',
      agroAnalyzing: 'Gemini is analyzing your crop...',
    },
  };

  let currentLang = 'kannada'; // Default to Kannada

  // Apply translations to all elements with data-i18n attribute
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    if (!dict) return;

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });

    // Update all data-i18n-attr elements (attributes like labels)
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const key = el.getAttribute('data-i18n-attr');
      if (dict[key]) el.textContent = dict[key];
    });

    // Update continue button
    if (btnContinue && dict.btnContinue) {
      btnContinue.textContent = dict.btnContinue;
    }

    // Update search again button
    const btnSearchAgainEl = document.getElementById('btnSearchAgain');
    if (btnSearchAgainEl && dict.searchAgain) {
      btnSearchAgainEl.innerHTML = '<span class="material-icons-round">mic</span>' + dict.searchAgain;
    }

    // Update lang switcher labels on all screens
    document.querySelectorAll('.lang-switcher-label').forEach((el) => {
      el.textContent = dict.langLabel;
    });

    // Mark active dropdown items
    document.querySelectorAll('.lang-drop-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.lang === lang);
    });

    // Update profile language menu item
    const profileLangMenu = document.querySelector('.profile-menu-item:nth-child(2) .menu-label');
    if (profileLangMenu) {
      profileLangMenu.textContent = 'Language: ' + dict.langLabel;
    }
  }

  // ═══════════════════════════════
  // SCREEN NAVIGATION
  // ═══════════════════════════════

  const screens = {
    language: document.getElementById('screen-language'),
    login: document.getElementById('screen-login'),
    home: document.getElementById('screen-home'),
    voice: document.getElementById('screen-voice'),
    detail: document.getElementById('screen-detail'),
    bookings: document.getElementById('screen-bookings'),
    owner: document.getElementById('screen-owner'),
    profile: document.getElementById('screen-profile'),
    category: document.getElementById('screen-category'),
    addEquipment: document.getElementById('screen-add-equipment'),
    register: document.getElementById('screen-register'),
    agro: document.getElementById('screen-agro'),
  };

  let currentScreen = 'language';
  let previousScreen = 'home';

  function navigateTo(screenName) {
    if (screenName === currentScreen) return;
    previousScreen = currentScreen;

    if (screens[currentScreen]) {
      screens[currentScreen].classList.remove('active');
    }
    currentScreen = screenName;
    if (screens[screenName]) {
      screens[screenName].classList.add('active');
    }

    // Re-apply translations every screen switch
    applyLanguage(currentLang);

    // Initialize screen-specific logic
    if (screenName === 'home') initHomeScreen();
    if (screenName === 'voice') initVoiceScreen();
  }

  function goBack() {
    navigateTo(previousScreen || 'home');
  }

  // ═══════════════════════════════
  // SCREEN 1: LANGUAGE SELECT
  // ═══════════════════════════════

  const langOptions = document.querySelectorAll('.lang-option');
  const btnContinue = document.getElementById('btnContinue');
  let selectedLang = null;

  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', function () {

      // Remove selected from all buttons
      document.querySelectorAll('.lang-option').forEach(b => {
        b.classList.remove('selected');
      });

      // Add selected to tapped button
      this.classList.add('selected');

      // Store selected language globally
      selectedLanguage = this.dataset.lang;

      // Enable Continue button
      const continueBtn = document.getElementById('btnContinue');
      if (continueBtn) {
        continueBtn.disabled = false;
        continueBtn.style.opacity = '1';
      }

      console.log('Language selected:', selectedLanguage);
    });
  });

  // Start dimmed
  if (btnContinue) {
    btnContinue.style.opacity = '0.4';
    btnContinue.addEventListener('click', () => {
      // Use the global selectedLanguage we just set
      if (typeof selectedLanguage !== 'undefined' && selectedLanguage) {
        applyLanguage(selectedLanguage);
        navigateTo('register');
      } else if (selectedLang) {
        applyLanguage(selectedLang);
        navigateTo('register');
      }
    });
  }

  // ═══════════════════════════════
  // SCREEN 1.5: REGISTRATION
  // ═══════════════════════════════

  const btnGoToLogin = document.getElementById('btnGoToLogin');
  if (btnGoToLogin) btnGoToLogin.addEventListener('click', () => navigateTo('login'));

  // ── Phone OTP Verification ──
  let phoneVerified = false;
  let confirmationResult = null;

  const btnSendOtp = document.getElementById('btnSendOtp');
  const btnVerifyOtp = document.getElementById('btnVerifyOtp');
  const otpRow = document.getElementById('otpRow');
  const otpStatus = document.getElementById('otpStatus');
  const phoneVerifiedBadge = document.getElementById('phoneVerifiedBadge');

  if (btnSendOtp) {
    btnSendOtp.addEventListener('click', () => {
      const phone = document.getElementById('regPhone')?.value?.trim();
      if (!phone) {
        alert('Please enter your phone number with country code (e.g., +91XXXXXXXXXX)');
        return;
      }
      // Ensure phone starts with +
      const formattedPhone = phone.startsWith('+') ? phone : '+91' + phone;

      btnSendOtp.disabled = true;
      btnSendOtp.textContent = 'Sending...';

      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
        const { initializeApp, getApps, getApp } = appModule;
        import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
          const { getAuth, RecaptchaVerifier, signInWithPhoneNumber } = authModule;
          const firebaseConfig = {
            apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
            authDomain: "krushi-frtnd.firebaseapp.com",
            projectId: "krushi-frtnd",
            storageBucket: "krushi-frtnd.firebasestorage.app",
            messagingSenderId: "23449602547",
            appId: "1:23449602547:web:8d002e09308881967f6a86"
          };
          let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
          const auth = getAuth(app);

          // Create invisible reCAPTCHA
          if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
              size: 'invisible',
              callback: () => { console.log('reCAPTCHA resolved'); }
            });
          }

          signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier).then((result) => {
            confirmationResult = result;
            otpRow.style.display = 'block';
            otpStatus.textContent = 'OTP sent to ' + formattedPhone;
            otpStatus.style.color = 'var(--gold)';
            btnSendOtp.textContent = 'Resend';
            btnSendOtp.disabled = false;
          }).catch((error) => {
            console.error('OTP send error:', error);
            btnSendOtp.disabled = false;
            btnSendOtp.textContent = 'Send OTP';
            if (error.code === 'auth/invalid-phone-number') {
              alert('Invalid phone number format. Use +91XXXXXXXXXX');
            } else if (error.code === 'auth/too-many-requests') {
              alert('Too many OTP requests. Please try again later.');
            } else {
              alert('Failed to send OTP: ' + error.message);
            }
            // Reset reCAPTCHA on error
            if (window.recaptchaVerifier) {
              window.recaptchaVerifier.clear();
              window.recaptchaVerifier = null;
            }
          });
        });
      });
    });
  }

  if (btnVerifyOtp) {
    btnVerifyOtp.addEventListener('click', () => {
      const otp = document.getElementById('regOtp')?.value?.trim();
      if (!otp || otp.length < 6) {
        alert('Please enter the 6-digit OTP');
        return;
      }
      if (!confirmationResult) {
        alert('Please send OTP first');
        return;
      }

      btnVerifyOtp.disabled = true;
      btnVerifyOtp.textContent = 'Verifying...';

      confirmationResult.confirm(otp).then((result) => {
        phoneVerified = true;
        otpStatus.textContent = '✓ Phone verified successfully!';
        otpStatus.style.color = '#34A853';
        otpRow.style.display = 'none';
        phoneVerifiedBadge.style.display = 'flex';
        btnSendOtp.style.display = 'none';
        document.getElementById('regPhone').readOnly = true;
        document.getElementById('regPhone').style.opacity = '0.7';
        btnVerifyOtp.disabled = false;
        btnVerifyOtp.textContent = 'Verify';
      }).catch((error) => {
        console.error('OTP verify error:', error);
        btnVerifyOtp.disabled = false;
        btnVerifyOtp.textContent = 'Verify';
        otpStatus.textContent = 'Wrong OTP. Please try again.';
        otpStatus.style.color = '#EA4335';
      });
    });
  }

  const btnSubmitRegister = document.getElementById('btnSubmitRegister');
  if (btnSubmitRegister) {
    btnSubmitRegister.addEventListener('click', () => {
      const regName = document.getElementById('regName')?.value;
      const regPhone = document.getElementById('regPhone')?.value;
      const regEmail = document.getElementById('regEmail')?.value;
      const regPassword = document.getElementById('regPassword')?.value;

      if (!regName || !regPhone || !regPassword) {
        alert("Please fill in Name, Phone, and Password!");
        return;
      }
      if (!regEmail) {
        alert("Please enter your Gmail address for account creation.");
        return;
      }
      if (!phoneVerified) {
        alert("Please verify your phone number with OTP first.");
        return;
      }

      btnSubmitRegister.disabled = true;
      btnSubmitRegister.innerHTML = '<div class="shimmer-bar" style="width:140px;height:14px;margin:0 auto;"></div>';

      // Firebase Registration
      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
        const { initializeApp, getApps, getApp } = appModule;
        import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
          const { getAuth, createUserWithEmailAndPassword, updateProfile } = authModule;
          const firebaseConfig = {
            apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
            authDomain: "krushi-frtnd.firebaseapp.com",
            projectId: "krushi-frtnd",
            storageBucket: "krushi-frtnd.firebasestorage.app",
            messagingSenderId: "23449602547",
            appId: "1:23449602547:web:8d002e09308881967f6a86"
          };
          let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
          const auth = getAuth(app);

          createUserWithEmailAndPassword(auth, regEmail, regPassword).then((cred) => {
            return updateProfile(cred.user, { displayName: regName }).then(() => {
              setLoggedIn({
                name: regName,
                phone: regPhone,
                email: regEmail,
                method: 'register'
              });
              btnSubmitRegister.disabled = false;
              btnSubmitRegister.innerHTML = 'Register Account';
            });
          }).catch((error) => {
            btnSubmitRegister.disabled = false;
            btnSubmitRegister.innerHTML = 'Register Account';
            if (error.code === 'auth/email-already-in-use') {
              alert('This email is already registered. Please login instead.');
            } else if (error.code === 'auth/weak-password') {
              alert('Password must be at least 6 characters.');
            } else if (error.code === 'auth/invalid-email') {
              alert('Please enter a valid email address.');
            } else {
              alert('Registration failed: ' + error.message);
            }
          });
        });
      });
    });
  }

  // ═══════════════════════════════
  // LOGIN / AUTH SCREEN
  // ═══════════════════════════════

  const btnGoToRegister = document.getElementById('btnGoToRegister');
  if (btnGoToRegister) btnGoToRegister.addEventListener('click', () => navigateTo('register'));

  let loggedInUser = null;

  function setLoggedIn(user) {
    loggedInUser = user;

    // Update profile displays globally across all screens
    const profileNameDisplay = document.getElementById('profileNameDisplay');
    const profilePhoneDisplay = document.getElementById('profilePhoneDisplay');
    const ownerHeaderNameDisplay = document.getElementById('ownerHeaderNameDisplay');

    if (profileNameDisplay) profileNameDisplay.textContent = user.name || 'Your Name';
    if (profilePhoneDisplay) profilePhoneDisplay.textContent = user.phone || user.email || '';
    if (ownerHeaderNameDisplay) ownerHeaderNameDisplay.textContent = user.name || 'Your Name';

    navigateTo('home');
  }

  // Edit Profile Logic
  const btnEditProfile = document.getElementById('btnEditProfile');
  const modalEditProfile = document.getElementById('modal-edit-profile');
  const btnCancelEditProfile = document.getElementById('btnCancelEditProfile');
  const btnSaveProfile = document.getElementById('btnSaveProfile');
  const editProfileName = document.getElementById('editProfileName');
  const editProfilePhone = document.getElementById('editProfilePhone');

  // Profile Picture Elements
  const profilePicInput = document.getElementById('profilePicInput');
  const profileAvatarIcon = document.getElementById('profileAvatarIcon');
  const profileAvatarImg = document.getElementById('profileAvatarImg');
  const profileAvatarWrap = document.getElementById('profileAvatarWrap');

  const btnPickProfilePic = document.getElementById('btnPickProfilePic');
  const modalAvatarPreview = document.getElementById('modalAvatarPreview');
  const modalAvatarIcon = document.getElementById('modalAvatarIcon');
  const modalAvatarImg = document.getElementById('modalAvatarImg');

  let pendingProfilePicBase64 = null;

  // Trigger file picker
  const triggerPicInput = () => {
    if (profilePicInput) profilePicInput.click();
  };
  if (profileAvatarWrap) profileAvatarWrap.addEventListener('click', triggerPicInput);
  if (btnPickProfilePic) btnPickProfilePic.addEventListener('click', triggerPicInput);
  if (modalAvatarPreview) modalAvatarPreview.addEventListener('click', triggerPicInput);

  // Handle file picker change
  if (profilePicInput) {
    profilePicInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        pendingProfilePicBase64 = ev.target.result;

        // Show in modal preview if modal is open
        if (modalAvatarImg && modalAvatarIcon) {
          modalAvatarImg.src = pendingProfilePicBase64;
          modalAvatarImg.style.display = 'block';
          modalAvatarIcon.style.display = 'none';
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (btnEditProfile && modalEditProfile) {
    btnEditProfile.addEventListener('click', () => {
      // Pre-fill inputs
      if (loggedInUser) {
        editProfileName.value = loggedInUser.name || '';
        editProfilePhone.value = loggedInUser.phone || loggedInUser.email || '';
      } else {
        const profileNameDisplay = document.getElementById('profileNameDisplay');
        const profilePhoneDisplay = document.getElementById('profilePhoneDisplay');
        editProfileName.value = profileNameDisplay ? profileNameDisplay.textContent : '';
        editProfilePhone.value = profilePhoneDisplay ? profilePhoneDisplay.textContent : '';
      }

      // Sync modal avatar with current avatar
      pendingProfilePicBase64 = null; // reset pending
      if (profileAvatarImg && profileAvatarImg.src && profileAvatarImg.style.display !== 'none') {
        modalAvatarImg.src = profileAvatarImg.src;
        modalAvatarImg.style.display = 'block';
        modalAvatarIcon.style.display = 'none';
      } else {
        modalAvatarImg.style.display = 'none';
        modalAvatarIcon.style.display = 'block';
      }

      modalEditProfile.style.display = 'flex';
      setTimeout(() => {
        modalEditProfile.style.opacity = '1';
        modalEditProfile.querySelector('.glass-card').style.transform = 'translateY(0)';
      }, 10);
    });
  }

  const closeEditModal = () => {
    modalEditProfile.style.opacity = '0';
    modalEditProfile.querySelector('.glass-card').style.transform = 'translateY(20px)';
    setTimeout(() => { modalEditProfile.style.display = 'none'; }, 300);
  };

  if (btnCancelEditProfile && modalEditProfile) {
    btnCancelEditProfile.addEventListener('click', closeEditModal);
  }

  if (btnSaveProfile && modalEditProfile) {
    btnSaveProfile.addEventListener('click', () => {
      // Save changes
      if (loggedInUser) {
        loggedInUser.name = editProfileName.value;
        loggedInUser.phone = editProfilePhone.value;
        if (pendingProfilePicBase64) {
          loggedInUser.photoUrl = pendingProfilePicBase64;
        }
      }

      // Update DOM
      const profileNameDisplay = document.getElementById('profileNameDisplay');
      const profilePhoneDisplay = document.getElementById('profilePhoneDisplay');
      const ownerHeaderNameDisplay = document.getElementById('ownerHeaderNameDisplay');

      if (profileNameDisplay) profileNameDisplay.textContent = editProfileName.value;
      if (profilePhoneDisplay) profilePhoneDisplay.textContent = editProfilePhone.value;
      if (ownerHeaderNameDisplay) ownerHeaderNameDisplay.textContent = editProfileName.value;

      // Apply profile picture to profile screen
      if (pendingProfilePicBase64) {
        if (profileAvatarImg && profileAvatarIcon) {
          profileAvatarImg.src = pendingProfilePicBase64;
          profileAvatarImg.style.display = 'block';
          profileAvatarIcon.style.display = 'none';
        }
      }

      closeEditModal();
    });
  }

  // Google login — Check for redirect result on page load
  (function checkGoogleRedirectResult() {
    import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
      const { initializeApp, getApps, getApp } = appModule;
      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
        const { getAuth, getRedirectResult } = authModule;
        const firebaseConfig = {
          apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
          authDomain: "krushi-frtnd.firebaseapp.com",
          projectId: "krushi-frtnd",
          storageBucket: "krushi-frtnd.firebasestorage.app",
          messagingSenderId: "23449602547",
          appId: "1:23449602547:web:8d002e09308881967f6a86"
        };
        let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
        const auth = getAuth(app);

        getRedirectResult(auth).then((result) => {
          if (result && result.user) {
            const user = result.user;
            setLoggedIn({
              name: user.displayName || 'Google User',
              email: user.email,
              method: 'google',
              picture: user.photoURL
            });
            // Sync profile picture
            if (user.photoURL && profileAvatarImg && profileAvatarIcon) {
              profileAvatarImg.src = user.photoURL;
              profileAvatarImg.style.display = 'block';
              profileAvatarIcon.style.display = 'none';
            }
          }
        }).catch((err) => {
          console.error('Google redirect result error:', err);
        });
      });
    });
  })();

  // Google login button — trigger redirect
  const btnGoogleLogin = document.getElementById('btnGoogleLogin');
  if (btnGoogleLogin) {
    btnGoogleLogin.addEventListener('click', () => {
      btnGoogleLogin.disabled = true;
      btnGoogleLogin.innerHTML = '<div class="shimmer-bar" style="width:160px;height:14px;margin:0 auto;"></div>';

      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
        const { initializeApp, getApps, getApp } = appModule;
        import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
          const { getAuth, signInWithRedirect, GoogleAuthProvider } = authModule;
          const firebaseConfig = {
            apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
            authDomain: "krushi-frtnd.firebaseapp.com",
            projectId: "krushi-frtnd",
            storageBucket: "krushi-frtnd.firebasestorage.app",
            messagingSenderId: "23449602547",
            appId: "1:23449602547:web:8d002e09308881967f6a86"
          };
          
          let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
          const auth = getAuth(app);
          const provider = new GoogleAuthProvider();

          // Redirect to Google — page will reload after auth
          signInWithRedirect(auth, provider);
        }).catch(err => {
          console.error("Failed to load Firebase Auth", err);
          btnGoogleLogin.disabled = false;
          btnGoogleLogin.innerHTML = '<svg class="google-icon" viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg><span>Continue with Google</span>';
        });
      }).catch(err => {
        console.error("Failed to load Firebase App", err);
        btnGoogleLogin.disabled = false;
        btnGoogleLogin.innerHTML = '<svg class="google-icon" viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg><span>Continue with Google</span>';
      });
    });
  }

  // Facebook login button — trigger redirect
  const btnFacebookLogin = document.getElementById('btnFacebookLogin');
  if (btnFacebookLogin) {
    btnFacebookLogin.addEventListener('click', () => {
      btnFacebookLogin.disabled = true;
      btnFacebookLogin.innerHTML = '<div class="shimmer-bar" style="width:160px;height:14px;margin:0 auto;"></div>';

      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
        const { initializeApp, getApps, getApp } = appModule;
        import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
          const { getAuth, signInWithRedirect, FacebookAuthProvider } = authModule;
          const firebaseConfig = {
            apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
            authDomain: "krushi-frtnd.firebaseapp.com",
            projectId: "krushi-frtnd",
            storageBucket: "krushi-frtnd.firebasestorage.app",
            messagingSenderId: "23449602547",
            appId: "1:23449602547:web:8d002e09308881967f6a86"
          };

          let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
          const auth = getAuth(app);
          const provider = new FacebookAuthProvider();
          provider.addScope('email');
          provider.addScope('public_profile');

          signInWithRedirect(auth, provider);
        }).catch(err => {
          console.error("Failed to load Firebase Auth for Facebook", err);
          btnFacebookLogin.disabled = false;
          btnFacebookLogin.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" style="margin-right:10px;"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/></svg><span>Continue with Facebook</span>';
        });
      }).catch(err => {
        console.error("Failed to load Firebase App for Facebook", err);
        btnFacebookLogin.disabled = false;
        btnFacebookLogin.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" style="margin-right:10px;"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2"/></svg><span>Continue with Facebook</span>';
      });
    });
  }

  // Login Password validation
  const btnSubmitLogin = document.getElementById('btnSubmitLogin');
  const loginUsername = document.getElementById('loginUsername');
  const loginPassword = document.getElementById('loginPassword');

  if (btnSubmitLogin && loginUsername && loginPassword) {
    btnSubmitLogin.addEventListener('click', () => {
      const userVal = loginUsername.value.trim();
      const passVal = loginPassword.value;
      
      if (!userVal || !passVal) {
        alert("Please enter both phone/email and password.");
        return;
      }
      
      btnSubmitLogin.disabled = true;
      btnSubmitLogin.innerHTML = '<span class="material-icons-round rotate">sync</span> Logging in...';
      
      // Firebase Login
      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
        const { initializeApp, getApps, getApp } = appModule;
        import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
          const { getAuth, signInWithEmailAndPassword } = authModule;
          const firebaseConfig = {
            apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
            authDomain: "krushi-frtnd.firebaseapp.com",
            projectId: "krushi-frtnd",
            storageBucket: "krushi-frtnd.firebasestorage.app",
            messagingSenderId: "23449602547",
            appId: "1:23449602547:web:8d002e09308881967f6a86"
          };
          let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
          const auth = getAuth(app);

          signInWithEmailAndPassword(auth, userVal, passVal).then((cred) => {
            const user = cred.user;
            setLoggedIn({
              name: user.displayName || 'Krishi User',
              email: user.email,
              phone: userVal,
              method: 'password'
            });
            btnSubmitLogin.disabled = false;
            btnSubmitLogin.innerHTML = 'Login';
            loginUsername.value = '';
            loginPassword.value = '';
          }).catch((error) => {
            btnSubmitLogin.disabled = false;
            btnSubmitLogin.innerHTML = 'Login';
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
              alert('Wrong email or password. Please try again.');
            } else if (error.code === 'auth/user-not-found') {
              alert('No account found with this email. Please register first.');
            } else if (error.code === 'auth/invalid-email') {
              alert('Please enter a valid email address.');
            } else if (error.code === 'auth/too-many-requests') {
              alert('Too many failed attempts. Please try again later.');
            } else {
              alert('Login failed: ' + error.message);
            }
          });
        });
      });
    });
  }
  // ═══════════════════════════════
  // FORGOT PASSWORD
  // ═══════════════════════════════

  const modalForgot = document.getElementById('modal-forgot-password');
  const btnForgotPassword = document.getElementById('btnForgotPassword');
  const btnCloseForgot = document.getElementById('btnCloseForgot');
  const btnSendResetEmail = document.getElementById('btnSendResetEmail');
  const forgotStatus = document.getElementById('forgotStatus');

  if (btnForgotPassword && modalForgot) {
    btnForgotPassword.addEventListener('click', () => {
      modalForgot.style.display = 'flex';
      forgotStatus.textContent = '';
      document.getElementById('forgotEmail').value = '';
    });
  }

  if (btnCloseForgot && modalForgot) {
    btnCloseForgot.addEventListener('click', () => {
      modalForgot.style.display = 'none';
    });
  }

  if (btnSendResetEmail) {
    btnSendResetEmail.addEventListener('click', () => {
      const email = document.getElementById('forgotEmail')?.value?.trim();
      if (!email) {
        forgotStatus.textContent = 'Please enter your email address.';
        forgotStatus.style.color = '#EA4335';
        return;
      }

      btnSendResetEmail.disabled = true;
      btnSendResetEmail.textContent = 'Sending...';
      forgotStatus.textContent = '';

      import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js").then((appModule) => {
        const { initializeApp, getApps, getApp } = appModule;
        import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js").then((authModule) => {
          const { getAuth, sendPasswordResetEmail } = authModule;
          const firebaseConfig = {
            apiKey: "AIzaSyDwNmCmXze9MCLlqzsCFQs7PWtHpvvZVy0",
            authDomain: "krushi-frtnd.firebaseapp.com",
            projectId: "krushi-frtnd",
            storageBucket: "krushi-frtnd.firebasestorage.app",
            messagingSenderId: "23449602547",
            appId: "1:23449602547:web:8d002e09308881967f6a86"
          };
          let app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
          const auth = getAuth(app);

          sendPasswordResetEmail(auth, email).then(() => {
            forgotStatus.textContent = '✓ Password reset email sent! Check your inbox.';
            forgotStatus.style.color = '#34A853';
            btnSendResetEmail.disabled = false;
            btnSendResetEmail.textContent = 'Send Reset Link';
            // Auto-close after 3 seconds
            setTimeout(() => {
              modalForgot.style.display = 'none';
            }, 3000);
          }).catch((error) => {
            btnSendResetEmail.disabled = false;
            btnSendResetEmail.textContent = 'Send Reset Link';
            if (error.code === 'auth/user-not-found') {
              forgotStatus.textContent = 'No account found with this email.';
            } else if (error.code === 'auth/invalid-email') {
              forgotStatus.textContent = 'Please enter a valid email address.';
            } else if (error.code === 'auth/too-many-requests') {
              forgotStatus.textContent = 'Too many requests. Try again later.';
            } else {
              forgotStatus.textContent = 'Error: ' + error.message;
            }
            forgotStatus.style.color = '#EA4335';
          });
        });
      });
    });
  }

  // ═══════════════════════════════
  // LANGUAGE SWITCHER (all screens)
  // ═══════════════════════════════

  // Toggle dropdown on click
  document.querySelectorAll('.lang-switcher').forEach((switcher) => {
    switcher.addEventListener('click', (e) => {
      e.stopPropagation();
      const dropdown = switcher.querySelector('.lang-switcher-dropdown');
      if (dropdown) {
        dropdown.classList.toggle('open');
      }
    });
  });

  // Handle dropdown item selection
  document.querySelectorAll('.lang-drop-item').forEach((item) => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = item.dataset.lang;
      if (lang) {
        selectedLang = lang;
        applyLanguage(lang);
        // Also update the language select screen
        langOptions.forEach((o) => o.classList.remove('selected'));
        const matchingOption = document.querySelector(`.lang-option[data-lang="${lang}"]`);
        if (matchingOption) matchingOption.classList.add('selected');
      }
      // Close all dropdowns
      document.querySelectorAll('.lang-switcher-dropdown').forEach((d) => d.classList.remove('open'));
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.lang-switcher-dropdown').forEach((d) => d.classList.remove('open'));
  });

  // ═══════════════════════════════════════
  // SCREEN 2: HOME — TRIGGER SCROLL
  // ═══════════════════════════════════════

  let homeInitialized = false;

  function initHomeScreen() {
    if (homeInitialized) return;
    homeInitialized = true;

    generateStarField();
    initWheatCanvas();
    setupTriggerScroll();
    setupParallax();
  }

  // ── Star Field ──
  function generateStarField() {
    const field = document.getElementById('starField');
    if (!field) return;
    for (let i = 0; i < 30; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 2 + 1;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.top = Math.random() * 100 + '%';
      star.style.left = Math.random() * 100 + '%';
      star.style.opacity = Math.random() * 0.3 + 0.05;
      field.appendChild(star);
    }
  }

  // ── Wheat Canvas ──
  function initWheatCanvas() {
    const canvas = document.getElementById('wheatCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    let sway = 0;
    const stemCount = 40;
    const stems = [];
    const rnd = mulberry32(42);
    for (let i = 0; i < stemCount; i++) {
      stems.push({
        x: (canvas.offsetWidth / stemCount) * i + rnd() * 15,
        height: 60 + rnd() * 100,
        phase: i * 0.3,
      });
    }

    function drawFrame() {
      sway += 0.008;
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      ctx.strokeStyle = '#F5A623';
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.fillStyle = '#F5A623';
      const h = canvas.offsetHeight;

      stems.forEach((stem) => {
        const swayOffset = Math.sin(sway * Math.PI * 2 + stem.phase) * 4;
        ctx.beginPath();
        ctx.moveTo(stem.x, h);
        ctx.quadraticCurveTo(stem.x + swayOffset, h - stem.height * 0.6, stem.x + swayOffset * 1.5, h - stem.height);
        ctx.stroke();
        const topX = stem.x + swayOffset * 1.5;
        const topY = h - stem.height;
        ctx.beginPath(); ctx.arc(topX, topY, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(topX - 3, topY + 5, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(topX + 3, topY + 5, 2, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(drawFrame);
    }
    drawFrame();
  }

  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ── Trigger Scroll ──
  function setupTriggerScroll() {
    const sections = document.querySelectorAll('.trigger-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { root: document.getElementById('homeScroll'), threshold: 0.15 }
    );
    sections.forEach((s) => observer.observe(s));

    setTimeout(() => { const el = document.getElementById('heroSection'); if (el) el.classList.add('visible'); }, 200);
    setTimeout(() => { const el = document.getElementById('searchSection'); if (el) el.classList.add('visible'); }, 500);
    setTimeout(() => { const el = document.getElementById('catSection'); if (el) el.classList.add('visible'); }, 800);
  }

  // ── Parallax ──
  function setupParallax() {
    const homeScroll = document.getElementById('homeScroll');
    const goldGlow = document.getElementById('goldGlow');
    const canvas = document.getElementById('wheatCanvas');
    if (!homeScroll) return;

    homeScroll.addEventListener('scroll', () => {
      const offset = homeScroll.scrollTop;
      if (goldGlow) goldGlow.style.top = 120 - offset * 0.2 + 'px';
      if (canvas) {
        canvas.style.opacity = Math.max(0.02, 0.12 - offset * 0.0003);
        canvas.style.transform = 'translateY(' + -offset * 0.15 + 'px)';
      }
    });
  }

  // ── Home navigation ──
  const btnSearch = document.getElementById('btnSearch');
  if (btnSearch) btnSearch.addEventListener('click', () => navigateTo('voice'));

  const btnVoiceCTA = document.getElementById('btnVoiceCTA');
  if (btnVoiceCTA) btnVoiceCTA.addEventListener('click', () => navigateTo('voice'));

  document.querySelectorAll('.equipment-card').forEach((card) => {
    card.addEventListener('click', () => navigateTo('detail'));
  });

  // ═══════════════════════════════════════
  // CATEGORY EQUIPMENT DATA & LOGIC
  // ═══════════════════════════════════════

  const categoryData = {
    landprep: {
      title: 'Land Prep', icon: 'agriculture',
      items: [
        { name: 'Tractor 55 HP', owner: 'Ramasamy K.', dist: '5.1 km', price: '₹1,800', unit: '/day', rating: '4.6', grade: 'A' },
        { name: 'Tractor 45 HP', owner: 'Selvam R.', dist: '3.8 km', price: '₹1,500', unit: '/day', rating: '4.4', grade: 'A' },
        { name: 'Rotavator', owner: 'Murugan S.', dist: '4.2 km', price: '₹1,200', unit: '/day', rating: '4.5', grade: 'A' },
        { name: 'Disc Plough', owner: 'Anbu K.', dist: '6.3 km', price: '₹900', unit: '/day', rating: '4.2', grade: 'B' },
        { name: 'MB Plough', owner: 'Lakshmi P.', dist: '7.1 km', price: '₹800', unit: '/day', rating: '4.0', grade: 'B' },
        { name: 'Cultivator', owner: 'Karthik R.', dist: '2.9 km', price: '₹700', unit: '/day', rating: '4.3', grade: 'A' },
        { name: 'Laser Leveller', owner: 'Venkat G.', dist: '9.5 km', price: '₹2,500', unit: '/day', rating: '4.8', grade: 'A' },
        { name: 'Land Leveller', owner: 'Ravi M.', dist: '5.6 km', price: '₹1,100', unit: '/day', rating: '4.1', grade: 'B' },
        { name: 'Chisel Plough', owner: 'Deepak S.', dist: '8.2 km', price: '₹950', unit: '/day', rating: '4.0', grade: 'B' },
        { name: 'Power Tiller', owner: 'Suresh N.', dist: '3.4 km', price: '₹600', unit: '/day', rating: '4.7', grade: 'A' },
      ]
    },
    harvesting: {
      title: 'Harvesting', icon: 'content_cut',
      items: [
        { name: 'Combine Harvester', owner: 'Murugan S.', dist: '3.2 km', price: '₹3,500', unit: '/acre', rating: '4.8', grade: 'A' },
        { name: 'Paddy Harvester', owner: 'Selvam R.', dist: '6.8 km', price: '₹3,000', unit: '/acre', rating: '4.5', grade: 'B' },
        { name: 'Reaper Binder', owner: 'Anbu K.', dist: '9.1 km', price: '₹1,400', unit: '/day', rating: '4.3', grade: 'A' },
        { name: 'Multi-crop Thresher', owner: 'Ravi M.', dist: '4.5 km', price: '₹1,200', unit: '/day', rating: '4.6', grade: 'A' },
        { name: 'Sugarcane Harvester', owner: 'Karthik R.', dist: '12 km', price: '₹5,000', unit: '/acre', rating: '4.9', grade: 'A' },
        { name: 'Maize Sheller', owner: 'Lakshmi P.', dist: '7.3 km', price: '₹800', unit: '/day', rating: '4.2', grade: 'B' },
        { name: 'Groundnut Digger', owner: 'Venkat G.', dist: '5.4 km', price: '₹1,000', unit: '/day', rating: '4.4', grade: 'A' },
        { name: 'Straw Reaper', owner: 'Deepak S.', dist: '8.0 km', price: '₹900', unit: '/day', rating: '4.1', grade: 'B' },
        { name: 'Cotton Picker', owner: 'Suresh N.', dist: '15 km', price: '₹4,500', unit: '/acre', rating: '4.7', grade: 'A' },
        { name: 'Winnower', owner: 'Kumaran P.', dist: '3.6 km', price: '₹500', unit: '/day', rating: '4.0', grade: 'B' },
      ]
    },
    irrigation: {
      title: 'Irrigation', icon: 'water_drop',
      items: [
        { name: 'Drip Irrigation Set', owner: 'Selvam R.', dist: '4.0 km', price: '₹2,400', unit: '/week', rating: '4.6', grade: 'A' },
        { name: 'Sprinkler System', owner: 'Ravi M.', dist: '5.2 km', price: '₹1,800', unit: '/week', rating: '4.5', grade: 'A' },
        { name: 'Diesel Pump 5HP', owner: 'Murugan S.', dist: '3.1 km', price: '₹600', unit: '/day', rating: '4.3', grade: 'B' },
        { name: 'Submersible Pump', owner: 'Anbu K.', dist: '6.7 km', price: '₹800', unit: '/day', rating: '4.4', grade: 'A' },
        { name: 'Solar Pump Kit', owner: 'Karthik R.', dist: '8.9 km', price: '₹3,500', unit: '/week', rating: '4.9', grade: 'A' },
        { name: 'Rain Gun', owner: 'Lakshmi P.', dist: '7.5 km', price: '₹1,200', unit: '/day', rating: '4.2', grade: 'B' },
        { name: 'Micro Sprinkler', owner: 'Deepak S.', dist: '4.8 km', price: '₹1,500', unit: '/week', rating: '4.5', grade: 'A' },
      ]
    },
    spraying: {
      title: 'Spraying', icon: 'shower',
      items: [
        { name: 'Knapsack Sprayer 16L', owner: 'Ravi M.', dist: '2.3 km', price: '₹200', unit: '/day', rating: '4.1', grade: 'B' },
        { name: 'Power Sprayer', owner: 'Murugan S.', dist: '4.5 km', price: '₹500', unit: '/day', rating: '4.4', grade: 'A' },
        { name: 'Tractor Boom Sprayer', owner: 'Selvam R.', dist: '6.0 km', price: '₹1,500', unit: '/day', rating: '4.7', grade: 'A' },
        { name: 'Battery Sprayer', owner: 'Anbu K.', dist: '3.4 km', price: '₹300', unit: '/day', rating: '4.2', grade: 'B' },
        { name: 'Mist Blower', owner: 'Karthik R.', dist: '7.8 km', price: '₹800', unit: '/day', rating: '4.5', grade: 'A' },
        { name: 'Orchard Sprayer', owner: 'Venkat G.', dist: '9.2 km', price: '₹1,200', unit: '/day', rating: '4.6', grade: 'A' },
        { name: 'ULV Sprayer', owner: 'Lakshmi P.', dist: '5.5 km', price: '₹400', unit: '/day', rating: '4.0', grade: 'B' },
      ]
    },
    transport: {
      title: 'Transport', icon: 'local_shipping',
      items: [
        { name: 'Tractor Trolley 4T', owner: 'Ramasamy K.', dist: '5.1 km', price: '₹1,000', unit: '/day', rating: '4.3', grade: 'A' },
        { name: 'Mini Truck', owner: 'Murugan S.', dist: '3.5 km', price: '₹2,000', unit: '/day', rating: '4.6', grade: 'A' },
        { name: 'Bullock Cart', owner: 'Selvam R.', dist: '2.8 km', price: '₹400', unit: '/day', rating: '4.0', grade: 'B' },
        { name: 'Hydraulic Trailer', owner: 'Karthik R.', dist: '8.3 km', price: '₹1,800', unit: '/day', rating: '4.5', grade: 'A' },
      ]
    },
    drone: {
      title: 'Drone', icon: 'flight',
      items: [
        { name: 'Drone Sprayer 10L', owner: 'Karthik R.', dist: '8.7 km', price: '₹2,000', unit: '/acre', rating: '4.9', grade: 'A' },
      ]
    },
    sowing: {
      title: 'Sowing', icon: 'grass',
      items: [
        { name: 'Rice Transplanter 8-row', owner: 'Lakshmi P.', dist: '4.5 km', price: '₹2,800', unit: '/day', rating: '4.3', grade: 'B' },
        { name: 'Seed Drill 9-row', owner: 'Venkat G.', dist: '6.1 km', price: '₹1,200', unit: '/day', rating: '4.5', grade: 'A' },
        { name: 'Paddy Seeder', owner: 'Ravi M.', dist: '3.3 km', price: '₹900', unit: '/day', rating: '4.4', grade: 'A' },
        { name: 'Maize Planter', owner: 'Anbu K.', dist: '7.0 km', price: '₹1,000', unit: '/day', rating: '4.2', grade: 'B' },
        { name: 'Sugarcane Planter', owner: 'Deepak S.', dist: '10 km', price: '₹2,200', unit: '/day', rating: '4.6', grade: 'A' },
        { name: 'Potato Planter', owner: 'Suresh N.', dist: '8.5 km', price: '₹1,500', unit: '/day', rating: '4.3', grade: 'B' },
        { name: 'Zero-Till Drill', owner: 'Kumaran P.', dist: '5.8 km', price: '₹1,400', unit: '/day', rating: '4.7', grade: 'A' },
        { name: 'Nursery Tray Seeder', owner: 'Murugan S.', dist: '4.0 km', price: '₹600', unit: '/day', rating: '4.1', grade: 'B' },
        { name: 'Vegetable Transplanter', owner: 'Selvam R.', dist: '6.5 km', price: '₹1,800', unit: '/day', rating: '4.5', grade: 'A' },
        { name: 'Drum Seeder', owner: 'Karthik R.', dist: '3.9 km', price: '₹350', unit: '/day', rating: '4.4', grade: 'A' },
      ]
    },
    horticulture: {
      title: 'Horticulture', icon: 'park',
      items: [
        { name: 'Brush Cutter', owner: 'Ravi M.', dist: '3.0 km', price: '₹400', unit: '/day', rating: '4.3', grade: 'A' },
        { name: 'Chain Saw', owner: 'Murugan S.', dist: '4.7 km', price: '₹500', unit: '/day', rating: '4.5', grade: 'A' },
        { name: 'Hedge Trimmer', owner: 'Anbu K.', dist: '5.2 km', price: '₹350', unit: '/day', rating: '4.1', grade: 'B' },
        { name: 'Fruit Plucker', owner: 'Venkat G.', dist: '6.8 km', price: '₹250', unit: '/day', rating: '4.0', grade: 'B' },
        { name: 'Mulcher', owner: 'Selvam R.', dist: '8.1 km', price: '₹1,200', unit: '/day', rating: '4.6', grade: 'A' },
        { name: 'Pit Digger (Auger)', owner: 'Karthik R.', dist: '7.4 km', price: '₹900', unit: '/day', rating: '4.4', grade: 'A' },
      ]
    },
  };

  const catIconMap = {
    landprep: 'agriculture', harvesting: 'content_cut', irrigation: 'water_drop',
    spraying: 'shower', transport: 'local_shipping', drone: 'flight',
    sowing: 'grass', horticulture: 'park',
  };

  function showCategory(catKey) {
    const cat = categoryData[catKey];
    if (!cat) return;

    // Update header
    const title = document.getElementById('catScreenTitle');
    const icon = document.getElementById('catHeaderIcon');
    const count = document.getElementById('catResultsCount');
    const list = document.getElementById('catEquipmentList');

    if (title) title.textContent = cat.title;
    if (icon) icon.innerHTML = '<span class="material-icons-round">' + cat.icon + '</span>';
    if (count) count.textContent = cat.items.length + ' equipment found';

    // Update filter chips
    document.querySelectorAll('.cat-filter-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === catKey);
    });

    // Render equipment cards
    if (list) {
      list.innerHTML = '';
      cat.items.forEach((item, i) => {
        const gradeClass = item.grade === 'A' ? 'grade-a' : item.grade === 'B' ? 'grade-b' : 'grade-c';
        const card = document.createElement('div');
        card.className = 'cat-eq-card glass-card';
        card.style.animationDelay = (i * 80) + 'ms';
        const photoHtml = item.photoUrl
          ? `<div class="cat-eq-icon"><img src="${item.photoUrl}" alt="${item.name}"></div>`
          : `<div class="cat-eq-icon"><span class="material-icons-round">${cat.icon}</span></div>`;
        card.innerHTML = `
          ${photoHtml}
          <div class="cat-eq-info">
            <div class="cat-eq-top"><span class="cat-eq-name">${item.name}</span><span class="grade-badge ${gradeClass}"><span class="grade-dot">${item.grade}</span>${item.grade === 'A' ? 'Excellent' : 'Good'}</span></div>
            <span class="cat-eq-meta">${item.owner} | ${item.dist}</span>
            <div class="cat-eq-bottom"><span class="price-tag"><span class="price-value">${item.price}</span><span class="price-unit">${item.unit}</span></span><span class="rating"><span class="material-icons-round">star</span>${item.rating}</span></div>
          </div>
        `;
        card.addEventListener('click', () => navigateTo('detail'));
        list.appendChild(card);
      });
    }

    navigateTo('category');
  }

  // Category chip click handlers (home screen)
  document.querySelectorAll('.cat-chip[data-cat]').forEach((chip) => {
    chip.addEventListener('click', () => {
      showCategory(chip.dataset.cat);
    });
  });

  // Filter chips inside category screen
  document.querySelectorAll('.cat-filter-chip[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      showCategory(chip.dataset.filter);
    });
  });

  // Category back button
  const btnCatBack = document.getElementById('btnCatBack');
  if (btnCatBack) btnCatBack.addEventListener('click', () => navigateTo('home'));

  // ── Bottom nav ──
  document.querySelectorAll('.nav-item[data-nav]').forEach((item) => {
    item.addEventListener('click', () => {
      const target = item.dataset.nav;
      document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
      item.classList.add('active');

      switch (target) {
        case 'home': navigateTo('home'); break;
        case 'search': navigateTo('voice'); break;
        case 'bookings': navigateTo('bookings'); break;
        case 'profile': navigateTo('profile'); break;
      }
    });
  });

  // ═══════════════════════════════════════
  // SCREEN 3: AI VOICE MATCH
  // ═══════════════════════════════════════

  let voiceState = 'idle';

  function initVoiceScreen() {
    voiceState = 'idle';
    const voiceScreen = document.querySelector('.voice-screen');
    if (!voiceScreen) return;
    voiceScreen.classList.remove('listening', 'processing');

    const micArea = document.getElementById('voiceMicArea');
    const results = document.getElementById('voiceResults');
    const status = document.getElementById('voiceStatus');
    const instruction = document.getElementById('voiceInstruction');
    const dict = translations[currentLang] || translations.kannada;

    if (micArea) micArea.style.display = 'flex';
    if (results) results.classList.remove('show');
    if (status) status.innerHTML = '<span class="voice-status-tamil">' + dict.voicePrompt + '</span><span class="voice-status-en">' + dict.voicePromptEn + '</span>';
    if (instruction) instruction.textContent = dict.voiceInstruction;

    const cards = document.querySelectorAll('.match-card');
    cards.forEach((c) => c.classList.remove('show'));
  }

  const btnMic = document.getElementById('btnMic');
  if (btnMic) btnMic.addEventListener('click', handleMicTap);

  // Bind Voice Screen language chips
  document.querySelectorAll('.lang-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const lang = chip.dataset.lang;
      if (lang) {
        applyLanguage(lang);
        // Highlight active chip
        document.querySelectorAll('.lang-chip').forEach(c => c.style.color = '#fff'); // reset
        chip.style.color = 'var(--gold)'; // active
      }
    });
  });

  // Gemini API Key from User
  const GEMINI_API_KEY = 'AIzaSyCn3J7lp62wV1M02XErjHko3POSVtElFS4';

  let currentRecognition = null;

  function handleMicTap() {
    const voiceScreen = document.querySelector('.voice-screen');
    const micArea = document.getElementById('voiceMicArea');
    const results = document.getElementById('voiceResults');
    const status = document.getElementById('voiceStatus');
    const instruction = document.getElementById('voiceInstruction');
    const dict = translations[currentLang] || translations.kannada;

    if (voiceState === 'idle') {
      voiceState = 'listening';
      voiceScreen.classList.add('listening');
      status.innerHTML = '<span class="voice-status-tamil" style="color:var(--gold);font-size:22px;font-family:var(--font-heading);">' + dict.listening + '</span>';
      instruction.innerHTML = '<em style="color:var(--text-secondary);">"' + dict.searchPlaceholder + '"</em>';

      // 1. Start Web Speech API
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        instruction.textContent = "Voice not supported in this browser. Trying text...";
        // Fallback simulate voice for demo
        setTimeout(() => processVoiceData("I need a tractor for 5 acres of land"), 2000);
        return;
      }

      currentRecognition = new SpeechRecognition();
      // Set language based on selection
      const langCodes = { english: 'en-IN', tamil: 'ta-IN', telugu: 'te-IN', kannada: 'kn-IN', malayalam: 'ml-IN', hindi: 'hi-IN' };
      currentRecognition.lang = langCodes[currentLang] || 'kn-IN';
      currentRecognition.interimResults = true;
      currentRecognition.continuous = false;

      let finalTranscript = '';
      let lastInterim = '';

      currentRecognition.onresult = (event) => {
        lastInterim = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            lastInterim += event.results[i][0].transcript;
          }
        }
        instruction.innerHTML = '<em style="color:var(--gold); font-size:18px;">"' + (finalTranscript || lastInterim) + '"</em>';
      };

      currentRecognition.onerror = (event) => {
        console.error("Speech error", event.error);
        voiceState = 'idle';
        voiceScreen.classList.remove('listening');

        let errorMsg = "Could not hear you. Please try again.";
        if (event.error === 'not-allowed') errorMsg = "Microphone access denied. Please allow mic in browser settings.";
        else if (event.error === 'no-speech') errorMsg = "No speech detected. Speak louder.";
        else if (event.error === 'network') errorMsg = "Network error. Speech recognition needs internet.";

        instruction.innerHTML = `<span style="color:#e74c3c;">${errorMsg}</span>`;
        setTimeout(() => {
          if (voiceState === 'idle') initVoiceScreen();
        }, 3000);
      };

      currentRecognition.onend = () => {
        let toProcess = finalTranscript || lastInterim;
        if (!toProcess) {
          voiceState = 'idle';
          voiceScreen.classList.remove('listening');
          instruction.innerHTML = `<span style="color:#e74c3c;">Didn't catch that. Please tap and try again.</span>`;

          // Show the test input area if mic fails repeatedly or gives nothing
          const testArea = document.getElementById('testInputArea');
          if (testArea) testArea.style.display = 'block';

          setTimeout(() => {
            if (voiceState === 'idle') initVoiceScreen();
          }, 2500);
          return;
        }

        voiceState = 'processing';
        voiceScreen.classList.remove('listening');
        voiceScreen.classList.add('processing');
        status.innerHTML = '<span class="voice-status-tamil" style="color:var(--gold);font-size:20px;font-family:var(--font-heading);">' + dict.processing + '</span><div class="shimmer-bar"></div>';
        instruction.innerHTML = ''; // Clear leftover errors

        processVoiceData(toProcess);
      };

      currentRecognition.start();

    } else if (voiceState === 'listening') {
      // If tapped again while listening, FORCE STOP and process immediately!
      if (currentRecognition) {
        currentRecognition.stop();
      }
    }
  }

  // Bind the test input for debugging
  const btnTestVoiceSubmit = document.getElementById('btnTestVoiceSubmit');
  if (btnTestVoiceSubmit) {
    btnTestVoiceSubmit.addEventListener('click', () => {
      const val = document.getElementById('testVoiceInput').value;
      if (!val) return;

      const voiceScreen = document.querySelector('.voice-screen');
      const micArea = document.getElementById('voiceMicArea');
      const status = document.getElementById('voiceStatus');
      const dict = translations[currentLang] || translations.kannada;

      voiceState = 'processing';
      voiceScreen.classList.remove('listening');
      voiceScreen.classList.add('processing');
      if (status) status.innerHTML = '<span class="voice-status-tamil" style="color:var(--gold);font-size:20px;font-family:var(--font-heading);">' + dict.processing + '</span><div class="shimmer-bar"></div>';
      const instruction = document.getElementById('voiceInstruction');
      if (instruction) instruction.innerHTML = ''; // Clear leftover errors

      processVoiceData(val);
    });
  }

  async function processVoiceData(transcript) {
    const micArea = document.getElementById('voiceMicArea');
    const results = document.getElementById('voiceResults');
    const voiceScreen = document.querySelector('.voice-screen');
    const status = document.getElementById('voiceStatus');
    const dict = translations[currentLang] || translations.kannada;

    try {
      // 2. Call Gemini API
      const catDataString = JSON.stringify(categoryData);

      const prompt = `You are Krishi, an agricultural AI assistant for farmers.
The user spoke in their language. Transcript: "${transcript}"

Analyze this and find the 3 best matching equipment items from our database.
Database:
${catDataString}

Rules for response:
1. "analysisText": Write 2 short lines explaining what you understood and why you chose these matches. Translate this to the language they spoke in (or English if unclear).
2. "matchedItems": Array of EXACTLY 3 objects from the database that match best.
3. For each matched item, add a "score" (e.g. 95) and "icon" (the category icon).

Respond ONLY with valid JSON.`;

      let parsed;
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1, responseMimeType: "application/json" }
          })
        });

        if (!res.ok) throw new Error("Google API returned HTTP " + res.status);

        const data = await res.json();
        const textResponse = data.candidates[0].content.parts[0].text;

        // Strip out markdown backticks just in case
        const cleanJSON = textResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
        parsed = JSON.parse(cleanJSON);

        if (!parsed.analysisText || !Array.isArray(parsed.matchedItems)) {
          throw new Error("Missing required JSON keys from Gemini");
        }
      } catch (apiError) {
        console.warn('API Failed or Bad JSON, using Fallback Data!', apiError);
        parsed = {
          analysisText: `Understood: "${transcript}"\nBest Match: Equipment found nearby.`,
          matchedItems: [
            { name: "Combine Harvester", owner: "Murugan S.", dist: "3.2 km", price: "3500", unit: "/acre", rating: "4.8", grade: "A", score: 98, icon: "content_cut" },
            { name: "Paddy Harvester", owner: "Selvam R.", dist: "6.8 km", price: "3000", unit: "/acre", rating: "4.5", grade: "B", score: 85, icon: "content_cut" },
            { name: "Reaper Binder", owner: "Anbu K.", dist: "9.1 km", price: "1400", unit: "/day", rating: "4.3", grade: "A", score: 79, icon: "content_cut" }
          ]
        };
      }

      const safeAnalysisText = String(parsed.analysisText || "Equipment matched successfully.");
      const safeItems = Array.isArray(parsed.matchedItems) ? parsed.matchedItems : [];

      // 3. Render Results
      results.innerHTML = `
        <div class="glass-card glow gemini-card">
          <div class="gemini-header"><span class="material-icons-round">auto_awesome</span><span>Gemini AI Analysis</span></div>
          <p class="gemini-text" style="font-family:var(--font-body); font-size:14px; line-height:1.5;">${safeAnalysisText.replace(/\\n/g, '<br>')}</p>
        </div>
      `;

      safeItems.forEach((item, index) => {
        let badgeColor = item.grade === 'A' ? 'grade-a' : 'grade-b';
        let badgeText = item.grade === 'A' ? 'Excellent' : 'Good';
        let priceStr = String(item.price || '0');
        let finalPrice = priceStr.includes('₹') ? priceStr : '₹' + priceStr;
        let finalUnit = String(item.unit || '/day');
        let finalScore = String(item.score || '90');

        results.innerHTML += `
          <div class="match-card glass-card" data-delay="${index * 150}">
            <div class="match-top">
              <div class="match-img"><span class="material-icons-round">${item.icon || 'agriculture'}</span></div>
              <div class="match-info">
                <div class="match-name-row"><span class="match-name">${item.name || 'Equipment'}</span><div class="ai-badge small"><span class="material-icons-round">auto_awesome</span>AI MATCH</div></div>
                <span class="match-meta">${item.owner || 'Verified Owner'} | ${item.dist || '3.0 km'}</span>
              </div>
            </div>
            <div class="match-mid"><span class="price-tag"><span class="price-value">${finalPrice}</span><span class="price-unit">${finalUnit}</span></span><span class="grade-badge ${badgeColor}"><span class="grade-dot">${item.grade || 'B'}</span>${badgeText}</span></div>
            <div class="match-score-row"><span class="score-label">Match Score</span><span class="score-value">${finalScore}%</span></div>
            <div class="score-bar"><div class="score-fill" style="width:${finalScore}%"></div></div>
            <button class="btn-gold btn-book">${dict.bookNow || 'Book Now'}</button>
          </div>
        `;
      });

      results.innerHTML += `<button class="btn-search-again" id="btnSearchAgain"><span class="material-icons-round">mic</span>${dict.searchAgain || 'Search again'}</button><div style="height: 40px;"></div>`;

      // Re-bind listeners
      document.getElementById('btnSearchAgain').addEventListener('click', initVoiceScreen);
      document.querySelectorAll('.btn-book').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          navigateTo('detail');
        });
      });

      if (voiceState !== 'processing') return;
      voiceState = 'results';
      voiceScreen.classList.remove('processing');
      micArea.style.display = 'none';
      results.classList.add('show');

      const cards = results.querySelectorAll('.match-card');
      cards.forEach((card) => {
        const delay = parseInt(card.dataset.delay || 0) + 200;
        setTimeout(() => card.classList.add('show'), delay);
      });

      // 4. TTS (Speak back the answer)
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel(); // Clear any playing voice
        let plainText = parsed.analysisText.replace(/\\n/g, '. ').replace(/<br>/g, '. ');
        let utterance = new SpeechSynthesisUtterance(plainText);
        const langCodes = { english: 'en-IN', tamil: 'ta-IN', telugu: 'te-IN', kannada: 'kn-IN', malayalam: 'ml-IN', hindi: 'hi-IN' };
        utterance.lang = langCodes[currentLang] || 'en-US';
        utterance.rate = 0.9; // Slightly slower for better clarity
        // Optional: you can pick an exact voice if available, but browser defaults to lang match
        window.speechSynthesis.speak(utterance);
      }

    } catch (err) {
      console.error(err);
      status.innerHTML = '<span class="voice-status-tamil" style="color:#e74c3c;">Error connecting to Gemini</span>';
      setTimeout(initVoiceScreen, 3000);
    }
  }

  const btnSearchAgain = document.getElementById('btnSearchAgain');
  if (btnSearchAgain) btnSearchAgain.addEventListener('click', () => initVoiceScreen());

  const btnVoiceBack = document.getElementById('btnVoiceBack');
  if (btnVoiceBack) btnVoiceBack.addEventListener('click', () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    voiceState = 'idle';
    const vs = document.querySelector('.voice-screen');
    if (vs) vs.classList.remove('listening', 'processing');
    navigateTo('home');
  });

  // Book Now on match cards -> detail
  document.querySelectorAll('.btn-book').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      navigateTo('detail');
    });
  });

  // ═══════════════════════════════════════
  // SCREEN 4: EQUIPMENT DETAIL
  // ═══════════════════════════════════════

  const btnDetailBack = document.getElementById('btnDetailBack');
  if (btnDetailBack) btnDetailBack.addEventListener('click', () => goBack());

  const btnBookNow = document.getElementById('btnBookNow');
  if (btnBookNow) btnBookNow.addEventListener('click', () => navigateTo('bookings'));

  // ═══════════════════════════════════════
  // SCREEN 5: BOOKINGS
  // ═══════════════════════════════════════

  const btnBookingsBack = document.getElementById('btnBookingsBack');
  if (btnBookingsBack) btnBookingsBack.addEventListener('click', () => navigateTo('home'));

  // ═══════════════════════════════════════
  // SCREEN 6: OWNER DASHBOARD
  // ═══════════════════════════════════════

  // (accessible via Profile > Switch to Owner)

  // ═══════════════════════════════════════
  // SCREEN 7: PROFILE
  // ═══════════════════════════════════════



  const btnProfileBack = document.getElementById('btnProfileBack');
  if (btnProfileBack) btnProfileBack.addEventListener('click', () => navigateTo('home'));

  const btnSwitchOwner = document.getElementById('btnSwitchOwner');
  if (btnSwitchOwner) btnSwitchOwner.addEventListener('click', () => navigateTo('owner'));

  // Owner dashboard back via settings -> home
  const btnOwnerSettings = document.getElementById('btnOwnerSettings');
  if (btnOwnerSettings) btnOwnerSettings.addEventListener('click', () => navigateTo('home'));

  // ═══════════════════════════════════════
  // UPLOAD EQUIPMENT LOGIC
  // ═══════════════════════════════════════

  // Navigate to Upload screen from Profile or Owner dashboard
  const btnProfileUpload = document.getElementById('btnProfileUpload');
  if (btnProfileUpload) btnProfileUpload.addEventListener('click', () => navigateTo('addEquipment'));

  const btnOwnerAddEq = document.getElementById('btnAddEquipment');
  if (btnOwnerAddEq) btnOwnerAddEq.addEventListener('click', () => navigateTo('addEquipment'));

  // Back button on Upload screen
  const btnUploadBack = document.getElementById('btnUploadBack');
  if (btnUploadBack) btnUploadBack.addEventListener('click', () => goBack());

  // Image Upload Preview Logic
  const eqPhotoInput = document.getElementById('equipmentPhoto');
  const eqPhotoPreview = document.getElementById('uploadPreview');
  if (eqPhotoInput && eqPhotoPreview) {
    eqPhotoInput.addEventListener('change', function (e) {
      if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
          eqPhotoPreview.style.backgroundImage = `url(${e.target.result})`;
          eqPhotoPreview.style.display = 'block';
        }
        reader.readAsDataURL(e.target.files[0]);
      }
    });
  }

  // Submit Logic
  const btnSubmitUpload = document.getElementById('btnSubmitUpload');
  if (btnSubmitUpload) {
    btnSubmitUpload.addEventListener('click', async () => {
      // Gather form data
      const eqName = document.getElementById('eqName')?.value || '';
      const eqCategory = document.getElementById('eqCategory')?.value || '';
      const eqPrice = document.getElementById('eqPrice')?.value || '';
      const eqPriceUnit = document.getElementById('eqPriceUnit')?.value || '/day';
      const eqLocation = document.getElementById('eqLocation')?.value || '';
      const eqDistance = document.getElementById('eqDistance')?.value || '0 km';

      // Determine if image exists
      let eqPhotoData = '';
      if (eqPhotoPreview && eqPhotoPreview.style.backgroundImage) {
        // extract the base64 url from url("data:...")
        const bg = eqPhotoPreview.style.backgroundImage;
        eqPhotoData = bg.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
      }

      if (!eqName || !eqPrice) {
        alert("Please enter the equipment name and rental price!");
        return;
      }

      // Visual loading state
      btnSubmitUpload.innerHTML = '<span class="material-icons-round rotate">sync</span> Uploading...';
      btnSubmitUpload.style.opacity = '0.7';
      btnSubmitUpload.disabled = true;

      // Add to local categoryData for Prototype visibility
      // Map dropdown option values to categoryData keys
      const catKeyMap = {
        'tractor': 'landprep',
        'harvester': 'harvesting',
        'sprayer': 'spraying',
        'implement': 'sowing'
      };
      // fallback to landprep if unknown
      const catKey = catKeyMap[eqCategory] || 'landprep';
      
      if (!categoryData[catKey]) {
        categoryData[catKey] = { title: eqCategory, icon: 'agriculture', items: [] };
      }
      
      // Push the new item with REAL form data
      categoryData[catKey].items.unshift({
        name: eqName,
        owner: loggedInUser ? loggedInUser.name : 'Verified Owner',
        dist: eqDistance || eqLocation || "Nearby",
        price: '₹' + eqPrice,
        unit: eqPriceUnit,
        rating: "New",
        grade: "A",
        photoUrl: eqPhotoData || "",
        icon: "agriculture"
      });

      try {
        // Dispatch to MongoDB via Python API Server
        const response = await fetch('http://127.0.0.1:5000/api/equipment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: eqName,
            category: eqCategory,
            price: eqPrice,
            location: eqLocation,
            photo_base64: eqPhotoData,
            owner_id: 'sample_owner_42',
            created_at: new Date().toISOString()
          })
        });

        if (response.ok) {
          // Reset form visually
          if (eqPhotoPreview) {
            eqPhotoPreview.style.display = 'none';
            eqPhotoPreview.style.backgroundImage = '';
          }
          if (eqPhotoInput) eqPhotoInput.value = '';
          document.getElementById('eqName').value = '';
          document.getElementById('eqPrice').value = '';
          document.getElementById('eqLocation').value = '';
          const distField1 = document.getElementById('eqDistance');
          if (distField1) distField1.value = '';

          alert("Equipment uploaded successfully to MongoDB!");

          // Go back to owner dashboard
          navigateTo('owner');
        } else {
          alert("Failed to upload equipment.");
        }
      } catch (error) {
        console.warn("API offset/error (Python server not running), using local prototype fallback.");

        // --- PROTOTYPE FALLBACK ---
        // Simulating success if the python server is offline
        if (eqPhotoPreview) {
          eqPhotoPreview.style.display = 'none';
          eqPhotoPreview.style.backgroundImage = '';
        }
        if (typeof eqPhotoInput !== 'undefined' && eqPhotoInput) eqPhotoInput.value = '';
        document.getElementById('eqName').value = '';
        document.getElementById('eqPrice').value = '';
        document.getElementById('eqLocation').value = '';
        const distField2 = document.getElementById('eqDistance');
        if (distField2) distField2.value = '';

        alert("Equipment uploaded successfully! (Local Prototype Mode)");

        navigateTo('owner');
      } finally {
        btnSubmitUpload.innerHTML = '<span class="material-icons-round">publish</span> Post Listing';
        btnSubmitUpload.style.opacity = '1';
        btnSubmitUpload.disabled = false;
      }
    });
  }

  // ═══════════════════════════════════════
  // INITIAL LANGUAGE SETUP
  // ═══════════════════════════════════════

  // Default to Kannada — auto-select on load
  selectedLang = 'kannada';
  const defaultLangBtn = document.querySelector('.lang-option[data-lang="kannada"]');
  if (defaultLangBtn) {
    defaultLangBtn.classList.add('selected');
  }
  if (btnContinue) {
    btnContinue.style.opacity = '1';
    btnContinue.disabled = false;
  }
  applyLanguage('kannada');

  // ═══════════════════════════════════════
  // VIDEO FALLBACK — show icon if load fails
  // ═══════════════════════════════════════
  document.querySelectorAll('.cat-video-wrap video, .eq-video-image video').forEach((vid) => {
    vid.addEventListener('error', () => {
      vid.style.display = 'none';
      const fallback = vid.parentElement.querySelector('.cat-fallback-icon, .eq-fallback-icon');
      if (fallback) fallback.style.opacity = '1';
    });
  });

  // ═══════════════════════════════════════
  // KEYPAD PHONE SPATIAL NAVIGATION (D-Pad)
  // ═══════════════════════════════════════
  const makeFocusable = () => {
    const interactives = document.querySelectorAll(
      '.icon-btn, .btn-gold, .btn-outlined-sm, .owner-eq-item, .equipment-card, ' +
      '.voice-pill, .bottom-nav-item, button, input, .lang-option'
    );
    interactives.forEach(el => {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    });
  };

  makeFocusable();
  const observer = new MutationObserver(makeFocusable);
  observer.observe(document.body, { childList: true, subtree: true });

  window.addEventListener('keydown', (e) => {
    // Only capture arrow keys and Enter
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(e.key)) return;

    const focusableElements = Array.from(document.querySelectorAll('[tabindex="0"], button, input')).filter(el => {
      return el.offsetParent !== null && !el.disabled && window.getComputedStyle(el).display !== 'none';
    });

    if (focusableElements.length === 0) return;

    let currentIndex = focusableElements.indexOf(document.activeElement);

    if (['ArrowDown', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      let nextIndex = currentIndex + 1;
      if (nextIndex >= focusableElements.length) nextIndex = 0;
      focusableElements[nextIndex].focus();
    }
    else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      let prevIndex = currentIndex - 1;
      if (prevIndex < 0) prevIndex = focusableElements.length - 1;
      focusableElements[prevIndex].focus();
    }
    else if (e.key === 'Enter') {
      if (document.activeElement.tagName !== 'INPUT' || (document.activeElement.type !== 'text' && document.activeElement.type !== 'password' && document.activeElement.type !== 'email' && document.activeElement.type !== 'number' && document.activeElement.type !== 'tel')) {
        e.preventDefault();
        document.activeElement.click();
      }
    }
  });

  // ═══════════════════════════════════════
  // AGRONOMIST AI — Gemini Vision + TTS
  // ═══════════════════════════════════════

  (function initAgronomistAI() {
    const btnAgroAI = document.getElementById('btnAgroAI');
    const btnAgroBack = document.getElementById('btnAgroBack');
    const agroUploadArea = document.getElementById('agroUploadArea');
    const agroFileInput = document.getElementById('agroFileInput');
    const agroThumbsStrip = document.getElementById('agroThumbsStrip');
    const agroThumbsScroll = document.getElementById('agroThumbsScroll');
    const btnAgroAddMore = document.getElementById('btnAgroAddMore');
    const btnAgroClearAll = document.getElementById('btnAgroClearAll');
    const agroQuestion = document.getElementById('agroQuestion');
    const btnAgroAsk = document.getElementById('btnAgroAsk');
    const agroResponseArea = document.getElementById('agroResponseArea');
    const agroResponseBody = document.getElementById('agroResponseBody');
    const agroLoading = document.getElementById('agroLoading');
    const btnAgroTTS = document.getElementById('btnAgroTTS');
    const btnAgroAgain = document.getElementById('btnAgroAgain');

    if (!btnAgroAI) return;

    // State: array of { base64, dataUrl, name }
    let agroImages = [];
    let lastAgroResponse = '';

    const langNameMap = {
      kannada: 'Kannada (ಕನ್ನಡ)', tamil: 'Tamil (தமிழ்)',
      telugu: 'Telugu (తెలుగు)', malayalam: 'Malayalam (മലയാളം)',
      hindi: 'Hindi (हिन्दी)', english: 'English'
    };
    const ttsLangMap = {
      kannada: 'kn-IN', tamil: 'ta-IN', telugu: 'te-IN',
      malayalam: 'ml-IN', hindi: 'hi-IN', english: 'en-IN'
    };

    // ── NAVIGATION ──────────────────────────
    btnAgroAI.addEventListener('click', () => { navigateTo('agro'); });
    if (btnAgroBack) btnAgroBack.addEventListener('click', () => {
      window.speechSynthesis && window.speechSynthesis.cancel();
      navigateTo('home');
    });

    // ── FILE INPUT HANDLING ──────────────────
    function openFilePicker() { agroFileInput.value = ''; agroFileInput.click(); }

    if (agroUploadArea) agroUploadArea.addEventListener('click', openFilePicker);
    if (btnAgroAddMore) btnAgroAddMore.addEventListener('click', openFilePicker);
    if (btnAgroAgain) btnAgroAgain.addEventListener('click', openFilePicker);

    agroFileInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      if (!files.length) return;

      let loaded = 0;
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          agroImages.push({
            base64: ev.target.result.split(',')[1],
            dataUrl: ev.target.result,
            name: file.name
          });
          loaded++;
          if (loaded === files.length) renderThumbs();
        };
        reader.readAsDataURL(file);
      });
    });

    function renderThumbs() {
      if (!agroThumbsScroll) return;
      agroThumbsScroll.innerHTML = '';

      agroImages.forEach((img, idx) => {
        const thumb = document.createElement('div');
        thumb.className = 'agro-thumb';
        thumb.innerHTML = `
          <img src="${img.dataUrl}" alt="Photo ${idx + 1}">
          <div class="agro-thumb-remove" data-idx="${idx}" title="Remove">✕</div>
        `;
        thumb.querySelector('.agro-thumb-remove').addEventListener('click', (e) => {
          e.stopPropagation();
          agroImages.splice(idx, 1);
          renderThumbs();
        });
        agroThumbsScroll.appendChild(thumb);
      });

      // Show/hide sections
      if (agroImages.length > 0) {
        agroUploadArea.style.display = 'none';
        agroThumbsStrip.style.display = 'flex';
      } else {
        agroUploadArea.style.display = 'flex';
        agroThumbsStrip.style.display = 'none';
      }
    }

    // Clear all photos
    if (btnAgroClearAll) {
      btnAgroClearAll.addEventListener('click', () => {
        agroImages = [];
        renderThumbs();
        agroResponseArea.style.display = 'none';
        lastAgroResponse = '';
        window.speechSynthesis && window.speechSynthesis.cancel();
      });
    }

    // ── QUICK CHIPS ──────────────────────────
    document.querySelectorAll('.agro-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        agroQuestion.value = chip.dataset.q;
        agroQuestion.focus();
      });
    });

    // ── SUBMIT ───────────────────────────────
    if (btnAgroAsk) btnAgroAsk.addEventListener('click', submitAgroQuestion);
    if (agroQuestion) {
      agroQuestion.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); submitAgroQuestion(); }
      });
    }

    async function submitAgroQuestion() {
      const question = agroQuestion.value.trim();
      if (!question && agroImages.length === 0) {
        alert('Please upload at least one photo or type a question.');
        return;
      }

      window.speechSynthesis && window.speechSynthesis.cancel();

      agroLoading.style.display = 'flex';
      agroResponseArea.style.display = 'none';

      const userLang = currentLang || 'kannada';
      const langFull = langNameMap[userLang] || 'Kannada (ಕನ್ನಡ)';

      const systemPrompt = `You are "KrishiRent AI Agronomist", a world-class agricultural expert and a caring friend to Indian farmers. You must ALWAYS respond ENTIRELY in ${langFull} language — no English unless the user selected English.

Your responsibilities:
- Identify crop diseases from photos and suggest treatments
- Predict harvest timing based on crop images
- Recommend best crops for specific soil/land conditions
- Advise on fertilizers, pesticides, and organic alternatives
- Identify pests and suggest prevention measures
- Give weather-aware farming advice
${agroImages.length > 1 ? `- The farmer has shared ${agroImages.length} photos. Analyze ALL of them together for a complete picture.` : ''}

EMOTION RULES:
- If the crop is HEALTHY: Be joyful, celebratory, use encouraging words. The farmer worked hard!
- If the crop is DISEASED: Be supportive, serious but hopeful. Give clear treatment steps. Don't panic the farmer.
- If asking about crop suitability: Be knowledgeable and warm, like a village elder giving advice.
- Always end with a motivating line for the farmer.

FORMAT: Use clear sections with line breaks. Keep response concise but complete (max 250 words). Do NOT use markdown. Use plain text only.`;

      const userMessage = question || 'Analyze these images and tell me about the crop health, what the crop is, and any farming advice.';

      // Build Gemini parts — text first, then all images
      const parts = [];
      parts.push({ text: systemPrompt + '\n\nFarmer asks: ' + userMessage });

      agroImages.forEach(img => {
        parts.push({
          inlineData: { mimeType: 'image/jpeg', data: img.base64 }
        });
      });

      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts }] })
          }
        );

        const data = await res.json();
        agroLoading.style.display = 'none';

        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
          const responseText = data.candidates[0].content.parts[0].text;
          lastAgroResponse = responseText;
          agroResponseBody.textContent = responseText;
          agroResponseArea.style.display = 'block';
          agroResponseArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
          speakAgroResponse(responseText);
        } else {
          agroResponseBody.textContent = 'Could not analyze. Please try again with a clearer image.';
          agroResponseArea.style.display = 'block';
        }
      } catch (err) {
        console.error('Agronomist AI error:', err);
        agroLoading.style.display = 'none';
        agroResponseBody.textContent = 'Network error. Please check your connection and try again.';
        agroResponseArea.style.display = 'block';
      }
    }

    // ── TTS ENGINE — Google Cloud Text-to-Speech (Natural Human Voices) ──
    // Voice map: using the most natural-sounding voices for each language
    const cloudTtsVoiceMap = {
      'kn-IN': { name: 'kn-IN-Wavenet-A', lang: 'kn-IN', ssmlGender: 'FEMALE' },
      'ta-IN': { name: 'ta-IN-Wavenet-A', lang: 'ta-IN', ssmlGender: 'FEMALE' },
      'te-IN': { name: 'te-IN-Standard-A', lang: 'te-IN', ssmlGender: 'FEMALE' },
      'ml-IN': { name: 'ml-IN-Wavenet-A', lang: 'ml-IN', ssmlGender: 'FEMALE' },
      'hi-IN': { name: 'hi-IN-Neural2-A', lang: 'hi-IN', ssmlGender: 'FEMALE' },
      'en-IN': { name: 'en-IN-Neural2-A', lang: 'en-IN', ssmlGender: 'FEMALE' },
    };

    let currentAudioEl = null; // Track playing audio for pause/resume

    function addEmotionalSSML(text) {
      // Convert plain text to SSML with natural emotional delivery
      let ssml = '<speak>';
      
      // Split into sentences for natural pacing
      const sentences = text.split(/(?<=[.!?।\n])\s*/);
      
      sentences.forEach((sentence, i) => {
        if (!sentence.trim()) return;
        
        // Add breathing pauses between sentences
        if (i > 0) ssml += '<break time="400ms"/>';
        
        // Detect emotion from content
        if (/[!]|excellent|great|healthy|congratulations|well done|good news/i.test(sentence) ||
            /ಉತ್ತಮ|நல்ல|మంచి|നല്ല|बहुत अच्छा|शाबाश/i.test(sentence)) {
          // Happy/Encouraging — slightly faster, higher pitch
          ssml += `<prosody rate="105%" pitch="+1st"><emphasis level="moderate">${sentence}</emphasis></prosody>`;
        } else if (/disease|infected|pest|damage|problem|warning|careful|danger/i.test(sentence) ||
                   /ರೋಗ|நோய்|వ్యాధి|രോഗം|बीमारी|सावधान/i.test(sentence)) {
          // Concerned/Serious — slower, deeper tone
          ssml += `<prosody rate="90%" pitch="-1st">${sentence}</prosody>`;
        } else if (/\?|how|when|which|what/i.test(sentence) ||
                   /ಹೇಗೆ|எப்போது|ఎలా|എങ്ങനെ|कैसे|कब/i.test(sentence)) {
          // Question — natural rising intonation
          ssml += `<prosody pitch="+0.5st">${sentence}</prosody>`;
        } else {
          // Normal — warm conversational tone
          ssml += `<prosody rate="95%">${sentence}</prosody>`;
        }
      });
      
      ssml += '</speak>';
      return ssml;
    }

    async function speakAgroResponse(text) {
      if (!text) return;
      
      // Stop any currently playing audio
      if (currentAudioEl) {
        currentAudioEl.pause();
        currentAudioEl = null;
      }
      window.speechSynthesis && window.speechSynthesis.cancel();

      const langCode = ttsLangMap[currentLang || 'kannada'] || 'kn-IN';
      const voiceConfig = cloudTtsVoiceMap[langCode] || cloudTtsVoiceMap['en-IN'];
      const ssmlText = addEmotionalSSML(text);

      // Update TTS button state
      if (btnAgroTTS) {
        btnAgroTTS.querySelector('.material-icons-round').textContent = 'hourglass_top';
      }

      try {
        const res = await fetch(
          `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              input: { ssml: ssmlText },
              voice: {
                languageCode: voiceConfig.lang,
                name: voiceConfig.name,
                ssmlGender: voiceConfig.ssmlGender
              },
              audioConfig: {
                audioEncoding: 'MP3',
                speakingRate: 0.95,
                pitch: 0.5,
                volumeGainDb: 2.0,
                effectsProfileId: ['handset-class-device']
              }
            })
          }
        );

        const data = await res.json();

        if (data.audioContent) {
          // Play the high-quality audio
          const audio = new Audio('data:audio/mp3;base64,' + data.audioContent);
          currentAudioEl = audio;
          
          if (btnAgroTTS) {
            btnAgroTTS.querySelector('.material-icons-round').textContent = 'pause';
            audio.onended = () => {
              btnAgroTTS.querySelector('.material-icons-round').textContent = 'volume_up';
              currentAudioEl = null;
            };
            audio.onerror = () => {
              btnAgroTTS.querySelector('.material-icons-round').textContent = 'volume_up';
              currentAudioEl = null;
            };
          }
          
          audio.play();
        } else {
          console.warn('Cloud TTS returned no audio, falling back to browser TTS');
          speakWithBrowserTTS(text, langCode);
        }
      } catch (err) {
        console.error('Cloud TTS error, falling back to browser:', err);
        speakWithBrowserTTS(text, langCode);
      }
    }

    // Fallback: Browser Web Speech API
    function speakWithBrowserTTS(text, langCode) {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();

      const doSpeak = () => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = langCode;
        utterance.rate = 0.85;
        utterance.pitch = 1.0;
        const voices = window.speechSynthesis.getVoices();
        let voice = voices.find(v => v.lang === langCode);
        if (!voice) voice = voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
        if (voice) utterance.voice = voice;
        if (btnAgroTTS) {
          btnAgroTTS.querySelector('.material-icons-round').textContent = 'pause';
          utterance.onend = () => { btnAgroTTS.querySelector('.material-icons-round').textContent = 'volume_up'; };
          utterance.onerror = () => { btnAgroTTS.querySelector('.material-icons-round').textContent = 'volume_up'; };
        }
        window.speechSynthesis.speak(utterance);
      };

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        doSpeak();
      } else {
        window.speechSynthesis.onvoiceschanged = () => { doSpeak(); window.speechSynthesis.onvoiceschanged = null; };
        setTimeout(() => { if (!window.speechSynthesis.speaking) doSpeak(); }, 500);
      }
    }

    // TTS button — play / pause / resume toggle (works with both Cloud TTS and browser fallback)
    if (btnAgroTTS) {
      btnAgroTTS.addEventListener('click', () => {
        if (!lastAgroResponse) return;
        
        // Cloud TTS Audio element is playing
        if (currentAudioEl && !currentAudioEl.paused) {
          currentAudioEl.pause();
          btnAgroTTS.querySelector('.material-icons-round').textContent = 'volume_up';
        } else if (currentAudioEl && currentAudioEl.paused && currentAudioEl.currentTime > 0) {
          currentAudioEl.play();
          btnAgroTTS.querySelector('.material-icons-round').textContent = 'pause';
        }
        // Browser fallback TTS
        else if (window.speechSynthesis && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          btnAgroTTS.querySelector('.material-icons-round').textContent = 'volume_up';
        } else if (window.speechSynthesis && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          btnAgroTTS.querySelector('.material-icons-round').textContent = 'pause';
        }
        // Nothing playing — start fresh
        else {
          speakAgroResponse(lastAgroResponse);
        }
      });
    }
  })();

})();
