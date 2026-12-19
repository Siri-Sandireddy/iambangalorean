import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import "./PartnersPage.css";

/* =========================================================
   HOW TO UPDATE THIS PAGE
   - Logo: put the file in /public/partners/ and set  logo: "/partners/narayana.png"
   - MOU : put the PDF in /public/partners/ and set   mou:  "/partners/narayana-mou.pdf"
   While logo / mou are null, a placeholder is shown automatically.
========================================================= */

// Builds a Google Maps search link from an address (used where we have no saved share link)
const mapLink = (q) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const PARTNERS = [
  {
    id: "narayana",
    badge: "CARDIAC & MULTISPECIALITY",
    name: "Narayana Health",
    logo: "/partners/narayana.jpg",
    mou: null,
    photo: "/partners/narayana-mou-photo.jpeg",
    photoCaption:
      "MOU exchange with Mr. Varghese P John, Facility Director – KS Narayana Hospital, Banashankari",
    offer: {
      title: "Narayana Health Exclusive Offer for ‘Hrdaya Siddhi’",
      items: [
        { name: "CAC", detail: "Calcium Score" },
        { name: "CCTA", detail: "CT Angiography" },
        {
          name: "OHMP",
          detail: "Narayana One Health Member Access Plan",
        },
      ],
      priceLabel: "All the above for",
      price: "Rs. 8,000/-",
      priceWords: "(Eight Thousand Only)",
      priceNote: "at KS Narayana Hospital in Banshankari 3rd Stage",
      registerText: "Please click here to register",
      registerLabel: "Register Here →",
      registerUrl: "/hrdayasiddhi#register",
    },
    aboutTitle: "About Narayana Health",
    about: [
      "Narayana Health combines cutting-edge technology with genuine compassion to deliver exceptional care at affordable costs. With over two decades of excellence and millions served, we've proven that world-class healthcare can be accessible to all.",
    ],
    milestones: [
      {
        year: "2023",
        title: "Guinness World Record",
        text: "Sets a Guinness World Record for conducting the highest number of ECGs in a single day at a single venue.",
      },
      {
        year: "CAP",
        title: "CAP Accreditation",
        text: "Narayana Health – Laboratory Services gets the prestigious CAP accreditation, becoming the first hospital in South India and the fourth in India to achieve this distinction.",
      },
      {
        year: "JCI",
        title: "JCI Enterprise Accreditation",
        text: "Narayana Health gets International JCI Enterprise Accreditation, becoming the first hospital group in the country to achieve this milestone.",
      },
    ],
    branches: [
      {
        name: "Banashankari",
        address:
          "634, Outer Ring Rd, 2nd Phase, TMC Layout, Banashankari 3rd Stage, Banashankari, Bengaluru, Karnataka 560085",
        phone: "",
        mapUrl: "https://maps.app.goo.gl/TFHt1XssmxnCYRny9",
      },
    ],
    contact: {
      title: "Contact for Booking Appointment",
      name: "Deeksha",
      org: "KS Narayana Health, Banashankari",
      note: "Call this number to book your appointment.",
      phone: "+91 91879 12618",
    },
    registerUrl: "/hrdayasiddhi#register",
  },
  {
    id: "bangalore-hospitals",
    badge: "BENGALURU HOSPITAL CARE",
    name: "Bangalore Hospitals",
    logo: "/partners/bangalore-hospitals.jpg",
    mou: null,
    aboutTitle: "About Bangalore Hospitals",
    about: [
      "For over 30 years, Bangalore Hospitals has delivered compassionate, cutting-edge care. With two convenient locations in Jayanagar and Kengeri, we’re here to put your health first, every step of the way.",
      "Our Legacy: Bangalore Hospitals, established in 1991 in Jayanagar, stands as a testament to our commitment to healthcare excellence. Founded by visionaries with a passion for transformative healthcare, our institution has been at the forefront of medical advancements in Bangalore. We’ve earned the trust of the community through decades of dedicated service, setting benchmarks in patient care and clinical excellence.",
      "Expanding our mission, Bangalore Hospitals proudly opened a second, state-of-the-art 150-bed tertiary care facility in Kengeri, making advanced, affordable healthcare accessible to more communities.",
      "Our Vision: To be a trusted leader in healthcare, transforming neighborhood hospitals into centers of excellence, innovation, and compassion. We envision a future where every patient in India has access to the most advanced medical technology and world-class care without the need to seek treatment abroad. Through integrity, expertise, and patient-first values, we aim to set new standards in healthcare, making quality treatment accessible, ethical, and life-changing.",
    ],
    milestones: [],
    branches: [
      {
        name: "Basavanagudi",
        address:
          "202, Rashtriya Vidyalaya Rd, 2nd Block, Basavanagudi, Bengaluru, Karnataka 560004",
        phone:
          "+91 83173 10513 (Appointments) • +91 70192 29842 / 080 4118 7600 (Emergency 24/7)",
        mapUrl: "https://maps.app.goo.gl/xuyvGSkiynz53AYz9",
      },
      {
        name: "Kengeri",
        address:
          "1st Block, 3P/2, 60 Feet Rd, Behind Shirke Apartment, Jnanabharathi Layout, Valgerahalli, Kengeri Satellite Town, Bengaluru, Karnataka 560059",
        phone:
          "+91 90908 04680 (Appointments) • +91 96921 08108 / 080 4118 7600 (Emergency 24/7)",
        mapUrl: mapLink(
          "Bangalore Hospitals, 1st Block, 3P/2, 60 Feet Rd, Jnanabharathi Layout, Valgerahalli, Kengeri Satellite Town, Bengaluru 560059"
        ),
      },
    ],
    registerUrl: "/hrdayasiddhi#register",
  },
  {
    id: "tenet",
    badge: "DIAGNOSTICS & IMAGING",
    name: "Tenet Diagnostics",
    logo: "/partners/tenet.jpg",
    mou: null,
    photo: "/partners/tenet-mou-photo.jpeg",
    photoCaption: "MOU exchange with Tenet Diagnostics",
    offer: {
      title: "Tenet Diagnostics — Special Offer for Hrdaya Siddhi Members",
      items: [
        { name: "CCTA", detail: "CT Coronary Angio" },
        { name: "CAC", detail: "CT Calcium Score" },
      ],
      priceLabel: "Exclusive Price",
      price: "Rs. 8,500/-",
      priceWords: "(all inclusive) per person",
      priceNote:
        "Payment, Service and Responsibility will be with ‘Tenet Diagnostics Pvt Ltd’",
      registerText: "Please click here to register",
      registerLabel: "Register Here →",
      registerUrl: "/hrdayasiddhi#register",
    },
    aboutTitle: "Tenet Medcorp Private Limited",
    about: [
      "Tenet Medcorp Private Limited is a company incorporated with the objective of establishing high quality diagnostic laboratories across India under the brand name of Tenet Diagnostics.",
      "At Tenet, we are committed to actively partnering with corporate clients to offer comprehensive health screening services. We also provide occupational health education and expert guidance on health risks, including exposure to specific workplace hazards.",
      "We leverage cutting-edge technology and advanced diagnostic tools to ensure precision, efficiency, and accuracy in every test we conduct. Our state-of-the-art laboratories are designed to meet global standards, ensuring that patients and partners alike receive the highest quality of diagnostic care.",
      "Tenet’s values, which guide Tenet Diagnostics’ mission every day, are an expression of the vision and intent of our founders.",
    ],
    milestones: [],
    branches: [
      {
        name: "Jayanagar",
        address:
          "No. 6a, 6, 27th Cross, 7th Block, Jayanagar, Bengaluru, Karnataka 560070",
        phone: "+91 80 4936 4444",
        mapUrl: "https://share.google/EDnAo2XrvXAe08XIl",
      },
      {
        name: "Sadashivanagar",
        address:
          "No. 40/43, 8th Main Road, 5th Cross, Sadashivanagar, Bengaluru, Karnataka 560080",
        phone: "",
        mapUrl: mapLink(
          "Tenet Diagnostics, No. 40/43, 8th Main Road, 5th Cross, Sadashivanagar, Bengaluru 560080"
        ),
      },
    ],
    registerUrl: "/hrdayasiddhi#register",
  },
  {
    id: "kanva",
    badge: "DIAGNOSTIC SERVICES",
    name: "Kanva Diagnostic Services",
    logo: "/partners/kanva.png",
    mou: null,
    aboutTitle: "About Us",
    about: [
      "Kanva Diagnostic Services Private Limited was started on 7th April 1996 on World Health Day at Ramamandir Road, Rajajinagar. This occasion was attended and blessed by Sri Sri Balagangadharanatha Swamiji of Adichunchanagiri Mutt. The august presence of my favorite teachers Mr Subbarayappa Sir, Dr K G Das Sir, Justice K Ramachandraiah and Justice Venkataraman made this occasion an indelible event.",
      "We provided commendable health care facilities with impeccable accuracy and courteous, impressive service, and within two years we got a resounding success. In April 2002, Kanva became a Private Limited Company, and on 31st October 2002 we moved to the current premises, #2/10, 4th N Block, Dr Rajkumar Road, Rajajinagar, Bangalore – 560056, which was blessed by the presence of Sri Sri Balagangadharanatha Swamiji of Adichunchanagiri Mutt & Sri Sri Shivakumara Swamiji of Siddaganga Mutt.",
      "Kanva Diagnostic Services Private Limited today is considered to be one of the best Diagnostic Centres of the city. It is known for affable, affordable, efficient, chivalrous services. Our medical fraternity and the staff are considerate, courteous, gracious and polite. Our centre is known for its hygienic and friendly ambience.",
      "We are proud to say that, having achieved a good name and reputation and sensing the inadequacy of cancer care facilities, we have extended the establishment to our newly built centre on 21st February 2019 at #744, 11th Block, 2nd Stage, Nagarbhavi, Bangalore – 560072. We have upgraded the technology to 3 Tesla MRI, 128 slice CT, PET scan, Gamma Camera, Chemotherapy units, Lithotripsy, CBCT for Dental Care along with most of the advanced diagnostic services under one roof.",
      "Dear Colleagues, all these accomplishments were possible and achievable only with your constant help, support and advice.",
      "We shall strive hard in future too to provide state-of-the-art facilities to the common man.",
      "It is said, “When God could not come to the earth to serve mankind, He created the Doctors.” This is very true, dear friends. Let us continue our journey of fulfilling our duties to humanity and attain the peak.",
    ],
    milestones: [],
    branches: [
      {
        name: "Rajajinagar",
        address:
          "#2/10, Dr. Rajkumar Road, 4th N Block, Rajajinagar, Bengaluru – 560010",
        phone: "+91 96202 20465 (Help Desk / WhatsApp) • 080 6909 4001",
        mapUrl: "https://share.google/YaCYHC6HQl8FI8Uym",
      },
      {
        name: "Nagarbhavi",
        address:
          "#744, 11th Block, 2nd Stage, Nagarbhavi, Bengaluru – 560072",
        phone: "+91 93530 26989 (Help Desk) • 080 6923 2222",
        mapUrl: mapLink(
          "Kanva Diagnostic Services, #744, 11th Block, 2nd Stage, Nagarbhavi, Bengaluru 560072"
        ),
      },
      {
        name: "Koramangala",
        address:
          "#15, RK Shroff Towers, AVS Compound, 80 Ft Road, 4th Block, Koramangala, Bengaluru – 560034",
        phone: "+91 90350 71444 (Home Sample) • 080 6942 4444",
        mapUrl: mapLink(
          "Kanva Diagnostic Services, RK Shroff Towers, AVS Compound, 80 Ft Road, 4th Block, Koramangala, Bengaluru 560034"
        ),
      },
    ],
    registerUrl: "/hrdayasiddhi#register",
  },
];

