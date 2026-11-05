// Build-time removal of CSS comments from the stylesheet modules (2026-11-05,
// ported from upstream v3.2.3 scripts/lib/strip-css-comments.mjs).
//
// The styles/*.css.ts modules are template-literal CSS whose comments are the
// design record (owner decisions, measurements, host archaeology). They are a
// large share of the injected stylesheet and ship verbatim inside
// client/client.js, then get parsed by the browser on every page load.
// Sources keep every comment; only the emitted bundle drops them.
//
// The scanner is string/url-aware (2026-11-05 local hardening): "/*" inside a
// quoted string or an unquoted url() is content, not a comment. The regex
// reference in test/strip-css-comments.test.js independently pins the rule
// list, so a future CSS shape that needs a different scanner fails loudly.

const isQuote = (ch) => ch === '"' || ch === "'"

/** Return the index just past the quoted string starting at `start`. */
function scanQuoted(source, start) {
  const quote = source[start]
  let i = start + 1
  while (i < source.length) {
    if (source[i] === '\\') {
      i += 2
      continue
    }
    if (source[i] === quote) return i + 1
    i += 1
  }
  return source.length
}

/** Return the index just past url(...) starting at `start` (after "url("). */
function scanUrl(source, start) {
  let depth = 1
  let i = start
  while (i < source.length) {
    const ch = source[i]
    if (ch === '\\') {
      i += 2
      continue
    }
    if (isQuote(ch)) {
      i = scanQuoted(source, i)
      continue
    }
    if (ch === '(') {
      depth += 1
      i += 1
      continue
    }
    if (ch === ')') {
      depth -= 1
      i += 1
      if (depth === 0) return i
      continue
    }
    i += 1
  }
  return source.length
}

/** Remove every CSS block comment and collapse the blank runs they leave. */
export function stripCssComments(css) {
  let out = ''
  let i = 0
  while (i < css.length) {
    const ch = css[i]
    if (ch === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2)
      if (end === -1) {
        out += css.slice(i)
        break
      }
      i = end + 2
      continue
    }
    if (isQuote(ch)) {
      const end = scanQuoted(css, i)
      out += css.slice(i, end)
      i = end
      continue
    }
    if ((ch === 'u' || ch === 'U') && css.slice(i, i + 4).toLowerCase() === 'url(') {
      const end = scanUrl(css, i + 4)
      out += css.slice(i, end)
      i = end
      continue
    }
    out += ch
    i += 1
  }
  return out.replace(/[ \t]+$/gm, '').replace(/\n{2,}/g, '\n')
}

/** Strip the CSS inside `export const <NAME>_CSS = \`...\`` declarations. */
export function stripEmittedCssModule(source) {
  return source.replace(
    /(export const [A-Z_]+_CSS = `)([\s\S]*?)(`;)/g,
    (_, open, css, close) => {
      if (css.includes('${')) {
        throw new Error('styles module uses interpolation; refusing to strip')
      }
      return open + stripCssComments(css) + close
    },
  )
}

/**
 * Strip CSS comments from CSS-looking template literals in an esbuild bundle.
 *
 * esbuild minify renames constants (`var _n=\`...\``), so matching *_CSS names is
 * not possible. Identify by content instead: no interpolation, contains an
 * at-rule family marker, and starts with a selector or CSS comment. Everything
 * else (JS/文案/HTML fragments) is returned verbatim. Template strings with
 * interpolation are skipped whole.
 */
export function stripCssCommentsInBundle(text) {
  return text.replace(/`((?:[^`\\]|\\.)*)`/gs, (whole, css) => {
    if (css.includes('${')) return whole
    if (!/@media|@font-face|@keyframes|@container/.test(css)) return whole
    if (!/^[ \t\n]*(?:[.[#[:@*]|\/\*)/.test(css)) return whole
    return `\`${stripCssComments(css)}\``
  })
}
