// cv-data.js — Reads cv-data.csv and builds CV_DATA (EN), CV_DATA_DE (DE), and CV_DATA_FR (FR)


let CV_DATA = structuredClone(FALLBACK_CV_DATA);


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

    window.CV_DATA = CV_DATA;
    window.CV_LANGUAGES = allLangs;
    return allLangs;
  } catch (err) {
    console.warn("Using FALLBACK_CV_DATA because CSV fetch failed:", err);
    const fallbackMap = {
      en: CV_DATA,
    };
    window.CV_LANGUAGES = fallbackMap;
    return fallbackMap;
  }
}

window.loadCVFromCSV = loadCVFromCSV;
