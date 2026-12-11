import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./FaqPage.css";

/* =========================================================
   HOW TO EDIT THIS PAGE
   - Each group has a list of  { q: "Question", intro: "optional line", a: [ "point", "point" ] }
   - To add a question: copy one { ... }, block, paste it in the list, change the text.
========================================================= */

const FAQ_GROUPS = [
  {
    id: "ccta",
    label: "CCTA Test",
    title: "About the CCTA Test",
    items: [
      {
        q: "What is a CCTA test?",
        a: [
          "CCTA = Coronary CT Angiography.",
          "A detailed CT scan of your heart arteries.",
          "Shows exact blockage: where, how much, how severe.",
          "Tells the doctor if you need medicine, stent, or surgery.",
        ],
      },
      {
        q: "How is CCTA different from CAC?",
        a: [
          "CAC tells how much calcium is there. It gives a Risk Score.",
          "CCTA tells the exact blockage: location and % block.",
          "CAC is screening, CCTA is detailed diagnosis.",
          "Doctor advises CCTA if the CAC Score is 101+ or symptoms are there.",
        ],
      },
      {
        q: "How is the CCTA test done?",
        a: [
          "A small dye injection is given in an arm vein to make the arteries visible.",
          "It takes only 20–30 minutes.",
          "You lie down, ECG stickers are placed, and you hold your breath for 5–10 seconds.",
          "No cut, no admission, no pain.",
          "The CT scanner takes 3D pictures of your heart.",
        ],
      },
      {
        q: "Who should do a CCTA test?",
        a: [
          "CAC Score 101+.",
          "Chest pain, breathlessness, heaviness.",
          "Abnormal ECG / Echo / TMT.",
          "Family history + diabetes / BP / cholesterol.",
          "When the doctor advises it after the CAC test.",
        ],
      },
      {
        q: "What does the CCTA report show?",
        a: [
          "0% Block: Arteries clean.",
          "<50% Block: Mild, medicine + lifestyle.",
          "50–70% Block: Moderate, close follow-up.",
          ">70% Block: Severe, the cardiologist will decide on stent / treatment.",
        ],
      },
      {
        q: "Why is CCTA life-saving?",
        a: [
          "Finds blockage before a heart attack.",
          "Prevents sudden death in the 30s / 40s / 50s.",
          "Avoids unnecessary angioplasty. It is done only if really needed.",
          "Gives a clear roadmap for treatment.",
        ],
      },
      {
        q: "What is the Hrdaya Siddhi CCTA offer?",
        a: [
          "CCTA at affordable cost via Narayana Health, Bangalore Hospitals, Tenet and Kanva Diagnostic Centres.",
          "Register @ iambangalorean.com.",
        ],
      },
    ],
  },
  {
    id: "cac",
    label: "CAC Test",
    title: "About the CAC Test",
    items: [
      {
        q: "How should I prepare for the CAC test?",
        a: [
          "No special preparation in most centres.",
          "Wear comfortable clothes, with no metal / jewellery on the chest.",
          "Tell the centre if you are pregnant or have a pacemaker / stent.",
          "Avoid caffeine / smoking for 2–3 hours before, if advised.",
          "Carry previous reports: ECG, Echo, cholesterol, BP / Sugar reports.",
        ],
      },
      {
        q: "How do I book the CAC test?",
        a: [
          "Register @ iambangalorean.com (Hrdaya Siddhi).",
          "Get a scheduled appointment at Narayana Health, Bangalore Hospitals, Tenet or Kanva Diagnostic Centres.",
          "Show your ID and fill a small consent form.",
          "No admission needed. It is an OPD procedure.",
        ],
      },
      {
        q: "What happens during the CAC test? (10–15 minutes)",
        a: [
          "You lie down on the CT table, on your back.",
          "Small ECG stickers are placed on your chest to track your heartbeat.",
          "The table moves slowly inside the CT scanner.",
          "You will be asked to hold your breath for 5–10 seconds, 2–3 times.",
          "No injection, no dye, no pain, no cut.",
          "The scanner takes pictures of calcium in your heart arteries.",
        ],
      },
      {
        q: "What happens after the CAC test?",
        a: [
          "You can go home immediately, drive, and eat normally.",
          "No rest needed, no side-effects.",
          "Report in 2–4 hours, with your Calcium Score.",
          "Take the report to your doctor / cardiologist for advice.",
        ],
      },
      {
        q: "What happens next, after my CAC score?",
        a: [
          "Score 0: Repeat after 3–5 years and maintain a healthy lifestyle.",
          "Score 1–100: Lifestyle + medicines if the doctor advises.",
          "Score 101+: The doctor may advise a CCTA test to see the exact blockage, then treatment.",
        ],
      },
    ],
  },
];

