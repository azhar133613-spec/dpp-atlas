import type { Metadata } from "next";
import { BASE_CSS, Header, Footer } from "../_ui/chrome";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return locale === "bn"
    ? { title: "শব্দের অর্থ (DPP শব্দকোষ)", description: "DPP, ESPR, GTIN, GLN, REACH, SVHC-এর মতো শব্দের সহজ ব্যাখ্যা, অফিসিয়াল উৎসের লিংকসহ।" }
    : { title: "Glossary", description: "Plain explanations of DPP terms such as ESPR, GTIN, GLN, REACH and SVHC, each with an official source link." };
}

type Term = { t: string; en: string; bn: string; href: string; src: string; srcBn: string };

const TERMS: Term[] = [
  {
    t: "Digital Product Passport (DPP)",
    en: "A digital record for products, components and materials. It holds information about a product's sustainability, circularity and legal compliance. It is being introduced step by step for selected product groups.",
    bn: "পণ্য, উপাদান ও কাঁচামালের জন্য একটি ডিজিটাল রেকর্ড। এতে পণ্যের টেকসইতা, পুনর্ব্যবহার-যোগ্যতা ও আইনি সম্মতির তথ্য থাকে। নির্বাচিত পণ্যগোষ্ঠীর জন্য ধাপে ধাপে চালু হচ্ছে।",
    href: "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en",
    src: "European Commission: Digital Product Passport",
    srcBn: "ইউরোপীয় কমিশন: ডিজিটাল প্রোডাক্ট পাসপোর্ট",
  },
  {
    t: "Data carrier (for example a QR code)",
    en: "The link between the physical product and its DPP. The Commission's page gives a QR code as an example. Scanning it shows each user the information relevant to them.",
    bn: "বাস্তব পণ্য ও তার DPP-র মধ্যে সংযোগ। কমিশনের পাতায় উদাহরণ হিসেবে QR কোডের কথা আছে। স্ক্যান করলে প্রত্যেক ব্যবহারকারী নিজের প্রাসঙ্গিক তথ্য দেখেন।",
    href: "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en",
    src: "European Commission: Digital Product Passport",
    srcBn: "ইউরোপীয় কমিশন: ডিজিটাল প্রোডাক্ট পাসপোর্ট",
  },
  {
    t: "Economic operator",
    en: "In the Commission's DPP page, the businesses that gather the product information and work with the DPP. Who exactly counts as one is set in the law itself; check the regulation text.",
    bn: "কমিশনের DPP পাতায় যেসব ব্যবসা পণ্যের তথ্য সংগ্রহ করে এবং DPP নিয়ে কাজ করে। ঠিক কারা এর মধ্যে পড়ে তা আইনেই ঠিক করা আছে; রেগুলেশনের পাঠ দেখুন।",
    href: "https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en",
    src: "European Commission: Digital Product Passport",
    srcBn: "ইউরোপীয় কমিশন: ডিজিটাল প্রোডাক্ট পাসপোর্ট",
  },
  {
    t: "ESPR (Ecodesign for Sustainable Products Regulation)",
    en: "Regulation (EU) 2024/1781. A framework for ecodesign and the Digital Product Passport. Product-specific rules come later in separate acts.",
    bn: "রেগুলেশন (EU) 2024/1781। ইকোডিজাইন ও ডিজিটাল প্রোডাক্ট পাসপোর্টের কাঠামো। পণ্যভিত্তিক নিয়ম পরে আলাদা আইনি দলিলে আসে।",
    href: "https://eur-lex.europa.eu/eli/reg/2024/1781/oj",
    src: "EUR-Lex: official text",
    srcBn: "EUR-Lex: অফিসিয়াল পাঠ",
  },
  {
    t: "Delegated act",
    en: "A measure the European Commission adopts under a power given to it in an EU law, to update or supplement that law. It cannot change the law's essential elements. Parliament and Council can object to it. The textile DPP rules are expected in a delegated act.",
    bn: "ইইউ-র কোনো আইনে কমিশনকে দেওয়া ক্ষমতায় কমিশন যে পদক্ষেপ নেয়, ওই আইন হালনাগাদ বা পরিপূরক করতে। আইনের মূল উপাদান বদলানো যায় না। পার্লামেন্ট ও কাউন্সিল আপত্তি জানাতে পারে। টেক্সটাইলের DPP নিয়ম একটি ডেলিগেটেড অ্যাক্টে আসার কথা।",
    href: "https://commission.europa.eu/law/law-making-process/adopting-eu-law/implementing-and-delegated-acts_en",
    src: "European Commission: implementing and delegated acts",
    srcBn: "ইউরোপীয় কমিশন: ইমপ্লিমেন্টিং ও ডেলিগেটেড অ্যাক্ট",
  },
  {
    t: "GTIN (Global Trade Item Number)",
    en: "A GS1 identification key for products and services that are priced, ordered or billed at any point in the supply chain. It is built from a company prefix, an item reference number and a check digit.",
    bn: "GS1-এর একটি আইডেন্টিফিকেশন কী, সরবরাহ শৃঙ্খলের যেকোনো ধাপে যে পণ্য বা সেবার দাম ঠিক হয়, অর্ডার হয় বা বিল হয় তার জন্য। এটি কোম্পানি প্রিফিক্স, আইটেম রেফারেন্স নম্বর ও একটি চেক ডিজিট দিয়ে তৈরি।",
    href: "https://interoperable-europe.ec.europa.eu/collection/gs1-resources/solution/global-trade-item-number-gtin",
    src: "Interoperable Europe: GTIN",
    srcBn: "Interoperable Europe: GTIN",
  },
  {
    t: "GLN (Global Location Number)",
    en: "A globally unique identifier that answers “who” and “where”. It can identify parties such as legal entities, and locations such as warehouses, ports or farms. It is made of a GS1 company prefix, a location reference and a check digit.",
    bn: "বিশ্বব্যাপী অনন্য একটি আইডেন্টিফায়ার, যা “কে” ও “কোথায়” প্রশ্নের উত্তর দেয়। এটি আইনি সত্তার মতো পক্ষ এবং গুদাম, বন্দর বা খামারের মতো স্থান শনাক্ত করতে পারে। এতে GS1 কোম্পানি প্রিফিক্স, লোকেশন রেফারেন্স ও চেক ডিজিট থাকে।",
    href: "https://www.gs1.org/docs/idkeys/GS1_GLN_Executive_Summary.pdf",
    src: "GS1: GLN executive summary (PDF)",
    srcBn: "GS1: GLN সারসংক্ষেপ (PDF)",
  },
  {
    t: "REACH",
    en: "The EU's main law on chemicals: the Regulation on the registration, evaluation, authorisation and restriction of chemicals. It aims to protect people and the environment from chemical risks by identifying hazardous properties early and restricting or phasing out the most dangerous substances.",
    bn: "রাসায়নিক নিয়ে ইইউ-র প্রধান আইন: রাসায়নিকের নিবন্ধন, মূল্যায়ন, অনুমোদন ও সীমাবদ্ধতা বিষয়ক রেগুলেশন। বিপজ্জনক বৈশিষ্ট্য আগেই শনাক্ত করে এবং সবচেয়ে ঝুঁকিপূর্ণ পদার্থ সীমিত বা পর্যায়ক্রমে বন্ধ করে মানুষ ও পরিবেশকে রক্ষা করা এর লক্ষ্য।",
    href: "https://environment.ec.europa.eu/Topics/Chemicals/REACH-Regulation_en",
    src: "European Commission: REACH Regulation",
    srcBn: "ইউরোপীয় কমিশন: REACH রেগুলেশন",
  },
  {
    t: "SVHC (Substances of Very High Concern)",
    en: "A category of chemicals regulated under REACH. They are named on the Candidate List. If an SVHC makes up more than 0.1% of an article by weight, the supplier must give information about it: to businesses down the supply chain by default, and to consumers on request.",
    bn: "REACH-এর অধীনে নিয়ন্ত্রিত রাসায়নিকের একটি শ্রেণি। এগুলোর নাম ক্যান্ডিডেট লিস্টে থাকে। কোনো SVHC পণ্যের ওজনের ০.১%-এর বেশি হলে সরবরাহকারীকে তথ্য দিতে হয়: ডিফল্টভাবে সরবরাহ শৃঙ্খলের পরবর্তী ব্যবসাকে, আর ভোক্তা চাইলে ভোক্তাকে।",
    href: "https://www.health.belgium.be/en/obligations-towards-candidate-list-substances-very-high-concern",
    src: "Belgian health ministry: obligations for Candidate List substances",
    srcBn: "বেলজিয়ামের স্বাস্থ্য মন্ত্রণালয়: ক্যান্ডিডেট লিস্টের পদার্থের দায়িত্ব",
  },
];

