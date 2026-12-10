import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    welcome: "Welcome",
    dashboardDescription:
      "Prepare for government exams and track your performance.",
    exams: "Exams",
    history: "History",
    logout: "Logout",
    user: "User"
  },

  gu: {
    welcome: "સ્વાગત છે",
    dashboardDescription:
      "સરકારી પરીક્ષાઓની તૈયારી કરો અને તમારી કામગીરીને ટ્રેક કરો.",
    exams: "પરીક્ષાઓ",
    history: "ઇતિહાસ",
    logout: "લૉગઆઉટ",
    user: "યુઝર"
  },

  hi: {
    welcome: "स्वागत है",
    dashboardDescription:
      "सरकारी परीक्षाओं की तैयारी करें और अपनी प्रदर्शन को ट्रैक करें.",
    exams: "परीक्षाएँ",
    history: "इतिहास",
    logout: "लॉगआउट",
    user: "यूज़र"
  }
};

export const LanguageProvider = ({ children }) => {
  const storedUser = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const [language, setLanguage] = useState(
    storedUser?.preferredLanguage || "en"
  );

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        t
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  return useContext(LanguageContext);
};