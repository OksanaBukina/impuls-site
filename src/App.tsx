import { useState } from "react";

type Language = "pl" | "en";

const copy = {
  pl: {
    nav: ["Społeczność", "Wydarzenia", "Kierunki", "Eksperci", "Dokumenty"],
    navLinks: ["about", "events", "work", "experts", "legal"],
    cta: "Dołącz do nas",
    eyebrow: "Wrocław · Poznań · otwarci na świat",
    titleStart: "Hub Rozwoju IMPULS",
    titleAccent: "otwarta społeczność twórców, inżynierów i edukatorów.",
    intro:
      "Łączymy ludzi, wiedzę i sprzęt. Tworzymy projekty na styku technologii, edukacji i muzyki — w naszych warsztatach i otwartych przestrzeniach miasta.",
    primary: "Dołącz do społeczności",
    secondary: "Najbliższe wydarzenia",
    multilingual:
      "Jesteśmy otwarci na każdy język komunikacji! Rozmawiamy po polsku, angielsku, białorusku, ukraińsku i rosyjsku.",
    stat: "języków, jedna społeczność",
    aboutEyebrow: "Community first",
    aboutTitle: "Przestrzeń, w której wiedza przechodzi z rąk do rąk.",
    aboutText:
      "Hub Rozwoju IMPULS to otwarta, międzynarodowa społeczność inżynierów, makerów, pedagogów, muzyków i twórców. Nie trzeba być ekspertem — wystarczy ciekawość i gotowość do dzielenia się.",
    values: [
      [
        "Otwartość",
        "Budujemy miejsce dostępne bez względu na język, pochodzenie czy doświadczenie.",
      ],
      [
        "Współtworzenie",
        "Nie mamy biernych odbiorców. Każda osoba może wnieść pomysł, wiedzę lub energię.",
      ],
      [
        "Praktyka",
        "Uczymy się, prototypując, naprawiając i tworząc rzeczy, które mają realne zastosowanie.",
      ],
    ],
    workEyebrow: "Co robimy",
    workTitle: "Technologia spotyka edukację. Edukacja spotyka kulturę.",
    projects: [
      {
        number: "01",
        title: "Makerspace & Tech",
        text: "3D-print, skanowanie, laser, elektronika, spawanie oraz naprawa i customizacja rowerów i transportu elektrycznego.",
        tag: "Sprzęt · Naprawa · Prototypy",
      },
      {
        number: "02",
        title: "IMPULS dla dzieci",
        text: "Mobilne i stacjonarne zajęcia z robotyki, modelowania 3D, VR i projektowania graficznego dla dzieci i młodzieży.",
        tag: "Robotyka · 3D · VR",
      },
      {
        number: "03",
        title: "Muzyczny IMPULS",
        text: "Akustyczne i elektroniczne jamy, eksperymenty z dźwiękiem oraz tworzenie obiektów i dekoracji festiwalowych.",
        tag: "Muzyka · Kultura · Art",
      },
    ],
    placesEyebrow: "Nasze miejsca",
    placesTitle: "Dwa miasta. Wspólny kierunek.",
    places: [
      ["Wrocław", "Siedziba", "Centrum społeczności, spotkań i rozwoju nowych inicjatyw."],
      [
        "Poznań",
        "Makerspace · pilot",
        "Pilotażowa pracownia dla projektów technicznych i edukacyjnych.",
      ],
    ],
    joinEyebrow: "Jest miejsce dla Ciebie",
    joinTitle: "Masz pomysł, umiejętność albo po prostu ciekawość?",
    joinText:
      "Przyjdź na spotkanie, zaproponuj warsztat lub zostań osobą wspierającą projekt. IMPULS rozwija się dzięki ludziom.",
    joinCta: "Porozmawiajmy",
    footer: "Otwarta społeczność technologii, edukacji i muzyki.",
  },
  en: {
    nav: ["About", "Events", "Pillars", "Residents", "Legal"],
    navLinks: ["about", "events", "work", "experts", "legal"],
    cta: "Join us",
    eyebrow: "Wrocław · Poznań · open to the world",
    titleStart: "Hub Rozwoju IMPULS",
    titleAccent: "an open community of makers, engineers, and educators.",
    intro:
      "Connecting people, knowledge, and equipment. We build projects at the intersection of technology, education, and music — in our workshops and urban spaces.",
    primary: "Join community",
    secondary: "Upcoming events",
    multilingual:
      "We are open to all languages of communication! Our community speaks Polish, English, Belarusian, Ukrainian, and Russian.",
    stat: "languages, one community",
    aboutEyebrow: "Community first",
    aboutTitle: "A space where knowledge passes from hand to hand.",
    aboutText:
      "Hub Rozwoju IMPULS is an open, international community of engineers, makers, educators, musicians, and creators. You do not need to be an expert — curiosity and a willingness to share are enough.",
    values: [
      [
        "Openness",
        "We build a place accessible regardless of language, background, or experience.",
      ],
      [
        "Co-creation",
        "There are no passive recipients here. Everyone can bring an idea, knowledge, or energy.",
      ],
      [
        "Hands-on",
        "We learn by prototyping, repairing, and creating things with real-world value.",
      ],
    ],
    workEyebrow: "What we do",
    workTitle: "Technology meets education. Education meets culture.",
    projects: [
      {
        number: "01",
        title: "Makerspace & Tech",
        text: "3D printing and scanning, laser, electronics, welding, plus repair and customisation of bikes and electric transport.",
        tag: "Equipment · Repair · Prototypes",
      },
      {
        number: "02",
        title: "IMPULS for kids",
        text: "Mobile and on-site robotics, 3D modelling, VR, and graphic design classes for children and teenagers.",
        tag: "Robotics · 3D · VR",
      },
      {
        number: "03",
        title: "Muzyczny IMPULS",
        text: "Acoustic and electronic jams, sound experiments, and the creation of art objects and festival decorations.",
        tag: "Music · Culture · Art",
      },
    ],
    placesEyebrow: "Our places",
    placesTitle: "Two cities. One direction.",
    places: [
      ["Wrocław", "Headquarters", "The heart of our community, meetups, and new initiatives."],
      ["Poznań", "Makerspace · pilot", "A pilot workshop for technical and educational projects."],
    ],
    joinEyebrow: "There is room for you",
    joinTitle: "Have an idea, a skill, or simply curiosity?",
    joinText:
      "Come to a meetup, propose a workshop, or support a project. IMPULS grows through people.",
    joinCta: "Let’s talk",
    footer: "An open community for technology, education, and music.",
  },
};

