// What is seen in each shot of the Sins videos (lessons.js holds what is
// heard). One entry per shot, in order. Times are seconds into the shot.
//
//   at     place: living | kitchen | bedroom | night | classroom | shop | yard |
//          street | garden | mosque | prayer | glow;  place: { sky, sun }
//   cam    in | out | left | right | up | down | still,
//          { from: [x, y, zoom], to: [...] } or { follow: who, z, lead, y }
//   cast   P(who, x, { go: [[t, x, faceAfter?]], run, ride, pose, arms,
//            do: [[t, pose, arms?]], flip, turn: [[t, 1 | -1]], fall, s, seat })
//          who = boy | boy2 | girl | girl2 | mum | dad | teacher | grandpa | shopkeeper
//   props  O(what, x, y, { hold: who, track: [[t, x, y] | [t, "hand", who]],
//            arc: [[t, x, y, "roll"?]], dribble: who, from, until, top, back, ... })
//   fx     say(who, t0, t1) speech bubble · think(who, icon, t0, t1) ·
//          shake(t) · hearts(t, x, y) · "gloom" · "warm" · "glow" · "sparkle" · "stars"
// Data only (read by the narration script too).

const P = (k, x, o = {}) => ({ k, x, ...o });
const O = (p, x, y, o = {}) => ({ p, x, y, ...o });
const say = (speak, t0, t1, text) => ({ speak, t0, t1, text });
const think = (who, icon, t0, t1) => ({ think: icon, who, t0, t1 });
const shake = (t, k) => ({ shake: t, k });
const hearts = (t, x = 800, y = 520) => ({ hearts: t, x, y });
const GLOW = { at: "glow" };

