// Difficulty multipliers
export const DIFF_W = { EASY: 1, MEDIUM: 1.5, HARD: 2 } as const;

// MCQ: 0/1, CODING: passed/total, CASE: 0..1
export function perSkillScore(items: {raw: number; difficulty: Difficulty}[]) {
  const num = items.reduce((s, i) => s + i.raw * DIFF_W[i.difficulty], 0);
  const den = items.reduce((s, i) => s + DIFF_W[i.difficulty], 0) || 1;
  return (num / den) * 100; // 0..100
}

// Triangular memberships
function tri(x: number, a: number, b: number, c: number) { 
  if (x <= a || x >= c) return 0; 
  return x <= b ? (x - a) / (b - a) : (c - x) / (c - b); 
}

export function fuzzyAdjust(S: number) {
  const muB = tri(S, 0, 30, 60);
  const muI = tri(S, 30, 60, 85);
  const muE = tri(S, 70, 90, 100);
  const adj = S + 3 * muE - 2 * muB;
  return Math.max(0, Math.min(100, adj));
}

export function overallWeighted(skills: {weightPct: number; score: number;}[]) {
  const total = skills.reduce((s, k) => s + (k.weightPct * k.score) / 100, 0);
  return Math.round(total);
}

export function band(S: number) {
  const muB = tri(S, 0, 30, 60);
  const muI = tri(S, 30, 60, 85); 
  const muE = tri(S, 70, 90, 100);
  const max = Math.max(muB, muI, muE);
  return max === muE ? "Expert" : max === muI ? "Intermediate" : "Beginner";
}