// Turns a scholar's grade text into one of three badge levels.
//   "strong"  -> green badge (Sahih or Hasan)
//   "weak"    -> orange/red warning (Da'if, Mawdu', Munkar, Shadh, Batil...)
//   "unknown" -> grey badge (no clear grade)
// Weak words are checked first, so "Hasan, but Da'if isnad" counts as a warning.

const WEAK = /da['’]?if|daeef|daif|mawd[uū]['’]?|fabricat|munkar|sh[aā]dh|batil|b[aā]til|matruk|very weak|weak|malool|ma['’]?lul|mursal|munqati/i;
const STRONG = /sahih|saheeh|hasan|agreed upon|mutawatir/i;

export function levelOf(grade) {
  const g = String(grade || "");
  if (WEAK.test(g)) return "weak";
  if (STRONG.test(g)) return "strong";
  return "unknown";
}

// Books whose every hadith is accepted as authentic by scholarly consensus.
const SAHIH_BOOKS = new Set(["bukhari", "muslim"]);

// The grade shown on the badge, plus every scholar's opinion for the details list.
// Al-Albani's grade is shown first when present, because it is the most widely cited.
export function gradeFor(bookId, hadith) {
  const grades = hadith.grades || [];
  if (grades.length === 0) {
    if (SAHIH_BOOKS.has(bookId)) {
      return {
        label: "Sahih",
        level: "strong",
        by: "Whole collection accepted as authentic by scholarly consensus",
        all: [],
        differ: false,
      };
    }
    return { label: "Not graded", level: "unknown", by: "No grade in our source", all: [], differ: false };
  }
  const main = grades.find((g) => /albani/i.test(g.name)) || grades[0];
  const levels = new Set(grades.map((g) => levelOf(g.grade)));
  const mainLevel = levelOf(main.grade);
  return {
    label: main.grade.trim(),
    level: mainLevel,
    by: main.name,
    all: grades,
    // Some scholars call it weak while the main grade says otherwise (or the reverse).
    differ: levels.has("weak") && levels.has("strong"),
  };
}
