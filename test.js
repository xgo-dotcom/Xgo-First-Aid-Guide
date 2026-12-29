"use strict";
/* Xgo First Aid Guide — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files */
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 9, "exactly 9 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
ok(icon.length > 0, "icon bytes present");
const lic = fs.readFileSync(path.join(dir,"LICENSE"),"utf8");
ok(lic.includes("All Rights Reserved"), "license ARR");
ok(lic.includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@mrj101-dotcom"), "codeowners");
const contrib = fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(contrib.toLowerCase().includes("ask first"), "contributing ask first");
ok(contrib.includes("Xgo First Aid Guide"), "contributing named for this app");
ok(contrib.includes("NOT medical advice"), "contributing safety honesty");
ok(contrib.includes("call 000"), "contributing 000 banner rule");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo First", "title name"); has("Aid Guide", "title name 2");
has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has("wmFloat", "watermark float animation");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
ok((html.match(/data:image\/webp;base64,/g) || []).length >= 2, "icon embedded base64 x2 (favicon+watermark)");
has('rel="icon"', "favicon");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How First Aid Guide works diagram"', "diagram aria");
["Danger &amp; response","Call 000","Learn the topics","Check your kit"].forEach(s => has(s, "diagram step " + s));
ok((html.match(/<svg /g) || []).length >= 2, ">=2 svg diagrams (picture guide + DRSABCD)");
ok((html.match(/›<\/text>/g) || []).length >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a substitute for certified first aid training", "diagram caption honest");

/* pages + rail */
const PAGES = ["guide","cpr","bleeding","burns","bites","choking","heat","kit","quiz","links","help"];
PAGES.forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["cpr","bleeding","burns","bites","choking","heat","kit","quiz","links","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok((html.match(/data-goto=/g) || []).length >= 14, ">=14 goto buttons");

/* emergency banner on Guide + every topic (in fact every page) */
const BANNER = "In an emergency call 000 (Australia)";
ok((html.match(new RegExp(BANNER.replace(/[()]/g, "\\$&"), "g")) || []).length >= 11, "emergency banner >=11 times");
PAGES.forEach(p => {
  const start = html.indexOf('id="page-' + p + '"');
  const rest = html.slice(start);
  const end = rest.indexOf("</section>");
  ok(rest.slice(0, end).includes(BANNER), "emergency banner on page " + p);
});
has("class=\"emergency\"", "emergency banner class");
has("Ask for Ambulance", "banner ask for ambulance");

/* DRSABCD */
has("DRSABCD", "DRSABCD named");
has('aria-label="DRSABCD action plan diagram"', "DRSABCD diagram aria");
has("DRSABCD labelled diagram", "DRSABCD diagram heading");
["Danger","Response","Send for help","Airway","Breathing","CPR","Defibrillation"]
  .forEach(s => has(s, "DRSABCD step " + s));
["Check for danger","squeeze their shoulders","Call 000 (Australia) yourself",
 "tilt the head back","Look, listen and feel","recovery position",
 "follow the voice prompts","of DRSABCD","showDrs","drsGrid","drsDetail"]
 .forEach(s => has(s, "DRSABCD detail: " + s.slice(0, 40)));
const drsBlock = html.match(/const DRS=\[([\s\S]*?)\];/)[1];
ok((drsBlock.match(/letter:/g) || []).length === 7, "7 DRSABCD steps in data");

/* CPR & AED */
["30 compressions : 2 breaths","100–120","centre of the chest","Push hard and fast",
 "hands-only","unable or unwilling","AED","voice prompts","nobody is touching",
 "do a certified course","general overview","Swap with another person","every 2 minutes",
 "does not train or certify you"].forEach(s => has(s, "cpr: " + s.slice(0, 40)));

/* bleeding */
["direct pressure","Elevate","do not remove it","Embedded","Tourniquet",
 "life-threatening limb bleeding","trained","000 advice","add more padding",
 "disposable gloves","tetanus"].forEach(s => has(s, "bleeding: " + s));

/* burns */
["cool running water for 20 minutes","20 minutes","Cover loosely","No ice",
 "No butter","do not peel off","blisters","electrical or chemical",
 "13 11 26","larger than the person's palm"].forEach(s => has(s, "burns: " + s));

/* bites & stings */
["pressure immobilisation bandage","Splint","Do not wash","do not suck","do not cut",
 "funnel-web","redback","box jellyfish","vinegar","Bluebottle","seawater","hot water",
 "scrape the sting","anaphylaxis","EpiPen","adrenaline auto-injector","outer thigh",
 "Do not try to catch","action plan"].forEach(s => has(s, "bites: " + s));

/* choking */
["Encourage coughing","back blows","chest thrusts","ineffective","babies",
 "button batter","fingers in their mouth"].forEach(s => has(s, "choking: " + s));

/* heat & cold */
["Heatstroke","cool rapidly","Heat exhaustion","Hypothermia","warm gradually",
 "parked car","Frostbite","cold-water immersion"].forEach(s => has(s, "heat: " + s));

/* kit checklist */
const kitBlock = html.match(/const KIT=\[([\s\S]*?)\];/)[1];
ok((kitBlock.match(/\{name:/g) || []).length === 20, "20 kit items");
["Adhesive dressings","Sterile gauze","Conforming bandages","Triangular bandage",
 "Antiseptic wipes","Saline","Tweezers","Disposable gloves","CPR face shield",
 "Instant cold pack","Emergency (space) blanket","Torch","Personal medications",
 "Adrenaline auto-injector (if prescribed)"].forEach(s => has(s, "kit item " + s));
["kitList","kitCount","kitPct","kitBar","kitExport","kitCopy","kitAll","kitClear","kitMsg"]
 .forEach(id => { has('id="' + id + '"', "kit control #" + id);
   ok(html.includes('$("#' + id + '")'), "js uses #" + id); });
has("localStorage", "kit saved locally");
has("xgo-first-aid-guide-kit", "kit storage key");
has("xgo-first-aid-guide-kit.txt", "export filename");
has("createObjectURL", "export download");
has("navigator.clipboard", "copy buttons");
has("check expiry", "kit expiry reminder (lowercase in item notes)");
has("Check expiry dates", "kit expiry reminder heading");
has("renderKit", "kit render fn"); has("kitText", "kit text fn");
has("esc(", "html escaping used");

/* quiz data */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\];/)[1];
ok((quizBlock.match(/\{q:/g) || []).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g) || []).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/c:(\d)/g)].forEach((m,i) => ok(+m[1] >= 0 && +m[1] <= 2, "quiz answer index valid q" + (i+1)));
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");
has("not</b> a first aid certificate", "quiz not a certificate");

