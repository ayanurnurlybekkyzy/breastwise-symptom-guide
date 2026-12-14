export const en = {
  nav: {
    home: "Home",
    assessment: "Assessment",
    about: "About",
    education: "Education",
    menu: "Menu",
    language: "Language",
  },
  common: {
    startAssessment: "Start Assessment",
    learnMore: "About the project",
    disclaimerTitle: "Not a diagnostic tool",
    disclaimerBody:
      "BreastGuard AI does not diagnose cancer or any other disease and does not replace a qualified healthcare professional. It cannot confirm or rule out any condition. If you are worried about a change, see a doctor.",
    sources: "Sources",
    opensNew: "opens in a new tab",
    tagline: "Breast health guidance",
  },
  meta: {
    home: {
      title: "BreastGuard AI — AI-Powered Breast Health Guidance",
      description:
        "Describe breast-related symptoms, answer follow-up questions and receive a structured, sourced report. Not a diagnostic tool.",
    },
    assessment: {
      title: "AI Symptom Assessment — BreastGuard AI",
      description:
        "A chat-style breast symptom assessment that organises what you report and shows sourced next steps with an urgency level.",
    },
    about: {
      title: "About the Project — BreastGuard AI",
      description:
        "The mission, method, scientific foundation and safety limits of the BreastGuard AI breast health guidance platform.",
    },
    education: {
      title: "Breast Health Education — BreastGuard AI",
      description:
        "Common breast symptoms, benign and malignant conditions, risk factors, early detection and when to consult a doctor.",
    },
  },
  home: {
    eyebrow: "Early guidance platform",
    headline: "AI-Powered Breast Health Guidance.",
    lead: "BreastGuard AI helps you describe breast-related symptoms, asks relevant follow-up questions, organises what you report and points you to medically grounded next steps.",
    purposeTitle: "A clearer first step",
    purposeBody:
      "Noticing a change in your breast can be unsettling, and it is hard to know how to describe it or how soon to seek care. BreastGuard AI turns what you notice into a structured summary you can take to a doctor, with guidance that links back to published medical sources.",
    features: [
      {
        title: "Structured, not speculative",
        body: "Your answers are organised into a clear report. The platform never names a disease or estimates a probability.",
      },
      {
        title: "Grounded in published guidance",
        body: "Every recommendation is linked to the public medical source it comes from, so you and your doctor can check it.",
      },
      {
        title: "Private by design",
        body: "No accounts, no saved history, no cookies and no analytics. Each assessment disappears when you close the page.",
      },
    ],
    howTitle: "How it works",
    steps: [
      { title: "Describe", body: "Write what you have noticed in your own words. You can start typing straight away." },
      { title: "Answer", body: "Respond to a short set of follow-up questions, asked together rather than one at a time." },
      { title: "Review", body: "Receive a structured report: your symptoms, any signs that guidance treats as concerning, and an urgency level." },
      { title: "Act", body: "Use the report to speak with a qualified healthcare professional, who can examine you and arrange tests." },
    ],
    limitsTitle: "What this platform cannot do",
    limitsIntro: "Knowing the limits is part of using the tool safely.",
    limits: [
      "It cannot diagnose, confirm or rule out cancer or any other condition.",
      "It cannot examine you, view images or interpret test results.",
      "A routine result is not reassurance that nothing is wrong.",
      "Its urgency rules are a draft and still require review by qualified clinicians before real-world use.",
    ],
    ctaTitle: "Ready when you are",
    ctaBody: "The assessment takes a few minutes and nothing you enter is stored.",
  },
  assessment: {
    title: "AI Symptom Assessment",
    intro: "Describe what you have noticed, answer the follow-up questions and receive a structured report with sourced guidance.",
    statusLabel: "Guided mode",
    statusConnected: "AI assistant connected",
    statusNote:
      "The AI language model is not connected in this version. Your description is not interpreted by a model: the report is built from your answers to the structured questions, using rules drawn from published guidance.",
    session: "Session",
    newSession: "Start new assessment",
    privacy:
      "This site does not save anything you enter, and closing or refreshing the page erases it. Your description is sent to an AI model to be read, so please do not include your name or other identifying details.",
    assistant: "BreastGuard",
    you: "You",
    welcome: "Hello. Please describe, in your own words, the breast-related change or symptom you have noticed.",
    inputLabel: "Your message",
    inputPlaceholder: "Describe what you have noticed…",
    send: "Send",
    followUpIntro: "Thank you. To organise this information, please answer the following questions together.",
    answersSent: "Answers submitted.",
    aiReading:
      "Reading your description…",
    aiPrefilled:
      "The AI assistant read your description and pre-selected the symptoms it found in it. It can make mistakes: please check every answer and correct anything that is wrong.",
    aiNothing:
      "The AI assistant did not find any of the listed symptoms in your description. Please select the ones that apply yourself.",
    aiFailed:
      "The AI assistant could not read your description this time. Please answer the questions yourself; the report does not depend on it.",
    finished: "This assessment is complete. Start a new one to begin again with a clean session.",
    form: {
      age: "Your age group",
      ageOptions: { under30: "Under 30", "30to49": "30–49", "50plus": "50 or over" },
      symptoms: "Which of these have you noticed? Select all that apply.",
      noneHint: "Leave all unselected if none apply.",
      symptomOptions: {
        breastLump: "A lump or swelling in the breast or chest",
        armpitLump: "A lump or swelling in the armpit",
        skinChange: "A change in the skin of the breast (dimpling, orange-peel texture or colour change)",
        nippleDischarge: "Nipple discharge",
        nippleChange: "A change in the nipple (turning inwards, a rash or another change)",
        sizeShapeChange: "A change in the size or shape of a breast",
        pain: "Pain in the breast or armpit",
        hotSwollen: "An area of the breast that is swollen, hot or painful to touch",
      },
      side: "Is the change on one side or both?",
      sideOptions: { one: "One side", both: "Both sides", unsure: "Not sure" },
      duration: "How long has it been present?",
      durationOptions: { days: "Less than a week", weeks: "1–4 weeks", months: "More than a month" },
      fever: "Do you have a high temperature, or feel hot and shivery?",
      pregnant: "Are you pregnant or breastfeeding?",
      family: "Has a close relative had breast or ovarian cancer?",
      yes: "Yes",
      no: "No",
      unsure: "Not sure",
      submit: "Generate report",
      required: "Please answer every question to continue.",
    },
    report: {
      title: "Assessment report",
      notDiagnosis:
        "This report organises what you reported. It is not a diagnosis and cannot confirm or rule out cancer or any other condition.",
      summaryTitle: "Summary of reported symptoms",
      yourWords: "In your own words",
      reportedSymptoms: "Reported symptoms",
      noneReported: "None of the listed symptoms were selected.",
      details: "Details",
      signsTitle: "Potentially concerning signs identified",
      noSigns:
        "Nothing you reported matched the patterns in the referenced guidance. This is not reassurance that nothing is wrong: the checklist is limited and cannot examine you. If the change persists, is new for you or worries you, see a doctor.",
      nextTitle: "Recommended next steps",
      urgencyLabel: "Urgency level",
      levels: {
        routine: {
          name: "Routine",
          summary: "Raise this with a doctor at a regular appointment, and sooner if anything changes.",
        },
        prompt: {
          name: "Prompt",
          summary: "Arrange an appointment with a doctor soon. Do not wait to see whether it goes away.",
        },
        urgent: {
          name: "Urgent",
          summary: "Contact a doctor or clinic as soon as possible and explain what you have noticed.",
        },
      },
      steps: {
        routine: [
          "Mention what you noticed at your next regular appointment with a doctor.",
          "See a doctor sooner if the change does not improve, is new or different for you, or you are worried about it.",
          "Keep getting to know what is normal for you, and seek care if you notice a lump, skin change or nipple change.",
        ],
        prompt: [
          "Book an appointment with a doctor and describe the change. Published guidance advises having it checked.",
          "Bring this report to help explain what you noticed and for how long.",
          "If new symptoms appear or you develop a high temperature, seek care sooner.",
        ],
        urgent: [
          "Contact a doctor or clinic as soon as possible and say clearly what you have noticed.",
          "Bring this report. A doctor may refer you for an examination, imaging or other tests.",
          "If you feel very unwell or your symptoms are getting worse quickly, seek emergency care.",
        ],
      },
      sourcesTitle: "Medical sources supporting the recommendations",
      reviewNote:
        "The urgency rules are a draft mapping of published guidance. They have not yet been clinically reviewed and must be reviewed by qualified clinicians before any real-world use.",
    },
    rules: {
      lumpAge30:
        "A breast lump at age 30 or over. NICE guidance recommends an urgent referral (suspected cancer pathway) to assess an unexplained breast lump at this age, with or without pain. This is a threshold for assessment, not a diagnosis.",
      nippleAge50:
        "A nipple change or discharge at age 50 or over that is not clearly on both sides. NICE guidance recommends an urgent referral to assess discharge, retraction or other changes of concern in one nipple at this age.",
      painFever:
        "Breast pain together with a high temperature, or feeling hot and shivery. The NHS advises asking for an urgent appointment in this situation.",
      skinChange:
        "A change in the skin of the breast. NICE guidance asks clinicians to consider an urgent referral for skin changes, and the NHS advises seeing a doctor.",
      armpitLump:
        "A lump or swelling in the armpit. The NHS advises seeing a doctor, and NICE guidance asks clinicians to consider an urgent referral from age 30.",
      lumpUnder30:
        "A breast lump under age 30. The NHS advises always having a breast lump checked, and NICE guidance asks clinicians to consider a referral.",
      breastOrNippleChange:
        "A change in the nipple, nipple discharge or a change in breast size or shape. The NHS advises seeing a doctor about breast or nipple changes that are not normal for you.",
      painFamilyHistory:
        "Breast or armpit pain together with a family history of breast or ovarian cancer. The NHS advises seeing a doctor in this situation.",
      swelling:
        "An area of the breast that is swollen, hot or painful to touch. The NHS advises asking for an urgent appointment if any part of the breast is hot, swollen or has changed colour.",
    },
  },
  about: {
    title: "About the Project",
    intro: "BreastGuard AI is a breast health symptom assessment and early guidance platform, designed around safety first.",
    mission: {
      title: "Project mission",
      body: [
        "Many people delay seeking care for a breast change because they are unsure whether it matters or how to explain it. Our mission is to shorten that hesitation by helping people describe what they notice clearly and understand how soon published guidance suggests seeing a doctor.",
        "The platform supports the conversation with a healthcare professional. It never replaces it.",
      ],
    },
    how: {
      title: "How the platform works",
      steps: [
        { title: "Free-text description", body: "You describe the change in your own words. An AI model reads the text to pre-select the symptoms it mentions, and the text is shown back to you in the report." },
        { title: "Structured follow-up", body: "A fixed set of relevant questions is asked together to capture age group, symptoms, side, duration and context." },
        { title: "Rule-based urgency", body: "A separate, transparent rule set compares your answers with published guidance and assigns one of three levels: routine, prompt or urgent." },
        { title: "Sourced report", body: "The report lists your symptoms, the signs identified, next steps and the sources behind each recommendation." },
      ],
      aiNote:
        "An AI language model reads your free-text description through a secure server-side connection and pre-selects the listed symptoms it mentions, for you to confirm or correct. It does not diagnose, advise or assign urgency: urgency levels come only from the separate rule set, never from the model.",
    },
    science: {
      title: "Scientific foundation",
      body: "The platform relies only on publicly available guidance from recognised health bodies. It does not create its own clinical criteria.",
      points: [
        "Referral thresholds come from the NICE guideline on suspected cancer recognition and referral (NG12).",
        "Advice on when to see a doctor comes from NHS patient information on breast symptoms, lumps and breast pain.",
        "Educational content draws on the World Health Organization, the American Cancer Society and the US National Cancer Institute.",
        "Guidance differs between countries. The rule set must be adapted and clinically reviewed for the health system where it is used.",
      ],
    },
    safety: {
      title: "Limitations and safety",
      items: [
        "The platform is not a diagnostic tool and does not replace a qualified healthcare professional.",
        "It never confirms or excludes cancer and never gives a probability of disease.",
        "It does not offer reassurance. A routine level means only that no listed pattern was matched.",
        "Urgency rules are kept separate from the language model and require clinical review before real-world use.",
        "It cannot examine you. Only a clinical examination, imaging and, where needed, a biopsy can establish a diagnosis.",
      ],
    },
    privacy: {
      title: "Privacy",
      body: "There are no user accounts and no consultation history. The platform uses no cookies, browser storage or analytics. Each assessment exists only in the open page and is erased when you start a new one, refresh or close it. Your description is sent once to the AI model to be read; this site does not store it.",
    },
  },
  education: {
    title: "Breast Health Education",
    intro: "Clear, sourced information to help you understand breast changes and when to seek care. This content is general education, not personal medical advice.",
    contents: "On this page",
    symptoms: {
      title: "Common breast symptoms and changes",
      intro: "Breasts change with age, the menstrual cycle, pregnancy and breastfeeding. Knowing what is normal for you makes new changes easier to notice.",
      items: [
        { title: "Lump or swelling", body: "A lump or swelling in the breast, chest or armpit. Most breast lumps are harmless, but every lump should be checked by a doctor." },
        { title: "Skin changes", body: "Dimpling that may look like orange peel, or a change in skin colour on the breast." },
        { title: "Nipple changes", body: "A nipple that turns inwards, a rash on the nipple that may look like eczema, or discharge when you are not pregnant or breastfeeding." },
        { title: "Size or shape", body: "A change in the size or shape of one or both breasts." },
        { title: "Pain", body: "Breast pain is common and often linked to periods. Breast pain by itself is not usually a symptom of breast cancer." },
      ],
    },
    conditions: {
      title: "Benign and malignant conditions",
      intro: "Symptoms alone cannot show whether a condition is benign or malignant. Only examination, imaging and sometimes a biopsy can tell them apart.",
      benignTitle: "Benign (non-cancerous)",
      benign: [
        { name: "Fibroadenoma", body: "A non-cancerous growth of breast tissue that often feels smooth and mobile." },
        { name: "Breast cyst", body: "A build-up of fluid within the breast." },
        { name: "Mastitis", body: "A swollen, hot and painful breast, most common during breastfeeding." },
        { name: "Breast abscess", body: "A painful collection of pus that can follow an infection and needs medical treatment." },
      ],
      malignantTitle: "Malignant (cancerous)",
      malignant: [
        { name: "Ductal carcinoma in situ", body: "Abnormal cells confined to the milk ducts that have not spread into surrounding tissue." },
        { name: "Invasive ductal carcinoma", body: "The most common type of breast cancer. It begins in a duct and grows into nearby breast tissue." },
        { name: "Invasive lobular carcinoma", body: "Cancer that begins in the milk-producing lobules and grows into nearby tissue." },
        { name: "Inflammatory breast cancer", body: "A rare type in which the breast becomes swollen and its skin changes colour, often without a distinct lump." },
      ],
      note: "A benign-sounding description is never a reason to skip a check-up.",
    },
    risk: {
      title: "Risk factors",
      intro: "The World Health Organization lists the following factors as increasing the risk of breast cancer:",
      items: [
        "Being female and increasing age",
        "Family history of breast cancer",
        "Inherited mutations in genes such as BRCA1, BRCA2 and PALB2",
        "Obesity",
        "Harmful use of alcohol",
        "Tobacco use",
        "Past exposure to radiation",
        "Reproductive history, such as the age periods began and age at first pregnancy",
        "Hormone therapy after menopause",
      ],
      note: "According to the WHO, approximately 80% of breast cancers occur in women with no specific risk factors other than sex and age. The absence of risk factors does not mean the absence of risk.",
    },
    detection: {
      title: "Early detection methods",
      intro: "When breast cancer is found early, it is generally easier to treat.",
      items: [
        { title: "Breast awareness", body: "Check your breasts regularly so you know what is normal for you and can notice changes in size, look or feel." },
        { title: "Clinical breast examination", body: "A doctor or nurse looks at and examines the breasts and armpits." },
        { title: "Mammography", body: "A breast X-ray used for screening and for assessing symptoms. Screening ages and intervals differ between countries, so follow your national programme." },
        { title: "Ultrasound and MRI", body: "Additional imaging that a clinician may request depending on age, findings and risk." },
        { title: "Biopsy", body: "A small sample of tissue is taken and examined. This is how a diagnosis is confirmed." },
      ],
    },
    consult: {
      title: "When to consult a doctor",
      intro: "The NHS advises seeing a doctor if:",
      items: [
        "You have a lump or swelling in your breast, chest or armpit",
        "You have any changes in your breasts or nipples that are not normal for you",
        "You have pain in your breast or armpit and a family history of breast or ovarian cancer",
        "You have breast pain that is not improving, or is new or different for you",
      ],
      urgentTitle: "Seek urgent care",
      urgent: "Ask for an urgent appointment if you have breast pain together with a very high temperature, you feel hot, cold or shivery, or any part of your breast is hot, swollen or has changed colour.",
    },
    myths: {
      title: "Myth vs Fact",
      mythLabel: "Myth",
      factLabel: "Fact",
      items: [
        { myth: "A breast lump always means cancer.", fact: "Most breast lumps are harmless. Because some can be serious, every lump should still be checked by a doctor." },
        { myth: "If it does not hurt, it cannot be serious.", fact: "Symptoms of breast cancer can occur without any pain, and breast pain by itself is not usually a symptom of it." },
        { myth: "Only women with a family history get breast cancer.", fact: "According to the WHO, approximately 80% of breast cancers occur in women with no specific risk factors other than sex and age." },
        { myth: "Men do not get breast cancer.", fact: "Roughly 0.5–1% of breast cancers occur in men." },
        { myth: "A normal screening result means new symptoms can wait.", fact: "Screening does not find every cancer. A new change should be checked even after a recent normal result." },
        { myth: "An app or AI can tell me whether I have cancer.", fact: "No app can. A diagnosis requires examination, imaging and often a biopsy by healthcare professionals." },
      ],
    },
    sourcesTitle: "Sources for this page",
  },
  footer: {
    note: "For education and early guidance only.",
    rights: "A research and education project.",
  },
};

export type Dictionary = typeof en;
