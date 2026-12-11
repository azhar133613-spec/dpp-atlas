"use client";
import { useEffect, useMemo, useState, use } from "react";
import { FIELDS } from "../check/fields";
import { BASE_CSS, Header, Footer } from "../_ui/chrome";

type Loaded = { product: string; marks: Record<string, { status?: unknown }>; found: boolean };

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
.sp-opts{display:flex;gap:8px 18px;flex-wrap:wrap;margin:14px 0}
.sp-opts label{display:flex;gap:8px;align-items:center;font-size:.95rem}
.sp-opts input{width:20px;height:20px}
.sp-in{padding:10px 12px;border-radius:10px;border:1px solid #94a3b8;font-size:.95rem;font-family:inherit;background:#fff;color:#0f172a;min-width:0;width:100%;max-width:420px}
.sp-wrap{overflow-x:auto;margin:14px 0}
.sp-t{border-collapse:collapse;width:100%;min-width:640px;font-size:.92rem}
.sp-t th,.sp-t td{border:1px solid #cbd5e1;padding:8px 10px;text-align:left;vertical-align:top}
.sp-t th{background:#f1f5f9}
.sp-blank{min-width:90px}
.sp-empty{border:1px dashed #94a3b8;border-radius:12px;padding:20px;color:#475569;margin:16px 0}
.sp-note{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;font-size:.92rem;color:#334155;margin-top:16px}
@media print{.sp-wrap{overflow:visible}.sp-t{min-width:0;font-size:.8rem}}
`;

const STATUS_OPTS = [
  { v: "supplier", en: "Held by a supplier", bn: "সরবরাহকারীর কাছে আছে", on: true },
  { v: "partial", en: "Partly have", bn: "আংশিক আছে", on: false },
  { v: "missing", en: "Missing", bn: "নেই", on: false },
  { v: "nobody", en: "Nobody owns it", bn: "কেউ দায়িত্বে নেই", on: false },
] as const;

export default function SupplierPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const loc: "en" | "bn" = locale === "bn" ? "bn" : "en";
  const isBn = loc === "bn";
  const [data, setData] = useState<Loaded>({ product: "", marks: {}, found: false });
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState<Record<string, boolean>>({ supplier: true, partial: false, missing: false, nobody: false });
  const [factory, setFactory] = useState("");
  const [supplier, setSupplier] = useState("");

  useEffect(() => { setData(readSaved()); setReady(true); }, []);

  const rows = useMemo(() => {
    const st = (n: number) => { const s = data.marks[String(n)]?.status; return typeof s === "string" ? s : ""; };
    return FIELDS
      .filter((f) => on[st(f.n)] && f.outEn !== "None needed")
      .sort((a, b) => (a.outEn === b.outEn ? a.n - b.n : a.outEn < b.outEn ? -1 : 1));
  }, [data, on]);

  return (
    <div className="dl" lang={loc}>
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + CSS }} />
      <Header loc={loc} path="/supplier" current="check" />
      <main id="main" className="dl-main">
        <div className="dl-wrap dl-narrow">
          <h1>{isBn ? "সরবরাহকারীর কাছে তথ্যের তালিকা" : "Supplier request sheet"}</h1>
          <p className="dl-lead">
            {isBn
              ? "আপনার ডেটা চেকের উত্তর থেকে একটি ছাপার যোগ্য তালিকা, যেখানে লেখা আছে কোন তথ্য কার কাছে চাইতে হবে। তারিখ ও নোটের ঘর খালি, হাতে লিখুন।"
              : "A printable list from your Data Check answers: which data to ask for, and from whom. The date and notes columns are blank for you to fill in by hand."}
          </p>
          <p className="dl-warn">
            {isBn
              ? "“কার কাছে চাইবেন” আমাদের অনুমান, আপনার কারখানায় ভিন্ন হতে পারে। ইইউ-র টেক্সটাইল DPP নিয়ম এখনও চূড়ান্ত নয়। এটি আইনি পরামর্শ বা সনদ নয়।"
              : "“Ask whom” is our estimate; your factory may differ. The EU textile DPP rules are not final. This is not legal advice or a certificate."}
          </p>
          {ready && !data.found ? (
            <div className="sp-empty">
              {isBn ? "এই ডিভাইসে ডেটা চেকের কোনো সংরক্ষিত উত্তর পাওয়া যায়নি। প্রথমে " : "No saved Data Check answers were found on this device. Fill in the "}
              <a href={"/" + loc + "/check"}>{isBn ? "ডেটা চেক" : "Data Check"}</a>
              {isBn ? " পূরণ করুন, তারপর এখানে ফিরে আসুন।" : " first, then come back here."}
            </div>
          ) : null}
          <fieldset className="sp-opts dl-noprint" style={{ border: 0, padding: 0 }}>
            <legend style={{ fontWeight: 600, marginBottom: 6 }}>{isBn ? "যে অবস্থার তথ্য তালিকায় আসবে" : "Include data marked as"}</legend>
            {STATUS_OPTS.map((s) => (
              <label key={s.v}>
                <input type="checkbox" checked={!!on[s.v]} onChange={(e) => setOn((p) => ({ ...p, [s.v]: e.target.checked }))} />
                {isBn ? s.bn : s.en}
              </label>
            ))}
          </fieldset>
          <div className="sp-opts dl-noprint">
            <label style={{ display: "grid", gap: 4, fontWeight: 600 }}>{isBn ? "কারখানার নাম (ঐচ্ছিক)" : "Factory name (optional)"}
              <input className="sp-in" type="text" value={factory} onChange={(e) => setFactory(e.target.value)} />
            </label>
            <label style={{ display: "grid", gap: 4, fontWeight: 600 }}>{isBn ? "সরবরাহকারীর নাম (ঐচ্ছিক)" : "Supplier name (optional)"}
              <input className="sp-in" type="text" value={supplier} onChange={(e) => setSupplier(e.target.value)} />
            </label>
          </div>
          <p style={{ fontWeight: 600 }}>
            {isBn ? "পণ্য: " : "Product: "}{data.product || (isBn ? "(নাম নেই)" : "(no name)")}
            {factory ? " · " + factory : ""}{supplier ? " → " + supplier : ""}
            {" · "}{rows.length} {isBn ? "টি বিষয়" : rows.length === 1 ? "item" : "items"}
          </p>
          {rows.length === 0 && data.found ? (
            <div className="sp-empty">{isBn ? "এই নির্বাচনে কোনো বিষয় নেই। উপরের ঘর থেকে আরও অবস্থা বেছে নিন, বা ডেটা চেকে আরও বিষয় চিহ্নিত করুন।" : "No items match this selection. Tick more statuses above, or mark more items in the Data Check."}</div>
          ) : null}
          {rows.length > 0 ? (
            <div className="sp-wrap">
              <table className="sp-t">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>{isBn ? "তথ্য" : "Data point"}</th>
                    <th>{isBn ? "কার কাছে চাইবেন (অনুমান)" : "Ask whom (estimate)"}</th>
                    <th className="sp-blank">{isBn ? "চাওয়ার তারিখ" : "Asked on"}</th>
                    <th className="sp-blank">{isBn ? "পাওয়ার তারিখ" : "Received on"}</th>
                    <th className="sp-blank">{isBn ? "নোট" : "Notes"}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((f) => (
                    <tr key={f.n}>
                      <td>{f.n}</td>
                      <td>{isBn ? f.bn : f.en}</td>
                      <td>{isBn ? f.outBn : f.outEn}</td>
                      <td />
                      <td />
                      <td />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <div className="sp-opts dl-noprint">
            <button type="button" className="dl-btn dl-btn-p" onClick={() => window.print()}>{isBn ? "প্রিন্ট করুন" : "Print"}</button>
          </div>
          <p className="sp-note">
            {isBn
              ? "কারখানা ও সরবরাহকারীর নামের ঘর সংরক্ষিত হয় না; পাতা বন্ধ করলে মুছে যায়। এই পাতা শুধু ডেটা চেকের সংরক্ষিত উত্তর পড়ে, কিছু বদলায় না। কেন একই তথ্য বারবার চাওয়া এড়াতে হবে, তার একটি ব্যাখ্যা: ইউরোপীয় টেক্সটাইল সংস্থা EURATEX (এপ্রিল ২০২৫) বলেছে, কোম্পানিগুলো অংশীদারদের কাছ থেকে “একই বা প্রায় একই” তথ্যের অনুরোধ পায় এবং তথ্য একবার দিয়ে বহুবার ব্যবহারের লক্ষ্য রাখা উচিত।"
              : "The factory and supplier name boxes are not saved; they clear when you close the page. This page only reads the saved Data Check answers; it never changes them. Why one list helps: the European textile association EURATEX (April 2025) says companies face “similar or even identical information requests” from partners and should “provide the required information once, and reuse it for multiple purposes”."}
          </p>
        </div>
      </main>
      <Footer loc={loc} />
    </div>
  );
}
