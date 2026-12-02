"use client";
import { useEffect, useMemo, useState, use } from "react";
import { FIELDS } from "../check/fields";
import { BASE_CSS, Header, Footer } from "../_ui/chrome";

type Mark = { status?: unknown };
type Loaded = { product: string; marks: Record<string, Mark>; found: boolean };

const GROUPS = [
  { v: "have", en: "We can provide these", bn: "এগুলো আমরা দিতে পারি" },
  { v: "partial", en: "We can provide these in part", bn: "এগুলো আংশিক দিতে পারি" },
  { v: "missing", en: "We do not have these yet", bn: "এগুলো আমাদের এখনও নেই" },
  { v: "nobody", en: "Nobody at our factory owns these yet", bn: "এগুলোর দায়িত্বে আমাদের কারখানায় এখনও কেউ নেই" },
  { v: "brand", en: "Only your company holds these", bn: "এগুলো শুধু আপনাদের কোম্পানির কাছে আছে" },
  { v: "supplier", en: "Our suppliers hold these (fabric, trims, chemicals)", bn: "এগুলো আমাদের সরবরাহকারীর কাছে (কাপড়, ট্রিমস, কেমিক্যাল)" },
] as const;

function readSaved(): Loaded {
  const none: Loaded = { product: "", marks: {}, found: false };
  try {
    const v2 = localStorage.getItem("dpp_check_v2");
    if (v2) {
      const d = JSON.parse(v2);
      const list = Array.isArray(d?.products) ? d.products : [];
      const cur = list.find((p: { id?: string }) => p && p.id === d.currentId) || list[0];
      if (cur && typeof cur.marks === "object" && cur.marks) {
        return { product: typeof cur.name === "string" ? cur.name : "", marks: cur.marks, found: true };
      }
    }
  } catch { /* fall through to v1 */ }
  try {
    const v1 = localStorage.getItem("dpp_check_v1");
    if (v1) {
      const d = JSON.parse(v1);
      if (d && typeof d.marks === "object" && d.marks) {
        return { product: typeof d.product === "string" ? d.product : "", marks: d.marks, found: true };
      }
    }
  } catch { /* ignore */ }
  return none;
}

const CSS = `
.rp-grid{display:grid;gap:12px;margin:16px 0;max-width:620px}
.rp-grid label{display:grid;gap:4px;font-weight:600;font-size:.92rem}
.rp-in{padding:10px 12px;border-radius:10px;border:1px solid #94a3b8;font-size:.95rem;font-family:inherit;background:#fff;color:#0f172a;min-width:0;width:100%}
.rp-ta{min-height:360px;line-height:1.5;font-family:inherit}
.rp-bar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
.rp-note{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;font-size:.92rem;color:#334155;margin-top:16px}
.rp-empty{border:1px dashed #94a3b8;border-radius:12px;padding:20px;color:#475569;margin:16px 0}
`;