function PartnerLogo({ partner }) {
  if (partner.logo) {
    return (
      <img
        src={partner.logo}
        alt={`${partner.name} logo`}
        className="pp-partner-logo-img"
      />
    );
  }
  const initials = partner.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="pp-partner-logo-placeholder" aria-label={`${partner.name} logo`}>
      {initials}
    </div>
  );
}

export default function PartnerDetailPage() {
  const { partnerId } = useParams();
  const partner = PARTNERS.find((p) => p.id === partnerId);

  // Keep these pages out of search engines: they are only reachable from the
  // Hrdaya Siddhi "Partners" section, never from the main navigation.
  useEffect(() => {
    if (!partner) return;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const prevTitle = document.title;
    document.title = `${partner.name} | Hrdaya Siddhi Partner`;
    window.scrollTo(0, 0);
    return () => {
      document.head.removeChild(meta);
      document.title = prevTitle;
    };
  }, [partner]);

  if (!partner) return <Navigate to="/hrdayasiddhi" replace />;

  const others = PARTNERS.filter((p) => p.id !== partner.id);

  return (
    <div className="hrdaya-page pp-page">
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

      <main className="pp-main">
        {/* 1. Lions / LEO / District logos + Hrdaya Siddhi logo */}
        <div className="pp-branding">
          <div className="pp-branding-left">
            <img src="/lions-logo.png" alt="Lions Club" className="pp-brand-logo" />
            <img src="/leologo.png" alt="LEO Club" className="pp-brand-logo" />
            <img
              src="/district-logo-cropped.png"
              alt="Lions District 317F"
              className="pp-brand-logo"
            />
          </div>
          <img
            src="/hrdaya-siddhi.png"
            alt="Hrdaya Siddhi"
            className="pp-brand-hrdaya"
          />
        </div>

        {/* 2. Title */}
        <section className="pp-hero">
          <span className="pp-tag">{partner.badge}</span>
          <h1>{partner.name}</h1>
          <p className="pp-hero-sub">
            Hospital &amp; Diagnostic Partner for the Hrdaya Siddhi Project
          </p>
        </section>

        {/* 3. Objective + Our Approach */}
        <section className="pp-objective-grid">
          <div className="pp-objective">
            <h2>Objective</h2>
            <p>
              Hrdaya Siddhi aims to spread heart-attack awareness and make early
              detection easy and affordable for every Bangalorean.
            </p>
          </div>
          <div className="pp-objective">
            <h2>Our Approach</h2>
            <p>
              We work with trusted hospitals and diagnostic centres across
              Bengaluru so that anyone can get a heart screening close to home,
              with clear information on where to go and how to register.
            </p>
          </div>
        </section>

        {/* 4. Partner introduction + logo */}
        <section className="pp-intro">
          <div className="pp-intro-logo">
            <PartnerLogo partner={partner} />
          </div>
          <div className="pp-intro-text">
            <h2>{partner.aboutTitle}</h2>
            {partner.about.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        {partner.milestones.length > 0 && (
          <section className="pp-milestones">
            {partner.milestones.map((m) => (
              <div className="pp-milestone" key={m.title}>
                <span className="pp-milestone-year">{m.year}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </section>
        )}

        {/* 5. MOU */}
        <section className="pp-card">
          <h2>MOU with the Partner</h2>
          {partner.mou ? (
            <a
              href={partner.mou}
              target="_blank"
              rel="noreferrer"
              className="pp-btn pp-btn-outline"
            >
              View MOU (PDF) ↗
            </a>
          ) : null}
          {(partner.photo || partner.offer) && (
            <div className="pp-photo-offer">
              {partner.photo && (
                <figure className="pp-photo">
                  <img
                    src={partner.photo}
                    alt={partner.photoCaption || partner.name}
                  />
                  {partner.photoCaption && (
                    <figcaption>{partner.photoCaption}</figcaption>
                  )}
                </figure>
              )}

              {partner.offer && (
                <div className="pp-offer">
                  <div className="pp-offer-head">
                    <span className="pp-offer-tag">EXCLUSIVE OFFER</span>
                    <img
                      src="/hrdaya-siddhi.png"
                      alt="Hrdaya Siddhi"
                      className="pp-offer-hrdaya"
                    />
                  </div>
                  <h3>{partner.offer.title}</h3>
                  <ul className="pp-offer-list">
                    {partner.offer.items.map((it) => (
                      <li key={it.name}>
                        <strong>{it.name}</strong>
                        <span>{it.detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pp-offer-price">
                    <span>{partner.offer.priceLabel}</span>
                    <strong>{partner.offer.price}</strong>
                    <span>{partner.offer.priceWords}</span>
                  </div>
                  <p className="pp-offer-note">{partner.offer.priceNote}</p>
                  <p className="pp-offer-register-text">
                    {partner.offer.registerText}
                  </p>
                  <Link
                    to={partner.offer.registerUrl}
                    className="pp-btn pp-btn-primary"
                  >
                    {partner.offer.registerLabel}
                  </Link>
                </div>
              )}
            </div>
          )}
        </section>

        {/* 6. Address for tests: hospital name, then one box per branch */}
        <section className="pp-card">
          <h2>Address for the Test</h2>
          <p className="pp-loc-hospital">{partner.name}</p>
          <div className="pp-branch-grid">
            {partner.branches.map((b) => (
              <div className="pp-branch-box" key={b.name}>
                <h3>{b.name}</h3>
                <p className="pp-branch-address">{b.address}</p>
                {b.phone && <p className="pp-muted">📞 {b.phone}</p>}
                <a
                  href={b.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pp-btn pp-btn-outline"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            ))}
            {partner.contact && (
              <div className="pp-branch-box pp-contact-box">
                <h3>{partner.contact.title}</h3>
                <p className="pp-contact-name">
                  {partner.contact.name}
                  <span>{partner.contact.org}</span>
                </p>
                <p className="pp-branch-address">{partner.contact.note}</p>
                <a
                  href={`tel:${partner.contact.phone.replace(/\s+/g, "")}`}
                  className="pp-btn pp-btn-primary"
                >
                  📞 {partner.contact.phone}
                </a>
              </div>
            )}
          </div>
        </section>

        {/* 7. Register */}
        <section className="pp-card pp-register-card">
          <h2>Register for the Test / Hrdaya Siddhi Program</h2>
          <p>Book your Hrdaya Siddhi heart screening at this centre.</p>
          <Link to={partner.registerUrl} className="pp-btn pp-btn-primary">
            Register Now →
          </Link>
        </section>

        <section className="pp-others">
          <h3>Other Hrdaya Siddhi Partners</h3>
          <div className="pp-others-row">
            {others.map((o) => (
              <Link key={o.id} to={`/hrdayasiddhi/partners/${o.id}`}>
                {o.name} →
              </Link>
            ))}
          </div>
        </section>

        <p className="pp-footnote">
          Hrdaya Siddhi only shares information about partner hospitals and
          diagnostic centres. All medical services are the responsibility of the
          respective healthcare provider.
        </p>
      </main>
    </div>
  );
}
