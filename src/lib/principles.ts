// Gives each of the four principles in About me (src/content/pages/about.md) a diagram and a slider.
//
// It finds each principle by its heading text, then wraps the heading and the paragraph under it in
// <div class="principle">, with an empty diagram and a slider. The diagrams are drawn in the browser
// by src/scripts/principle-diagrams.js, and the slider is also the dividing line under each principle.
// The figure and slider stay hidden until that script has drawn the diagram.
//
// If you reword one of these headings in about.md, change it here too, or its diagram won't appear.

const PRINCIPLES: Record<string, { key: string; label: string }> = {
  'make complexity easy to see': {
    key: 'untangle',
    label: 'A tangled, blurred process diagram that becomes a tidy flow in three lanes',
  },
  'break it down, then deliver it bit by bit': {
    key: 'tree',
    label:
      'A scribbled circle that becomes a clean circle, branches into a tree of smaller circles, and is ticked off from the bottom up',
  },
  'agree priorities up front': {
    key: 'priorities',
    label:
      'A cluster of dots that spreads onto a two-axis grid, is numbered, then becomes a row of scored items in priority order',
  },
  'make clarity easy to see': {
    key: 'path',
    label:
      'A path hidden in fog that misses its target, which becomes a visible path with check-ins with people that hits it',
  },
};

const plain = (html: string) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&#x27;|&#39;|[‘’]/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function addPrinciples(html: string) {
  return html.replace(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>[\s\S]*?<\/p>/g, (block, heading: string) => {
    const title = plain(heading);
    const match = PRINCIPLES[title.toLowerCase()];
    if (!match) return block;
    return `<div class="principle">
<div class="principle-text">${block}</div>
<figure class="principle-figure" hidden><svg class="principle-svg" data-diagram="${match.key}" viewBox="0 0 480 260" role="img" aria-label="${attr(match.label)}"></svg></figure>
<div class="principle-track" hidden><input class="principle-slider" type="range" min="0" max="1000" value="0" aria-label="${attr(`Diagram for ${title}, from before to after`)}"><span class="principle-pulse" aria-hidden="true"></span></div>
</div>`;
  });
}
