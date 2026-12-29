import { panelComponents } from './room'
// No server calls. DSH owns the history, composer and theme preference.
const palette = {
  'bg-base': ['#fcfbfb', '#15151a'],
  'bg-layer-1': ['#fffeff', '#1b1b20'],
  'bg-layer-2': ['#ffffff', '#222228'],
  'bg-layer-3': ['#ffffff', '#2a292e'],
  'bg-module-platform': ['#f6f5f6', '#18191d'],
  'bg-document-selection': ['#d43c512d', '#fd6c8047'],
  'appearance-selected-fill': ['#fce9eb', '#48252d'],
  'appearance-selected-border': ['#d43c50', '#fa94a0'],
  'border-l1': ['#21192313', '#edeef21f'],
  'border-l2': ['#291a2024', '#edeef233'],
  'border-selected': ['#c7213b', '#ff8e98'],
  'brand-primary': ['#261e21', '#f9f6f6'],
  'brand-primary-new-colorprimary-new-color': ['#b91834', '#ff8496'],
  'brand-text': ['#17161b', '#fdfcfc'],
  'button-primary-fill': ['#b31831', '#ff8496'],
  'button-primary-hover': ['#921127', '#ffa6ae'],
  'button-ghost-active-fill': ['#f8e8e9', '#48252d'],
  'button-ghost-active-hover': ['#f1d9df', '#582e35'],
  'card-fill': ['#fff', '#202024'],
  'card-fill-hover': ['#faf6f6', '#26262c'],
  'interactive-bg-active': ['#b3173119', '#ffbac324'],
  'interactive-bg-hover': ['#4023310e', '#ffe6ec13'],
  'label-primary': ['#201d20', '#f6f4f3'],
  'label-primary-dimmed': ['#453b3d', '#e2dcdf'],
  'label-secondary': ['#625b61', '#c8c2c7'],
  'label-tertiary': ['#746c72', '#aaa4ab'],
  link: ['#aa1631', '#ff98a2'],
  'state-business-primary': ['#b91a35', '#ff8796'],
  'state-business-tertiary': ['#ba1b3519', '#f052651c'],
  'markdown-code-block-banner': ['#f3edf0', '#26252c'],
  'markdown-code-block': ['#f7f4f5', '#1c1b20'],
  'markdown-inline-code': ['#f1eaec', '#363238'],
  'scrollbar-bg-l1': ['#443c4121', '#f5e8ef26'],
  'scrollbar-hover-l1': ['#43262c4c', '#f5e8ef4a'],
  'button-tool-bar-hover': ['#33272d10', '#ffffff16'],
  'bg-multi-select': ['#f9e8ec', '#45292e'],
}
const tokens = Object.fromEntries(
  Object.entries(palette).map(([k, [light, dark]]) => ['--dsw-alias-' + k, { light, dark }]),
)
export function connect(ctx, R) {
  const id = 'dsh-harmonia-1214',
    seats = new Map(),
    frames = new Set()
  let api,
    open = () => {}
  ctx.effect(() => ctx.theme.overrideTokens(id, tokens), 'Harmonia palette')
  const { Config, Landscape, Tools } = panelComponents(
    R,
    (k) => open(k),
    (t) => ctx.theme.setTheme(t),
  )
  for (const [name, id, order, component] of [
    ['settings.section', 'harmonia-room', 24, Config],
    ['settings.section.icon', 'harmonia-room', 24, Landscape],
    ['conversation.session.header.utilities', 'harmonia-scenery', -90, Tools],
  ]) {
    ctx.slots.inject(name, () => ctx.slots.register({ id, name, order, label: '万象外观' }, component))
  }
  function Stage({ hero, children }) {
    const ref = R.useRef(null)
    R.useLayoutEffect(() => {
      if (!hero || !ref.current) return
      const el = ref.current
      frames.add(el)
      api?.home(el)
      return () => {
        frames.delete(el)
        if (!frames.size) api?.home(null)
      }
    }, [hero])
    return R.createElement(
      R.Fragment,
      null,
      hero ? R.createElement('div', { ref, className: 'ha-hook' }) : null,
      children,
    )
  }
  function Draft(props) {
    const data = props.useInput((s) => s),
      a = props.inputActions
    R.useLayoutEffect(() => {
      if (!a) return
      seats.set(a, data)
      return () => seats.delete(a)
    }, [a, data])
    return R.createElement(
      'button',
      {
        className: 'ha-pocket',
        type: 'button',
        title: '随行码与灵感卡',
        'aria-label': '随行码与灵感卡',
        onClick: () => open('qr'),
      },
      R.createElement(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: 18,
          height: 18,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.72,
          strokeLinejoin: 'round',
        },
        R.createElement('path', { d: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h3v3h-3zM21 14v7h-7' }),
      ),
    )
  }
  for (let [slot, key, view, order] of [
    ['conversation.hero.frame', 'frame', Stage, 51],
    ['conversation.input.left', 'tools', Draft, 71],
  ]) {
    ctx.slots.inject(slot, () =>
      ctx.slots.register({ id: id + '-' + key, name: slot, label: '万象之境', order }, view),
    )
  }
  return {
    bind(a) {
      api = a
      open = a.open
      api.home([...frames][0] || null)
    },
    unbind() {
      api = null
      open = () => {}
    },
    draft() {
      if (seats.size === 1) {
        const item = Array.from(seats.values())[0]
        if (item.phase === 'plain') return item.draft
      }
    },
    put(t) {
      if (seats.size !== 1) return false
      const [[a, x]] = seats
      if (!a.captureInsertion || !a.insertText || x.phase !== 'plain' || x.occurrences?.length)
        return false
      const pos = a.captureInsertion()
      if (pos.draftRev !== x.draftRev) return false
      const end = x.draft.length
      return a.insertText((end ? '\n\n' : '') + t, { ...pos, start: end, end })
    },
    toggle(mode) {
      ctx.theme.setTheme(mode)
    },
  }
}
