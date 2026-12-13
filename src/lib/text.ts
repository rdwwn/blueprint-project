/**
 * The source records occasionally repeat a sentence — a scrape artefact that
 * makes every card read as a stutter ("6-week STEM program at MIT.. 6-week STEM
 * program at MIT."). Collapse the repeats and stray double periods at render
 * time, so the data keeps its provenance and the page keeps its voice.
 */
export function tidy(text: string | null | undefined): string {
  if (!text) return "";
  return text
    .replace(/\s+/g, " ")
    .replace(/\.{2,}/g, ".")
    .replace(/(\w)\.\s*(\w)/g, "$1. $2")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence, index, all) => {
      if (!sentence) return false;
      const key = sentence.toLowerCase().replace(/[^a-z0-9]/g, "");
      return all.findIndex((s) => s.toLowerCase().replace(/[^a-z0-9]/g, "") === key) === index;
    })
    .join(" ")
    .replace(/\s+([.,;:])/g, "$1")
    .trim();
}
