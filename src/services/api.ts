// Placeholder API functions for BharatLaw AI

export interface AnalysisResult {
  summary: string;
  explanation: string;
  actions: string[];
}

export interface TranslatedResult {
  summary: string;
  explanation: string;
  actions: string[];
  language: string;
}

const mockAnalysisResult: AnalysisResult = {
  summary: `This is a Rental Agreement between the Landlord (Mr. Rajesh Kumar) and Tenant (Ms. Priya Sharma) for a residential property located at Flat No. 301, Green Valley Apartments, Bangalore - 560001. The agreement is valid for 11 months starting from January 1, 2024, with a monthly rent of ₹25,000 and a security deposit of ₹75,000.`,
  explanation: `In simple terms, this document is a rental contract that says:

• You (the tenant) are renting an apartment from Mr. Rajesh Kumar
• The rent is ₹25,000 per month, due on the 5th of each month
• You paid ₹75,000 as security deposit (3 months' rent)
• The lease lasts 11 months and can be renewed with mutual agreement
• You can't sublet or make major changes without permission
• Either party can end the agreement with 2 months' written notice
• The landlord is responsible for major repairs; you handle minor maintenance
• Late rent payment may attract a penalty of ₹500 per day`,
  actions: [
    "Keep a signed copy of this agreement safely - it's your proof of tenancy",
    "Set up a reminder to pay rent by the 5th of each month to avoid penalties",
    "Take photos/videos of the property condition before moving in",
    "Note the agreement end date (November 30, 2024) for renewal discussions",
    "If you plan to leave, give written notice at least 2 months in advance",
    "Register this agreement with the local Sub-Registrar office for legal validity"
  ]
};

const translations: Record<string, { prefix: string; suffix: string }> = {
  Hindi: { prefix: "(हिंदी में अनुवादित)", suffix: "" },
  Telugu: { prefix: "(తెలుగులో అనువదించబడింది)", suffix: "" },
  Tamil: { prefix: "(தமிழில் மொழிபெயர்க்கப்பட்டது)", suffix: "" },
  Kannada: { prefix: "(ಕನ್ನಡದಲ್ಲಿ ಅನುವಾದಿಸಲಾಗಿದೆ)", suffix: "" },
  English: { prefix: "", suffix: "" }
};

export const simulateUpload = (file: File): Promise<AnalysisResult> => {
  return new Promise((resolve, reject) => {
    // Validate file type
    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'image/jpeg',
      'image/png'
    ];

    if (!validTypes.includes(file.type)) {
      setTimeout(() => {
        reject(new Error('Unsupported file type. Please upload PDF, DOC, DOCX, TXT, or image files.'));
      }, 500);
      return;
    }

    // Simulate processing delay (1.5-2.5 seconds)
    const delay = 1500 + Math.random() * 1000;
    
    setTimeout(() => {
      resolve(mockAnalysisResult);
    }, delay);
  });
};

export const simulateTranslate = (
  result: AnalysisResult,
  lang: string
): Promise<TranslatedResult> => {
  return new Promise((resolve) => {
    const delay = 800 + Math.random() * 400;
    
    setTimeout(() => {
      const translation = translations[lang] || translations.English;
      
      if (lang === 'English') {
        resolve({
          ...result,
          language: lang
        });
      } else {
        resolve({
          summary: `${translation.prefix} ${result.summary}`,
          explanation: `${translation.prefix}\n\n${result.explanation}`,
          actions: result.actions.map(action => `${translation.prefix} ${action}`),
          language: lang
        });
      }
    }, delay);
  });
};
