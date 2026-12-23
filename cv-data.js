// cv-data.js — Reads cv-data.csv and builds CV_DATA (EN), CV_DATA_DE (DE), and CV_DATA_FR (FR)

const FALLBACK_CV_DATA = {
  "site": {
    "brand": "PORTFOLIO",
    "brandAccent": ".",
    "pageTitle": "Ahmad AbuAuf | Product & Technology",
    "metaDescription": "Professional portfolio and interactive resume",
    "copyrightName": "Ahmad AbuAuf",
    "footerTagline": "Designed to communicate clarity, capability, and impact."
  },
  "hero": {
    "eyebrow": "PRODUCT • TECHNOLOGY • TRANSFORMATION",
    "headlineLines": [
      "Building Products.",
      "<em>Transforming</em>",
      "Processes."
    ],
    "summary": "I connect business needs with technology, turning complex challenges into practical products, automated processes, and measurable outcomes.",
    "ctaPrimary": {
      "label": "Contact me ↗",
      "href": "#contact"
    },
    "cvDownload": {
      "label": "Download CV ↓",
      "url": "/Resume/assets/AhmadAbuAuf_ean_en.pdf",
      "alertWhenEmpty": "Replace cvDownload.url in cv-data.js with your CV PDF file path."
    },
    "linkedin": {
      "label": "LinkedIn ↗",
      "url": "https://www.linkedin.com/in/ahmadauf/"
    },
    "editHint": "",
    "profile": {
      "imageUrl": "/Resume/assets/profile.jpeg",
      "placeholderTitle": "Add your profile photo",
      "placeholderSubtitle": "Recommended: portrait image",
      "uploadLabel": "Upload image",
      "badgeText": "OPEN TO OPPORTUNITIES"
    }
  },
  "about": {
    "eyebrow": "A LITTLE ABOUT ME",
    "heading": "Beyond the Job Title",
    "intro": "A multidisciplinary technology professional working across product thinking, engineering execution, and business transformation.",
    "paragraphs": [
      "I am a technology and product professional with experience across product development, test automation, RPA, and digital transformation in sectors including telecommunications, insurance, healthcare, and the public sector.",
      "My approach combines structured problem-solving, stakeholder collaboration, and a practical understanding of technology. I enjoy translating business challenges into clear priorities, scalable solutions, and outcomes that make a difference."
    ],
    "editHint": "",
    "pillars": [
      {
        "title": "01 / Product & Project Management",
        "subtitle": "From requirements to outcomes.",
        "detail": "Bringing structure to ambiguity: clarifying needs, prioritizing backlogs, aligning stakeholders, and guiding delivery."
      },
      {
        "title": "02 / Automation & Engineering",
        "subtitle": "Building quality into delivery.",
        "detail": "Designing reliable automation approaches, improving test coverage, and connecting engineering practices to delivery quality."
      },
      {
        "title": "03 / Digital Transformation",
        "subtitle": "Making change practical.",
        "detail": "Identifying opportunities to simplify operations through RPA, low-code platforms, emerging technologies, and process redesign."
      }
    ]
  },
  "experience": {
    "eyebrow": "CAREER JOURNEY",
    "heading": "Where I’ve Made an Impact",
    "intro": "A selection of roles and contributions. Expand each entry to explore responsibilities and achievements.",
    "items": [
      {
        "logo": "/Resume/assets/expleo.jpeg",
        "company": "Expleo Group",
        "role": "Senior Test Automation Engineer",
        "meta": "Cologne, Germany • Aug 2022 – Sep 2024",
        "defaultOpen": true,
        "summary": "Supported quality engineering and automation initiatives across enterprise environments and multiple business domains.",
        "bullets": [
          "Designed and maintained automated test solutions for web, desktop, SAP, and database applications.",
          "Worked with cross-functional teams to improve test strategy, delivery confidence, and release quality.",
          "Applied automation frameworks and tools including Selenium, Playwright, Cypress, UFT, Tosca, and JavaScript/Java.",
          "Contributed to measurable improvements in testing efficiency and execution time."
        ],
        "tags": [
          "Test Automation",
          "Quality Engineering",
          "Selenium",
          "Playwright",
          "Agile"
        ]
      },
      {
        "logo": "/Resume/assets/vois.jpeg",
        "company": "Vodafone Intelligent Solutions (VOIS)",
        "role": "Project Manager / RPA & Digital Solutions",
        "meta": "Cairo, Egypt • Apr 2020 – Jul 2022",
        "defaultOpen": false,
        "summary": "Coordinated digital solution initiatives spanning automation, customer care, and emerging technology.",
        "bullets": [
          "Supported delivery of UiPath RPA solutions for customer-care processes.",
          "Worked on digital product concepts involving augmented reality and connected devices.",
          "Collaborated on Power Apps and AI-enabled solutions, requirements, prioritization, and delivery.",
          "Used agile practices and continuous-improvement methods to coordinate stakeholders and teams."
        ],
        "tags": [
          "RPA",
          "UiPath",
          "Product Delivery",
          "Power Platform",
          "Scrum"
        ]
      },
      {
        "logo": "/Resume/assets/expleo.jpeg",
        "company": "Expleo Group",
        "role": "Test Automation Engineer",
        "meta": "Cairo, Egypt • Dec 2018 – April 2020",
        "defaultOpen": false,
        "summary": "Developed and implemented test automation frameworks and tools for a major DACH insurance client, improving testing efficiency and reducing manual effort. Contributed to test strategy, automation development, and Agile delivery across web and enterprise applications.",
        "bullets": [
          "Built automation frameworks for a major DACH-region insurance client using VBScript and Selenium",
          "Automated regression and manual test workflows, improving test efficiency and reducing repetitive manual effort.",
          "Designed, executed, and analyzed test scenarios across web and enterprise application environments.",
          "Co-developed a Java and JavaFX Selenium tool that enabled non-technical testers to create and run automated web application tests.",
          "Contributed to product design, implementation, and Agile delivery within a cross-functional Scrum team."
        ],
        "tags": [
          "Test Automation",
          "Automation Framework Development",
          "Selenium",
          "VBScript",
          "Java",
          "JavaFX",
          "Regression Testing",
          "Manual Testing",
          "Test Case Design",
          "Test Execution",
          "Test Analysis",
          "Web Application Testing",
          "Enterprise Application Testing",
          "Agile Methodology",
          "Scrum",
          "Software Testing",
          "Quality Assurance (QA)",
          "CI/CD",
          "Cross-functional Collaboration",
          "Test Process Optimization",
          "Insurance Domain."
        ]
      }
    ]
  },
  "skills": {
    "eyebrow": "CAPABILITIES",
    "heading": "My Technical & Strategic Toolkit",
    "intro": "",
    "editHint": "",
    "categories": {
      "product": {
        "tabLabel": "Product Management",
        "title": "Product Management",
        "items": [
          ["Product strategy", 75],
          ["Roadmap & prioritization", 80],
          ["Requirements & discovery", 82],
          ["Stakeholder management", 85]
        ]
      },
      "project": {
        "tabLabel": "Project & Agile",
        "title": "Project Management & Agile",
        "items": [
          ["Agile / Scrum", 82],
          ["Delivery coordination", 82],
          ["Risk & dependency management", 72],
          ["Cross-functional collaboration", 88]
        ]
      },
      "test": {
        "tabLabel": "Test Automation",
        "title": "Test Automation",
        "items": [
          ["Selenium + Java", 80],
          ["UFT + VBScript", 95],
          ["Framework design", 90],
          ["Test strategy", 90],
          ["Tosca", 80],
          ["Cypress", 65]
        ]
      },
      "rpa": {
        "tabLabel": "RPA & Automation",
        "title": "RPA & Intelligent Automation",
        "items": [
          ["UiPath", 90],
          ["Process analysis", 90],
          ["Power Platform", 85],
          ["Automation opportunity assessment", 90]
        ]
      },
      "code": {
        "tabLabel": "Programming",
        "title": "Programming & Development",
        "items": [
          ["Java", 75],
          ["VBScript", 95],
          ["JavaScript", 90],
          ["SQL", 75],
          ["Python", 80]
        ]
      },
      "digital": {
        "tabLabel": "Digital Transformation",
        "title": "Digital Transformation",
        "items": [
          ["Process improvement", 82],
          ["Business analysis", 82],
          ["AI-enabled solutions", 65],
          ["Change & adoption", 72]
        ]
      }
    }
  },
  "projects": {
    "eyebrow": "SELECTED WORK",
    "heading": "Ideas Turned Into Solutions",
    "intro": "",
    "items": [
      {
        "category": "AUTOMATION",
        "title": "Customer Care RPA",
        "summary": "Automating repetitive service workflows to improve operational efficiency.",
        "details": "Challenge: Manual processes increased workload.\nSolution: Automated workflows using UiPath.\nImpact: Improved operational efficiency.",
        "imageUrl": "/Resume/assets/3.jpeg"
      },
      {
        "category": "DIGITAL PRODUCT",
        "title": "AR / Connected Experience",
        "summary": "Exploring augmented-reality experiences and connected-device use cases.",
        "details": "Challenge: Traditional customer experiences offered limited opportunities for interactive engagement with digital content and connected devices.\n\nSolution: Contributed to developing augmented reality (AR) experiences using Unity and NReal smart glasses, exploring connected-device use cases and immersive interactions. Helped translate product concepts into interactive prototypes and explore their practical applications.\n\nImpact: Demonstrated the potential of AR technology to create more immersive user experiences, validate innovative product concepts, and explore new digital engagement opportunities.",
        "imageUrl": "/Resume/assets/2.jpeg"
      },
      {
        "category": "QUALITY ENGINEERING",
        "title": "Enterprise Test Automation",
        "summary": "Building reusable automation approaches for complex enterprise applications.",
        "details": "Challenge: Complex enterprise applications required extensive manual testing and repetitive regression cycles, creating testing bottlenecks and limiting overall efficiency.\n\nSolution: Built and maintained reusable test automation frameworks for a major DACH insurance client using Selenium and VBScript. Automated regression workflows across web and enterprise applications. Co-developed a Java and JavaFX-based testing tool that enabled non-technical testers to create and execute automated tests.\n\nImpact: Reduced repetitive manual testing effort, improved test reusability and consistency, and expanded automation accessibility across the testing team.",
        "imageUrl": "/Resume/assets/1.jpeg"
      }
    ]
  },
  "education": {
    "eyebrow": "FOUNDATION & GROWTH",
    "heading": "Education & Development",
    "intro": "Academic foundations and ongoing learning that support a broader technology and business perspective.",
    "items": [
      {
        "title": "MBA — In Progress",
        "subtitle": "Arab Academy for Banking, Management and Financial Studies • March 2028"
      },
      {
        "title": "Diplome in Psychological Counseling and Disorders ",
        "subtitle": "Ain Shams University • 2026"
      },
      {
        "title": "Bachelor’s Degree — Telecommunications Engineering",
        "subtitle": "Shorouk Academy • 2018"
      }
    ]
  },
  "contact": {
    "eyebrow": "LET’S CONNECT",
    "heading": "Have a challenge in mind?",
    "intro": "I’m interested in opportunities where technology, people, and business outcomes come together.",
    "pitch": "Whether you’re building a product, improving a process, or exploring automation, I’d be glad to connect and exchange ideas.",
    "primaryCta": {
      "label": "Email me ↗",
      "email": "your.email@example.com"
    },
    "secondaryCta": {
      "label": "Connect on LinkedIn",
      "url": "https://www.linkedin.com/"
    },
    "cardEyebrow": "CONTACT DETAILS",
    "links": [
      {
        "label": "ahmad.abuauf@gmail.com",
        "href": "mailto:ahmad.abuauf@gmail.com"
      },
      {
        "label": "https://www.linkedin.com/in/ahmadauf/",
        "href": "https://www.linkedin.com/"
      },
      {
        "label": "https://abuauf.github.io/",
        "href": "https://github.com/"
      },
      {
        "label": "Cologne, Germany",
        "href": null
      }
    ],
    "editHint": "Replace sample links and contact details before publishing."
  }
};

