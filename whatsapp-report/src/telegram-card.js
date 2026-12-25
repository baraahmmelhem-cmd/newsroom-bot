// 1080x1350 image card for the Telegram draft "الخبر في 3 أسطر" (owner, 23 Nov 2026: send the draft as a picture).
// Dark navy + cyan, three numbered blocks: what happened / why it matters / what we watch.
// The text shrinks by itself until everything fits the card.

const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
// numbers (with $ / % and مليار / مليون) are shown bold, like the owner's template
const rich = s => esc(s).replace(/(\$\s?)?\d[\d,]*(?:\.\d+)?\s?(?:%|\$)?(?:\s?(?:مليار|مليون|تريليون|ألف)(?:\s?\$)?)?/g, m => "<b>" + m + "</b>");

function cardHtml(c) {
  const watch = (c.watch || []).map(w => "<div class=\"w\"><span class=\"tag\">" + esc(w.label) + "</span><span class=\"wt\">" + rich(w.text) + "</span></div>").join("");
  return "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><style>" + [
    ":root{--k:1;--bg:#080c14;--panel:#0f1622;--line:#1e2a3b;--ink:#f3f6fa;--mut:#8c9bb0;--acc:#2fc6ee}",
    "*{margin:0;padding:0;box-sizing:border-box}",
    "html,body{width:1080px;height:1350px;overflow:hidden}",
    "body{background:radial-gradient(900px 500px at 85% -10%,#10263a 0%,var(--bg) 60%);color:var(--ink);font-family:'Noto Kufi Arabic','Noto Sans Arabic','DejaVu Sans',sans-serif;display:flex;flex-direction:column;padding:46px 56px 34px}",
    "b{font-weight:800;color:#fff}",
    ".top{display:flex;justify-content:space-between;align-items:center}",
    ".brand{direction:ltr;text-align:right;font-weight:800;font-size:34px;line-height:1.15}",
    ".brand small{display:block;direction:rtl;font-size:20px;font-weight:600;color:var(--acc)}",
    ".pills{display:flex;gap:12px}",
    ".pill{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:9px 20px;font-size:20px;font-weight:700;color:#c6d0dd;white-space:nowrap}",
    ".pill i{display:inline-block;width:12px;height:12px;border-radius:50%;background:#ff4d5e;margin-inline-end:8px}",
    ".kick{color:var(--acc);font-weight:800;font-size:26px;margin-top:26px}",
    "h1{font-size:calc(62px*var(--k));line-height:1.22;font-weight:900;margin-top:4px}",
    ".box{background:var(--panel);border:1px solid var(--line);border-radius:26px;padding:calc(26px*var(--k)) 32px;margin-top:calc(22px*var(--k))}",
    ".h{display:flex;align-items:center;gap:14px;color:var(--acc);font-weight:800;font-size:calc(30px*var(--k));margin-bottom:8px}",
    ".n{width:38px;height:38px;border-radius:50%;background:#12324a;color:var(--acc);font-size:20px;display:flex;align-items:center;justify-content:center;font-weight:800;flex:none}",
    "p{font-size:calc(28px*var(--k));line-height:1.6;color:#e6ebf2}",
    "p .lab{color:var(--acc);font-weight:800}",
    ".sep{border-top:1px dashed var(--line);margin:calc(14px*var(--k)) 0}",
    ".watch{background:linear-gradient(135deg,#31cdf0 0%,#16a5cf 100%);border:none;color:#06202c}",
    ".watch .h{color:#06202c}.watch .n{background:rgba(6,32,44,.16);color:#06202c}",
    ".w{display:flex;align-items:center;gap:20px;margin-top:calc(12px*var(--k))}",
    ".tag{flex:none;min-width:190px;text-align:center;background:#0b2a3a;color:#35d0f5;border-radius:14px;padding:8px 14px;font-weight:800;font-size:calc(25px*var(--k))}",
    ".wt{font-size:calc(26px*var(--k));font-weight:700;line-height:1.45;color:#06202c}.wt b{color:#06202c}",
    ".grow{flex:1}",
    ".foot{display:flex;justify-content:space-between;align-items:center;gap:16px;color:var(--mut);font-size:17px;margin-top:20px}",
    ".foot .src{max-width:430px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}",
    ".foot .site{direction:ltr;color:var(--acc);font-weight:800;font-size:19px}"
  ].join("\n") + "</style></head><body>" +
    "<div class=\"top\"><div class=\"brand\">Mr_Amwal<small>غرفة الأخبار</small></div><div class=\"pills\">" +
    (c.impact ? "<span class=\"pill\"><i></i>تأثير: " + esc(c.impact) + "</span>" : "") +
    "<span class=\"pill\">" + esc(c.date) + "</span></div></div>" +
    "<div class=\"kick\">الخبر في 3 أسطر</div><h1>" + esc(c.headline) + "</h1>" +
    "<div class=\"box\"><div class=\"h\"><span class=\"n\">1</span>ماذا حدث؟</div><p>" + rich(c.what) + "</p></div>" +
    "<div class=\"box\"><div class=\"h\"><span class=\"n\">2</span>لماذا يهم؟</div><p><span class=\"lab\">اقتصادياً:</span> " + rich(c.econ) + "</p>" +
    (c.politics ? "<div class=\"sep\"></div><p><span class=\"lab\">سياسياً:</span> " + rich(c.politics) + "</p>" : "") + "</div>" +
    "<div class=\"box watch\"><div class=\"h\"><span class=\"n\">3</span>ماذا نراقب؟</div>" + watch + "</div>" +
    "<div class=\"grow\"></div>" +
    "<div class=\"foot\"><span class=\"src\">المصادر: " + esc(c.sources || "") + "</span><span>للمعلومات فقط — ليست نصيحة استثمارية</span><span class=\"site\">mr-amwal.com/newsroom</span></div>" +
    "<script>(function(){var k=1;while(document.body.scrollHeight>1350&&k>0.6){k-=0.02;document.documentElement.style.setProperty(\"--k\",k);}})();</script>" +
    "</body></html>";
}

