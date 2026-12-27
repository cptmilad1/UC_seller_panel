"use client";
import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import en from "./locales/en.json";
import fa from "./locales/fa.json";
import ps from "./locales/ps.json";
if(!i18n.isInitialized){i18n.use(initReactI18next).init({resources:{en:{translation:en},fa:{translation:fa},ps:{translation:ps}},lng:"en",fallbackLng:"en",interpolation:{escapeValue:false},initImmediate:false});}
export default i18n;