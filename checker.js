// Pure structural integrity checker; no patient records, services, or persistence.
export const SAMPLE = JSON.stringify({
  evidence: [{ id: "demo-1", text: "The fictional test contains a blue square." }],
  claims: [{ text: "A blue square appears.", evidenceIds: ["demo-1"] }]
}, null, 2);
export const BROKEN = JSON.stringify({
  evidence: [{ id: "demo-1", text: "Fictional test evidence." }],
  claims: [{ text: "Unsupported reference.", evidenceIds: ["missing"] }]
}, null, 2);

const object = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
const validText = (x, max = 2000) => typeof x === "string" && x.trim().length > 0 && x.length <= max;
const idPattern = /^[A-Za-z0-9_-]{1,64}$/;
export function inspect(raw) {
  if (typeof raw !== "string" || raw.length > 20000) return {ok:false, errors:["Bundle must be a string of at most 20,000 characters."]};
  let b;
  try { b = JSON.parse(raw); } catch { return {ok:false, errors:["Invalid JSON."]}; }
  if (!object(b)) return {ok:false, errors:["Expected a JSON object."]};
  const errors = [];
  if (!Array.isArray(b.evidence) || b.evidence.length < 1 || b.evidence.length > 100) errors.push("Evidence must contain 1–100 objects.");
  if (!Array.isArray(b.claims) || b.claims.length < 1 || b.claims.length > 100) errors.push("Claims must contain 1–100 objects.");
  if (errors.length) return {ok:false, errors};
  const ids = new Set();
  b.evidence.forEach((e, i) => {
    if (!object(e) || typeof e.id !== "string" || !idPattern.test(e.id) || !validText(e.text)) {
      errors.push("Invalid evidence at position " + (i + 1) + "."); return;
    }
    if (ids.has(e.id)) errors.push("Duplicate evidence identifier: " + e.id);
    ids.add(e.id);
  });
  b.claims.forEach((c, i) => {
    if (!object(c) || !validText(c.text) || !Array.isArray(c.evidenceIds) || c.evidenceIds.length < 1 || c.evidenceIds.length > 100) {
      errors.push("Invalid claim at position " + (i + 1) + "."); return;
    }
    const refs = new Set();
    for (const r of c.evidenceIds) {
      if (typeof r !== "string" || !idPattern.test(r) || !ids.has(r)) errors.push("Unknown or invalid reference in claim " + (i + 1) + ".");
      else if (refs.has(r)) errors.push("Duplicate reference in claim " + (i + 1) + ".");
      refs.add(r);
    }
  });
  return {ok:errors.length === 0, errors};
}
