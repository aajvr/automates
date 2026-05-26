export const DFA_DATA = [
  {
    n: 16,
    START: 0,
    ACC: new Set([1, 2]),
    T: [
      { a: 10, b: 3 }, { a: 13, b: 1 }, { a: 2, b: 6 }, { a: 14, b: 4 },
      { a: 11, b: 8 }, { a: 13, b: 6 }, { a: 13, b: 1 }, { a: 15, b: 8 },
      { a: 8, b: 8 }, { a: 15, b: 3 }, { a: 12, b: 4 }, { a: 8, b: 15 },
      { a: 8, b: 7 }, { a: 2, b: 6 }, { a: 8, b: 9 }, { a: 5, b: 5 },
    ],
    alpha: ['a', 'b'],
    dead: new Set([8]),
    DESC: [
      "Start — (bab)* phase, 0 chars",
      "★ ACCEPT — last pair = bb",
      "★ ACCEPT — last pair = aa",
      "Saw 'b': A1(bab) or F2='b'",
      "F2=a, F3=bab, matched 'b'",
      "Suffix phase: 1 char in",
      "Suffix: 2 chars, ends 'b'",
      "F2=a, F3=aba, matched 'ab'",
      "DEAD (trap)",
      "bab-cycle + F2=b,F3=aba 'ab'",
      "F2='a' consumed",
      "F2=a, F3=bab, matched 'ba'",
      "F2=a, F3=aba, matched 'a'",
      "Suffix: 2 chars, ends 'a'",
      "A2(bab) or F2=b,F3=aba 'a'",
      "Suffix: 0 chars (entered suffix)",
    ],
    pos: [
      [80, 280], [900, 200], [900, 360], [200, 200], [380, 120], [680, 360],
      [780, 360], [380, 360], [560, 480], [200, 360], [300, 280], [480, 120],
      [480, 360], [780, 280], [300, 440], [580, 280],
    ],
    W: 980,
    H: 560,
    R: 26,
    regex: '(bab)*(b+a)(bab+aba)(a+b)*(aa+bb)*(b+a+bb)(a+b)*(aa+bb)',
    regexDesc: '(bab)* · Σ · (bab|aba) · Σ* ending in (aa|bb)',
    stateCount: '16 states',
    shortestAccepted: '"aabaaaa"',
    phases: [
      { label: 'Phase A – (bab)* prefix', color: '#4f6ef7' },
      { label: 'Phase B – F3 matching',   color: '#0284c7' },
      { label: 'Phase C – suffix',        color: '#059669' },
    ],
    placeholder: 'e.g. aabaaaa',
    cfg: `S → XYAZBWC
X → babX | ε
Y → a | b
A → bab | aba
Z → aZ | bZ | ε
B → aaB | bbB | ε
W → a | b | bb
C → aC | bC | D
D → aa | bb`,
  },
  {
    n: 9,
    START: 0,
    ACC: new Set([1]),
    T: [
      [7, 4], [1, 1], [3, 3], [3, 5], [7, 2],
      [6, 8], [3, 1], [2, 4], [6, 1],
    ],
    alpha: ['0', '1'],
    dead: new Set([]),
    DESC: [
      'Start — no pair seen',
      '★ ACCEPT',
      'Pair 00 complete (last=0)',
      'Post-pair Σ⁺, last=0',
      'No pair yet, last=1',
      'Post-pair Σ⁺, last=1 → partial',
      'Post-pair Σ⁺, matched "10"',
      'No pair yet, last=0',
      'Post-pair Σ⁺, matched "11"',
    ],
    pos: [
      [80, 200], [820, 200], [260, 110], [410, 110], [260, 295],
      [560, 110], [700, 295], [150, 110], [700, 110],
    ],
    W: 900,
    H: 400,
    R: 28,
    regex: '(1+0)*(11+00)(00+11)*(1+0+11)(1+0+11)*(101+111)(101+111)*(1+0*+11)(1+0*+11)*',
    regexDesc: 'Σ* · (00|11)⁺ · Σ⁺ · (101|111)⁺ · Σ*',
    regexMeta: '9 states · same-bit run then 101/111',
    stateCount: '9 states',
    shortestAccepted: '"001101"',
    phases: [
      { label: 'Phase A – pair (00|11)',  color: '#4f6ef7' },
      { label: 'Phase B – (101|111)+',   color: '#059669' },
    ],
    placeholder: 'e.g. 001101',
    cfg: `S → ABCDEF
A → 0A | 1A | ε
B → 00B | 11B | 00 | 11
C → 0C | 1C | 0 | 1
D → ED | E
E → 101 | 111
F → 0F | 1F | ε`,
  },
]

export const DARK_COLORS = {
  canvasBg: '#030610',
  grid: 'rgba(79,110,247,0.09)',
  edge: 'rgba(79,110,247,0.42)',
  edgeActive: 'rgba(127,160,255,0.95)',
  edgeLabel: 'rgba(150,185,255,0.65)',
  nodeDefault: 'rgba(10,18,60,0.88)',
  nodeBorderDefault: 'rgba(79,110,247,0.38)',
  nodeActive: '#4f6ef7',
  nodeActiveBorder: '#7fa0ff',
  nodeAccept: 'rgba(4,55,35,0.85)',
  acceptRing: '#10b981',
  nodeDead: 'rgba(55,4,4,0.85)',
  nodeDeadBorder: '#ef4444',
  nodeStart: 'rgba(38,8,95,0.85)',
  nodeStartBorder: '#8b5cf6',
  nodeText: 'rgba(160,195,255,0.9)',
  nodeTextAccept: '#6ee7b7',
  nodeTextActive: '#ffffff',
  nodeTextDead: '#fca5a5',
  phaseA: 'rgba(127,160,255,0.52)',
  phaseB: 'rgba(96,165,250,0.48)',
  phaseC: 'rgba(52,211,153,0.45)',
  startArrow: 'rgba(79,110,247,0.58)',
  glow: 'rgba(79,110,247,0.38)',
}

export const LIGHT_COLORS = {
  canvasBg: '#ffffff',
  grid: 'rgba(79,110,247,0.06)',
  edge: 'rgba(79,110,247,0.32)',
  edgeActive: 'rgba(59,91,214,0.9)',
  edgeLabel: '#4b5ea8',
  nodeDefault: '#ffffff',
  nodeBorderDefault: 'rgba(79,110,247,0.38)',
  nodeActive: '#4f6ef7',
  nodeActiveBorder: '#3b5bd6',
  nodeAccept: '#ffffff',
  acceptRing: '#059669',
  nodeDead: '#ffffff',
  nodeDeadBorder: '#dc2626',
  nodeStart: '#ffffff',
  nodeStartBorder: '#7c3aed',
  nodeText: '#1e3a8a',
  nodeTextAccept: '#047857',
  nodeTextActive: '#ffffff',
  nodeTextDead: '#dc2626',
  phaseA: 'rgba(79,110,247,0.32)',
  phaseB: 'rgba(3,105,161,0.28)',
  phaseC: 'rgba(5,150,105,0.28)',
  startArrow: 'rgba(79,110,247,0.45)',
  glow: 'rgba(79,110,247,0.18)',
}
