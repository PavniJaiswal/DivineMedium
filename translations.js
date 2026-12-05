/**
 * DivineMedium by Ansshu Jaiswal
 * Bilingual Translations (English & Hindi)
 */

const translations = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About Ansshu",
    "nav.modalities": "Modalities",
    "nav.signature": "Signature Treatments",
    "nav.medicineFree": "Medicine-Free Path",
    "nav.community": "Videos & Social",
    "nav.contact": "Contact",
    "nav.bookConsultation": "Book Consultation",
    "nav.byline": "by Ansshu Jaiswal",
    "theme.toggle": "Toggle light or dark theme",
    "lang.toggle": "हिन्दी में बदलें",

    // Hero
    "hero.badge": "Holistic Healing & Mind-Body Alignment",
    "hero.title": "Restore Your Natural Balance.<br /><span class=\"gradient-text\">Live a Medicine-Free Life.</span>",
    "hero.description": "Welcome to <strong>DivineMedium</strong>. Guided by <strong>Ansshu Jaiswal</strong> — Certified Reiki Grandmaster, Hypnotherapist, and Integrative Wellness Coach — we harmonize the body's subtle energies through time-honored modalities to awaken your body’s self-healing intelligence.",
    "hero.btnModalities": "Explore Healing Modalities",
    "hero.btnAbout": "About Ansshu",
    "hero.hl1": "100% Non-Invasive & Natural",
    "hero.hl2": "Eastern Wisdom & Modern Science",
    "hero.hl3": "Mind, Body & Energy Harmony",

    // About
    "about.tag": "About The Practitioner",
    "about.title": "Guiding You Toward Inner Alignment & Sustainable Vitality",
    "about.lead": "<strong>Ansshu Jaiswal</strong> is a holistic wellness practitioner, Certified Reiki Grandmaster, and hypnotherapist dedicated to guiding individuals toward mental, emotional, and physical alignment.",
    "about.p1": "Drawing on an integrative blend of Eastern healing traditions and modern therapeutic techniques, she specializes in Mudra coaching, acupressure, and color therapy to help clients restore internal balance and unblock energy pathways.",
    "about.p2": "As an empowering life coach, Ansshu combines transformational mind-body modalities with structured personal development to support sustainable healing, stress reduction, and deeper personal growth.",
    "about.cert": "Reiki Grandmaster",
    "about.founder": "By Ansshu Jaiswal • Holistic Wellness",
    "about.pillar1.title": "Root-Cause Healing",
    "about.pillar1.desc": "Dissolving energetic and emotional triggers instead of temporarily suppressing symptoms.",
    "about.pillar2.title": "Vibrational Balance",
    "about.pillar2.desc": "Harnessing light, sound, numbers, and bio-magnetic meridians to harmonize cellular health.",
    "about.pillar3.title": "Self-Empowerment",
    "about.pillar3.desc": "Equipping you with daily Mudras and self-care techniques for lifetime independence.",

    // Modalities Section
    "modalities.tag": "Core Specialties & Certifications",
    "modalities.title": "The Six Pillars of Natural Healing",
    "modalities.subtitle": "Ansshu brings deep mastery across complementary Eastern and vibrational modalities, carefully customized to your unique constitution so you can thrive without chronic dependence on medication.",
    "modalities.btnDetails": "View Details & Techniques",
    "signature.tag": "Designed by Ansshu",
    "signature.title": "Ansshu's Holistic Signature Treatments",
    "signature.subtitle": "Personalized combinations of multiple modalities, thoughtfully selected to address your unique mind-body-energy needs.",
    "signature.swarReiki.title": "Swar + Reiki Alignment",
    "signature.swarReiki.desc": "Combines breath and energy rhythms with Reiki to calm the nervous system, clear energetic blocks, and restore inner balance.",
    "signature.colourSeedNumerology.title": "Colour + Seed + Numerology",
    "signature.colourSeedNumerology.desc": "Blends colour frequencies, sustained seed-point stimulation, and numerology insights into a focused personal wellness plan.",
    "signature.mudraAcupressure.title": "Mudra + Acupressure Flow",
    "signature.mudraAcupressure.desc": "Pairs self-healing hand gestures with targeted acupressure to support daily energy flow, vitality, and body awareness.",
    "signature.custom.title": "Custom Holistic Combination",
    "signature.custom.desc": "Ansshu selects and sequences the most supportive modalities for your current goals, creating a treatment pathway that evolves with you.",
    "signature.cta": "Discuss Your Combination",

    // Modality 1: Reiki
    "modality.reiki.badge": "Grand Master Level",
    "modality.reiki.title": "Reiki & Swar Vigyan Energy Healing",
    "modality.reiki.summary": "Channeling universal life force energy to dissolve emotional blockages, cleanse your aura, and accelerate physical recovery at the cellular root.",
    "modality.reiki.b1": "Deep relief from chronic anxiety & stress",
    "modality.reiki.b2": "Chakra cleansing & emotional release",
    "modality.reiki.b3": "Distance & in-person energy harmonization",
    "modality.reiki.b4": "Swar Vigyan (breath and energy science)",

    // Modality 2: Numerology
    "modality.numerology.badge": "Vibrational Science",
    "modality.numerology.title": "Sacred & Mobile Numerology",
    "modality.numerology.summary": "Unlocking the cosmic vibrational frequencies encoded in your date of birth and name to uncover life purpose, health predispositions, and soul destiny.",
    "modality.numerology.b1": "Personal year & life-path roadmap",
    "modality.numerology.b2": "Energetic compatibility & career alignment",
    "modality.numerology.b3": "Correction of vibrational name frequencies",
    "modality.numerology.b4": "Mobile numerology for phone-number vibrations",
    "numerology.lab.button": "Open Numerology Lab",
    "numerology.lab.tag": "Private Numerology Workspace",
    "numerology.lab.title": "Numerology Lab",
    "numerology.lab.subtitle": "A gated workspace for Ansshu's guided numerology calculators. Lo Shu Grid calculations will be added after the calculation rules are finalized.",
    "numerology.lab.signin": "Sign in to continue",
    "numerology.lab.email": "Test email",
    "numerology.lab.password": "Test password",
    "numerology.lab.submit": "Sign in",
    "numerology.lab.demo": "Test access: test@divinemedium.com / DivineTest123!",
    "numerology.lab.error": "Incorrect test credentials. Please try again.",
    "numerology.lab.welcome": "Welcome to the Numerology Lab",
    "numerology.lab.logout": "Sign out",
    "numerology.lab.loshu": "Lo Shu Grid Calculator",
    "numerology.lab.loshuIntro": "Choose a calculation level. The calculation inputs and rules will be connected here once you share the Lo Shu method.",
    "numerology.lab.level1": "Level 1",
    "numerology.lab.level1Desc": "Basic Lo Shu Grid calculation placeholder",
    "numerology.lab.level2": "Level 2",
    "numerology.lab.level2Desc": "Intermediate Lo Shu Grid calculation placeholder",
    "numerology.lab.level3": "Level 3",
    "numerology.lab.level3Desc": "Advanced Lo Shu Grid calculation placeholder",

    // Modality 3: Acupressure
    "modality.acupressure.badge": "Meridian & Light",
    "modality.acupressure.title": "Acupressure, Seed & Colour Therapy",
    "modality.acupressure.summary": "Stimulating vital meridian points paired with targeted chromotherapy (color wavelengths) to reset organ function, alleviate pain, and release toxins without medication.",
    "modality.acupressure.b1": "Natural pain management (migraines, joints, back)",
    "modality.acupressure.b2": "Hormonal & digestive system rebalancing",
    "modality.acupressure.b3": "Non-invasive chromotherapy wave balancing",
    "modality.acupressure.b4": "Seed and cluster applications for sustained point stimulation",

    // Modality 4: Auricular
    "modality.auricular.badge": "Micro-System Reflexology",
    "modality.auricular.title": "Auricular Therapy",
    "modality.auricular.summary": "Specialized ear reflexology tapping into the micro-system of the body. By activating specific auricular zones and the vagus nerve, we stimulate whole-body self-regulation.",
    "modality.auricular.b1": "Addiction & craving management",
    "modality.auricular.b2": "Insomnia & nervous system calming",
    "modality.auricular.b3": "Rapid acute and chronic pain mitigation",

    // Modality 5: Mudra
    "modality.mudra.badge": "Elemental Prana Gestures",
    "modality.mudra.title": "Mudra Healing",
    "modality.mudra.summary": "Ancient science of finger postures directing bio-electric prana. Rebalance the Five Sacred Elements (Fire, Air, Space, Earth, Water) right through your hands.",
    "modality.mudra.b1": "Anytime, anywhere self-healing technique",
    "modality.mudra.b2": "Cardiovascular, digestive & respiratory strength",
    "modality.mudra.b3": "Sharper cognitive focus and mental stillness",

    // Modality 6: Pendulum
    "modality.pendulum.badge": "Subtle Energy Radiesthesia",
    "modality.pendulum.title": "Pendulum Dowsing and Hypnotherapy",
    "modality.pendulum.summary": "An ancient intuitive science utilizing micro-muscular and bio-field resonance to detect energy blockages, assess chakra frequencies, and clear environmental disharmonies.",
    "modality.pendulum.b1": "Pinpointing hidden subconscious blockages",
    "modality.pendulum.b2": "Aura & space energy cleansing",
    "modality.pendulum.b3": "Intuitive guidance for aligned decision making",

    // Medicine-Free Section
    "phil.tag": "Our Core Mission",
    "phil.title": "The Path to a Medicine-Free Life",
    "phil.lead": "Modern medicine often treats diseases as isolated symptoms to be chemically managed. At DivineMedium, we believe the human body is an intelligent, self-repairing ecosystem when its energetic channels are cleared.",
    "phil.s1.title": "Energy Root Diagnosis",
    "phil.s1.desc": "Using pendulum dowsing, numerological vibration, and chakra reading to locate where energy is congested.",
    "phil.s2.title": "Channel Clearance",
    "phil.s2.desc": "Activating meridian pathways with acupressure, color frequency, and Reiki to dissolve dense blockages.",
    "phil.s3.title": "Self-Sustaining Daily Rituals",
    "phil.s3.desc": "Personalized Mudras and breathing practices that empower you to maintain high vitality every single day.",
    "phil.quote": "“Your body has not forgotten how to heal. It simply needs the noise cleared, the energy aligned, and the innate flow restored.”",
    "phil.stat1.num": "6+",
    "phil.stat1.label": "Master Modalities",
    "phil.stat2.num": "100%",
    "phil.stat2.label": "Drug-Free Focus",
    "phil.stat3.num": "360°",
    "phil.stat3.label": "Mind-Body Healing",

    // Community / Social
    "comm.tag": "Stay Connected & Learn Daily",
    "comm.title": "Watch, Practice & Heal With Ansshu",
    "comm.subtitle": "Explore free daily wellness tips, quick Mudra guides, and deep-dive healing sessions shared across Ansshu's official channels.",
    "comm.insta.badge": "Daily Instagram Reels",
    "comm.insta.desc": "Daily bite-sized healing reels covering quick acupressure trigger points, Mudras for headache and acidity, color therapy secrets, and uplifting mindset coaching.",
    "comm.insta.f1": "✦ Quick Mudra Tutorials",
    "comm.insta.f2": "✦ Live Q&A Sessions",
    "comm.insta.f3": "✦ Real Client Breakthroughs",
    "comm.insta.btn": "Follow on Instagram",
    "comm.yt.badge": "Long-Form Guidance",
    "comm.yt.desc": "In-depth lectures and demonstrations on Reiki energy flows, masterclasses on understanding your birth numbers, guided meditations, and master hypnotherapy practices.",
    "comm.yt.f1": "✦ Step-by-Step Modality Masterclasses",
    "comm.yt.f2": "✦ Guided Energy Cleansing",
    "comm.yt.f3": "✦ Numerology Deep-Dives",
    "comm.yt.btn": "Subscribe on YouTube",
    "comm.fb.badge": "Community & Updates",
    "comm.fb.desc": "Healing posts, session announcements, and community stories — a place to stay in touch with Ansshu and the DivineMedium practice.",
    "comm.fb.f1": "✦ Healing Posts & Stories",
    "comm.fb.f2": "✦ Community Updates",
    "comm.fb.f3": "✦ Session Announcements",
    "comm.fb.btn": "Find on Facebook",

    // Contact
    "contact.tag": "Personalized Care",
    "contact.title": "Begin Your Healing Journey",
    "contact.desc": "Whether you are struggling with chronic stress, recurring physical pain, emotional exhaustion, or seeking clarity regarding your life's path, Ansshu offers customized one-on-one sessions tailored to your energy blueprint.",
    "contact.i1.title": "Location & Format",
    "contact.i1.desc": "In-person & worldwide online distance sessions (Zoom / WhatsApp)",
    "contact.i2.title": "Integrative Approach",
    "contact.i2.desc": "Sessions combine multiple modalities tailored to your immediate needs",
    "contact.i3.title": "Direct Social Channels",
    "contact.i3.desc": "Message Ansshu directly on Instagram, Facebook, or YouTube",
    "contact.i4.title": "WhatsApp Consultation",
    "contact.form.title": "Request a Consultation",
    "contact.form.sub": "Fill out your details below to send a consolidated booking message on WhatsApp.",
    "contact.form.name": "Full Name *",
    "contact.form.namePlaceholder": "e.g. Priyanshu Sharma",
    "contact.form.email": "Email Address *",
    "contact.form.phone": "Phone / WhatsApp *",
    "contact.form.modality": "Primary Area of Interest",
    "contact.form.notes": "What challenges or wellness goals bring you here?",
    "contact.form.notesPlaceholder": "Tell us about symptoms, emotional state, or health goals you'd like to address...",
    "contact.form.submit": "Book Consultation via WhatsApp",

    // Options
    "opt.general": "General Consultation (Recommended) — ₹501",
    "opt.reiki": "Reiki Energy Healing (Grand Master) — ₹801",
    "opt.numerology": "Numerology & Birth Chart Vibration — ₹1,101",
    "opt.acupressure": "Acupressure & Colour Therapy — ₹501",
    "opt.auricular": "Auricular Therapy (Ear Reflexology) — ₹501",
    "opt.mudra": "Mudra Coaching for Self-Healing — ₹201",
    "opt.pendulum": "Pendulum Dowsing & Chakra Analysis — ₹501",
    "opt.hypno": "Hypnotherapy & Mindset Coaching — ₹801",
    "opt.holistic": "Holistic (Combination) — ₹1,500",

    // Footer
    "footer.desc": "Holistic wellness, energy alignment, and natural non-invasive modalities to inspire and guide individuals toward living a medicine-free, vibrant life.",
    "footer.modalitiesHeading": "Modalities",
    "footer.navHeading": "Quick Navigation",
    "footer.rights": "© 2026 DivineMedium by Ansshu Jaiswal. All rights reserved.",
    "footer.disclaimer": "Disclaimer: Holistic energy healing, Mudras, and vibrational therapies complement your natural well-being. Always consult qualified healthcare practitioners for medical emergencies."
  },

  hi: {
    // Nav
    "nav.home": "होम",
    "nav.about": "अंशु के बारे में",
    "nav.modalities": "उपचार पद्धतियां",
    "nav.signature": "विशेष समग्र उपचार",
    "nav.medicineFree": "दवा-मुक्त जीवन",
    "nav.community": "वीडियो व सोशल",
    "nav.contact": "संपर्क करें",
    "nav.bookConsultation": "परामर्श बुक करें",
    "nav.byline": "द्वारा अंशु जैसवाल",
    "theme.toggle": "लाइट या डार्क थीम बदलें",
    "lang.toggle": "Switch to English",

    // Hero
    "hero.badge": "समग्र स्वास्थ्य एवं मन-शरीर संतुलन",
    "hero.title": "प्राकृतिक संतुलन पुनः पाएं।<br /><span class=\"gradient-text\">दवा-मुक्त जीवन जिएं।</span>",
    "hero.description": "<strong>DivineMedium</strong> में आपका स्वागत है। <strong>अंशु जैसवाल</strong> — रेकी ग्रैंडमास्टर, प्रमाणित हिप्नोथेरेपिस्ट एवं समग्र कल्याण कोच — के मार्गदर्शन में, हम शरीर की सूक्ष्म ऊर्जा को संतुलित कर प्राकृतिक आत्म-उपचार शक्ति को जागृत करते हैं।",
    "hero.btnModalities": "उपचार पद्धतियां देखें",
    "hero.btnAbout": "अंशु के बारे में",
    "hero.hl1": "100% प्राकृतिक एवं अहिंसक",
    "hero.hl2": "प्राचीन प्राच्य ज्ञान एवं आधुनिक विज्ञान",
    "hero.hl3": "मन, शरीर और आत्मा का संतुलन",

    // About
    "about.tag": "चिकित्सक परिचय",
    "about.title": "आंतरिक संतुलन एवं दीर्घकालिक आरोग्य की ओर मार्गदर्शन",
    "about.lead": "<strong>अंशु जैसवाल</strong> एक समग्र स्वास्थ्य चिकित्सक, रेकी ग्रैंडमास्टर और प्रमाणित हिप्नोथेरेपिस्ट हैं, जो व्यक्तियों को मानसिक, भावनात्मक और शारीरिक संतुलन की ओर ले जाने के लिए समर्पित हैं।",
    "about.p1": "पूर्वी उपचार परंपराओं और आधुनिक चिकित्सीय तकनीकों के समन्वय से, वे मुद्रा विज्ञान, एक्यूप्रेशर और रंग चिकित्सा (कलर थेरेपी) के माध्यम से ऊर्जा प्रवाह को सुगम बनाती हैं।",
    "about.p2": "एक सशक्त लाइफ कोच के रूप में, अंशु मन-शरीर संतुलन के साथ व्यक्तिगत विकास को जोड़ती हैं, जिससे स्थायी उपचार, तनाव मुक्ति और जीवन में सकारात्मक रूपांतरण संभव होता है।",
    "about.cert": "रेकी ग्रैंडमास्टर एवं हिप्नोथेरेपिस्ट",
    "about.founder": "द्वारा अंशु जैसवाल • समग्र स्वास्थ्य",
    "about.pillar1.title": "जड़ से उपचार (Root-Cause Healing)",
    "about.pillar1.desc": "केवल लक्षणों को दबाने के बजाय रोग के अंतर्निहित ऊर्जा एवं भावनात्मक कारणों का समाधान।",
    "about.pillar2.title": "तरंगीय संतुलन (Vibrational Balance)",
    "about.pillar2.desc": "प्रकाश, ध्वनि, अंक और जैविक मेरिडियन के माध्यम से कोशिकीय स्तर पर संतुलन।",
    "about.pillar3.title": "आत्म-सशक्तिकरण (Self-Empowerment)",
    "about.pillar3.desc": "दैनिक मुद्राओं और सरल तकनीकों द्वारा आपको जीवनभर के लिए आत्मनिर्भर बनाना।",

    // Modalities Section
    "modalities.tag": "विशेषज्ञता एवं प्रमाणन",
    "modalities.title": "प्राकृतिक उपचार के छह प्रमुख स्तंभ",
    "modalities.subtitle": "अंशु की विभिन्न प्राचीन एवं ऊर्जा उपचार पद्धतियों में गहरी विशेषज्ञता है, जो आपके शरीर की प्रकृति के अनुसार अनुकूलित की जाती हैं ताकि आप बिना दवाइयों के स्वस्थ रह सकें।",
    "modalities.btnDetails": "विस्तार व तकनीकें देखें",
    "signature.tag": "अंशु द्वारा विशेष रूप से निर्मित",
    "signature.title": "अंशु के विशेष समग्र उपचार",
    "signature.subtitle": "आपके मन, शरीर और ऊर्जा की विशिष्ट आवश्यकताओं के अनुसार अनेक उपचार पद्धतियों का व्यक्तिगत संयोजन।",
    "signature.swarReiki.title": "स्वर + रेकी संतुलन",
    "signature.swarReiki.desc": "श्वास एवं ऊर्जा की लय को रेकी के साथ जोड़कर तंत्रिका तंत्र को शांत करना, ऊर्जा अवरोधों को दूर करना और आंतरिक संतुलन बहाल करना।",
    "signature.colourSeedNumerology.title": "कलर + बीज + अंक ज्योतिष",
    "signature.colourSeedNumerology.desc": "रंग तरंगों, लगातार बीज-बिंदु उत्तेजना और अंक ज्योतिष संबंधी समझ को एक व्यक्तिगत स्वास्थ्य योजना में संयोजित करना।",
    "signature.mudraAcupressure.title": "मुद्रा + एक्यूप्रेशर प्रवाह",
    "signature.mudraAcupressure.desc": "दैनिक ऊर्जा प्रवाह, जीवन शक्ति और शरीर की जागरूकता के लिए स्वयं-उपचार मुद्राओं को लक्षित एक्यूप्रेशर के साथ जोड़ना।",
    "signature.custom.title": "व्यक्तिगत समग्र संयोजन",
    "signature.custom.desc": "अंशु आपके वर्तमान लक्ष्यों के लिए सबसे उपयोगी पद्धतियों का चयन और क्रम तय करती हैं, जिससे आपके साथ विकसित होने वाली उपचार योजना बनती है।",
    "signature.cta": "अपना संयोजन तय करें",

    // Modality 1: Reiki
    "modality.reiki.badge": "ग्रैंड मास्टर स्तर",
    "modality.reiki.title": "रेकी एवं स्वर विज्ञान ऊर्जा उपचार",
    "modality.reiki.summary": "ब्रह्मांडीय प्राण ऊर्जा का प्रवाह कर भावनात्मक अवरोधों को दूर करना, आभा मंडल को शुद्ध करना और शारीरिक स्वास्थ्य को तीव्रता से बहाल करना।",
    "modality.reiki.b1": "गंभीर तनाव व चिंता से स्थायी राहत",
    "modality.reiki.b2": "चक्र शुद्धि एवं भावनात्मक विषाक्तता से मुक्ति",
    "modality.reiki.b3": "प्रत्यक्ष एवं दूरस्थ (Distance) ऊर्जा उपचार",
    "modality.reiki.b4": "स्वर विज्ञान (श्वास एवं ऊर्जा विज्ञान)",

    // Modality 2: Numerology
    "modality.numerology.badge": "अंक तरंग विज्ञान",
    "modality.numerology.title": "पवित्र एवं मोबाइल अंक ज्योतिष",
    "modality.numerology.summary": "आपकी जन्मतिथि और नाम में छिपी ब्रह्मांडीय तरंगों को समझकर जीवन का उद्देश्य, स्वास्थ्य प्रवृत्तियां और भाग्य का सही मार्ग जानना।",
    "modality.numerology.b1": "व्यक्तिगत वर्ष एवं जीवन पथ का मार्गदर्शक",
    "modality.numerology.b2": "ऊर्जात्मक अनुकूलता एवं करियर दिशा",
    "modality.numerology.b3": "नाम के अक्षरों का अनुकूल कंपन संशोधन",
    "modality.numerology.b4": "मोबाइल नंबर के कंपन का अंक ज्योतिष",
    "numerology.lab.button": "अंक ज्योतिष लैब खोलें",
    "numerology.lab.tag": "निजी अंक ज्योतिष कार्यक्षेत्र",
    "numerology.lab.title": "अंक ज्योतिष लैब",
    "numerology.lab.subtitle": "अंशु के मार्गदर्शन में अंक ज्योतिष कैलकुलेटर का सुरक्षित कार्यक्षेत्र। लो शू ग्रिड की गणना के नियम साझा होने के बाद यहां जोड़े जाएंगे।",
    "numerology.lab.signin": "जारी रखने के लिए साइन इन करें",
    "numerology.lab.email": "टेस्ट ईमेल",
    "numerology.lab.password": "टेस्ट पासवर्ड",
    "numerology.lab.submit": "साइन इन करें",
    "numerology.lab.demo": "टेस्ट एक्सेस: test@divinemedium.com / DivineTest123!",
    "numerology.lab.error": "टेस्ट क्रेडेंशियल गलत हैं। कृपया दोबारा प्रयास करें।",
    "numerology.lab.welcome": "अंक ज्योतिष लैब में आपका स्वागत है",
    "numerology.lab.logout": "साइन आउट",
    "numerology.lab.loshu": "लो शू ग्रिड कैलकुलेटर",
    "numerology.lab.loshuIntro": "गणना स्तर चुनें। लो शू पद्धति साझा होने के बाद इनपुट और नियम यहां जोड़े जाएंगे।",
    "numerology.lab.level1": "स्तर 1",
    "numerology.lab.level1Desc": "बेसिक लो शू ग्रिड गणना का प्लेसहोल्डर",
    "numerology.lab.level2": "स्तर 2",
    "numerology.lab.level2Desc": "इंटरमीडिएट लो शू ग्रिड गणना का प्लेसहोल्डर",
    "numerology.lab.level3": "स्तर 3",
    "numerology.lab.level3Desc": "एडवांस्ड लो शू ग्रिड गणना का प्लेसहोल्डर",

    // Modality 3: Acupressure
    "modality.acupressure.badge": "मेरिडियन एवं प्रकाश",
    "modality.acupressure.title": "एक्यूप्रेशर, बीज एवं कलर थेरेपी",
    "modality.acupressure.summary": "शरीर के महत्वपूर्ण मेरिडियन बिंदुओं पर दबाव एवं रंगों की तरंगों (क्रोमोथेरेपी) के प्रयोग से बिना किसी सुई या दवा के अंगों को पुनः सक्रिय करना।",
    "modality.acupressure.b1": "माइग्रेन, जोड़ों और पीठ के दर्द से प्राकृतिक मुक्ति",
    "modality.acupressure.b2": "हार्मोनल और पाचन तंत्र का प्राकृतिक संतुलन",
    "modality.acupressure.b3": "हानिरहित रंग तरंगों द्वारा अंगों का शोधन",
    "modality.acupressure.b4": "लगातार बिंदु उत्तेजना के लिए बीज एवं क्लस्टर का प्रयोग",

    // Modality 4: Auricular
    "modality.auricular.badge": "कर्ण माइक्रो-सिस्टम थेरेपी",
    "modality.auricular.title": "ऑरिक्युलर थेरेपी (कान रिफ्लेक्सोलॉजी)",
    "modality.auricular.summary": "मानव कान शरीर का एक सूक्ष्म प्रतिरूप है। कान के विशिष्ट बिंदुओं एवं वेगस नर्व को उत्तेजित कर संपूर्ण शरीर के आंतरिक तंत्र को संतुलित किया जाता है।",
    "modality.auricular.b1": "लत, अत्यधिक भूख और बेचैनी पर नियंत्रण",
    "modality.auricular.b2": "अनिद्रा निवारण एवं तंत्रिका तंत्र को शांति",
    "modality.auricular.b3": "तीव्र एवं पुराने दर्द में त्वरित आराम",

    // Modality 5: Mudra
    "modality.mudra.badge": "पंचतत्व हस्त मुद्राएं",
    "modality.mudra.title": "मुद्रा हीलिंग",
    "modality.mudra.summary": "उंगलियों की विशिष्ट मुद्राओं से प्राण ऊर्जा का संचालन। अपने हाथों से ही पंचतत्वों (अग्नि, वायु, आकाश, पृथ्वी, जल) को संतुलित करने का प्राचीन विज्ञान।",
    "modality.mudra.b1": "कभी भी, कहीं भी सरलता से स्वयं उपचार",
    "modality.mudra.b2": "हृदय, पाचन व श्वसन तंत्र की शक्ति में वृद्धि",
    "modality.mudra.b3": "मानसिक शांति एवं एकाग्रता में अभूतपूर्व सुधार",

    // Modality 6: Pendulum
    "modality.pendulum.badge": "सूक्ष्म ऊर्जा डाउजिंग",
    "modality.pendulum.title": "पेंडुलम डाउजिंग",
    "modality.pendulum.summary": "सूक्ष्म मांसपेशियों और बायो-फील्ड तरंगों के माध्यम से छिपी हुई ऊर्जा रुकावटों को पहचानना, चक्रों की स्थिति जांचना और वास्तु/स्थान शुद्धि करना।",
    "modality.pendulum.b1": "अवचेतन मन के अवरोधों की सटीक पहचान",
    "modality.pendulum.b2": "आभामंडल एवं परिवेश की नकारात्मकता का निवारण",
    "modality.pendulum.b3": "महत्वपूर्ण निर्णयों हेतु अंतर्ज्ञान मार्गदर्शन",

    // Medicine-Free Section
    "phil.tag": "हमारा मुख्य उद्देश्य",
    "phil.title": "दवा-मुक्त जीवन की ओर यात्रा",
    "phil.lead": "आधुनिक चिकित्सा अक्सर रोगों को केवल रासायनिक दवाओं से दबाने का प्रयास करती है। DivineMedium में हमारा विश्वास है कि यदि ऊर्जा मार्ग साफ हों, तो मानव शरीर स्वयं को ठीक करने में पूर्ण सक्षम है।",
    "phil.s1.title": "ऊर्जा का मूल निदान",
    "phil.s1.desc": "पेंडुलम डाउजिंग, अंक ज्योतिष और चक्र विश्लेषण द्वारा ऊर्जा अवरोध के सटीक स्थान की पहचान।",
    "phil.s2.title": "ऊर्जा प्रवाह की शुद्धि",
    "phil.s2.desc": "एक्यूप्रेशर, रंग चिकित्सा और रेकी द्वारा मेरिडियन चैनलों को सक्रिय कर अवरोधों को दूर करना।",
    "phil.s3.title": "दैनिक आत्मनिर्भर साधना",
    "phil.s3.desc": "व्यक्तिगत मुद्राएं एवं श्वास अभ्यास जो आपको प्रतिदिन उच्च प्राणशक्ति बनाए रखने में सक्षम बनाते हैं।",
    "phil.quote": "“आपका शरीर स्वस्थ होना भूला नहीं है। इसे केवल आंतरिक रुकावटों से मुक्ति, सही ऊर्जा संतुलन और स्वाभाविक प्रवाह की आवश्यकता है।”",
    "phil.stat1.num": "6+",
    "phil.stat1.label": "प्रामाणिक पद्धतियां",
    "phil.stat2.num": "100%",
    "phil.stat2.label": "दवा-मुक्त दृष्टिकोण",
    "phil.stat3.num": "360°",
    "phil.stat3.label": "समग्र मन-शरीर उपचार",

    // Community / Social
    "comm.tag": "प्रतिदिन सीखें और जुड़ें",
    "comm.title": "अंशु के साथ देखें, सीखें और स्वस्थ हों",
    "comm.subtitle": "अंशु के आधिकारिक चैनलों पर दैनिक स्वास्थ्य सुझाव, त्वरित मुद्रा मार्गदर्शन और गहन उपचार सत्र देखें।",
    "comm.insta.badge": "दैनिक इंस्टाग्राम रील्स",
    "comm.insta.desc": "त्वरित एक्यूप्रेशर बिंदु, सिरदर्द व एसिडिटी के लिए हस्त मुद्राएं, कलर थेरेपी के रहस्य और सकारात्मक जीवन विचार।",
    "comm.insta.f1": "✦ सरल मुद्रा वीडियो ट्यूटोरियल",
    "comm.insta.f2": "✦ लाइव प्रश्नोत्तर सत्र",
    "comm.insta.f3": "✦ वास्तविक लोगों के स्वास्थ्य अनुभव",
    "comm.insta.btn": "इंस्टाग्राम पर फॉलो करें",
    "comm.yt.badge": "विस्तृत ज्ञान सत्र",
    "comm.yt.desc": "रेकी ऊर्जा प्रवाह, जन्मतिथि और मूलांक विश्लेषण, निर्देशित ध्यान (Guided Meditation) और हिप्नोथेरेपी पर विस्तृत व्याख्यान।",
    "comm.yt.f1": "✦ चरणबद्ध उपचार मास्टरक्लास",
    "comm.yt.f2": "✦ निर्देशित ऊर्जा शोधन",
    "comm.yt.f3": "✦ अंक ज्योतिष गहन अध्ययन",
    "comm.yt.btn": "यूट्यूब पर सब्सक्राइब करें",
    "comm.fb.badge": "समुदाय और अपडेट",
    "comm.fb.desc": "उपचार संबंधी पोस्ट, सत्र की सूचनाएं और समुदाय की कहानियां — अंशु और DivineMedium से जुड़े रहने का स्थान।",
    "comm.fb.f1": "✦ उपचार पोस्ट और अनुभव",
    "comm.fb.f2": "✦ समुदाय अपडेट",
    "comm.fb.f3": "✦ सत्र की सूचनाएं",
    "comm.fb.btn": "फेसबुक पर खोजें",

    // Contact
    "contact.tag": "व्यक्तिगत परामर्श",
    "contact.title": "आरोग्य की ओर अपना पहला कदम बढ़ाएं",
    "contact.desc": "चाहे आप तनाव, अनिद्रा, शारीरिक दर्द या भावनात्मक उलझनों से जूझ रहे हों, अंशु आपके ऊर्जा स्वरूप के अनुसार व्यक्तिगत सत्र प्रदान करती हैं।",
    "contact.i1.title": "सत्र प्रारूप एवं स्थान",
    "contact.i1.desc": "प्रत्यक्ष (In-person) एवं विश्वभर में ऑनलाइन दूरी सत्र (Zoom / WhatsApp)",
    "contact.i2.title": "समग्र दृष्टिकोण",
    "contact.i2.desc": "आपकी तात्कालिक आवश्यकता के अनुसार कई उपचार पद्धतियों का सुंदर समन्वय",
    "contact.i3.title": "सीधे संदेश भेजें",
    "contact.i3.desc": "इंस्टाग्राम, फेसबुक या यूट्यूब पर अंशु से सीधे संपर्क करें",
    "contact.i4.title": "व्हाट्सएप परामर्श",
    "contact.form.title": "परामर्श हेतु अनुरोध करें",
    "contact.form.sub": "नीचे अपना विवरण भरें और व्हाट्सएप पर समेकित परामर्श संदेश भेजें।",
    "contact.form.name": "पूरा नाम *",
    "contact.form.namePlaceholder": "उदा. प्रियांशु शर्मा",
    "contact.form.email": "ईमेल पता *",
    "contact.form.phone": "फ़ोन / व्हाट्सएप नंबर *",
    "contact.form.modality": "प्राथमिक रुचि का क्षेत्र",
    "contact.form.notes": "आप किस समस्या या स्वास्थ्य लक्ष्य के लिए परामर्श चाहते हैं?",
    "contact.form.notesPlaceholder": "अपने लक्षण, भावनात्मक स्थिति या स्वास्थ्य लक्ष्य साझा करें...",
    "contact.form.submit": "व्हाट्सएप पर परामर्श बुक करें",

    // Options
    "opt.general": "सामान्य परामर्श (अनुशंसित) — ₹501",
    "opt.reiki": "रेकी ऊर्जा उपचार (ग्रैंड मास्टर) — ₹801",
    "opt.numerology": "अंक ज्योतिष एवं जन्म चक्र — ₹1,101",
    "opt.acupressure": "एक्यूप्रेशर एवं कलर थेरेपी — ₹501",
    "opt.auricular": "ऑरिक्युलर थेरेपी (कान रिफ्लेक्सोलॉजी) — ₹501",
    "opt.mudra": "मुद्रा हीलिंग कोचिंग — ₹201",
    "opt.pendulum": "पेंडुलम डाउजिंग एवं चक्र परीक्षण — ₹501",
    "opt.hypno": "हिप्नोथेरेपी एवं माइंडसेट कोचिंग — ₹801",
    "opt.holistic": "समग्र (संयुक्त) — ₹1,500",

    // Footer
    "footer.desc": "समग्र कल्याण, ऊर्जा संतुलन और प्राकृतिक अहिंसक पद्धतियों के माध्यम से लोगों को दवा-मुक्त, ऊर्जावान जीवन जीने के लिए प्रेरित व मार्गदर्शित करना।",
    "footer.modalitiesHeading": "उपचार पद्धतियां",
    "footer.navHeading": "त्वरित लिंक",
    "footer.rights": "© 2026 DivineMedium द्वारा अंशु जैसवाल। सर्वाधिकार सुरक्षित।",
    "footer.disclaimer": "अस्वीकरण: समग्र ऊर्जा उपचार, मुद्राएं और प्राकृतिक चिकित्सा पद्धतियां आपके सामान्य स्वास्थ्य की पूरक हैं। गंभीर आपातकालीन चिकित्सा स्थितियों में हमेशा योग्य चिकित्सकों से परामर्श लें।"
  }
};

