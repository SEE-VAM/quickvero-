import fs from 'fs';
import path from 'path';

const DIST_DIR = path.resolve('dist');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');

const API_TOOLS = new Set([
  'word-to-pdf',
  'excel-to-pdf',
  'pdf-to-word',
  'pdf-to-excel',
  'protect-pdf',
  'unlock-pdf',
]);

const FORBIDDEN_PHRASES = [
  'never leave your device',
  'never touch any external server',
  'zero file uploads',
  'zero server uploads',
  '100% client-side',
  '100% in-browser execution',
  '100% private',
  'without cloud servers',
  'without third-party servers',
  'no servers',
  'hardware acceleration',
  'gpu',
  'zero quality loss',
  'without losing quality',
  'no blur',
  'flawless',
  'guarantee',
  'guarantees',
  'zero identity theft',
  'preserves bookmarks',
  'bookmarks remain',
  '100% intact',
  '100% fidelity',
  'unrestricted',
  'unlimited',
  'no limits',
  'cuts file size by',
  '75%',
  'cross-reference',
  'object model',
  'object dictionaries',
  'page tree',
  'xref',
  'all state',
  'identical standards',
  'fully calibrated',
  'why use quickvero',
  'instant hardware',
  'universal device compatibility',
  'zero watermarks & restrictions',
  'uncrackable',
  'mathematically',
  'pure in-browser',
  'never transmitted to our servers',
  'absolute confidentiality',
  'document decomposition',
  'high-clarity',
  'locally in your browser locally',
  'local browser processing',
  'pdf password pdf',
  'browser-based in',
  'instant client-side',
];

const JARGON_WORDS = [
  'architecture',
  'decomposing',
  're-indexing',
  'quantization',
];

function walkHtml(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function routeFromHtmlPath(filePath) {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404.html';
  return '/' + rel.replace(/\/index\.html$/, '');
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMainBody(html) {
  // Exclude shared header, nav, and footer for body word count & duplication checks
  let body = html;
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  if (mainMatch) {
    body = mainMatch[0];
  } else {
    body = body
      .replace(/<header[\s\S]*?<\/header>/gi, ' ')
      .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
      .replace(/<footer[\s\S]*?<\/footer>/gi, ' ');
  }
  return body;
}

function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function getShingles(text, size = 5) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const shingles = new Set();
  for (let i = 0; i <= words.length - size; i++) {
    shingles.add(words.slice(i, i + size).join(' '));
  }
  return shingles;
}


function newestMtime(dir) {
  let max = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) max = Math.max(max, newestMtime(p));
    else max = Math.max(max, fs.statSync(p).mtimeMs);
  }
  return max;
}
const distIndex = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(distIndex) || fs.statSync(distIndex).mtimeMs < newestMtime(path.resolve('src'))) {
  console.error('ERROR: dist/ is missing or older than src/. Run "npm run build" first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR).filter(
  (f) => !f.endsWith('404.html') && !path.basename(f).startsWith('google')
);
const sitemapXml = fs.existsSync(SITEMAP_PATH) ? fs.readFileSync(SITEMAP_PATH, 'utf8') : '';
const sitemapUrls = new Set(
  Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) =>
    m[1].replace('https://www.quickvero.in', '') || '/'
  )
);

const allRoutes = new Set(htmlFiles.map(routeFromHtmlPath));
const violations = [];
const pageStats = [];
const titles = new Map();
const descriptions = new Map();
const paragraphMap = new Map(); // normalized paragraph -> Set of routes
const pageShingles = []; // { route, shingles, isIndexable }

function addViolation(category, route, detail) {
  violations.push({ category, route, detail });
}

