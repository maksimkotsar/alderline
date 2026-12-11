export const isRussian = document.documentElement.lang === "ru";

export function localize(english, russian) {
  return isRussian ? russian : english;
}