export const STAGING = {
  lying: [
    { at: "living", cam: { follow: 0, z: 1.16, lead: 160, y: 470 }, cast: [P("boy", -160, { go: [[0.3, 600]], pose: "dribble" })], props: [O("ball", 0, 0, { dribble: 0 }), O("vase", 1180, 820)] },
    {
      at: "living", cam: { from: [700, 460, 1.14], to: [960, 455, 1.12] },
      cast: [P("boy", 600, { pose: "dribble", do: [[0.25, "stand", "reach"], [1.1, "stand", "stand"], [3.9, "stand", "cover"]] })],
      props: [
        O("ball", 0, 0, { dribble: 0, until: 0.42 }),
        O("ball", 0, 0, { from: 0.42, arc: [[0.42, 700, 640], [1.15, 820, 796], [1.9, 960, 796], [2.55, 1075, 796], [3.1, 1150, 520], [3.75, 1030, 796], [4.25, 960, 796], [4.7, 905, 796], [5.6, 860, 796, "roll"]] }),
        O("vase", 1180, 820, { topple: 3.1, dir: 1 }),
      ],
      fx: [shake(3.86, 16)],
    },
    {
      at: "living", cam: { from: [1000, 460, 1.1], to: [840, 460, 1.12] },
      cast: [P("mum", 1760, { flip: true, go: [[0, 1010]], speed: 1.45, do: [[1.6, "stand", "talk"]] }), P("boy", 600, { pose: "cover" })],
      props: [O("vase", 1180, 820, { broken: true }), O("ball", 860, 820), O("cat", 300, 820)],
      fx: [say(0, 1.5, 4.1)],
    },
    {
      at: "living", cam: { from: [680, 450, 1.12], to: [620, 440, 1.24] },
      cast: [P("boy", 600, { pose: "stand", arms: "sad", turn: [[2.4, -1]], do: [[2.6, "stand", "point"]] }), P("mum", 1010, { flip: true })],
      props: [O("cat", 300, 820, { look: true }), O("ball", 860, 820), O("vase", 1180, 820, { broken: true })],
      fx: [think(0, "😨", 0.4, 2.3), say(0, 2.9, 6)],
    },
    { at: "night", cam: { from: [760, 600, 1.3], to: [740, 640, 1.42] }, cast: [P("boy", 760, { pose: "sit", arms: "sadlap", seat: "bed", do: [[3.6, "sit", "chest"]] })], fx: ["gloom"] },
    GLOW,
    {
      at: "kitchen", cam: { from: [620, 460, 1.1], to: [900, 450, 1.14] },
      cast: [P("boy", -120, { go: [[0.2, 760]], do: [[2.6, "stand", "sad"]] }), P("mum", 1180, { arms: "reach", do: [[1.2, "stand", "stand"]], turn: [[1.0, -1]] })],
      fx: [say(0, 3.0, 9.8)],
    },
    {
      at: "kitchen", cam: { from: [860, 470, 1.12], to: [860, 450, 1.26] },
      cast: [P("boy", 760, { arms: "sad", do: [[0.6, "stand", "hug"], [4.2, "stand", "stand"]] }), P("mum", 960, { flip: true, do: [[0.3, "kneel", "hug"], [4.2, "kneel", "talk"]] })],
      fx: [hearts(1.0, 860, 520), say(1, 4.4, 11.2)],
    },
    {
      at: "kitchen", cam: "out",
      cast: [P("boy", 720, { arms: "holdtwo" }), P("mum", 990, { flip: true, arms: "talk" })],
      props: [O("piggy", 0, 0, { hold: 0, s: 0.8 })],
      fx: [say(1, 0.4, 11.6)],
    },
    { at: "night", cam: { from: [800, 520, 1.25], to: [800, 430, 1.12] }, cast: [P("boy", 800, { pose: "stand", arms: "sad", do: [[0.8, "stand", "dua"]] })], fx: ["glow", "sparkle"] },
  ],

  stealing: [
    {
      at: "shop", cam: { from: [560, 470, 1.08], to: [820, 460, 1.14] },
      cast: [P("dad", -200, { go: [[0.2, 470]] }), P("girl", -60, { go: [[0.4, 720]] }), P("shopkeeper", 1360, { flip: true })],
      props: [O("table", 960, 820, { w: 260, back: true }), O("jars", 960, 644, { back: true }), O("counter", 1360, 820, { top: true, s: 0.85 })],
    },
    {
      at: "shop", cam: { from: [800, 500, 1.24], to: [860, 490, 1.34] },
      cast: [P("girl", 760, { do: [[2.6, "stand", "pocket"]] }), P("dad", 380, { flip: true })],
      props: [O("table", 960, 820, { w: 260, back: true }), O("jars", 960, 644, { back: true }), O("counter", 1360, 820, { top: true, s: 0.85 })],
      fx: [think(0, "🍓", 0.4, 2.6)],
    },
    {
      at: "shop", cam: { from: [760, 480, 1.2], to: [860, 500, 1.36] },
      cast: [P("girl", 760, { do: [[0.9, "stand", "reach"], [2.2, "stand", "pocket"], [3.4, "stand", "stand"]] }), P("dad", 300, { flip: true, arms: "talk" }), P("shopkeeper", 1380, { turn: [[0.2, 1]] })],
      props: [O("table", 960, 820, { w: 260, back: true }), O("jars", 960, 644, { back: true }), O("sweet", 960, 600, { track: [[1.4, 960, 600], [1.6, "hand", 0], [2.2, "hand", 0], [2.8, "hand", 0]], until: 2.9 }), O("counter", 1360, 820, { top: true, s: 0.85 })],
    },
    {
      at: "living", cam: { from: [780, 460, 1.14], to: [800, 450, 1.24] },
      cast: [P("dad", 1250, { flip: true, go: [[0.2, 980]], do: [[1.4, "stand", "give"]] }), P("girl", 680)],
      props: [O("wrapper", 0, 0, { hold: 0 })],
      fx: [say(0, 1.8, 6)],
    },
    {
      at: "living", cam: { from: [700, 500, 1.22], to: [700, 520, 1.36] },
      cast: [P("girl", 700, { arms: "sad" }), P("dad", 960, { flip: true })],
      fx: ["gloom", say(0, 2.4, 6.8)],
    },
    GLOW, GLOW,
    {
      at: "living", cam: "in",
      cast: [P("dad", 980, { flip: true, pose: "kneel", arms: "talk" }), P("girl", 720, { arms: "holdtwo" })],
      props: [O("piggy", 0, 0, { hold: 1, s: 0.8 })],
      fx: [say(0, 0.4, 8.4)],
    },
    {
      at: "shop", cam: { from: [980, 480, 1.18], to: [1080, 470, 1.26] },
      cast: [P("dad", 560), P("girl", 760, { go: [[0.2, 1000]], do: [[2.0, "stand", "reach"], [5.0, "stand", "stand"]] }), P("shopkeeper", 1360, { flip: true, do: [[6.4, "stand", "talk"]] })],
      props: [O("coins", 0, 0, { track: [[0, "hand", 1], [2.0, "hand", 1], [3.0, 1150, 600]] }), O("counter", 1360, 820, { top: true, s: 0.85 })],
      fx: [say(1, 2.2, 5.6), say(2, 6.4, 10.4), hearts(7.2, 1100, 520)],
    },
    {
      at: "street", cam: { follow: 1, z: 1.14, lead: 80 },
      cast: [P("dad", 160, { go: [[0.2, 1120]] }), P("girl", 360, { go: [[0.3, 1300]] })],
      fx: ["sparkle"],
    },
  ],

  parents: [
    { at: "living", cam: { from: [820, 660, 1.4], to: [820, 680, 1.55] }, cast: [P("boy2", 800, { pose: "floor", arms: "tablet", seat: "cushion" })], props: [O("tablet", 0, 0, { hold: 0 })] },
    {
      at: "living", cam: { from: [950, 460, 1.1], to: [900, 460, 1.14] },
      cast: [P("mum", 1760, { flip: true, go: [[0.1, 1100]], arms: "carry" }), P("boy2", 760, { pose: "floor", arms: "tablet", seat: "cushion" })],
      props: [O("bags", 0, 0, { hold: 0 }), O("bags", 0, 0, { hold: [0, "b"] }), O("tablet", 0, 0, { hold: 1 })],
      fx: [say(0, 3.0, 7.3)],
    },
    {
      at: "living", cam: { from: [800, 650, 1.4], to: [790, 660, 1.5] },
      cast: [P("boy2", 760, { pose: "floor", arms: "tablet", seat: "cushion" }), P("mum", 1100, { flip: true, arms: "carry" })],
      props: [O("tablet", 0, 0, { hold: 0 }), O("bags", 0, 0, { hold: 1 }), O("bags", 0, 0, { hold: [1, "b"] })],
      fx: [say(0, 0.4, 4.2, "Uff!"), shake(0.5, 6)],
    },
    {
      at: "kitchen", cam: { from: [600, 460, 1.12], to: [820, 460, 1.16] },
      cast: [P("mum", -160, { go: [[0.2, 1000]], arms: "carry", speed: 0.75, do: [[5.6, "stand", "sad"]] })],
      props: [O("bags", 0, 0, { hold: 0, until: 5.5 }), O("bags", 0, 0, { hold: [0, "b"], until: 5.5 }), O("bags", 1080, 820, { from: 5.5 }), O("bags", 940, 820, { from: 5.5 })],
      fx: ["gloom"],
    },
    {
      at: "living", cam: { from: [860, 600, 1.24], to: [860, 640, 1.36] },
      cast: [P("dad", 1300, { flip: true, go: [[0.2, 980]], do: [[2.6, "floor", "talk"]] }), P("boy2", 760, { pose: "floor", arms: "lap", seat: "cushion" })],
      fx: [say(0, 3.6, 7)],
    },
    GLOW, GLOW,
    {
      at: "living", cam: "in",
      cast: [P("dad", 1000, { flip: true, arms: "hold" }), P("boy2", 740, { arms: "sad" })],
      props: [O("tablet", 0, 0, { hold: 0 })],
      fx: [say(0, 0.5, 7.2)],
    },
    {
      at: "kitchen", cam: { from: [760, 460, 1.14], to: [920, 460, 1.22] },
      cast: [P("boy2", -100, { go: [[0.2, 820]], arms: "hold", do: [[3.1, "stand", "give"], [4.3, "stand", "stand"]] }), P("mum", 1060, { flip: true, do: [[3.4, "stand", "give"], [5.2, "stand", "hold"]] })],
      props: [O("tea", 0, 0, { track: [[0, "hand", 0], [3.3, "hand", 0], [4.0, "hand", 1], [9, "hand", 1]] })],
      fx: [say(0, 3.6, 8.4), hearts(5.4, 940, 520)],
    },
    {
      at: "night", cam: { from: [820, 520, 1.25], to: [820, 450, 1.12] },
      cast: [P("mum", 920, { flip: true, pose: "dua" }), P("boy2", 700, { arms: "pray" })],
      fx: ["glow", "sparkle"],
    },
  ],

  backbiting: [
    {
      at: "classroom", cam: { from: [820, 580, 1.2], to: [860, 580, 1.26] },
      cast: [P("girl", 470, { pose: "sit", arms: "lap" }), P("girl2", 760, { pose: "sit", flip: true, arms: "lap" }), P("girl3", 1340, { pose: "sit", flip: true, arms: "sadlap" })],
      props: [O("table", 615, 820, { w: 300, h: 150, top: true }), O("lunch", 560, 646, { top: true }), O("lunch", 680, 646, { top: true, color: "#e86a8a" }), O("table", 1200, 820, { w: 220, top: true }), O("lunch", 1210, 646, { top: true, color: "#e8a04a", steam: true })],
    },
    {
      at: "classroom", cam: { from: [620, 600, 1.45], to: [620, 610, 1.6] },
      cast: [P("girl", 470, { pose: "sit", arms: "lap", do: [[0.6, "sit", "whisper"]] }), P("girl2", 760, { pose: "sit", flip: true, arms: "lap" })],
      props: [O("table", 615, 820, { w: 300, top: true }), O("lunch", 560, 646, { top: true }), O("lunch", 680, 646, { top: true, color: "#e86a8a" })],
      fx: [say(0, 1.2, 9.4)],
    },
    {
      at: "classroom", cam: { from: [800, 560, 1.22], to: [880, 560, 1.22] },
      cast: [P("girl", 470, { pose: "sit", arms: "giggle" }), P("girl2", 760, { pose: "sit", flip: true, arms: "giggle" }), P("girl3", 1700, { flip: true, go: [[0.4, 1080]], do: [[3.4, "stand", "sad"]] })],
      props: [O("table", 615, 820, { w: 300, top: true }), O("lunch", 560, 646, { top: true }), O("lunch", 680, 646, { top: true, color: "#e86a8a" })],
      fx: ["gloom"],
    },
    {
      at: "bedroom", place: { sky: "day" }, cam: { from: [820, 520, 1.18], to: [820, 540, 1.28] },
      cast: [P("girl", 700, { pose: "sit", seat: "bed", arms: "talk" }), P("mum", 1000, { flip: true })],
      fx: [say(0, 1.4, 6.8)],
    },
    {
      at: "living", cam: "in",
      cast: [P("mum", 980, { flip: true, pose: "kneel", arms: "talk" }), P("girl", 720, { arms: "sad" })],
      fx: [say(0, 0.4, 12)],
    },
    GLOW,
    {
      at: "living", cam: "still",
      cast: [P("mum", 1000, { flip: true, arms: "hold" }), P("girl", 720, { arms: "sad", do: [[6, "stand", "stand"]] })],
      props: [O("phone", 0, 0, { hold: 0 })],
      fx: [say(0, 0.5, 9.4)],
    },
    {
      at: "classroom", cam: { from: [1040, 580, 1.26], to: [1160, 600, 1.4] },
      cast: [P("girl", 300, { go: [[0.2, 1000]], do: [[3.7, "sit"]] }), P("girl3", 1340, { pose: "sit", flip: true, arms: "sadlap", do: [[6.5, "sit", "lap"]] })],
      props: [O("table", 1180, 820, { w: 220, top: true }), O("lunch", 1210, 646, { top: true, color: "#e8a04a", steam: true })],
      fx: [say(0, 4.4, 9.4), hearts(7.6, 1170, 520)],
    },
    {
      at: "yard", cam: { from: [720, 600, 1.4], to: [720, 620, 1.5] },
      cast: [P("girl", 640, { pose: "sit", seat: "bench", arms: "hold" }), P("girl3", 790, { pose: "sit", seat: "none", flip: true, arms: "lap" })],
      props: [O("lunch", 0, 0, { hold: 0, color: "#e8a04a", steam: true })],
      fx: [hearts(2, 800, 520), "sparkle"],
    },
  ],

  cheating: [
    {
      at: "night", cam: { from: [760, 600, 1.3], to: [760, 620, 1.4] },
      cast: [P("boy", 720, { pose: "sit", seat: "bed", arms: "tablet" })],
      props: [O("tablet", 0, 0, { hold: 0 }), O("book", 1450, 470, { back: true, color: "#3a7a5a" })],
    },
    {
      at: "classroom", cam: { from: [760, 500, 1.2], to: [800, 510, 1.32] },
      cast: [P("boy", 560, { pose: "sit", arms: "write" }), P("boy2", 940, { pose: "sit", arms: "write" })],
      props: [O("desk", 680, 820, { h: 160, top: true }), O("desk", 1060, 820, { h: 160, top: true }), O("paper", 690, 652, { top: true }), O("paper", 1070, 652, { top: true })],
      fx: [think(0, "❓", 0.5, 4.2)],
    },
    {
      at: "classroom", cam: { from: [800, 500, 1.3], to: [800, 500, 1.42] },
      cast: [P("boy", 560, { pose: "sit", arms: "write", do: [[0.5, "sit", "stretch"], [1.8, "sit", "write"], [2.6, "sit", "stretch"], [3.6, "sit", "write"]] }), P("boy2", 940, { pose: "sit", arms: "write" })],
      props: [O("desk", 680, 820, { h: 160, top: true }), O("desk", 1060, 820, { h: 160, top: true }), O("paper", 690, 652, { top: true }), O("paper", 1070, 652, { top: true })],
    },
    {
      at: "classroom", cam: "in",
      cast: [P("boy", 760, { arms: "holdtwo", do: [[3.2, "stand", "sad"]] })],
      props: [O("sheet", 0, 0, { hold: 0, mark: "10/10", s: 0.7, until: 3.2 }), O("star", 760, 400, { pop: 0.4, until: 3.0 })],
      fx: ["gloom"],
    },
    {
      at: "classroom", cam: { from: [960, 470, 1.12], to: [940, 470, 1.2] },
      cast: [P("teacher", 1760, { flip: true, go: [[0.1, 1120]], arms: "hold" }), P("boy", 760)],
      props: [O("sheet", 0, 0, { hold: 0, mark: "", s: 0.6 })],
      fx: [say(0, 3.0, 6.4)],
    },
    GLOW,
    {
      at: "classroom", cam: "in",
      cast: [P("teacher", 1060, { flip: true, arms: "give" }), P("boy", 760, { arms: "sad", do: [[4.4, "stand", "cover"]] })],
      props: [O("sheet", 0, 0, { hold: 0, mark: "0", s: 0.6 })],
      fx: [say(0, 2.2, 9)],
    },
    {
      at: "bedroom", place: { sky: "dusk" }, cam: { from: [800, 560, 1.2], to: [800, 570, 1.28] },
      cast: [P("boy", 660, { pose: "sit", arms: "write" }), P("dad", 1060, { pose: "sit", flip: true, arms: "point" })],
      props: [O("desk", 860, 820, { h: 230, top: true }), O("book", 840, 590, { top: true, color: "#3a7a5a" })],
      fx: ["warm"],
    },
    {
      at: "classroom", cam: "out",
      cast: [P("boy", 760, { arms: "holdtwo", do: [[2.2, "stand", "cheer"]] })],
      props: [O("sheet", 0, 0, { hold: 0, mark: "7/10", color: "#2f8a4a", s: 0.7 }), O("star", 760, 330, { pop: 2.4 })],
      fx: ["sparkle", hearts(2.6, 760, 520)],
    },
  ],

  mocking: [
    { at: "yard", cam: { follow: 0, z: 1.14, lead: 40 }, cast: [P("boy2", 200, { go: [[0.3, 820]], glasses: true, arms: "sad" })] },
    {
      at: "yard", cam: { from: [860, 470, 1.12], to: [860, 470, 1.2] },
      cast: [P("boy2", 560, { glasses: true, arms: "sad" }), P("boy", 960, { flip: true, arms: "point", do: [[3.8, "stand", "giggle"]] }), P("boy3", 1180, { flip: true, arms: "giggle" })],
      fx: [say(1, 0.8, 3.6, "Ha ha!"), say(2, 1.5, 4.5, "Owl!")],
    },
    {
      at: "yard", cam: { from: [520, 560, 1.3], to: [520, 580, 1.38] },
      cast: [P("boy2", 500, { pose: "sit", seat: "bench", arms: "holdtwo" })],
      props: [O("glasses", 0, 0, { hold: 0 })],
      fx: ["gloom"],
    },
    {
      at: "classroom", cam: { from: [860, 480, 1.12], to: [880, 480, 1.2] },
      cast: [P("teacher", 1060, { flip: true, pose: "sit", arms: "talk" }), P("boy", 400, { go: [[1.0, 780]] })],
      props: [O("desk", 1210, 820, { h: 200, back: true })],
      fx: [say(0, 0.6, 4.4)],
    },
    GLOW, GLOW,
    {
      at: "classroom", cam: "in",
      cast: [P("teacher", 1040, { flip: true, pose: "sit", arms: "talk" }), P("boy", 780, { arms: "sad" })],
      fx: [say(0, 0.5, 9)],
    },
    {
      at: "yard", cam: { from: [760, 470, 1.12], to: [860, 470, 1.22] },
      cast: [P("boy", 200, { go: [[0.3, 760]], do: [[3.6, "stand", "give"]] }), P("boy2", 1000, { flip: true, glasses: true, arms: "sad", do: [[7.2, "stand", "stand"]] })],
      props: [O("ball", 0, 0, { dribble: 0, until: 3.5 }), O("ball", 860, 820, { from: 3.5 })],
      fx: [say(0, 4.0, 9.6), hearts(8, 880, 520)],
    },
    {
      at: "yard", cam: { from: [880, 470, 1.08], to: [1000, 460, 1.14] },
      cast: [P("boy", 620, { pose: "kick", do: [[0.7, "stand"], [5.0, "stand", "cheer"]] }), P("boy2", 1230, { flip: true, glasses: true, arms: "holdtwo", do: [[1.2, "stand", "raise"], [2.0, "stand", "holdtwo"], [5.0, "stand", "cheer"]] })],
      props: [O("goal", 1290, 820, { back: true }), O("ball", 0, 0, { arc: [[0.45, 700, 796], [1.55, 1190, 560]], until: 1.55 }), O("ball", 0, 0, { from: 1.55, hold: 1 })],
      fx: ["sparkle", hearts(5.2, 900, 520)],
    },
  ],

  "bad-words": [
    {
      at: "night", cam: { from: [760, 600, 1.28], to: [780, 600, 1.4] },
      cast: [P("boy", 720, { pose: "sit", seat: "bed", arms: "tablet" })],
      props: [O("tablet", 0, 0, { hold: 0 }), O("curse", 980, 400, { from: 1.2 }), O("curse", 600, 330, { from: 3.4, s: 0.8 })],
    },
    {
      at: "living", cam: { from: [760, 520, 1.16], to: [800, 540, 1.22] },
      cast: [P("boy", 520), P("little", 1400, { flip: true, go: [[0.2, 868]], speed: 1.3 })],
      props: [O("blocks", 800, 820, { knock: 2.75, dir: -1 })],
      fx: [shake(2.85, 6)],
    },
    {
      at: "living", cam: { from: [700, 520, 1.24], to: [720, 520, 1.34] },
      cast: [P("boy", 560, { arms: "raise" }), P("little", 900, { flip: true, arms: "cover" })],
      props: [O("blocks", 800, 820, { knock: -1, dir: -1 })],
      fx: [say(0, 0.6, 3.6, "#@%!"), shake(0.7, 8)],
    },
    {
      at: "living", cam: { from: [1000, 460, 1.1], to: [900, 460, 1.14] },
      cast: [P("dad", 1760, { flip: true, go: [[0.1, 1260]] }), P("boy", 560, { turn: [[0.4, 1]] })],
      props: [O("blocks", 800, 820, { knock: -1, dir: -1 })],
    },
    {
      at: "living", cam: { from: [860, 520, 1.2], to: [840, 540, 1.32] },
      cast: [P("dad", 1260, { flip: true, go: [[0, 960]], do: [[2.2, "kneel", "talk"]] }), P("boy", 700, { arms: "sad" })],
      fx: [say(0, 3.4, 6.6)],
    },
    GLOW,
    {
      at: "living", cam: "in",
      cast: [P("dad", 1000, { flip: true, arms: "hold" }), P("boy", 720, { arms: "sad" })],
      props: [O("tablet", 0, 0, { hold: 0 })],
      fx: [say(0, 0.4, 9.8)],
    },
    {
      at: "living", cam: "still",
      cast: [P("dad", 1000, { flip: true, pose: "kneel", arms: "talk" }), P("boy", 720, { do: [[5.8, "stand", "chest"]] })],
      fx: [say(0, 0.4, 7), "warm"],
    },
    {
      at: "living", cam: "out",
      cast: [P("boy", 620, { pose: "floor", seat: "none", arms: "reach" }), P("little", 980, { flip: true, pose: "floor", seat: "none", arms: "reach" })],
      props: [O("blocks", 800, 820, { build: 0.8 })],
      fx: [hearts(4.4, 800, 500), "sparkle"],
    },
  ],

  promises: [
    {
      at: "yard", cam: { from: [760, 480, 1.16], to: [780, 480, 1.24] },
      cast: [P("girl", 620, { do: [[1.0, "stand", "reach"], [2.2, "stand", "hold"]] }), P("girl2", 920, { flip: true, arms: "give", do: [[2.0, "stand", "stand"]] })],
      props: [O("book", 0, 0, { track: [[0, "hand", 1], [1.3, "hand", 1], [1.9, "hand", 0], [9, "hand", 0]], color: "#7a4ab0" })],
      fx: [say(0, 2.4, 6)],
    },
    {
      at: "bedroom", place: { sky: "day" }, cam: { from: [800, 520, 1.12], to: [800, 520, 1.2] },
      cast: [P("girl", 700, { pose: "sit", seat: "bed", arms: "tablet" })],
      props: [O("tablet", 0, 0, { hold: 0 }), O("book", 470, 820, { color: "#7a4ab0" }), O("clock", 760, 300, { fast: true, back: true })],
    },
    {
      at: "yard", cam: { from: [780, 480, 1.18], to: [780, 480, 1.26] },
      cast: [P("girl", 620, { arms: "shrug" }), P("girl2", 920, { flip: true, arms: "talk" })],
      fx: [say(1, 0.4, 2.6), say(0, 2.8, 6.4)],
    },
    {
      at: "yard", cam: { from: [760, 480, 1.12], to: [960, 480, 1.12] },
      cast: [P("girl2", 920, { flip: true, arms: "sad", do: [[0.6, "stand", "sad"]], go: [[0.8, 1700]] }), P("girl", 600, { arms: "sad" })],
      fx: ["gloom"],
    },
    {
      at: "bedroom", place: { sky: "day" }, cam: { from: [640, 520, 1.16], to: [640, 520, 1.26] },
      cast: [P("mum", 900, { flip: true, go: [[0.2, 640]], do: [[1.6, "crouch"], [2.8, "stand", "give"]] })],
      props: [O("bed", 700, 820, { back: true }), O("book", 470, 820, { color: "#7a4ab0", track: [[2.2, 470, 820], [2.5, "hand", 0], [9, "hand", 0]] })],
      fx: [say(0, 3.2, 5.2)],
    },
    GLOW,
    {
      at: "living", cam: "in",
      cast: [P("mum", 1000, { flip: true, arms: "give" }), P("girl", 720, { arms: "sad", do: [[1.2, "stand", "reach"], [2.0, "stand", "hold"]] })],
      props: [O("book", 0, 0, { track: [[0, "hand", 0], [1.3, "hand", 0], [1.9, "hand", 1], [12, "hand", 1]], color: "#7a4ab0" })],
      fx: [say(0, 0.4, 8.4)],
    },
    {
      at: "street", cam: { follow: 0, z: 1.12, lead: 120 },
      cast: [P("girl", -100, { run: true, go: [[0.2, 1240]], arms: "hold", do: [[3.4, "stand", "give"]] }), P("girl2", 1450, { flip: true, do: [[4.0, "stand", "reach"], [4.6, "stand", "hold"]] })],
      props: [O("book", 0, 0, { track: [[0, "hand", 0], [4.0, "hand", 0], [4.5, "hand", 1], [12, "hand", 1]], color: "#7a4ab0" })],
      fx: [say(0, 4.4, 8.6)],
    },
    {
      at: "yard", cam: "out",
      cast: [P("girl", 660, { arms: "hug" }), P("girl2", 900, { flip: true, arms: "hug" })],
      fx: [hearts(1.2, 780, 520), "sparkle"],
    },
  ],

  salah: [
    {
      at: "living", cam: { from: [980, 440, 1.1], to: [800, 660, 1.45] },
      cast: [P("boy2", 760, { pose: "floor", seat: "cushion", arms: "tablet" })],
      props: [O("tablet", 0, 0, { hold: 0 }), O("waves", 1010, 330, { back: true })],
    },
    {
      at: "living", cam: { from: [800, 650, 1.4], to: [800, 660, 1.48] },
      cast: [P("boy2", 760, { pose: "floor", seat: "cushion", arms: "tablet" })],
      props: [O("tablet", 0, 0, { hold: 0 }), O("clock", 620, 420, { fast: true, back: true })],
      fx: [say(0, 0.4, 2.2, "5 more!")],
    },
    { at: "mosque", place: { sun: [560, 840] }, cam: "down" },
    {
      at: "living", place: { sky: "dusk" }, cam: { from: [800, 650, 1.4], to: [800, 680, 1.52] },
      cast: [P("boy2", 760, { pose: "floor", seat: "cushion", arms: "sadlap" })],
      props: [O("tablet", 920, 820)],
      fx: ["gloom"],
    },
    {
      at: "living", place: { sky: "dusk" }, cam: "in",
      cast: [P("dad", 1300, { flip: true, go: [[0.2, 980]], do: [[2.4, "floor", "talk"]] }), P("boy2", 740, { pose: "floor", seat: "cushion", arms: "lap" })],
      fx: [say(0, 3.0, 8.2)],
    },
    GLOW, GLOW,
    {
      at: "living", place: { sky: "dusk" }, cam: "still",
      cast: [P("dad", 1020, { flip: true, arms: "talk" }), P("boy2", 720)],
      props: [O("mat", 860, 830, { back: true })],
      fx: [say(0, 0.4, 10.6)],
    },
    {
      at: "prayer", cam: { from: [760, 480, 1.1], to: [760, 470, 1.18] },
      cast: [P("dad", 860, { arms: "pray", do: [[2.6, "stand", "ruku"], [4.0, "stand", "pray"]] }), P("boy2", 640, { arms: "pray", do: [[2.7, "stand", "ruku"], [4.1, "stand", "pray"]] })],
      props: [O("mat", 860, 830), O("mat", 620, 830)],
      fx: ["glow"],
    },
    {
      at: "night", cam: { from: [800, 540, 1.26], to: [800, 470, 1.14] },
      cast: [P("boy2", 800, { arms: "hold" })],
      props: [O("phone", 0, 0, { hold: 0 })],
      fx: [say(0, 2.4, 6, "⏰ Meet Allah"), "sparkle"],
    },
  ],

  jealousy: [
    {
      at: "street", cam: { from: [600, 480, 1.1], to: [820, 470, 1.14] },
      cast: [P("girl2", -220, { ride: true, go: [[0.2, 760]], bike: "#d84a5a" }), P("girl", 1180, { flip: true })],
    },
    {
      at: "street", cam: { from: [800, 470, 1.14], to: [820, 470, 1.22] },
      cast: [P("girl2", 560, { arms: "raise" }), P("boy", 1000, { flip: true, arms: "point" }), P("girl", 1260, { flip: true, arms: "sad" })],
      props: [O("bike", 780, 820, { h: 326, face: 1 })],
      fx: [think(2, "😠", 1.4, 5.0)],
    },
    {
      at: "street", cam: { from: [1000, 500, 1.24], to: [1080, 500, 1.32] },
      cast: [P("girl", 1260, { flip: true, arms: "sad" })],
      props: [O("bike", 780, 820, { h: 326, face: 1 })],
      fx: [think(0, "🚲", 0.4, 6)],
    },
    {
      at: "yard", cam: { from: [860, 540, 1.24], to: [880, 560, 1.34] },
      cast: [P("girl", 1300, { flip: true, go: [[0.2, 1010]], do: [[1.9, "crouch"]] })],
      props: [O("bike", 700, 820, { h: 326, face: 1, deflate: 2.6, hiss: 2.6 })],
      fx: [shake(2.7, 3)],
    },
    {
      at: "yard", cam: { from: [860, 470, 1.1], to: [880, 470, 1.14] },
      cast: [P("girl2", -100, { go: [[0.2, 520]], do: [[2.4, "stand", "sad"]] }), P("girl", 1010, { flip: true, arms: "cover" }), P("mum", 1320, { flip: true })],
      props: [O("bike", 700, 820, { h: 326, face: 1, flat: 1 })],
      fx: ["gloom"],
    },
    GLOW,
    {
      at: "yard", cam: "in",
      cast: [P("mum", 1200, { flip: true, arms: "talk" }), P("girl", 940, { arms: "sad" })],
      props: [O("bike", 650, 820, { h: 326, face: 1, flat: 1 }), O("pump", 830, 820)],
      fx: [say(0, 0.4, 9.4)],
    },
    {
      at: "yard", cam: { from: [760, 520, 1.2], to: [800, 520, 1.28] },
      cast: [P("girl", 900, { flip: true, arms: "pump" }), P("girl2", 520, { arms: "sad", do: [[4.4, "stand", "stand"]] })],
      props: [O("bike", 650, 820, { h: 326, face: 1, inflate: 0.4, d: 3.6 }), O("pump", 805, 820, { pump: true })],
      fx: [say(0, 4.0, 6.6)],
    },
    {
      at: "street", cam: { follow: 0, z: 1.12, lead: 60 },
      cast: [P("girl", 300, { ride: true, go: [[0.4, 1050]], bike: "#d84a5a" }), P("girl2", 120, { go: [[0.4, 860]], speed: 1.5 })],
      fx: [hearts(1.2, 800, 520), "sparkle"],
    },
  ],

  arrogance: [
    {
      at: "yard", cam: { follow: 0, z: 1.1, lead: -40 },
      cast: [P("boy", -150, { run: true, go: [[0.2, 1150]], do: [[3.6, "stand", "cheer"]] }), P("boy2", -380, { run: true, speed: 1.2, go: [[0.3, 900]] })],
      props: [O("tape", 1100, 820, { w: 120, back: true })],
      fx: ["sparkle"],
    },
    {
      at: "yard", cam: { from: [800, 470, 1.12], to: [860, 470, 1.18] },
      cast: [P("boy", 500, { go: [[0.4, 760]], speed: 0.6, arms: "point" }), P("boy2", 1140, { flip: true, arms: "sad" }), P("boy3", 1360, { flip: true, arms: "sad" })],
      fx: [say(0, 2.8, 7.2, "Snails!")],
    },
    {
      at: "yard", cam: { from: [520, 560, 1.28], to: [520, 580, 1.36] },
      cast: [P("boy2", 500, { pose: "sit", seat: "bench", arms: "sadlap" })],
      fx: ["gloom"],
    },
    {
      at: "yard", cam: { follow: 0, z: 1.12, lead: 0 },
      cast: [P("boy", -100, { run: true, go: [[0.2, 1020]], fall: 2.2 }), P("boy2", -420, { run: true, speed: 0.9, go: [[0.3, 700]] })],
      fx: [shake(2.7, 10)],
    },
    {
      at: "living", cam: "in",
      cast: [P("grandpa", 980, { pose: "sit", seat: "chair", flip: true, arms: "talk" }), P("boy", 700, { pose: "floor", seat: "cushion", arms: "lap" })],
      fx: [say(0, 3.0, 8)],
    },
    GLOW,
    {
      at: "living", cam: "still",
      cast: [P("grandpa", 1000, { flip: true, arms: "talk" }), P("boy", 720, { arms: "sad" })],
      fx: [say(0, 0.4, 7.2)],
    },
    {
      at: "yard", cam: { follow: 0, z: 1.1, lead: 60 },
      cast: [P("boy", -100, { run: true, speed: 0.7, go: [[0.2, 1200]] }), P("boy2", -260, { run: true, speed: 0.7, go: [[0.2, 1040]] })],
      fx: [say(0, 1.0, 6.6, "You can do it!")],
    },
    {
      at: "yard", cam: { from: [760, 470, 1.08], to: [820, 470, 1.14] },
      cast: [P("boy2", -200, { run: true, go: [[0.2, 900]], do: [[3.2, "stand", "cheer"]] }), P("boy", 1260, { flip: true, arms: "cheer" })],
      props: [O("tape", 860, 820, { w: 120, back: true })],
      fx: [hearts(3.4, 1000, 520), "sparkle"],
    },
  ],

  animals: [
    {
      at: "garden", cam: { from: [700, 480, 1.08], to: [900, 440, 1.16] },
      cast: [P("boy", 200, { go: [[0.3, 840]], do: [[3.8, "stand", "point"]] }), P("boy2", 40, { s: 0.88, go: [[0.5, 660]] })],
      props: [O("nest", 1000, 452, { babies: 0 }), O("chick", 982, 446), O("chick", 1018, 446)],
    },
    {
      at: "garden", cam: { from: [920, 470, 1.18], to: [900, 480, 1.22] },
      cast: [P("boy", 840, { go: [[0.3, 960]], do: [[1.2, "stand", "reachup"], [3.4, "stand", "reach"], [4.8, "stand", "stand"]] }), P("boy2", 660, { s: 0.88, arms: "holdtwo", go: [[2.2, 760]] })],
      props: [O("nest", 1000, 452, { babies: 0 }), O("box", 0, 0, { hold: 1 }),
        O("chick", 982, 446, { track: [[1.8, 982, 446], [2.1, "hand", 0], [3.6, "hand", 0], [4.2, "hand", 1]], until: 4.2 }),
        O("chick", 1018, 446, { track: [[1.8, 1018, 446], [2.1, "hand", 0], [3.6, "hand", 0], [4.2, "hand", 1]], until: 4.2 })],
    },
    {
      at: "garden", cam: { from: [1000, 400, 1.24], to: [960, 420, 1.3] },
      props: [O("nest", 1000, 452, { babies: 0 }), O("bird", 0, 0, { fly: [1000, 370, 180, 50, 1.8] })],
      fx: ["gloom"],
    },
    {
      at: "garden", cam: { from: [960, 460, 1.1], to: [900, 460, 1.14] },
      cast: [P("grandpa", 1760, { flip: true, go: [[0.1, 1180]] }), P("boy", 860, { turn: [[0.6, 1]] }), P("boy2", 700, { s: 0.88, arms: "holdtwo" })],
      props: [O("nest", 1000, 452, { babies: 0 }), O("box", 0, 0, { hold: 2 }), O("bird", 0, 0, { fly: [1000, 340, 160, 40, 1.8] })],
      fx: [say(0, 3.4, 6.4)],
    },
    GLOW,
    {
      at: "garden", cam: { from: [960, 470, 1.2], to: [980, 450, 1.26] },
      cast: [P("boy", 900, { arms: "holdtwo", go: [[0.3, 960]], do: [[1.4, "stand", "reachup"]] }), P("grandpa", 1180, { flip: true, arms: "reach" })],
      props: [O("nest", 1000, 452, { babies: 0 }),
        O("chick", 0, 0, { track: [[0, "hand", 0], [1.2, "hand", 0], [2.4, "hand", 0], [3.0, 982, 446], [9, 982, 446]] }),
        O("chick", 0, 0, { track: [[0, "hand", 0], [1.2, "hand", 0], [2.4, "hand", 0], [3.0, 1018, 446], [9, 1018, 446]] })],
    },
    {
      at: "garden", cam: { from: [1000, 420, 1.28], to: [1000, 440, 1.36] },
      props: [O("nest", 1000, 452, { babies: 0 }), O("chick", 982, 446), O("chick", 1018, 446), O("bird", 0, 0, { track: [[0, 1400, 200], [2.0, 1060, 410], [9, 1060, 410]], face: -1 })],
      fx: [hearts(2.4, 1000, 400)],
    },
    {
      at: "garden", cam: "in",
      cast: [P("grandpa", 1060, { flip: true, arms: "hold", do: [[2.0, "crouch"], [3.2, "stand", "talk"]] }), P("boy", 700), P("boy2", 560, { s: 0.88 })],
      props: [O("water", 0, 0, { track: [[0, "hand", 0], [2.2, "hand", 0], [2.6, 860, 820], [12, 860, 820]] })],
      fx: [say(0, 3.4, 9)],
    },
    {
      at: "garden", cam: "out",
      cast: [P("boy", 560, { arms: "hug" }), P("boy2", 420, { s: 0.88 })],
      props: [O("water", 860, 820), O("bird", 0, 0, { track: [[0, 1300, 300], [2.0, 900, 790], [12, 900, 790]], face: -1 })],
      fx: ["sparkle"],
    },
  ],
};