// Bilingual In-Depth Modality Data for Modals
const modalityDetailsI18n = {
  en: {
    reiki: {
      title: "Reiki & Swar Vigyan Energy Healing",
      tag: "Grand Master Certified Modality",
      intro: "Reiki is a sacred Japanese technique of hands-on and distance energy healing that channels divine, universal life force directly into the subtle energy system and chakras.",
      highlights: [
        { label: "Grandmaster Transmission", desc: "Ansshu channels high-vibrational frequencies to dissolve energetic blockages that manifest as physical ailments." },
        { label: "Chakra Alignment", desc: "Harmonizes all seven primary chakras and auric layers, restoring the natural biological self-repair mechanism." },
        { label: "Distance & In-Person Healing", desc: "Energy transcends physical barriers; distance Reiki sessions allow clients globally to experience deep relaxation and relief." },
        { label: "Swar Vigyan", desc: "Breath awareness and nostril-flow practices are used to understand and align subtle energy rhythms." },
        { label: "Medicine-Free Benefit", desc: "Soothes the sympathetic nervous system, drastically lowering cortisol and triggering natural restorative sleep without pills." }
      ],
      remedyTip: "Tip: During a Reiki session, clients frequently experience warm tingling sensations, emotional lightness, and a serene meditative state as cellular memory releases trapped trauma.",
      ctaTopic: "Reiki Energy Healing",
      btnBook: "Book Session for Reiki Energy Healing",
      btnExplore: "Explore Other Modalities"
    },
    numerology: {
      title: "Sacred & Mobile Numerology — Life Blueprint",
      tag: "Vibrational Science",
      intro: "Everything in the universe vibrates at a specific mathematical frequency. Numerology reveals the celestial blueprint encoded within your Date of Birth and Full Name.",
      highlights: [
        { label: "Life Path & Destiny Blueprint", desc: "Understand your soul lessons, karmic cycles, and peak prosperity windows to make confident decisions." },
        { label: "Name Correction Vibration", desc: "Harmonizing your name spelling to align with beneficial planetary numbers, eliminating subconscious friction." },
        { label: "Health & Organ Predispositions", desc: "Each core number corresponds to specific physical systems; identifying imbalances before they develop into chronic diseases." },
        { label: "Mobile Numerology", desc: "Interpreting the vibrational pattern of a mobile number and how it may support communication, work, and personal alignment." },
        { label: "Medicine-Free Benefit", desc: "Aligning with your authentic soul vibration dissolves the deep psychological friction and stress that triggers psychosomatic illness." }
      ],
      remedyTip: "Tip: Discovering your Personal Year vibration helps you plan health resets, career transitions, and relationship healing at the most auspicious times.",
      ctaTopic: "Numerology Consultation",
      btnBook: "Book Session for Sacred Numerology",
      btnExplore: "Explore Other Modalities"
    },
    acupressure: {
      title: "Acupressure, Seed & Colour Therapy",
      tag: "Meridian Energy & Photobiology",
      intro: "Drawing from Traditional Eastern Medicine and Sujok principles, this dual modality stimulates energy meridians using targeted manual pressure and healing color wavelengths.",
      highlights: [
        { label: "Meridian Activation", desc: "Activating reflex points along the energy channels on the hands, feet, and body to release stagnant Chi/Prana." },
        { label: "Color Therapy (Chromotherapy)", desc: "Applying specific visible light frequencies to correspond with organ meridians to regulate temperature, blood flow, and gland secretions." },
        { label: "Seed & Cluster Applications", desc: "Using natural seeds and clustered applications on selected points for gentle, sustained stimulation between sessions." },
        { label: "Drug-Free Pain Relief", desc: "Effective relief for migraines, lower back pain, sciatica, digestive complaints (acidity, IBS), and hormonal imbalances." },
        { label: "Medicine-Free Benefit", desc: "Instead of synthetic painkillers that burden kidneys and liver, acupressure triggers endogenous endorphins and localized circulation." }
      ],
      remedyTip: "Tip: Applying green color frequency or gentle rhythmic pressure on the LI4 (Hegu) point between the thumb and forefinger can ease tension headaches in minutes.",
      ctaTopic: "Acupressure & Colour Therapy",
      btnBook: "Book Session for Acupressure & Colour Therapy",
      btnExplore: "Explore Other Modalities"
    },
    auricular: {
      title: "Auricular Therapy (Ear Reflexology)",
      tag: "Micro-System Healing",
      intro: "The human ear is a complete holographic reflection of the entire body, shaped like an inverted embryo with over 200 neurological and energetic reflex points.",
      highlights: [
        { label: "Vagus Nerve Stimulation", desc: "Directly accesses autonomic nerve pathways to shift the body from 'fight-or-flight' into deep parasympathetic healing." },
        { label: "Addiction & Craving Reset", desc: "Proven protocol for suppressing tobacco, sugar, and emotional eating cravings while soothing nervous tension." },
        { label: "Rapid Musculoskeletal Relief", desc: "High efficacy for acute cervical stiffness, knee pain, and persistent joint inflammation without injections." },
        { label: "Medicine-Free Benefit", desc: "Auricular seed/pellet therapy provides continuous gentle stimulation throughout the day, maintaining therapeutic effects naturally." }
      ],
      remedyTip: "Tip: The 'Shen Men' (Spirit Gate) point on the upper ear provides profound, almost instant calming of panic attacks, racing thoughts, and sleep disturbance.",
      ctaTopic: "Auricular Therapy",
      btnBook: "Book Session for Auricular Therapy",
      btnExplore: "Explore Other Modalities"
    },
    mudra: {
      title: "Mudra Healing (Sacred Hand Gestures)",
      tag: "Elemental Prana Yoga",
      intro: "Mudras are subtle bio-electrical circuits created through finger contact. Each finger represents one of the Five Elements (Earth, Water, Fire, Air, and Space) that govern your anatomy.",
      highlights: [
        { label: "The Five Elements Circuit", desc: "Thumb (Fire), Index (Air), Middle (Space), Ring (Earth), Pinky (Water). Connecting them redirects energy to specific organs." },
        { label: "Anytime, Anywhere Healing", desc: "Learn simple 15-minute hand gestures that can be practiced while walking, sitting, or traveling with zero equipment." },
        { label: "Vital Organ Strengthening", desc: "Vayu Mudra for joint pain & bloating; Prana Mudra for chronic fatigue & immunity; Apana Mudra for natural detoxification." },
        { label: "Medicine-Free Benefit", desc: "Empowers you with immediate lifetime independence from daily antacids, sleeping aids, and minor pain medicines." }
      ],
      remedyTip: "Tip: Practice Prana Mudra (touching thumb with ring and pinky fingers) for 15 minutes daily to energize sluggish metabolism and sharpen eyesight naturally.",
      ctaTopic: "Mudra Coaching",
      btnBook: "Book Session for Mudra Healing",
      btnExplore: "Explore Other Modalities"
    },
    pendulum: {
      title: "Pendulum Dowsing and Hypnotherapy",
      tag: "Bio-Field Diagnostic & Clearing",
      intro: "Pendulum Dowsing is an intuitive and biophysical science of tapping into micro-muscular responses and auric resonance to identify hidden imbalances in your physical and living environments.",
      highlights: [
        { label: "Chakra Balance Assessment", desc: "Detects which chakras are sluggish, hyperactive, or blocked before physical symptoms manifest in bodily tissues." },
        { label: "Geopathic & Space Cleansing", desc: "Clearing negative environmental energy, heavy vibrations, and electromagnetic burdens from homes and offices." },
        { label: "Subconscious Clarity", desc: "Receiving clear intuitive guidance to resolve recurring dilemmas, emotional knots, and subconscious self-sabotage." },
        { label: "Medicine-Free Benefit", desc: "By identifying root emotional and environmental stressors early, preventative corrections keep the body free from illness." }
      ],
      remedyTip: "Tip: Pendulum assessment helps pinpoint exactly which complementary modality (Mudra, Color, or Reiki) your body needs most at this moment.",
      ctaTopic: "Pendulum Dowsing",
      btnBook: "Book Session for Pendulum Dowsing",
      btnExplore: "Explore Other Modalities"
    }
  },

  hi: {
    reiki: {
      title: "रेकी एवं स्वर विज्ञान ऊर्जा उपचार (Reiki + Swar Vigyan)",
      tag: "ग्रैंड मास्टर प्रमाणित उपचार पद्धति",
      intro: "रेकी स्पर्श एवं दूरस्थ (Distance) ऊर्जा उपचार की एक जापानी पद्धति है, जो सार्वभौमिक प्राण ऊर्जा को सीधे शरीर की सूक्ष्म ऊर्जा प्रणाली और चक्रों में प्रवाहित करती है।",
      highlights: [
        { label: "ग्रैंडमास्टर ऊर्जा प्रवाह", desc: "अंशु उच्च-तरंगीय ऊर्जा का संचार कर उन अवरोधों को समाप्त करती हैं जो शारीरिक रोगों के रूप में प्रकट होते हैं।" },
        { label: "सप्त चक्र संतुलन", desc: "सातों मुख्य चक्रों और आभामंडल की परतों को संतुलित कर शरीर की प्राकृतिक आत्म-चिकित्सा शक्ति को जगाना।" },
        { label: "दूरस्थ (Distance) एवं प्रत्यक्ष हीलिंग", desc: "ऊर्जा भौतिक दूरियों से परे काम करती है; देश-विदेश में स्थित लोग भी घर बैठे गहरा मानसिक व शारीरिक आराम पाते हैं।" },
        { label: "स्वर विज्ञान", desc: "श्वास की जागरूकता और नासिका प्रवाह के अभ्यास से सूक्ष्म ऊर्जा की लय को समझकर संतुलित किया जाता है।" },
        { label: "दवा-मुक्त लाभ", desc: "तंत्रिका तंत्र को शांत कर तनाव हार्मोन कोर्टिसोल को कम करता है, जिससे बिना नींद की गोलियों के गहरी प्राकृतिक नींद आती है।" }
      ],
      remedyTip: "सुझाव: रेकी सत्र के दौरान व्यक्ति अक्सर सुखद गर्माहट, हल्कापन और गहन ध्यान की शांति अनुभव करता है, क्योंकि कोशिकाओं से पुराना तनाव मुक्त होता है।",
      ctaTopic: "Reiki Energy Healing",
      btnBook: "रेकी सत्र हेतु बुक करें",
      btnExplore: "अन्य पद्धतियां देखें"
    },
    numerology: {
      title: "पवित्र एवं मोबाइल अंक ज्योतिष — जीवन ब्लूप्रिंट",
      tag: "अंक तरंग विज्ञान",
      intro: "संसार की प्रत्येक वस्तु एक निश्चित गणितीय तरंग पर स्पंदित होती है। अंक ज्योतिष आपकी जन्मतिथि और पूरे नाम में छिपे ईश्वरीय ब्लूप्रिंट को उजागर करता है।",
      highlights: [
        { label: "जीवन पथ एवं भाग्य ब्लूप्रिंट", desc: "अपने कर्म चक्र, उन्नति के शुभ समय और आत्मिक लक्ष्यों को समझकर सही निर्णय लें।" },
        { label: "नाम की ऊर्जा सुधार", desc: "नाम की वर्तनी (Spelling) को अनुकूल ग्रहीय अंकों के साथ संतुलित कर आंतरिक संघर्ष को दूर करना।" },
        { label: "स्वास्थ्य एवं अंग प्रवृत्तियां", desc: "प्रत्येक मूलांक विशिष्ट अंगों से जुड़ा है; रोग गंभीर होने से पूर्व ही असंतुलन की पहचान कर सुधार।" },
        { label: "मोबाइल अंक ज्योतिष", desc: "मोबाइल नंबर के कंपन और उसके संचार, कार्य एवं व्यक्तिगत ऊर्जा पर संभावित प्रभाव का विश्लेषण।" },
        { label: "दवा-मुक्त लाभ", desc: "जब आपका जीवन आपकी मूल आत्मा-तरंग के साथ संरेखित होता है, तो मानसिक तनाव और मनोदैहिक बीमारियां स्वतः समाप्त हो जाती हैं।" }
      ],
      remedyTip: "सुझाव: अपने व्यक्तिगत वर्ष (Personal Year) के कंपन को जानकर स्वास्थ्य सुधार, करियर परिवर्तन और संबंधों में शांति के लिए सबसे अनुकूल समय चुन सकते हैं।",
      ctaTopic: "Numerology Consultation",
      btnBook: "अंक ज्योतिष परामर्श बुक करें",
      btnExplore: "अन्य पद्धतियां देखें"
    },
    acupressure: {
      title: "एक्यूप्रेशर, बीज एवं कलर थेरेपी",
      tag: "मेरिडियन ऊर्जा एवं प्रकाश तरंगें",
      intro: "पारंपरिक प्राच्य चिकित्सा और सुजोक सिद्धांतों पर आधारित, यह दोहरी पद्धति दबाव और रंग तरंगों के माध्यम से ऊर्जा मेरिडियन को जागृत करती है।",
      highlights: [
        { label: "मेरिडियन बिंदुओं का शोधन", desc: "हाथों, पैरों और शरीर पर स्थित ऊर्जा बिंदुओं को सक्रिय कर रुकी हुई प्राण शक्ति को गतिशील करना।" },
        { label: "कलर थेरेपी (Chromotherapy)", desc: "विशिष्ट रंगों के प्रकाश और तरंगों से अंगों के तापमान, रक्त संचार और ग्रंथियों के स्राव को संतुलित करना।" },
        { label: "बीज एवं क्लस्टर प्रयोग", desc: "सत्रों के बीच चुने हुए बिंदुओं पर सौम्य और लगातार उत्तेजना के लिए प्राकृतिक बीज एवं क्लस्टर का प्रयोग।" },
        { label: "बिना दवा दर्द निवारण", desc: "माइग्रेन, सर्वाइकल, कमर दर्द, साइटिका, एसिडिटी, कब्ज और हार्मोनल समस्याओं में अत्यंत प्रभावशाली।" },
        { label: "दवा-मुक्त लाभ", desc: "दर्द निवारक गोलियों के बजाय, एक्यूप्रेशर शरीर के अपने प्राकृतिक एंडोर्फिन और रोग प्रतिरोधक तंत्र को उत्तेजित करता है।" }
      ],
      remedyTip: "सुझाव: अंगूठे और तर्जनी के बीच स्थित LI4 (हेगु) बिंदु पर हरा रंग लगाने या हल्का दबाव देने से सिरदर्द में कुछ ही मिनटों में राहत मिलती है।",
      ctaTopic: "Acupressure & Colour Therapy",
      btnBook: "एक्यूप्रेशर सत्र बुक करें",
      btnExplore: "अन्य पद्धतियां देखें"
    },
    auricular: {
      title: "ऑरिक्युलर थेरेपी (कान रिफ्लेक्सोलॉजी)",
      tag: "सूक्ष्म-प्रणाली संपूर्ण शरीर चिकित्सा",
      intro: "मानव कान पूरे शरीर का एक सूक्ष्म प्रतिरूप (होलोग्राम) है, जो गर्भस्थ शिशु के आकार का होता है और इसमें 200 से अधिक तंत्रिका बिंदु होते हैं।",
      highlights: [
        { label: "वेगस नर्व उत्तेजना", desc: "शरीर को तनाव की स्थिति ('लड़ो या भागो') से बाहर निकालकर गहन उपचारात्मक विश्राम में ले जाता है।" },
        { label: "लत एवं इच्छाओं पर नियंत्रण", desc: "धूम्रपान, अत्यधिक चीनी या भावनात्मक रूप से अधिक खाने की आदत को नियंत्रित करने में सिद्ध तकनीक।" },
        { label: "मांसपेशियों और जोड़ों में आराम", desc: "सर्वाइकल अकड़न, घुटनों के दर्द और जोड़ों की सूजन में बिना किसी इंजेक्शन के त्वरित आराम।" },
        { label: "दवा-मुक्त लाभ", desc: "कान पर लगाए जाने वाले छोटे प्राकृतिक बीज (Seeds) पूरे दिन सौम्य उपचार जारी रखते हैं।" }
      ],
      remedyTip: "सुझाव: कान के ऊपरी हिस्से पर 'शेन मेन' (Spirit Gate) बिंदु घबराहट, अत्यधिक चिंता और अनिद्रा को तुरंत शांत करने में चमत्कारी है।",
      ctaTopic: "Auricular Therapy",
      btnBook: "ऑरिक्युलर सत्र बुक करें",
      btnExplore: "अन्य पद्धतियां देखें"
    },
    mudra: {
      title: "मुद्रा हीलिंग (हस्त मुद्रा योग)",
      tag: "पंचतत्व प्राण विज्ञान",
      intro: "मुद्राएं उंगलियों के स्पर्श से बनने वाले सूक्ष्म जैव-विद्युत परिपथ हैं। प्रत्येक उंगली पंचतत्वों (अग्नि, वायु, आकाश, पृथ्वी, जल) में से एक का प्रतिनिधित्व करती है।",
      highlights: [
        { label: "पंचतत्वों का संतुलन", desc: "अंगूठा (अग्नि), तर्जनी (वायु), मध्यमा (आकाश), अनामिका (पृथ्वी), कनिष्ठिका (जल)। उंगलियों के संयोग से सीधे अंगों का उपचार।" },
        { label: "सरल एवं सुलभ", desc: "प्रतिदिन केवल 15 मिनट की मुद्राएं जिन्हें आप बैठते, टहलते या विश्राम करते हुए कभी भी कर सकते हैं।" },
        { label: "महत्वपूर्ण अंगों की मजबूती", desc: "जोड़ों के दर्द व गैस के लिए वायु मुद्रा; ऊर्जा व रोग प्रतिरोध के लिए प्राण मुद्रा; विषाक्तता दूर करने के लिए अपान मुद्रा।" },
        { label: "दवा-मुक्त लाभ", desc: "एंटासिड, नींद की गोलियों और दर्द निवारकों पर आपकी निर्भरता को समाप्त कर आपको आजीवन आत्मनिर्भर बनाता है।" }
      ],
      remedyTip: "सुझाव: प्राण मुद्रा (अंगूठे को अनामिका और कनिष्ठिका से स्पर्श करना) प्रतिदिन 15 मिनट करने से सुस्ती दूर होती है और आंखों की ज्योति तेज होती है।",
      ctaTopic: "Mudra Coaching",
      btnBook: "मुद्रा हीलिंग सत्र बुक करें",
      btnExplore: "अन्य पद्धतियां देखें"
    },
    pendulum: {
      title: "पेंडुलम डाउजिंग एवं हिप्नोथेरेपी",
      tag: "सूक्ष्म तरंग बायो-फील्ड विज्ञान",
      intro: "पेंडुलम डाउजिंग सूक्ष्म मांसपेशियों की प्रतिक्रिया और आभा-मंडल के स्पंदन से शारीरिक और परिवेशी असंतुलनों की सटीक पहचान करने का प्राचीन विज्ञान है।",
      highlights: [
        { label: "चक्र स्थिति का सटीक परीक्षण", desc: "रोग शारीरिक रूप में आने से पहले ही यह पता लगाना कि कौन सा चक्र सुप्त, अतिसक्रिय या अवरुद्ध है।" },
        { label: "स्थान एवं घर की ऊर्जा शुद्धि", desc: "घर या कार्यस्थल की नकारात्मक ऊर्जा, भारी स्पंदनों और विद्युत-चुंबकीय तनाव का निवारण।" },
        { label: "अवचेतन मन की स्पष्टता", desc: "व्यक्तिगत दुविधाओं, भावनात्मक गांठों और आत्म-संदेह से मुक्ति हेतु अंतर्ज्ञान मार्गदर्शन।" },
        { label: "दवा-मुक्त लाभ", desc: "भावनात्मक और पर्यावरणीय तनावों को आरंभ में ही सुधार कर शरीर को रोगों से मुक्त बनाए रखना।" }
      ],
      remedyTip: "सुझाव: पेंडुलम जांच से यह सटीक रूप से पता चलता है कि आपके शरीर को इस समय मुद्रा, रंग या रेकी में से किस उपचार की सर्वाधिक आवश्यकता है।",
      ctaTopic: "Pendulum Dowsing",
      btnBook: "पेंडुलम डाउजिंग सत्र बुक करें",
      btnExplore: "अन्य पद्धतियां देखें"
    }
  }
};
