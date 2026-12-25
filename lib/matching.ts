export const needs = [
  { label: "Topic", options: ["Stress", "Family", "Career"], weight: 34 },
  { label: "Approach", options: ["Cognitive", "Behavioral", "Humanistic"], weight: 22 },
  { label: "Session", options: ["Online", "In person", "Either"], weight: 14 },
];
const EITHER = 2;

/** `fits` holds the option index each made-up counselor suits, in the order of `needs`. */
export const counselors = [
  { name: "Counselor A", fits: [0, 0, 0], about: "Stress, cognitive, online" },
  { name: "Counselor B", fits: [1, 1, 1], about: "Family, behavioral, in person" },
  { name: "Counselor C", fits: [2, 2, 0], about: "Career, humanistic, online" },
];

export function rank(picked: number[]) {
  return counselors
    .map((c, index) => ({
      index,
      score: needs.reduce(
        (sum, need, i) => (picked[i] === c.fits[i] || (i === 2 && picked[i] === EITHER) ? sum + need.weight : sum),
        30,
      ),
    }))
    .sort((a, b) => b.score - a.score);
}
