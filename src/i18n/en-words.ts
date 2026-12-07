// The cockpit's own English words that a French page quotes as they are on screen (its Load button, its Lanes, Now,
// Settings and Video views). A French page marks them lang="en", so a screen reader says them in English, as the
// reader will meet them in the cockpit. The site's French "lane" is a word of the French text, not marked.
const WORDS = /\b(Load|Lanes|Now|Settings|Video)\b/;

/** The text cut around those words: the odd items are the English words. */
export const splitEn = (text: string): string[] => text.split(new RegExp(WORDS.source, 'g'));

/** The same, on a string of HTML: the words of its text are wrapped, its tags and attributes left as they are. */
export const markEnHtml = (html: string): string =>
  html
    .split(/(<[^>]+>)/)
    .map((part) => (part.startsWith('<') ? part : part.replace(new RegExp(WORDS.source, 'g'), '<span lang="en">$1</span>')))
    .join('');