export default function ReplyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const loc: "en" | "bn" = locale === "bn" ? "bn" : "en";
  const isBn = loc === "bn";
  const [data, setData] = useState<Loaded>({ product: "", marks: {}, found: false });
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [who, setWho] = useState("");
  const [factory, setFactory] = useState("");
  const [buyer, setBuyer] = useState("");
  const [text, setText] = useState("");
  const [edited, setEdited] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => { setData(readSaved()); setReady(true); }, []);

  const draft = useMemo(() => {
    const en = lang === "en";
    const st = (n: number) => { const s = data.marks[String(n)]?.status; return typeof s === "string" ? s : ""; };
    const lines: string[] = [];
    lines.push(en ? `Dear ${buyer || "[buyer name]"},` : `প্রিয় ${buyer || "[ক্রেতার নাম]"},`);
    lines.push("");
    lines.push(en
      ? `Thank you for your request about Digital Product Passport (DPP) data${data.product ? ` for "${data.product}"` : ""}. Below is where ${factory || "[our factory]"} stands today, based on our own internal review.`
      : `${data.product ? `"${data.product}"-এর ` : ""}ডিজিটাল প্রোডাক্ট পাসপোর্ট (DPP) ডেটা নিয়ে আপনার অনুরোধের জন্য ধন্যবাদ। আমাদের নিজস্ব অভ্যন্তরীণ পর্যালোচনা অনুযায়ী ${factory || "[আমাদের কারখানা]"}-এর বর্তমান অবস্থা নিচে দেওয়া হলো।`);
    let marked = 0;
    for (const g of GROUPS) {
      const items = FIELDS.filter((f) => st(f.n) === g.v);
      marked += items.length;
      if (items.length === 0) continue;
      lines.push("");
      lines.push((en ? g.en : g.bn) + ` (${items.length}):`);
      items.forEach((f) => lines.push("- " + (en ? f.en : f.bn)));
    }
    const unset = FIELDS.length - marked;
    if (unset > 0) {
      lines.push("");
      lines.push(en ? `Not yet reviewed: ${unset} items.` : `এখনও পর্যালোচনা হয়নি: ${unset}টি বিষয়।`);
    }
    lines.push("");
    lines.push(en
      ? "This is a self-reported summary of our readiness. It is not a certification, and the EU textile DPP rules are not final yet. Please tell us which items you need first and by when."
      : "এটি আমাদের প্রস্তুতির নিজস্ব-ঘোষিত সারসংক্ষেপ। এটি কোনো সনদ নয়, এবং ইইউ-র টেক্সটাইল DPP নিয়ম এখনও চূড়ান্ত নয়। কোন বিষয়গুলো আপনাদের আগে লাগবে এবং কবের মধ্যে, তা জানালে ভালো হয়।");
    lines.push("");
    lines.push(en ? "Kind regards," : "শুভেচ্ছান্তে,");
    lines.push(who || (en ? "[your name]" : "[আপনার নাম]"));
    if (factory) lines.push(factory);
    return lines.join("\n");
  }, [data, lang, who, factory, buyer]);

  useEffect(() => { if (!edited) setText(draft); }, [draft, edited]);

  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { window.alert(isBn ? "কপি করা যায়নি। লেখাটি নির্বাচন করে নিজে কপি করুন।" : "Could not copy. Select the text and copy it yourself."); }
  }
  function resetDraft() { setEdited(false); setText(draft); }

  return (
    <div className="dl" lang={loc}>
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + CSS }} />
      <Header loc={loc} path="/reply" current="check" />
      <main id="main" className="dl-main">
        <div className="dl-wrap dl-narrow">
          <h1>{isBn ? "ক্রেতাকে উত্তরের খসড়া" : "Buyer reply helper"}</h1>
          <p className="dl-lead">
            {isBn
              ? "আপনার ডেটা চেকের উত্তর থেকে ক্রেতার জন্য একটি বার্তার খসড়া তৈরি করে। খসড়া এই ব্রাউজারেই তৈরি হয়; কোথাও পাঠানো বা জমা হয় না। পাঠানোর আগে নিজে পড়ে ঠিক করে নিন।"
              : "Turns your Data Check answers into a draft message for a buyer. The draft is made in this browser; nothing is sent or stored. Read and edit it before you send."}
          </p>
          <p className="dl-warn">
            {isBn
              ? "এটি আইনি পরামর্শ বা সনদ নয়। শুধু আপনি যা চিহ্নিত করেছেন তা-ই খসড়ায় আসে; আমরা কিছু যাচাই করি না।"
              : "This is not legal advice or a certificate. Only what you marked in the Data Check appears in the draft; we verify nothing."}
          </p>
          {ready && !data.found ? (
            <div className="rp-empty">
              {isBn ? "এই ডিভাইসে ডেটা চেকের কোনো সংরক্ষিত উত্তর পাওয়া যায়নি। প্রথমে " : "No saved Data Check answers were found on this device. Fill in the "}
              <a href={"/" + loc + "/check"}>{isBn ? "ডেটা চেক" : "Data Check"}</a>
              {isBn ? " পূরণ করুন, তারপর এখানে ফিরে আসুন।" : " first, then come back here."}
            </div>
          ) : null}
          <div className="rp-grid dl-noprint">
            <label>{isBn ? "খসড়ার ভাষা" : "Draft language"}
              <select className="rp-in" value={lang} onChange={(e) => { setLang(e.target.value as "en" | "bn"); setEdited(false); }}>
                <option value="en">English</option>
                <option value="bn">বাংলা</option>
              </select>
            </label>
            <label>{isBn ? "ক্রেতার নাম" : "Buyer's name"}
              <input className="rp-in" type="text" value={buyer} onChange={(e) => setBuyer(e.target.value)} />
            </label>
            <label>{isBn ? "কারখানার নাম" : "Factory name"}
              <input className="rp-in" type="text" value={factory} onChange={(e) => setFactory(e.target.value)} />
            </label>
            <label>{isBn ? "আপনার নাম" : "Your name"}
              <input className="rp-in" type="text" value={who} onChange={(e) => setWho(e.target.value)} />
            </label>
          </div>
          <label htmlFor="rp-text" style={{ fontWeight: 600, fontSize: ".92rem" }}>{isBn ? "খসড়া (সম্পাদনা করা যায়)" : "Draft (you can edit it)"}</label>
          <textarea id="rp-text" className="rp-in rp-ta" value={text} onChange={(e) => { setText(e.target.value); setEdited(true); }} />
          <div className="rp-bar dl-noprint">
            <button type="button" className="dl-btn dl-btn-p" onClick={copy}>{copied ? (isBn ? "কপি হয়েছে" : "Copied") : (isBn ? "খসড়া কপি করুন" : "Copy draft")}</button>
            {edited ? <button type="button" className="dl-btn dl-btn-s" onClick={resetDraft}>{isBn ? "আবার স্বয়ংক্রিয় খসড়া" : "Rebuild from answers"}</button> : null}
          </div>
          <p className="rp-note">
            {isBn
              ? "নাম ও কারখানার ঘর এখানে সংরক্ষিত হয় না; পাতা বন্ধ করলে মুছে যায়। আপনার সম্পাদিত লেখাও সংরক্ষিত হয় না, তাই পাঠানোর আগে কপি করে রাখুন। এই পাতা ডেটা চেকের সংরক্ষিত উত্তর শুধু পড়ে; কিছু বদলায় না।"
              : "The name and factory boxes are not saved; they clear when you close the page. Your edits are not saved either, so copy the draft before you leave. This page only reads the saved Data Check answers; it never changes them."}
          </p>
        </div>
      </main>
      <Footer loc={loc} />
    </div>
  );
}