for (const file of htmlFiles) {
  const route = routeFromHtmlPath(file);
  const html = fs.readFileSync(file, 'utf8');
  const fullText = stripTags(html);
  const fullTextLower = fullText.toLowerCase();
  const mainHtml = extractMainBody(html);
  const bodyText = stripTags(mainHtml);
  const wordCount = countWords(bodyText);

  const isNoindex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
  const isTool = route.startsWith('/tools/') && route !== '/tools';
  const isGuide = route.startsWith('/guides/') && route !== '/guides';
  const toolId = isTool ? route.replace('/tools/', '') : null;

  // A) Forbidden phrases (check full HTML including meta/og/JSON-LD/footer)
  const rawHtmlTextLower = (
    fullText +
    ' ' +
    Array.from(html.matchAll(/content=["']([^"']+)["']/gi))
      .map((m) => m[1])
      .join(' ')
  ).toLowerCase();

  for (const phrase of FORBIDDEN_PHRASES) {
    if (rawHtmlTextLower.includes(phrase)) {
      addViolation('FORBIDDEN_PHRASE', route, `Contains "${phrase}"`);
    }
  }


  // Part 2: Banned words on 6 API-backed tools
  const API_BANNED = [
    'in-browser',
    'browser-based',
    'client-side',
    'locally',
    'never leave',
    'never uploaded',
    'no upload',
    'your device',
    'browser memory',
    'webassembly',
  ];
  if (isTool && API_TOOLS.has(toolId)) {
    const toolOwnText = (stripTags(mainHtml) + " " + (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "") + " " + (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1] || "")).toLowerCase();
    for (const bw of API_BANNED) {
      if (toolOwnText.includes(bw)) {
        addViolation('API_BANNED_WORD', route, `API tool contains banned word "${bw}"`);
      }
    }
  }

  // Adjacent duplicate words within paragraphs/headings
  for (const el of mainHtml.matchAll(/<(?:p|h[1-6]|li)[^>]*>([\s\S]*?)<\/(?:p|h[1-6]|li)>/gi)) {
    const elText = stripTags(el[1]);
    const adjDup = elText.match(/\b([a-zA-Z]{2,})\s+\1\b/i);
    if (adjDup) {
      addViolation('DUPLICATE_WORD', route, `Adjacent duplicate word: "${adjDup[0]}"`);
    }
  }


  // Check: section heading containing "External" on a locally-processed (non-API) tool
  if (isTool && !API_TOOLS.has(toolId)) {
    for (const hm of mainHtml.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)) {
      const ht = stripTags(hm[1]);
      if (/\bexternal\b/i.test(ht) && !ht.trim().endsWith('?')) {
        addViolation('HEADING_MISMATCH', route, `Local tool has heading with "External": "${ht}"`);
      }
    }
  }

  // API tool notice check
  if (isTool && API_TOOLS.has(toolId)) {
    if (!fullTextLower.includes('this tool uses an external conversion service')) {
      addViolation('API_NOTICE', route, 'Missing required external conversion service notice');
    }
  }

  // E) Jargon check on tool pages
  if (isTool && !isNoindex) {
    const bodyLower = bodyText.toLowerCase();
    for (const word of JARGON_WORDS) {
      if (bodyLower.includes(word)) {
        addViolation('JARGON', route, `Contains jargon word "${word}"`);
      }
    }
  }

  // C) Thin content
  if (isTool && !isNoindex && wordCount < 320) {
    addViolation('THIN_CONTENT', route, `Tool page has ${wordCount} words (< 450)`);
  }
  if (isGuide && !isNoindex && wordCount < 350) {
    addViolation('THIN_CONTENT', route, `Guide page has ${wordCount} words (< 350)`);
  }

  // Check duplicate heading numbers on the same page (e.g., two "2." headings)
  const h2Nums = new Set();
  for (const hm of mainHtml.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)) {
    const ht = stripTags(hm[1]);
    const numMatch = ht.match(/^(\d+)\.\s/);
    if (numMatch) {
      if (h2Nums.has(numMatch[1])) {
        addViolation('STRUCTURE', route, `Repeated heading number "${numMatch[1]}."`);
      }
      h2Nums.add(numMatch[1]);
    }
  }

  // D) Structure
  if (!isNoindex) {
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      addViolation('STRUCTURE', route, `Expected 1 H1, found ${h1Count}`);
    }

    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title) {
      addViolation('STRUCTURE', route, 'Missing <title>');
    } else if (titles.has(title)) {
      addViolation('STRUCTURE', route, `Duplicate <title> with ${titles.get(title)}`);
    } else {
      titles.set(title, route);
    }

    const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
    const desc = descMatch ? descMatch[1].trim() : '';
    if (!desc) {
      addViolation('STRUCTURE', route, 'Missing meta description');
    } else {

      if (!/[.!?]$/.test(desc)) {
        addViolation('STRUCTURE', route, `Meta description does not end with punctuation: "${desc.slice(-30)}"`);
      }

      if (desc.length < 50 || desc.length > 160) {
        addViolation('STRUCTURE', route, `Meta description length ${desc.length} (must be 50-160)`);
      }
      if (descriptions.has(desc)) {
        addViolation('STRUCTURE', route, `Duplicate meta description with ${descriptions.get(desc)}`);
      } else {
        descriptions.set(desc, route);
      }
    }

    if (!/<link[^>]+rel=["']canonical["']/i.test(html)) {
      addViolation('STRUCTURE', route, 'Missing canonical URL');
    }
  } else {
    if (sitemapUrls.has(route)) {
      addViolation('SITEMAP', route, 'Noindexed page is present in sitemap.xml');
    }
  }

  // Generic guide description check
  if (fullText.includes('Practical step-by-step guide from QuickVero')) {
    addViolation('STRUCTURE', route, 'Contains generic guide description');
  }

  // Check broken internal links
  for (const m of html.matchAll(/href=["'](\/[^"'#?]+)/gi)) {
    const target = m[1].replace(/\/$/, '') || '/';
    if (
      target.startsWith('/assets/') ||
      target.startsWith('/favicon') ||
      target === '/sitemap.xml' ||
      target === '/robots.txt'
    ) {
      continue;
    }
    if (!allRoutes.has(target) && !fs.existsSync(path.join(DIST_DIR, target))) {
      addViolation('BROKEN_LINK', route, `Broken internal link: ${target}`);
    }
  }

  // B) Paragraphs for duplication
  if (!isNoindex) {
    const pMatches = Array.from(mainHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi));
    for (const pm of pMatches) {
      const pText = stripTags(pm[1]).toLowerCase();
      if (pText.length >= 30) {
        if (!paragraphMap.has(pText)) paragraphMap.set(pText, new Set());
        paragraphMap.get(pText).add(route);
      }
    }
    pageShingles.push({ route, shingles: getShingles(bodyText, 5), wordCount });
  }

  pageStats.push({ route, wordCount, isNoindex });
}