const detail = {
  pl: {
    eventsEyebrow: "Kalendarz wydarzeń",
    eventsTitle: "Spotkajmy się w mieście.",
    eventsNote: "Nasze wydarzenia są mobilne — dokładna lokalizacja zależy od formatu spotkania.",
    events: [
      ["Makerspace · DIY", "POZNAŃ", "Wkrótce", "Warsztat rowerowy · lokalizacja pilotażowa"],
      ["Muzyczny Jam", "WROCŁAW", "Wkrótce", "Partnerski klub · lokalizacja do potwierdzenia"],
      ["Dzieci · Edu", "WROCŁAW", "Wkrótce", "Centrum Sektor 3 · planowane"],
    ],
    details: "Szczegóły",
    residentsEyebrow: "Eksperci i rezydenci",
    residentsTitle: "Ludzie są najważniejszą infrastrukturą.",
    residentsIntro:
      "Poznaj osoby, które dzielą się praktyką, sprzętem i doświadczeniem. Profile i linki zostaną opublikowane po akceptacji każdego uczestnika.",
    residents: [
      ["Egor", "Warsztat rowerowy · customizacja", "Poznań", "PL · RU"],
      ["Oksana Bukina", "Edukacja · zarządzanie projektami", "Wrocław", "PL · EN · RU"],
      ["Sergey Chistov", "Produkcja · 3D · laser", "Wrocław / Poznań", "PL · EN · RU"],
      ["Vadim Voytkevich", "Gry edukacyjne · 3D / VR", "Wrocław", "PL · EN · RU"],
      ["Sergey & Danila", "Audio · diagnostyka · upgrade", "Wrocław", "PL · RU"],
      ["Zhenya & Dima", "Spawanie · konstrukcje · art", "Wrocław", "PL · RU"],
      ["Andrey", "Scenografia · festiwale", "Wrocław", "PL · RU"],
      ["Dima", "E-bike · naprawa · 3D", "Wrocław", "PL · RU"],
      ["Ales", "Marketing internetowy", "Wrocław", "PL · EN · BY"],
    ],
    legalEyebrow: "Legal & Grants",
    legalTitle: "Transparentnie i oficjalnie.",
    goalsTab: "Cele statutowe § 8",
    methodsTab: "Sposoby realizacji § 9",
    docsTab: "Dokumenty",
    goals: [
      "Propagowanie wiedzy technicznej, ruchu „maker” (DIY) oraz innowacyjności.",
      "Wspieranie i rozwój interdyscyplinarnych badań naukowo-badawczych.",
      "Tworzenie otwartej infrastruktury (Maker Space) dla edukacji i twórczości.",
      "Wspieranie kultury, sztuki, ochrony dóbr kultury i dziedzictwa narodowego.",
      "Wspieranie rozwoju wspólnot i społeczności lokalnych oraz rozwoju przedsiębiorczości.",
      "Działalność na rzecz dzieci i młodzieży, w tym wypoczynku dzieci i młodzieży.",
      "Promocja i organizacja wolontariatu oraz działalność charytatywna.",
      "Wspieranie ekologii i ochrony zwierząt oraz ochrony dziedzictwa przyrodniczego.",
    ],
    methods: [
      "Prowadzenie otwartego warsztatu oraz udostępnianie specjalistycznego sprzętu i narzędzi.",
      "Organizowanie szkoleń, warsztatów, wykładów, seminariów i konferencji.",
      "Organizowanie wydarzeń kulturalnych, wystaw, koncertów, festiwali i pokazów.",
      "Wydawanie publikacji, książek, czasopism i materiałów edukacyjnych.",
      "Współpracę z organami administracji publicznej oraz innymi organizacjami pozarządowymi.",
      "Organizowanie wymiany międzykulturowej oraz wyjazdów studyjnych.",
    ],
    documents: [
      "Statut Stowarzyszenia Hub Rozwoju IMPULS",
      "Regulamin Walnego Zebrania i Zarządu",
      "Regulamin Korzystania z Przestrzeni i Sprzętu (Makerspace BHP)",
      "Polityka Prywatności i RODO",
    ],
    docsNote: "Pliki PDF zostaną podłączone po ich zatwierdzeniu.",
    partners: "Partnerzy i przyjaciele",
    partnersList: [
      "Fundacja Umbrella",
      "Warsztat rowerowy Egora",
      "Wrocławski Hackerspace",
      "Centrum 3Dby3D",
      "Szkoła Course SI",
    ],
    languages: "Ankietę możesz wypełnić w dowolnym języku: PL · EN · RU · BY · UA",
  },
  en: {
    eventsEyebrow: "Events calendar",
    eventsTitle: "Meet us around the city.",
    eventsNote: "Our events are mobile — the exact location depends on the format.",
    events: [
      ["Makerspace · DIY", "POZNAŃ", "Coming soon", "Bike workshop · pilot location"],
      ["Music Jam", "WROCŁAW", "Coming soon", "Partner venue · to be confirmed"],
      ["Kids · Edu", "WROCŁAW", "Coming soon", "Centrum Sektor 3 · planned"],
    ],
    details: "Details",
    residentsEyebrow: "Experts & residents",
    residentsTitle: "People are our most important infrastructure.",
    residentsIntro:
      "Meet the people who share their practice, equipment, and experience. Profiles and links will be published after each participant’s approval.",
    residents: [
      ["Egor", "Bike workshop · customisation", "Poznań", "PL · RU"],
      ["Oksana Bukina", "Education · project management", "Wrocław", "PL · EN · RU"],
      ["Sergey Chistov", "Production · 3D · laser", "Wrocław / Poznań", "PL · EN · RU"],
      ["Vadim Voytkevich", "Educational games · 3D / VR", "Wrocław", "PL · EN · RU"],
      ["Sergey & Danila", "Audio · diagnostics · upgrade", "Wrocław", "PL · RU"],
      ["Zhenya & Dima", "Welding · structures · art", "Wrocław", "PL · RU"],
      ["Andrey", "Scenography · festivals", "Wrocław", "PL · RU"],
      ["Dima", "E-bike · repair · 3D", "Wrocław", "PL · RU"],
      ["Ales", "Digital marketing", "Wrocław", "PL · EN · BY"],
    ],
    legalEyebrow: "Legal & Grants",
    legalTitle: "Transparent and official.",
    goalsTab: "Statutory goals § 8",
    methodsTab: "Implementation § 9",
    docsTab: "Documents",
    goals: [
      'Promoting technical knowledge, the "maker" (DIY) movement, and innovation.',
      "Supporting and developing interdisciplinary scientific research.",
      "Creating open infrastructure (Maker Space) for education and creativity.",
      "Supporting culture, art, and the protection of cultural goods and national heritage.",
      "Supporting the development of local communities and entrepreneurship.",
      "Activities for children and youth, including youth leisure and education.",
      "Promoting and organizing volunteering and charitable activities.",
      "Supporting ecology, recycling/upcycling, animal protection, and natural heritage.",
    ],
    methods: [
      "Running an open workshop and providing access to specialized equipment and tools.",
      "Organizing trainings, workshops, lectures, seminars, and conferences.",
      "Organizing cultural events, exhibitions, concerts, jam sessions, festivals, and shows.",
      "Publishing books, periodicals, and educational materials.",
      "Cooperating with public administration bodies and other NGOs.",
      "Organizing intercultural exchanges and study visits.",
    ],
    documents: [
      "Statute of Hub Rozwoju IMPULS",
      "General Assembly and Board Regulations",
      "Space and Equipment Use Regulations (Makerspace H&S)",
      "Privacy Policy and GDPR",
    ],
    docsNote: "PDF files will be linked after their approval.",
    partners: "Partners & friends",
    partnersList: [
      "Fundacja Umbrella",
      "Egor’s Bike Workshop",
      "Wrocławski Hackerspace",
      "Centrum 3Dby3D",
      "Szkoła Course SI",
    ],
    languages: "You can complete the form in any language: PL · EN · RU · BY · UA",
  },
};

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("pl");
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<"goals" | "methods" | "docs">("goals");
  const t = copy[language];
  const d = detail[language];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Hub Rozwoju IMPULS">
          <img src="/impuls-logo.jpg" alt="" />
          <span className="location-badge">Wrocław · Poznań</span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Główna nawigacja">
          {t.nav.map((item, index) => (
            <a key={item} href={`#${t.navLinks[index]}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            {(["pl", "en"] as Language[]).map((lang) => (
              <button
                className={language === lang ? "active" : ""}
                key={lang}
                onClick={() => setLanguage(lang)}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <a className="header-cta" href="#join">
            {t.cta}
          </a>
          <button
            className={menuOpen ? "menu-button is-open" : "menu-button"}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span />
              {t.eyebrow}
            </div>
            <h1>
              {t.titleStart}
              <br />
              <em>{t.titleAccent}</em>
            </h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#join">
                {t.primary}
                <Arrow />
              </a>
              <a className="text-link" href="#events">
                {t.secondary}
                <Arrow />
              </a>
            </div>
          </div>

          <div className="hero-visual logo-visual">
            <img src="/impuls-logo.jpg" alt="IMPULS — Wrocław i Poznań" />
            <div className="logo-caption">
              <span>WROCŁAW</span>
              <i />
              <span>POZNAŃ</span>
            </div>
          </div>

          <div className="language-banner">
            <div className="globe-icon" aria-hidden="true">
              <span />
            </div>
            <p>{t.multilingual}</p>
            <div className="language-count">
              <b>5</b>
              <span>{t.stat}</span>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-kicker">{t.aboutEyebrow}</div>
          <div className="section-main">
            <h2>{t.aboutTitle}</h2>
            <p className="large-copy">{t.aboutText}</p>
            <div className="values-grid">
              {t.values.map(([title, text], index) => (
                <article className="value" key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="events-section" id="events">
          <div className="events-heading">
            <div>
              <div className="section-kicker">{d.eventsEyebrow}</div>
              <h2>{d.eventsTitle}</h2>
            </div>
            <p>{d.eventsNote}</p>
          </div>
          <div className="events-grid">
            {d.events.map(([category, city, date, location], index) => (
              <article className="event-card" key={category}>
                <div className="event-index">0{index + 1}</div>
                <div className="event-tags">
                  <span>{category}</span>
                  <b>{city}</b>
                </div>
                <h3>{date}</h3>
                <p>{location}</p>
                <div className="event-bottom">
                  <span>PL · EN · RU · BY · UA</span>
                  <span className="event-link">
                    {d.details}
                    <Arrow />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work" id="work">
          <div className="work-heading">
            <div className="section-kicker light">{t.workEyebrow}</div>
            <h2>{t.workTitle}</h2>
          </div>
          <div className="project-list">
            {t.projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <div className={`project-symbol symbol-${project.number}`}>
                    <i />
                  </div>
                </div>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                </div>
                <small>{project.tag}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="section places" id="places">
          <div className="section-kicker">{t.placesEyebrow}</div>
          <div className="section-main">
            <h2>{t.placesTitle}</h2>
            <div className="places-grid">
              {t.places.map(([city, type, text], index) => (
                <article className="place-card" key={city}>
                  <div className="city-number">0{index + 1}</div>
                  <div className="place-content">
                    <span>{type}</span>
                    <h3>{city}</h3>
                    <p>{text}</p>
                    <div className="place-line">
                      <i />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="residents" id="experts">
          <div className="residents-heading">
            <div className="section-kicker">{d.residentsEyebrow}</div>
            <h2>{d.residentsTitle}</h2>
            <p>{d.residentsIntro}</p>
          </div>
          <div className="residents-grid">
            {d.residents.map(([name, role, city, languages], index) => (
              <article className="resident-card" key={name}>
                <div className={`resident-avatar avatar-${(index % 4) + 1}`}>
                  {name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <span>{city}</span>
                <h3>{name}</h3>
                <p>{role}</p>
                <small>{languages}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="legal" id="legal">
          <div className="legal-heading">
            <div className="section-kicker">{d.legalEyebrow}</div>
            <h2>{d.legalTitle}</h2>
          </div>
          <div className="legal-panel">
            <div className="legal-tabs" role="tablist">
              {(
                [
                  ["goals", d.goalsTab],
                  ["methods", d.methodsTab],
                  ["docs", d.docsTab],
                ] as const
              ).map(([key, label]) => (
                <button
                  className={legalTab === key ? "active" : ""}
                  key={key}
                  onClick={() => setLegalTab(key)}
                  role="tab"
                  aria-selected={legalTab === key}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="legal-content" role="tabpanel">
              {legalTab !== "docs" ? (
                <ol>
                  {(legalTab === "goals" ? d.goals : d.methods).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              ) : (
                <div className="documents-list">
                  {d.documents.map((document) => (
                    <div key={document}>
                      <span>PDF</span>
                      <p>{document}</p>
                      <b>—</b>
                    </div>
                  ))}
                  <small>{d.docsNote}</small>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="partners">
          <div className="section-kicker">{d.partners}</div>
          <div className="partners-list">
            {d.partnersList.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </section>

        <section className="join" id="join">
          <div>
            <div className="section-kicker light">{t.joinEyebrow}</div>
            <h2>{t.joinTitle}</h2>
          </div>
          <div className="join-copy">
            <p>{t.joinText}</p>
            <small className="join-languages">{d.languages}</small>
            <a className="button button-light" href="#contact">
              {t.joinCta}
              <Arrow />
            </a>
          </div>
          <div className="join-ring" aria-hidden="true">
            <span>+</span>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <img src="/impuls-logo.jpg" alt="IMPULS" />
        </a>
        <p>{t.footer}</p>
        <div className="footer-meta" id="contact">
          <span>Wrocław · Poznań</span>
          <span>PL · EN · BY · UA · RU</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
