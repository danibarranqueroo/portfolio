/**
 * Render the two pieces of inline markup the CV and experience copy use:
 * `**bold**` and `[label](url)`. Nothing else.
 *
 * The text is escaped first and only then marked up, so the output is safe to
 * pass to set:html: the only tags that can appear are the <strong> and <a>
 * this function writes. Links must be https: or mailto:, so a stray
 * `javascript:` in content can never become a live href.
 *
 * Chromium's PDF output keeps <a href> as real link annotations, so the same
 * markup gives clickable PR links in the generated PDFs.
 */
const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const escapeHtml = (s: string): string => s.replace(/[&<>"']/g, (ch) => ESCAPES[ch] ?? ch);

export function inline(text: string): string {
  return escapeHtml(text)
    .replace(
      /\[([^\]]+)\]\(((?:https:\/\/|mailto:)[^)\s]+)\)/g,
      (_, label: string, href: string) => `<a href="${href}">${label}</a>`,
    )
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
