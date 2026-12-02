export const languages = ["en", "ru"] as const;
export type Language = typeof languages[number];

export const languageNames: Record<Language, string> = {
  en: "English",
  ru: "Русский",
};

const translations = {
  en: {
    appTitle: "Alias game",
    secondsPerRound: "Seconds per round",
    start: "Start!",
    skip: "Skip",
    correct: "Correct",
    score: "Score:",
    playAgain: "Play again!",
    quit: "Quit",
    settings: "Settings",
    language: "Language & words",
    back: "Back",
    appVersion: "App version",
    sounds: "Sounds",
    on: "On",
    off: "Off",
    howToPlay: "How to play",
    rulesText:
      "Alias is a team game that develops language skills. Explain a word to your teammates using hints and associations, without saying the word itself",
    doesNotCount: "doesn’t count",
    gotIt: "Got it!",
  },
  ru: {
    appTitle: "Алиас",
    secondsPerRound: "Секунд на раунд",
    start: "Старт!",
    skip: "Пропуск",
    correct: "Верно",
    score: "Счёт:",
    playAgain: "Ещё раз!",
    quit: "Выход",
    settings: "Настройки",
    language: "Язык и слова",
    back: "Назад",
    appVersion: "Версия приложения",
    sounds: "Звуки",
    on: "Вкл",
    off: "Выкл",
    howToPlay: "Как играть",
    rulesText:
      "Алиас — командная игра для развития языковых навыков. Объясните слово своей команде с помощью подсказок и ассоциаций, не называя само слово",
    doesNotCount: "не считается",
    gotIt: "Понятно!",
  },
} as const;

export type RulesExample = {
  word: string;
  hint: string;
  // The part of the hint that repeats the word or its root, so it doesn't count
  saidWord?: string;
};

export const rulesExamples: Record<Language, RulesExample[]> = {
  en: [
    { word: "Doctor", hint: "treats people in a hospital" },
    { word: "Night", hint: "the opposite of day" },
    { word: "Teacher", hint: "someone who teaches", saidWord: "teach" },
  ],
  ru: [
    { word: "Врач", hint: "лечит людей в больнице" },
    { word: "Ночь", hint: "противоположность дня" },
    { word: "Учитель", hint: "тот, кто учит", saidWord: "учит" },
  ],
};

export type TranslationKey = keyof typeof translations["en"];

export function getTranslations(lang: Language) {
  return translations[lang];
}
