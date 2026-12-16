// 🔒 The website's Admin page loads the question-engine source files (admin-app/figureGen.js, schGen.js …).
// On the website they were plain and anyone could download them (owner 2026-12-04: nobody should take the
// engine). At the website build (Vercel) each file is replaced by a locked copy that opens itself in the browser
// and runs exactly as before (same order, same globals). The repo and the Admin APK keep the plain files.
// The key is in the page, so this stops copying / reading the files, not a determined reverse-engineer.
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash, randomBytes } from 'node:crypto';

export const ENGINE_FILES = ['figureGen.js', 'schGen.js', 'schLang.js', 'sch7.js', 'sch7Mr.js', 'sch7En.js', 'schFig.js', 'schStock.js', 'kindNamesEn.js', 'engineApi.js', 'kindTeach.js', 'teach4.js', 'teach4b.js', 'teach4l.js', 'teach7m.js', 'teach7b.js', 'teach7l.js'];

// a keystream from a seed (xorshift32), the same in the browser stub below
function stream(seed, n) {
  let x = seed >>> 0 || 1; const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; out[i] = x & 255; }
  return out;
}
export function lockSource(code, name) {
  const seed = createHash('sha256').update(randomBytes(16)).update(name).digest().readUInt32LE(0);
  const bytes = Buffer.from(code, 'utf8'), ks = stream(seed, bytes.length);
  for (let i = 0; i < bytes.length; i++) bytes[i] ^= ks[i];
  // the stub: decode → put the code in an inline <script> (runs at once, in order, top-level names stay global)
  return `/* 🔒 NKs EduOrbit */(function(){var s=${seed},d=atob(${JSON.stringify(bytes.toString('base64'))}),n=d.length,b=new Uint8Array(n),x=s>>>0||1;` +
    `for(var i=0;i<n;i++){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;b[i]=d.charCodeAt(i)^(x&255);}` +
    `var t=document.createElement('script');t.text=new TextDecoder().decode(b);document.head.appendChild(t);t.remove();})();\n`;
}
export async function lockAdminEngine(root) {
  let n = 0;
  for (const f of ENGINE_FILES) {
    const p = join(root, 'admin-app', f);
    let code; try { code = await readFile(p, 'utf8'); } catch { continue; }
    if (code.startsWith('/* 🔒 NKs EduOrbit */')) continue;
    await writeFile(p, lockSource(code, f)); n++;
  }
  return n;
}