export default function FaqPage() {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState({}); // { "ccta-0": true }

  useEffect(() => {
    const prev = document.title;
    document.title = "Hrdaya Siddhi FAQs | iambangalorean";
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
    };
  }, []);

  const toggle = (key) => setOpen((o) => ({ ...o, [key]: !o[key] }));

  const allKeys = FAQ_GROUPS.flatMap((g) => g.items.map((_, i) => `${g.id}-${i}`));
  const allOpen = allKeys.every((k) => open[k]);
  const setAll = (value) =>
    setOpen(Object.fromEntries(allKeys.map((k) => [k, value])));

  const groups = FAQ_GROUPS.filter((g) => filter === "all" || g.id === filter);

  return (
    <div className="hrdaya-page faq-page">
      <header className="detail-header">
        <Link to="/" className="site-logo-link" aria-label="Go to home page">
          <img
            src="/iambangalorean.jpeg"
            alt="Bangalorean.com"
            className="detail-site-logo"
          />
        </Link>
        <Link className="back-home-btn" to="/hrdayasiddhi">
          ← Back to Hrdaya Siddhi
        </Link>
      </header>

      <main className="faq-main">
        <div className="faq-branding">
          <div className="faq-branding-left">
            <img src="/lions-logo.png" alt="Lions Club" className="faq-brand-logo" />
            <img src="/leologo.png" alt="LEO Club" className="faq-brand-logo" />
            <img
              src="/district-logo-cropped.png"
              alt="Lions District 317F"
              className="faq-brand-logo"
            />
          </div>
          <img
            src="/hrdaya-siddhi.png"
            alt="Hrdaya Siddhi"
            className="faq-brand-hrdaya"
          />
        </div>

        <section className="faq-hero">
          <span className="faq-tag">HRDAYA SIDDHI • FAQs</span>
          <h1>Frequently Asked Questions</h1>
          <p>Cleanse Your Heart. Everything you need to know about the CAC and CCTA tests.</p>
        </section>

        <div className="faq-toolbar">
          <div className="faq-filters" role="tablist" aria-label="Filter questions">
            {[{ id: "all", label: "All" }, ...FAQ_GROUPS].map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={filter === g.id}
                className={`faq-filter ${filter === g.id ? "active" : ""}`}
                onClick={() => setFilter(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="faq-toggle-all"
            onClick={() => setAll(!allOpen)}
          >
            {allOpen ? "Collapse all ▲" : "Expand all ▼"}
          </button>
        </div>

        {groups.map((group) => (
          <section key={group.id} className="faq-group">
            <h2>{group.title}</h2>
            {group.items.map((item, i) => {
              const key = `${group.id}-${i}`;
              const isOpen = !!open[key];
              return (
                <div className={`faq-item ${isOpen ? "open" : ""}`} key={key}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${key}`}
                    onClick={() => toggle(key)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="faq-answer" id={`faq-panel-${key}`}>
                      {item.intro && <p>{item.intro}</p>}
                      <ul>
                        {item.a.map((line, j) => (
                          <li key={j}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        ))}

        <section className="faq-cta">
          <h2>Ready for your heart screening?</h2>
          <p>Register for the Hrdaya Siddhi program at iambangalorean.com.</p>
          <div className="faq-cta-buttons">
            <Link to="/hrdayasiddhi#register" className="faq-btn faq-btn-primary">
              Register Now →
            </Link>
            <Link to="/hrdayasiddhi/partners/narayana" className="faq-btn faq-btn-outline">
              View Partner Hospitals
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