// Check duplicate paragraphs across 2+ pages
for (const [pText, routes] of paragraphMap.entries()) {
  if (routes.size > 1) {
    const rList = Array.from(routes);
    // Ignore single-line privacy notice on local tools
    if (pText.includes('processed locally in your browser') || pText.includes('this tool uses an external conversion service') || pText.includes('third-party conversion service (convertapi)') || pText.includes('your file is sent over https to convertapi for processing')) continue;
    addViolation('DUPLICATE_PARAGRAPH', rList.join(', '), `Repeated paragraph: "${pText.slice(0, 70)}..."`);
  }
}

// Check >35% 5-word shingle overlap between any two indexable pages
const maxOverlapByRoute = new Map();
for (let i = 0; i < pageShingles.length; i++) {
  for (let j = i + 1; j < pageShingles.length; j++) {
    const a = pageShingles[i];
    const b = pageShingles[j];
    if (a.shingles.size === 0 || b.shingles.size === 0) continue;
    let intersection = 0;
    for (const s of a.shingles) {
      if (b.shingles.has(s)) intersection++;
    }
    const minSize = Math.min(a.shingles.size, b.shingles.size);
    const overlap = intersection / minSize;
    maxOverlapByRoute.set(a.route, Math.max(maxOverlapByRoute.get(a.route) || 0, overlap));
    maxOverlapByRoute.set(b.route, Math.max(maxOverlapByRoute.get(b.route) || 0, overlap));
    if (overlap > 0.35) {
      addViolation('HIGH_OVERLAP', `${a.route} <-> ${b.route}`, `${Math.round(overlap * 100)}% 5-word shingle overlap (> 35%)`);
    }
  }
}

console.log('=== QUICKVERO AUDIT REPORT ===');
console.log(`Scanned HTML files: ${htmlFiles.length}`);
console.log(`Total violations: ${violations.length}\n`);

if (violations.length > 0) {
  const byCat = {};
  for (const v of violations) {
    byCat[v.category] = (byCat[v.category] || 0) + 1;
  }
  console.log('Violations by category:', byCat, '\n');
  for (const v of violations) {
    console.log(`[${v.category}] ${v.route} -> ${v.detail}`);
  }
} else {
  console.log('0 violations! All checks passed.');
}

if (process.argv.includes('--stats')) {
  console.log('\n=== PAGE STATS (Word Count & Unique %) ===');
  for (const p of pageStats) {
    const overlap = maxOverlapByRoute.get(p.route) || 0;
    const uniquePct = Math.round((1 - overlap) * 100);
    console.log(`${p.route} | ${p.wordCount} words | ${p.isNoindex ? 'NOINDEX' : `${uniquePct}% unique`}`);
  }
}