// Owner 19 Dec 2026: daily poster "لماذا ارتفع/تراجع البيتكوين اليوم؟" — bitcoin, gold, the dollar and US stocks
// side by side (price + change), the reasons, and how bitcoin related to each of them today.
const ICON = { btc: "₿", gold: "Au", usd: "$", spx: "S&P" };
function whyCardHtml(c) {
  const arrow = d => d === "up" ? "▲" : d === "down" ? "▼" : "■";
  const tiles = (c.tiles || []).map(t =>
    "<div class=\"t " + t.key + "\"><div class=\"th\"><span class=\"ic\">" + ICON[t.key] + "</span><span class=\"tl\">" + esc(t.label) + "</span></div>" +
    "<div class=\"tv\">" + esc(t.value) + "</div><div class=\"tc " + t.dir + "\"><span>" + arrow(t.dir) + "</span> <bdi>" + esc(t.change) + "</bdi></div></div>").join("");
  const reasons = (c.reasons || []).map(r => "<div class=\"r\"><p>" + rich(r.replace(/^\d+\)\s*/, "")).replace(/خبر (إيجابي|سلبي)\./, (m, e) => "<span class=\"fx " + (e === "إيجابي" ? "pos" : "neg") + "\">خبر " + e + "</span>") + "</p></div>").join("");
  const links = (c.links || []).map(l => "<div class=\"w\"><span class=\"tag\">" + esc(l.label) + "</span><span class=\"wt\">" + rich(l.text) + "</span></div>").join("");
  const tone = c.dir === "up" ? "#2fd47a" : c.dir === "down" ? "#ff5a6a" : "#ffd23f";
  return "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><style>" + [
    ":root{--k:1;--bg:#080c14;--panel:#0f1622;--line:#1e2a3b;--ink:#f3f6fa;--mut:#8c9bb0;--acc:#2fc6ee;--tone:" + tone + "}",
    "*{margin:0;padding:0;box-sizing:border-box}",
    "html,body{width:1080px;height:1350px;overflow:hidden}",
    "body{background:radial-gradient(900px 500px at 85% -10%,#10263a 0%,var(--bg) 60%);color:var(--ink);font-family:'Noto Kufi Arabic','Noto Sans Arabic','DejaVu Sans',sans-serif;display:flex;flex-direction:column;padding:46px 56px 34px}",
    "b{font-weight:800;color:#fff}",
    ".top{display:flex;justify-content:space-between;align-items:center}",
    ".brand{direction:ltr;text-align:right;font-weight:800;font-size:34px;line-height:1.15}",
    ".brand small{display:block;direction:rtl;font-size:20px;font-weight:600;color:var(--acc)}",
    ".pill{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:9px 22px;font-size:21px;font-weight:700;color:#c6d0dd}",
    ".kick{color:var(--acc);font-weight:800;font-size:26px;margin-top:calc(22px*var(--k))}",
    "h1{font-size:calc(64px*var(--k));line-height:1.2;font-weight:900;margin-top:2px}h1 em{font-style:normal;color:var(--tone)}",
    ".tiles{display:grid;grid-template-columns:1fr 1fr;gap:calc(18px*var(--k));margin-top:calc(30px*var(--k))}",
    ".t{background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:calc(34px*var(--k)) 30px}",
    ".t.btc{border-color:#1f4a5e}.t.gold{border-color:#5a4a1c}",
    ".th{display:flex;align-items:center;gap:12px}",
    ".ic{flex:none;min-width:46px;height:46px;padding:0 8px;border-radius:14px;background:#0b2a3a;color:#35d0f5;font-weight:900;font-size:22px;display:flex;align-items:center;justify-content:center;direction:ltr}",
    ".gold .ic{background:#3a2e0b;color:#f2c14e}",
    ".tl{font-size:calc(28px*var(--k));font-weight:800;color:#c6d0dd}",
    ".tv{direction:ltr;text-align:right;font-size:calc(62px*var(--k));font-weight:900;margin-top:6px;line-height:1.1}",
    ".tc{direction:ltr;text-align:right;font-size:calc(32px*var(--k));font-weight:800;margin-top:4px}",
    ".tc.up{color:#2fd47a}.tc.down{color:#ff5a6a}.tc.flat{color:var(--mut)}",
    ".box{background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:calc(20px*var(--k)) 28px;margin-top:calc(16px*var(--k))}",
    ".h{color:var(--acc);font-weight:800;font-size:calc(32px*var(--k));margin-bottom:8px}",
    ".r{display:flex;gap:16px;align-items:flex-start;margin-top:calc(16px*var(--k))}",
    ".n{flex:none;width:36px;height:36px;margin-top:6px;border-radius:50%;background:#12324a;color:var(--acc);font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center}",
    "p{font-size:calc(33px*var(--k));line-height:1.55;color:#e6ebf2}",
    ".ask{margin-top:calc(22px*var(--k));background:linear-gradient(135deg,#31cdf0 0%,#16a5cf 100%);color:#06202c;border-radius:24px;padding:calc(24px*var(--k)) 30px;font-size:calc(38px*var(--k));font-weight:900;text-align:center}.r+.r{border-top:1px dashed var(--line);padding-top:calc(16px*var(--k))}.fx{display:inline-block;margin-inline-start:10px;padding:2px 14px;border-radius:10px;font-size:.8em;font-weight:800}.fx.pos{background:#0f3a26;color:#2fd47a}.fx.neg{background:#3e1419;color:#ff5a6a}",
    ".rel{background:linear-gradient(135deg,#31cdf0 0%,#16a5cf 100%);border:none;color:#06202c}.rel .h{color:#06202c}",
    ".w{display:flex;align-items:center;gap:18px;margin-top:calc(10px*var(--k))}",
    ".tag{flex:none;min-width:120px;text-align:center;background:#0b2a3a;color:#35d0f5;border-radius:14px;padding:7px 12px;font-weight:800;font-size:calc(23px*var(--k))}",
    ".wt{font-size:calc(25px*var(--k));font-weight:700;line-height:1.45;color:#06202c}.wt b{color:#06202c}",
    ".grow{flex:1}",
    ".foot{display:flex;justify-content:space-between;align-items:center;gap:16px;color:var(--mut);font-size:17px;margin-top:16px}",
    ".foot .site{direction:ltr;color:var(--acc);font-weight:800;font-size:19px;white-space:nowrap}"
  ].join("\n") + "</style></head><body>" +
    "<div class=\"top\"><div class=\"brand\">Mr_Amwal<small>غرفة الأخبار</small></div><span class=\"pill\">" + esc(c.date) + "</span></div>" +
    "<div class=\"kick\">موقف اليوم</div><h1>" + esc(c.title).replace(/(ارتفع|تراجع|استقر|لمس)/, "<em>$1</em>") + "</h1>" +
    "<div class=\"tiles\">" + tiles + "</div>" +
    "<div class=\"box\" style=\"margin-top:calc(28px*var(--k));padding:calc(30px*var(--k)) 32px\"><div class=\"h\">السبب</div>" + reasons + "</div>" +
    (links ? "<div class=\"box rel\"><div class=\"h\">علاقته بالدولار والذهب والأسهم</div>" + links + "</div>" : "") +
    (c.ask ? "<div class=\"ask\">🤔 " + esc(c.ask) + "</div>" : "") +
    "<div class=\"grow\"></div>" +
    "<div class=\"foot\"><span>للمعلومات فقط — ليست نصيحة استثمارية</span><span class=\"site\">mr-amwal.com/newsroom</span></div>" +
    "<script>(function(){var k=1;while(document.body.scrollHeight>1350&&k>0.6){k-=0.02;document.documentElement.style.setProperty(\"--k\",k);}})();</script>" +
    "</body></html>";
}

async function renderCard(c, outPath) {
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    await page.setContent(c && c.kind === "why" ? whyCardHtml(c) : cardHtml(c), { waitUntil: "load" });
    await page.waitForTimeout(400);
    await page.screenshot({ path: outPath });
  } finally { await browser.close(); }
  return outPath;
}

module.exports = { cardHtml, whyCardHtml, renderCard };
