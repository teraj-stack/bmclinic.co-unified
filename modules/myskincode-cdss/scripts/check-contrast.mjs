// Parse oklch tokens from styles.css and compute WCAG contrast
import fs from 'fs';

const css = fs.readFileSync('src/styles.css','utf8');
const root = css.split(':root')[1].split('}')[0];
const tokens = {};
for (const m of root.matchAll(/--([\w-]+):\s*oklch\(([^)]+)\)/g)) {
  const parts = m[2].trim().split(/[\s/]+/).map(s=>s.trim()).filter(Boolean);
  const [L,C,h, ...rest] = parts;
  let alpha = 1;
  if (m[2].includes('/')) {
    const a = m[2].split('/')[1].trim().replace('%','');
    alpha = Number(a)/100;
  }
  tokens[m[1]] = { L:+L, C:+C, h:+h, alpha };
}

// OKLCH -> linear sRGB (https://www.w3.org/TR/css-color-4/)
function oklchToRgb({L,C,h}){
  const hr = h*Math.PI/180;
  const a = C*Math.cos(hr), b = C*Math.sin(hr);
  const l_ = L + 0.3963377774*a + 0.2158037573*b;
  const m_ = L - 0.1055613458*a - 0.0638541728*b;
  const s_ = L - 0.0894841775*a - 1.2914855480*b;
  const l = l_**3, m = m_**3, s = s_**3;
  const r =  4.0767416621*l - 3.3077115913*m + 0.2309699292*s;
  const g = -1.2684380046*l + 2.6097574011*m - 0.3413193965*s;
  const bl= -0.0041960863*l - 0.7034186147*m + 1.7076147010*s;
  const toS = v => {
    v = Math.max(0,Math.min(1,v));
    return v <= 0.0031308 ? 12.92*v : 1.055*Math.pow(v,1/2.4) - 0.055;
  };
  return [toS(r),toS(g),toS(bl)];
}
function relLum([r,g,b]){
  const f = v => v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4);
  return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);
}
function blend(fg, bg, alpha){
  return fg.map((c,i)=> c*alpha + bg[i]*(1-alpha));
}
function ratio(fgTok, bgTok){
  const bg = oklchToRgb(tokens[bgTok]);
  let fg = oklchToRgb(tokens[fgTok]);
  if ((tokens[fgTok].alpha ?? 1) < 1) fg = blend(fg,bg,tokens[fgTok].alpha);
  const L1 = relLum(fg), L2 = relLum(bg);
  const [a,b] = L1>L2 ? [L1,L2] : [L2,L1];
  return (a+0.05)/(b+0.05);
}
function rate(r){
  if (r>=7) return 'AAA';
  if (r>=4.5) return 'AA';
  if (r>=3) return 'AA-large';
  return 'FAIL';
}
const pairs = [
  ['foreground','background','body text'],
  ['muted-foreground','background','muted text'],
  ['primary','background','primary as text/link'],
  ['primary-foreground','primary','button label'],
  ['accent-foreground','accent','accent label'],
  ['card-foreground','card','card text'],
  ['muted-foreground','card','muted on card'],
  ['primary','card','primary on card'],
  ['foreground','muted','text on muted'],
  ['foreground','secondary','text on secondary'],
  ['destructive-foreground','destructive','destructive label'],
];
console.log('Token              \tValue');
for (const t of Object.keys(tokens)) {
  const v = tokens[t]; console.log(t.padEnd(22), `L=${v.L} C=${v.C} h=${v.h}${v.alpha<1?` a=${v.alpha}`:''}`);
}
console.log('\nPair                                  Ratio   WCAG');
for (const [fg,bg,label] of pairs) {
  const r = ratio(fg,bg);
  console.log(`${(label+' ('+fg+' on '+bg+')').padEnd(54)} ${r.toFixed(2)}  ${rate(r)}`);
}