const CSS = `
.gl-list{display:grid;gap:12px;margin-top:18px}
.gl-card{border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;background:#fff}
.gl-card h2{font-size:1.02rem;margin:0 0 6px}
.gl-def{color:#334155;font-size:.95rem}
.gl-src{margin-top:8px;font-size:.9rem}
.gl-src a{color:#0f766e;font-weight:600;text-decoration:underline;overflow-wrap:anywhere}
`;

export default async function GlossaryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const loc: "en" | "bn" = locale === "bn" ? "bn" : "en";
  const isBn = loc === "bn";
  return (
    <div className="dl" lang={loc}>
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS + CSS }} />
      <Header loc={loc} path="/glossary" current="learn" />
      <main id="main" className="dl-main">
        <div className="dl-wrap dl-narrow">
          <h1>{isBn ? "শব্দের অর্থ" : "Glossary"}</h1>
          <p className="dl-lead">
            {isBn
              ? "DPP নিয়ে কথা বলার সময় যেসব শব্দ বারবার আসে, তার সহজ ব্যাখ্যা। প্রতিটি ব্যাখ্যা নিচের লিংক করা উৎসের ওপর ভিত্তি করে সংক্ষেপে লেখা।"
              : "Plain explanations of words that come up often in DPP talks. Each one is a short summary of the linked source."}
          </p>
          <p className="dl-warn">
            {isBn
              ? "এটি আইনি সংজ্ঞা নয় এবং আইনি পরামর্শ নয়। নিশ্চিত হতে উৎসের পাতা পড়ুন। বাংলা অনুবাদ এখনও কোনো দক্ষ বাংলাভাষী পাঠক পর্যালোচনা করেননি।"
              : "These are not legal definitions and not legal advice. Read the source page to be sure. The Bangla text has not yet been reviewed by a native Bangla reader."}
          </p>
          <div className="gl-list">
            {TERMS.map((x) => (
              <article key={x.t} className="gl-card">
                <h2>{x.t}</h2>
                <p className="gl-def">{isBn ? x.bn : x.en}</p>
                <p className="gl-src">
                  {isBn ? "উৎস: " : "Source: "}
                  <a href={x.href} target="_blank" rel="noopener noreferrer">{isBn ? x.srcBn : x.src} ↗</a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer loc={loc} />
    </div>
  );
}