let CV_DATA = structuredClone(FALLBACK_CV_DATA);
let CV_DATA_DE = structuredClone(FALLBACK_CV_DATA);
let CV_DATA_FR = structuredClone(FALLBACK_CV_DATA);

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n" || (ch === "\r" && next === "\n")) {
      if (ch === "\r") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (ch === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function setByPath(root, path, value) {
  const tokens = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let curr = root;

  for (let i = 0; i < tokens.length - 1; i++) {
    const key = tokens[i];
    const nextKey = tokens[i + 1];
    if (curr[key] === undefined || curr[key] === null) {
      curr[key] = /^\d+$/.test(nextKey) ? [] : {};
    }
    curr = curr[key];
  }
  curr[tokens[tokens.length - 1]] = value;
}

function castValue(raw, type) {
  const val = raw ?? "";
  if (type === "list") {
    return val ? val.split("|").map((s) => s.trim()).filter(Boolean) : [];
  }
  if (type === "number") return Number(val) || 0;
  if (type === "boolean") return String(val).toLowerCase() === "true";
  if (type === "null") return val === "" ? null : val;
  return val;
}

async function loadCVFromCSV(csvUrl = "cv-data.csv") {
  try {
    const res = await fetch(csvUrl, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status} loading ${csvUrl}`);

    const text = (await res.text()).replace(/^\uFEFF/, "");
    const [headers, ...dataRows] = parseCSV(text);
    const colIndex = (name) => headers.indexOf(name);

    const pathIdx = colIndex("path");
    const typeIdx = colIndex("type");
    const enIdx = colIndex("en");
    const langCols = headers.slice(3).filter(Boolean);

    const allLangs = {};
    for (const lang of langCols) {
      allLangs[lang] = {};
    }

    for (const r of dataRows) {
      const path = (r[pathIdx] || "").trim();
      if (!path) continue;
      const type = (r[typeIdx] || "string").trim();
      const fallbackRaw = enIdx >= 0 ? r[enIdx] : "";

      for (const lang of langCols) {
        const idx = colIndex(lang);
        const cellVal = idx >= 0 ? r[idx] : undefined;
        const raw = cellVal !== undefined && cellVal !== "" ? cellVal : fallbackRaw;
        setByPath(allLangs[lang], path, castValue(raw, type));
      }
    }

    // Rebuild skill items from { name, level } objects into [name, level] pairs
    for (const lang of langCols) {
      const categories = allLangs[lang]?.skills?.categories;
      if (!categories) continue;
      for (const catKey of Object.keys(categories)) {
        if (Array.isArray(categories[catKey].items)) {
          categories[catKey].items = categories[catKey].items.map((item) => [
            item.name,
            Number(item.level) || 0,
          ]);
        }
      }
    }

    if (allLangs.en && Object.keys(allLangs.en).length) CV_DATA = allLangs.en;
    if (allLangs.de && Object.keys(allLangs.de).length) CV_DATA_DE = allLangs.de;
    if (allLangs.fr && Object.keys(allLangs.fr).length) CV_DATA_FR = allLangs.fr;

    window.CV_DATA = CV_DATA;
    window.CV_DATA_DE = CV_DATA_DE;
    window.CV_DATA_FR = CV_DATA_FR;
    window.CV_LANGUAGES = allLangs;
    return allLangs;
  } catch (err) {
    console.warn("Using FALLBACK_CV_DATA because CSV fetch failed:", err);
    const fallbackMap = {
      en: CV_DATA,
      de: CV_DATA_DE,
      fr: CV_DATA_FR,
    };
    window.CV_LANGUAGES = fallbackMap;
    return fallbackMap;
  }
}

window.loadCVFromCSV = loadCVFromCSV;
