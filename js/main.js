// Gokul Suresh — portfolio. Plain JavaScript, no libraries.
// 1. Hero chat animation   2. Mobile menu   3. Current-section highlight   4. Copy email

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- 1. Hero chat ---------- */
function setupChat() {
  const chat = document.querySelector('.chat')
  if (!chat) return

  const rows = [...chat.querySelectorAll('.chat__row')]
  const status = chat.querySelector('[data-chat-status]')
  const statusWrap = status.parentElement
  const replayBtn = chat.querySelector('[data-chat-replay]')
  let timers = []

  const setRow = (row, state) => {
    row.classList.remove('is-hidden', 'is-typing', 'is-shown')
    row.classList.add(`is-${state}`)
    row.setAttribute('aria-hidden', state === 'hidden' ? 'true' : 'false')
  }
  const setTicks = (row, state) => {
    const ticks = row.querySelector('.ticks')
    if (!ticks) return
    ticks.dataset.state = state
    ticks.setAttribute('aria-label', state[0].toUpperCase() + state.slice(1))
  }
  const setTyping = (on) => {
    status.textContent = on ? 'typing…' : 'Online'
    statusWrap.classList.toggle('is-typing', on)
  }

  // Build the timeline: visitor message lands and gets delivered; it is read
  // when Gokul starts typing; then his reply appears.
  const buildSteps = () => {
    const steps = []
    let t = 400
    rows.forEach((row, i) => {
      if (row.classList.contains('chat__row--visitor')) {
        steps.push([t, () => { setRow(row, 'shown'); setTicks(row, 'sent') }])
        steps.push([t + 350, () => setTicks(row, 'delivered')])
        t += 800
      } else {
        const prev = rows[i - 1]
        const length = row.textContent.trim().length
        steps.push([t, () => { if (prev) setTicks(prev, 'read'); setRow(row, 'typing'); setTyping(true) }])
        t += 900 + Math.min(length * 9, 900)
        steps.push([t, () => { setRow(row, 'shown'); setTyping(false) }])
        t += 900
      }
    })
    steps.push([t - 600, () => { replayBtn.hidden = false }])
    return steps
  }

  const play = () => {
    timers.forEach(clearTimeout)
    replayBtn.hidden = true
    setTyping(false)
    rows.forEach((row) => { setRow(row, 'hidden'); setTicks(row, 'sent') })
    timers = buildSteps().map(([at, fn]) => setTimeout(fn, at))
  }

  replayBtn.addEventListener('click', play)

  // People who prefer less motion see the whole conversation straight away.
  if (reduceMotion) {
    rows.forEach((row) => setRow(row, 'shown'))
    return
  }

  // Hide all bubbles now, then start once the chat is on screen
  // (on phones it sits below the fold).
  rows.forEach((row) => setRow(row, 'hidden'))
  if (!('IntersectionObserver' in window)) return play()
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect()
        play()
      }
    },
    { threshold: 0.35 },
  )
  io.observe(chat)
}

/* ---------- 2. Mobile menu ---------- */
function setupMenu() {
  const button = document.querySelector('.menu-btn')
  const nav = document.getElementById('site-nav')
  if (!button || !nav) return

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open))
    button.querySelector('.menu-btn__label').textContent = open ? 'Close' : 'Menu'
    nav.classList.toggle('is-open', open)
  }

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'))
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false) })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false)
      button.focus()
    }
  })
  window.matchMedia('(min-width: 761px)').addEventListener('change', (e) => { if (e.matches) setOpen(false) })
}

/* ---------- 3. Highlight the section in view ---------- */
function setupSectionHighlight() {
  const links = [...document.querySelectorAll('.topbar__links a')]
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean)
  if (!sections.length || !('IntersectionObserver' in window)) return

  const visible = new Map()
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting))
      // The first section (in page order) that is inside the reading band wins.
      const current = sections.find((s) => visible.get(s.id))
      links.forEach((a) => {
        if (current && a.getAttribute('href') === `#${current.id}`) a.setAttribute('aria-current', 'true')
        else a.removeAttribute('aria-current')
      })
    },
    { rootMargin: '-35% 0px -55% 0px' },
  )
  sections.forEach((s) => io.observe(s))
}

/* ---------- 4. Copy email ---------- */
function setupCopy() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const label = btn.querySelector('span')
    let reset
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy)
        label.textContent = 'Copied'
        btn.classList.add('is-copied')
        clearTimeout(reset)
        reset = setTimeout(() => {
          label.textContent = 'Copy email'
          btn.classList.remove('is-copied')
        }, 2000)
      } catch {
        window.location.href = `mailto:${btn.dataset.copy}`
      }
    })
  })
}

/* ---------- Footer year ---------- */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear() })

setupChat()
setupMenu()
setupSectionHighlight()
setupCopy()
