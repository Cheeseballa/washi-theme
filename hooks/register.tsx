import type { Register, ThemeSetArgs, ThemeSound } from 'claude-code'

import { makeColors } from './make-colors.js'

// Washi paper by day, sumi ink and lantern light by night.
const { theme, problems } = makeColors({
  label: 'Washi & Sumi',
  roles: { accent: '#c8402f', danger: '#a8322b', success: '#5f7f3a', warning: '#b8862b', pro: '#3c4f8a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ece4d2',
        'surface-1': '#f2ebdc',
        'surface-2': '#f8f3e8',
        'text-primary': '#1f1b17',
        'text-secondary': '#4a423a',
        'text-muted': '#655b50',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1b1612',
        'surface-1': '#231d17',
        'surface-2': '#2b241d',
        'surface-3': '#322a22',
        'text-primary': '#f2e8d8',
        'text-secondary': '#d2c4ae',
        'text-muted': '#ac9e88',
      },
    },
  },
})

// Red sun, layered misty mountains, slowly drifting sakura petals.
const PETAL = 'M0 -6C3 -6 5 -2 3 3C2 5 0 6 0 4C0 6 -2 5 -3 3C-5 -2 -3 -6 0 -6Z'
const petals = ([
  [8, 0, 22], [18, 4, 28], [30, 9, 25], [44, 2, 31], [57, 12, 26],
  [66, 6, 34], [78, 15, 24], [88, 3, 29], [95, 10, 33], [36, 18, 27],
] as [number, number, number][])
  .map(
    ([x, d, t], i) =>
      `<g class="p" style="animation-duration:${t}s;animation-delay:-${d}s"><path d="${PETAL}" transform="translate(${x * 16} -20) rotate(${i * 37})" fill="${i % 2 ? '#f2b8c6' : '#e89aae'}" opacity="0.8"/></g>`,
  )
  .join('')

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.sky{fill:#ece4d2}.m1{fill:#d9cfbd}.m2{fill:#c7bba6}.m3{fill:#b3a68f}.sun{fill:#c8402f;opacity:.85}.fuji{fill:#8f9bb0}.snow{fill:#f8f5ee}
@media (prefers-color-scheme: dark){.sky{fill:#1b1612}.m1{fill:#261f19}.m2{fill:#2e261f}.m3{fill:#372d24}.sun{fill:#d0783a;opacity:.55}.fuji{fill:#3a3130}.snow{fill:#d9cbb4}}
.p{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}
@keyframes fall{from{transform:translate(0,0)}50%{transform:translate(-60px,520px)}to{transform:translate(-140px,1060px)}}
.mist{animation:drift 60s ease-in-out infinite alternate}
@keyframes drift{from{transform:translateX(-40px)}to{transform:translateX(40px)}}
</style>
<rect class="sky" width="1600" height="1000"/>
<circle class="sun" cx="1290" cy="230" r="110"/>
<!-- far hills -->
<path class="m1" d="M0 780L180 650L340 720L520 640L700 760V1000H0Z"/>
<!-- Mount Fuji -->
<path class="fuji" d="M560 1000L860 640C930 560 990 470 1040 420C1060 400 1090 398 1110 404C1130 398 1160 400 1180 420C1230 470 1290 560 1360 640L1660 1000Z"/>
<path class="snow" d="M1040 420C1060 400 1090 398 1110 404C1130 398 1160 400 1180 420C1210 450 1240 490 1268 530L1240 515L1215 545L1190 512L1160 548L1132 508L1104 552L1075 510L1048 545L1022 512L995 532L970 528C990 490 1015 450 1040 420Z"/>
<g class="mist"><path class="m2" d="M-60 840L180 700L420 820L700 660L980 830L1240 700L1660 840V1000H-60Z"/></g>
<path class="m3" d="M0 920L300 840L640 930L1000 850L1360 930L1600 880V1000H0Z"/>
${petals}
</svg>`

const BASE: ThemeSetArgs = { colors: theme, backdrop: { scene: 'washi' } }

// Wind chimes in a Japanese in-scale, with a soft breeze underneath.
const SOUND: ThemeSound = {
  ambience: {
    reverb: 0.3,
    layers: [
      { wave: 'pink', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 400, to: 900 } },
      { wave: 'bell', notes: ['D6', 'Eb6', 'G6', 'A6', 'Bb6', 'D7'], scatter: 0.25, gain: 0.12, release: 1.8, pan: -0.3 },
      { wave: 'bell', notes: ['D5', 'G5', 'A5', 'D6'], scatter: 0.08, gain: 0.08, release: 1.2, pan: 0.4 },
    ],
  },
  cues: {
    send: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['A6'], gain: 0.15, release: 1.2 }] },
    tool: { layers: [{ wave: 'bell', notes: ['D7'], gain: 0.05, release: 0.4 }] },
    done: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['D6', 'G6', 'A6', 'D7'], step: 0.14, gain: 0.18, release: 1.4 }] },
    ask: { reverb: 0.25, layers: [{ wave: 'bell', notes: ['A6', 'Eb6'], step: 0.2, gain: 0.16, release: 1 }] },
    compact: { reverb: 0.25, layers: [{ wave: 'bell', notes: ['D7', 'A6', 'G6', 'D6'], step: 0.1, gain: 0.12, release: 1 }] },
    error: { reverb: 0.25, layers: [{ wave: 'bell', notes: ['Eb5', 'D5'], step: 0.25, gain: 0.15, release: 1.2 }] },
    click: { reverb: 0.3, layers: [{ wave: 'bell', notes: ['D6', 'Eb6', 'G6', 'A6', 'Bb6', 'D7'], gain: 0.15, release: 1.4 }] },
  },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  sound: SOUND,
  style: {
    Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 27 },
    Heading: { fontFamily: ['serif'], fontWeight: 'semibold', letterSpacing: 1 },
    UserMessage: { backgroundColor: 'surface-1', borderColor: '#c8402f', borderWidth: 1, radius: 10, padding: 16 },
    AssistantMessage: { backgroundColor: 'surface-2', radius: 10, padding: 20 },
    ToolUse: { backgroundColor: 'surface-1', radius: 8, paddingX: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      const { sound: _sound, ...quiet } = LOOK
      try {
        set = await $.theme.set(quiet)
      } catch (error2) {
        $.ui.log(String(error2))
        set = await $.theme.set(BASE)
      }
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Red sun over misty mountains with falling sakura petals" />
  })
}