/* interactive wiring */
["drsGrid","drsDetail","quizBox","linkList","linkDetail"]
 .forEach(id => { has('id="' + id + '"', "control #" + id);
   ok(html.includes('$("#' + id + '")') || html.includes("#" + id), "js uses #" + id); });
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 12, ">=12 listener sites, loop-wired to every button");
has("showLink", "link fn"); has("answerQuiz", "quiz answer fn");

/* links: official allowlist only */
const urls = [...html.matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const allowed = ["https://www.stjohn.org.au/","https://www.redcross.org.au/",
 "https://www.healthdirect.gov.au/","https://www.triplezero.gov.au/"];
const paymentLinkRe = /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"\'<]+$/;
urls.forEach(u => ok(allowed.includes(u) || paymentLinkRe.test(u), "only allowed url (official or Stripe/PayPal subscription): " + u));
ok(urls.filter(u => !paymentLinkRe.test(u)).length === allowed.length, "all 4 official links present");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
allowed.forEach(u => ok(readme.includes(u.replace("https://www.","").replace(/\/$/,"")) ||
  readme.toLowerCase().includes("st john"), "readme mentions official source for " + u));
has("OFFICIAL", "official label");
ok((html.match(/tag:"OFFICIAL"/g) || []).length === 4, "4 OFFICIAL tags");
has("target='_blank'", "links new tab"); has("rel='noopener noreferrer'", "links noopener");
has("copyLink", "copy link button"); has("Copy link", "copy link label");
hasnt("preventDefault", "no preventDefault blocking links");

/* honest limits, no fake / dangerous claims */
["general education only","NOT medical advice, diagnosis or treatment",
 "not a substitute for certified first aid training","Guidelines change",
 "St John","Red Cross","When in doubt, call 000","No dosage instructions",
 "no diagnosis tool","does not certify you","Not affiliated",
 "in this browser only","Australian context"].forEach(s => has(s, "honest: " + s.slice(0, 40)));
["you are now certified","this app diagnoses","we diagnose","diagnose you",
 "take two tablets","take 2 tablets","recommended dose is","dosage is",
 "guaranteed to save","official St John app","official Red Cross app",
 "replaces calling 000","don't call 000","do not call 000","skip the course"]
 .forEach(s => hasnt(s, "no dangerous claim: " + s));
ok(!/\d+\s*mg\b/i.test(html), "no mg dosage amounts");
ok(!/\bml\/kg\b/i.test(html), "no ml/kg dosing");
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
hasnt("<script src", "no external scripts");

/* README checks */
ok(readme.includes("In an emergency call 000 (Australia)"), "readme 000 banner");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.includes("NOT medical advice"), "readme not medical advice");
ok(readme.includes("not a substitute") || readme.includes("Not a substitute"), "readme not a substitute");
ok(readme.includes("DRSABCD"), "readme DRSABCD");
ok(readme.includes("30 compressions : 2 breaths"), "readme CPR ratio");
ok(readme.includes("20 minutes"), "readme burns cooling");
ok(readme.includes("pressure immobilisation"), "readme snake bite");
ok(readme.includes("stjohn.org.au") || readme.includes("St John"), "readme St John");
ok(readme.includes("9 files"), "readme file count");
ok(readme.includes("node test.js"), "readme test command");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__"), "icon placeholder replaced");
ok(html.length < 200000, "single file size sane (" + html.length + ")");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
