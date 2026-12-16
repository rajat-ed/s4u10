/* =====================================================================
   After all units load: "Quick look" key points come from each lesson.
   ===================================================================== */
H.KEYS = {};
UNITS.filter(Boolean).forEach(u => u.lessons.forEach(l => { if (l.keys) H.KEYS[l.id] = l.keys; }));
