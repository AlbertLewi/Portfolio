// Small helpers for project write-ups (runs on every Markdown file):
//
// 1. <video src="/videos/demo.mp4"></video>
//    - "/..." paths get the site's base path added (e.g. /Portfolio/videos/demo.mp4)
//    - videos without a `controls` attribute autoplay, loop, and play muted inline
//      like a GIF. Add `controls` to get a normal player instead.
//
// 2. ![Alt text](image.png "Caption text")
//    An image on its own line with a "title" becomes a figure with a caption.

export default function rehypeMedia({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');

  const fixSrc = (node) => {
    const src = node.properties?.src;
    if (typeof src === 'string' && src.startsWith('/') && !src.startsWith(prefix + '/')) {
      node.properties.src = prefix + src;
    }
  };

  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      // HTML typed into Markdown arrives as a raw string
      if (child.type === 'raw' && /<(video|source)\b/i.test(child.value)) {
        child.value = child.value
          .replace(/(<(?:video|source)\b[^>]*\bsrc=")(\/[^"]*)"/gi, (m, pre, src) =>
            src.startsWith(prefix + '/') ? m : `${pre}${prefix}${src}"`,
          )
          .replace(/<video\b(?![^>]*\bcontrols\b)/gi, '<video autoplay loop muted playsinline');
        return child;
      }
      if (child.type === 'element') {
        if (child.tagName === 'video') {
          fixSrc(child);
          const p = child.properties;
          if (p.controls === undefined) {
            Object.assign(p, { autoPlay: true, loop: true, muted: true, playsInline: true });
          }
          (child.children || []).forEach((c) => c.tagName === 'source' && fixSrc(c));
        }
        // <p><img title="..."></p>  ->  <figure><img><figcaption>...</figcaption></figure>
        if (child.tagName === 'p') {
          const kids = child.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
          const img = kids.length === 1 && kids[0].tagName === 'img' ? kids[0] : null;
          if (img && img.properties.title) {
            const caption = String(img.properties.title);
            delete img.properties.title;
            return {
              type: 'element',
              tagName: 'figure',
              properties: {},
              children: [img, { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: caption }] }],
            };
          }
        }
        walk(child);
      }
      return child;
    });
  };

  return (tree) => walk(tree);
}
