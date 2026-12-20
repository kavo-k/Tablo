const find = (s) => document.querySelector(s),
  create = (tag) => document.createElement(tag)
const grid = find('#grid'),
  folder = find('#folder'),
  edit = find('#edit'),
  form = find('#edit form'),
  groups = find('#groups'),
  filter = find('#filter')
const flat = (list) => list.flatMap((t) => t.children || [t])
let opened = null,
  drag = null
let data = structuredClone(original)
const address = (s) => {
  if (!/^(https?:\/\/|localhost[:/]|[^\s/:]+\.[^\s/:]+)/iu.test(s)) return null
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s)
    if (['https:', 'http:'].includes(u.protocol) && !u.username && !u.password) return u.href
  } catch {}
}
const host = (url) => new URL(url).hostname.replace(/^www\./, '')
const brands = {
  'youtube.com': 'YouTube',
  'youtu.be': 'YouTube',
  'github.com': 'GitHub',
  'gitlab.com': 'GitLab',
  'mail.google.com': 'Gmail',
  'docs.google.com': 'Google Документы',
  'drive.google.com': 'Google Диск',
  'chatgpt.com': 'ChatGPT',
  'vk.com': 'ВКонтакте',
  't.me': 'Telegram',
  'web.telegram.org': 'Telegram',
  'ya.ru': 'Яндекс',
  'yandex.ru': 'Яндекс',
  'music.yandex.ru': 'Яндекс Музыка',
  'translate.yandex.ru': 'Яндекс Переводчик',
  'translate.google.com': 'Google Переводчик',
  'google.com': 'Google',
  'maps.google.com': 'Google Карты',
  'tiktok.com': 'TikTok',
  'twitch.tv': 'Twitch',
  'amdm.ru': 'AmDm',
  '222.amdm.ru': 'AmDm',
  'discord.com': 'Discord',
  'figma.com': 'Figma',
  'ozon.ru': 'Ozon',
  'wildberries.ru': 'Wildberries',
  'ru.tradingview.com': 'TradingView',
  'realtimecolors.com': 'Realtime Colors',
  'ru.pinterest.com': 'Pinterest',
  'store.steampowered.com': 'Steam',
  'byrutgame.org': 'ByrutGame',
}
function autoName(s) {
  const href = address(s.trim())
  if (!href) return ''
  const h = host(href)
  if (brands[h]) return brands[h]
  const known = flat(original).find((x) => host(x.url) === h)
  if (known) return known.name
  const name = s
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split(/[/:?#]/)[0]
    .split('.')[0]
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/(^| )\p{L}/gu, (c) => c.toUpperCase())
    .slice(0, 100)
}
find('#search').onsubmit = (e) => {
  const q = e.target.elements.q.value.trim(),
    url = address(q)
  if (!q || url) e.preventDefault()
  if (url) location.assign(url)
}
for (const modal of [folder, edit]) {
  modal.querySelector('header button').onclick = () => modal.close()
  modal.onclick = (e) => {
    if (e.target === modal && !modal.matches(':hover')) modal.close()
  }
}
folder.onclose = () => (opened = null)
const symbols = {
  'github.com': 'M4 5h16v14H4z M7 9l3 3-3 3m6 0h4',
  'calendar.google.com': 'M4 6h16v14H4zM8 3v5m8-5v5M4 11h16m-12 4h2m4 0h2',
  'drive.google.com': 'M10 4h5l7 12-3 4H5l-3-4zM10 4l7 12m-15 0h20M15 4L5 20',
  'docs.google.com': 'M6 3h8l4 4v14H6zM9 10h6m-6 4h6m-6 4h4',
  'youtube.com': 'M3 5h18v14H3zM10 9l5 3-5 3z',
  'music.youtube.com': 'M10 17V6l10-2v11M10 17a3 3 0 1 1-3-3h3m10 1a3 3 0 1 1-3-3h3',
  'maps.google.com':
    'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  'mail.google.com': 'M3 5h18v14H3zM3 6l9 7 9-7',
  'wikipedia.org': 'M3 5l5 14 4-10 4 10 5-14',
  'figma.com':
    'M12 3h-3a3 3 0 1 0 0 6h6a3 3 0 1 0 0-6h-3v15a3 3 0 1 1-3-3h3m0-6H9a3 3 0 1 0 0 6m6 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6',
  'translate.google.com': 'M3 6h11M8 3v3m4 0q-1 8-9 12M5 9l6 6m1 6 5-12 5 12m-8-4h6',
  'photos.google.com': 'M3 4h18v16H3zM3 18l6-6 3 3 4-5 5 6M8 8h1',
}
function fallback(box, t) {
  const domain = host(t.url)
  const path = symbols[domain]
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', '24')
  svg.setAttribute('height', '24')
  const line = document.createElementNS(svg.namespaceURI, 'path')
  line.setAttribute('fill', 'none')
  line.setAttribute('stroke', 'currentColor')
  line.setAttribute('stroke-width', '1.8')
  line.setAttribute('stroke-linejoin', 'round')
  line.setAttribute('stroke-linecap', 'round')
  line.setAttribute(
    'd',
    path || 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18m-9-9q-8 9 0 18 8-9 0-18',
  )
  svg.append(line)
  box.classList.add('initial')
  box.style.setProperty(
    '--h',
    String([...domain].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 0)),
  )
  box.replaceChildren(svg)
}

function siteIcon(box, t) {
  const img = create('img'),
    sources = []
  img.alt = ''
  img.referrerPolicy = 'no-referrer'
  if (t.icon) sources.push(t.icon)
  if (globalThis.chrome?.runtime?.getURL) {
    const u = new URL(t.url)
    for (const page of new Set([u.origin + '/', u.href])) {
      const resource = new URL(chrome.runtime.getURL('/_favicon/'))
      resource.searchParams.set('pageUrl', page)
      resource.searchParams.set('size', '32')
      sources.push(resource.href)
    }
  }
  const next = () => {
    if (sources.length) {
      img.src = sources.shift()
      return
    }
    fallback(box, t)
  }
  img.onerror = next
  box.append(img)
  next()
}

function icon(t) {
  const box = create('i')
  box.setAttribute('aria-hidden', 'true')
  if (!t) {
    box.textContent = '+'
    return box
  }
  if (t.children) {
    box.className = 'group'
    if (!t.children.length) box.classList.add('emptyFolder')
    box.append(...t.children.slice(0, 4).map(icon))
  } else siteIcon(box, t)
  return box
}
function save() {
  if (!canWrite()) return
  commit()
  refresh()
  if (opened) render(folder.querySelector('section'), opened.children, true)
}
function change(list, t) {
  const label = form.elements.label,
    url = form.elements.address,
    group = !!t?.children,
    dest = form.elements.destination
  find('#edit h2').textContent = group ? 'Название папки' : t ? 'Изменить ярлык' : 'Добавить ярлык'
  const places = [data, ...data.filter((x) => x.children).map((x) => x.children)]
  dest.replaceChildren(
    ...['На главной', ...data.filter((x) => x.children).map((x) => x.name)].map(
      (s) => new Option(s, s),
    ),
  )
  dest.selectedIndex = places.indexOf(list)
  label.value = t?.name || ''
  url.value = t?.url || ''
  url.parentElement.hidden = dest.parentElement.hidden = group
  let manual = false
  label.oninput = () => {
    manual = !!label.value.trim()
  }
  url.setCustomValidity('')
  url.oninput = () => {
    url.setCustomValidity('')
    if (!manual) label.value = autoName(url.value)
  }
  const preview = find('#preview')
  preview.hidden = group
  const paint = () => {
    const href = address(url.value.trim())
    preview.replaceChildren()
    if (href)
      preview.append(
        icon({ url: href, icon: flat(original).find((x) => host(x.url) === host(href))?.icon }),
      )
  }
  const onURL = url.oninput
  url.oninput = () => {
    onURL()
    paint()
  }
  paint()
  const remove = find('#remove')
  remove.hidden = !t || group
  remove.onclick = () => {
    if (confirm('Убрать ярлык «' + t.name + '» с табло?')) {
      list.splice(list.indexOf(t), 1)
      edit.close()
      save()
    }
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    const href = address(url.value.trim()),
      name = label.value.trim() || autoName(url.value)
    if (!group && !href) {
      url.setCustomValidity('Укажите адрес сайта')
      url.reportValidity()
      return
    }
    if (!name) {
      label.focus()
      return
    }
    if (group) t.name = name
    else {
      const target = places[dest.selectedIndex],
        obj = t || {}
      if (href !== obj.url) obj.icon = flat(original).find((x) => host(x.url) === host(href))?.icon
      Object.assign(obj, { name, url: href })
      if (t && target !== list) list.splice(list.indexOf(t), 1)
      if (!t || target !== list) target.push(obj)
    }
    edit.close()
    save()
  }
  edit.showModal()
  ;(t ? label : url).focus()
}
function render(container, items, add = false, filtered = false) {
  container.replaceChildren()
  for (const t of add ? [...items, null] : items) {
    const list =
      container === grid || container === groups
        ? data
        : filtered
          ? data.find((d) => d.children?.includes(t))?.children || data
          : items
    const tile = create('div'),
      action = create(t?.url ? 'a' : 'button'),
      title = create('span')
    tile.className = 'tile'
    action.className = 'item'
    title.textContent = t?.name || 'Добавить ярлык'
    action.title = title.textContent
    action.append(icon(t), title)
    tile.append(action)
    container.append(tile)
    if (!t) {
      action.onclick = () => change(list)
      continue
    }
    if (t.url) action.href = t.url
    else
      action.onclick = () => {
        opened = t
        folder.querySelector('h2').textContent = t.name
        render(folder.querySelector('section'), t.children, true)
        folder.showModal()
      }
    const more = create('button')
    more.className = 'more'
    more.textContent = '⋮'
    more.setAttribute('aria-label', 'Изменить ' + t.name)
    more.onclick = () =>
      change(filtered ? data.find((d) => d.children?.includes(t))?.children || data : list, t)
    tile.append(more)
    if (filtered) continue
    action.draggable = true
    action.ondragstart = (e) => {
      drag = { t, list, container }
      e.dataTransfer.setData('text/plain', t.name)
    }
    action.ondragend = () => (drag = null)
    tile.ondragover = (e) => {
      if (drag?.container === container) e.preventDefault()
    }
    tile.ondrop = (e) => {
      e.preventDefault()
      if (drag?.container !== container) return
      const pos = list.indexOf(t)
      list.splice(list.indexOf(drag.t), 1)
      list.splice(pos, 0, drag.t)
      drag = null
      save()
    }
  }
}
function refresh() {
  render(
    grid,
    data.filter((t) => t.url),
    true,
  )
  const q = filter.value.trim().toLowerCase()
  const items = q
    ? flat(data).filter((t) => (t.name + ' ' + host(t.url)).toLowerCase().includes(q))
    : data.filter((t) => t.children)
  find('.bar h2').textContent = q ? 'Результаты' : 'Папки'
  find('#empty').hidden = !!items.length
  render(groups, items, false, !!q)
}
filter.oninput = refresh
const store = globalThis.chrome?.storage?.local,
  settings = find('#settings'),
  themeSelect = find('#appearance')
let current,
  prior,
  ready = false,
  storageOK = false
function note(msg) {
  find('#notice').hidden = false
  find('#notice').textContent = msg
}
function valid(s) {
  const item = (t, root) =>
    t &&
    typeof t.name === 'string' &&
    t.name.trim() &&
    (Array.isArray(t.children)
      ? root && !t.url && t.children.every((x) => item(x, false))
      : typeof t.url === 'string' &&
        /^https?:\/\//i.test(t.url) &&
        address(t.url) &&
        (!t.icon || /^icons\/\d+\.png$/.test(t.icon)))
  return (
    s &&
    (s.picture == null ||
      (typeof s.picture === 'string' &&
        s.picture.length < 900000 &&
        /^(#[0-9a-f]{6}|data:image\/jpeg;base64,[A-Za-z0-9+/]+=*)$/i.test(s.picture))) &&
    ['chrome', 'system', 'light', 'dark', 'custom'].includes(s.mode) &&
    Number.isSafeInteger(s.time) &&
    Array.isArray(s.tiles) &&
    s.tiles.every((t) => item(t, true))
  )
}
function readLocal(k) {
  try {
    return JSON.parse(localStorage.getItem(k))
  } catch {
    return null
  }
}
function plural(n, forms) {
  return (
    n +
    ' ' +
    forms[
      n % 100 >= 11 && n % 100 <= 14 ? 2 : n % 10 === 1 ? 0 : n % 10 >= 2 && n % 10 <= 4 ? 1 : 2
    ]
  )
}
function info() {
  find('#undo').disabled = !prior
  find('#ownMode').disabled = !current?.picture
  if (current?.picture?.startsWith('#')) find('#pickColor').value = current.picture
  find('#stateStatus').textContent =
    plural(flat(data).length, ['ссылка', 'ссылки', 'ссылок']) +
    ' · ' +
    plural(data.filter((t) => t.children).length, ['папка', 'папки', 'папок']) +
    '. ' +
    (storageOK ? 'Сохранено в Chrome.' : 'Локальная копия.')
}
function mirror() {
  try {
    localStorage.setItem('tablo.current', JSON.stringify(current))
    if (prior) localStorage.setItem('tablo.previous', JSON.stringify(prior))
    localStorage.setItem('tiles', JSON.stringify(current.tiles))
    localStorage.setItem('layoutVersion', '2')
  } catch {
    note('Не удалось записать дополнительную копию. Сохраните файл в настройках.')
  }
}
function persist() {
  mirror()
  if (store)
    store
      .set({ board: current, previous: prior || null })
      .then(() => {
        storageOK = true
        info()
      })
      .catch(() => {
        storageOK = false
        info()
        note('Проверьте сохранение в настройках табло.')
      })
  info()
}
function canWrite() {
  if (!ready) return false
  const newer = readLocal('tablo.current')
  if (valid(newer) && newer.time > current.time) {
    accept(newer)
    note('Табло изменилось в другой вкладке. Повторите правку.')
    return false
  }
  return true
}
function commit(picture = current.picture) {
  prior = current
  current = {
    time: Math.max(Date.now(), current.time + 1),
    tiles: structuredClone(data),
    picture,
    mode: themeSelect.value,
  }
  persist()
}
function accept(s) {
  if (!valid(s) || s.time <= current.time) return
  prior = current
  current = s
  data = structuredClone(s.tiles)
  themeSelect.value = s.mode
  folder.close()
  edit.close()
  refresh()
  info()
  syncTheme()
}
async function start() {
  let remote = {}
  try {
    if (store) {
      remote = await store.get(['board', 'previous'])
      storageOK = true
    }
  } catch {}
  const states = [
    remote.board,
    readLocal('tablo.current'),
    remote.previous,
    readLocal('tablo.previous'),
  ]
    .filter(valid)
    .sort((a, b) => b.time - a.time)
  current = states[0] || { tiles: structuredClone(data), mode: 'system', time: Date.now() }
  prior = states.find((s) => s.time < current.time)
  data = structuredClone(current.tiles)
  themeSelect.value = current.mode
  if (!remote.board || remote.board.time < current.time) persist()
  else mirror()
  ready = true
  refresh()
  info()
  syncTheme()
}
window.addEventListener('storage', (e) => {
  if (ready && e.key === 'tablo.current') accept(readLocal(e.key))
})
globalThis.chrome?.storage?.onChanged?.addListener((changes, area) => {
  if (ready && area === 'local' && changes.board) accept(changes.board.newValue)
})
find('#prefs').onclick = () => {
  info()
  settings.showModal()
  syncTheme()
}
find('#settings header button').onclick = () => settings.close()
themeSelect.onchange = () => {
  if (canWrite()) {
    commit()
    syncTheme()
  }
}
function restore(s) {
  if (!valid(s)) {
    alert('Файл не содержит корректной копии табло.')
    return
  }
  if (!confirm('Восстановить табло? Ссылок в копии — ' + flat(s.tiles).length + '.') || !canWrite())
    return
  data = structuredClone(s.tiles)
  themeSelect.value = s.mode
  commit(s.picture || null)
  refresh()
  syncTheme()
}
find('#undo').onclick = () => restore(prior)
find('#backup').onclick = () => {
  const link = create('a')
  link.download = 'Tablo-' + new Date().toISOString().slice(0, 10) + '.json'
  link.href = URL.createObjectURL(new Blob([JSON.stringify(current)], { type: 'application/json' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
find('#restore').onclick = () => find('#import').click()
find('#import').onchange = async (e) => {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  try {
    if (file.size > 3000000) throw Error()
    restore(JSON.parse(await file.text()))
  } catch {
    alert('Не удалось прочитать копию.')
  }
}
const systemDark = matchMedia('(prefers-color-scheme: dark)')
let stamp = '',
  image = ''
function paintTheme(t = {}) {
  const root = document.documentElement
  const bg = /^#[0-9a-f]{6}$/i.test(t.color) ? t.color : null
  const acc = /^#[0-9a-f]{6}$/i.test(t.accent) ? t.accent : null
  const photo = t.image || t.url
  let dark = t.mode === 2 || (t.mode !== 1 && systemDark.matches)
  if (bg) {
    let [r, g, b] = bg
      .slice(1)
      .match(/../g)
      .map((s) => parseInt(s, 16))
    dark = r * 0.299 + g * 0.587 + b * 0.114 < 150
  }
  root.dataset.tone = dark || photo ? 'dark' : 'light'
  root.style.removeProperty('--bg')
  root.style.removeProperty('--chip')
  if (bg) root.style.setProperty('--bg', bg)
  if (acc && !bg)
    root.style.setProperty(
      '--bg',
      'color-mix(in srgb,' +
        acc +
        ' ' +
        (dark ? 24 : 15) +
        '%,' +
        (dark ? '#202124' : 'white') +
        ')',
    )
  if (acc)
    root.style.setProperty(
      '--chip',
      'color-mix(in srgb,' + acc + ' 25%,' + (dark ? '#292a2d' : 'white') + ')',
    )
  document.body.classList.toggle('photo', !!photo)
  document.body.style.backgroundImage = photo
    ? 'linear-gradient(#0003,#0004),url("' + photo + '")'
    : 'none'
}
let livePort = null,
  liveTimer = 0
function stopLive() {
  clearInterval(liveTimer)
  if (livePort) {
    livePort.disconnect()
    livePort = null
  }
}
function watchChrome() {
  stopLive()
  if (
    document.hidden ||
    themeSelect.value !== 'chrome' ||
    !globalThis.chrome?.runtime?.connectNative
  )
    return
  const port = chrome.runtime.connectNative('local.tablo.theme')
  livePort = port
  let pending = false
  function request() {
    if (!pending && livePort === port) {
      pending = true
      port.postMessage({ action: 'theme', stamp })
    }
  }
  port.onDisconnect.addListener(() => {
    const error = chrome.runtime.lastError
    if (livePort !== port) return
    livePort = null
    clearInterval(liveTimer)
    if (error) paintTheme()
    if (error)
      find('#themeStatus').textContent =
        'Для связи с Chrome нужен помощник Windows. Пока используется системная тема.'
  })
  port.onMessage.addListener((t) => {
    pending = false
    if (livePort !== port || t.unchanged || t.error) return
    if (t.image) {
      stamp = t.stamp
      image = t.image
    }
    if (stamp && stamp === t.stamp) t.image = image
    if (
      t.url &&
      !/^https:\/\/[a-z0-9.-]+\.(googleusercontent\.com|gstatic\.com|googleapis\.com)\//i.test(
        t.url,
      )
    )
      delete t.url
    paintTheme(t)
    find('#themeStatus').textContent = t.unsupported
      ? 'Изображение недоступно. Используется цвет темы.'
      : 'Меняйте тему через «Настроить Chrome» внизу справа. Цвета могут немного отличаться.'
  })
  request()
  liveTimer = setInterval(request, 750)
}
function syncTheme() {
  if (!ready) return
  stopLive()
  const mode = themeSelect.value,
    status = find('#themeStatus')
  if (mode === 'chrome') {
    status.textContent = 'Подключение к теме Chrome…'
    watchChrome()
  } else if (mode === 'custom' && current.picture) {
    const pic = current.picture
    paintTheme(pic.startsWith('#') ? { color: pic } : { image: pic })
    status.textContent = 'Свой фон сохранён на этом устройстве.'
  } else {
    paintTheme({ mode: { dark: 2, light: 1, system: 0 }[mode] })
    status.textContent = 'Выбранное оформление сохранено.'
  }
}
window.addEventListener('pagehide', stopLive)
window.addEventListener('pageshow', (e) => {
  if (e.persisted) syncTheme()
})
document.addEventListener('visibilitychange', () => (document.hidden ? stopLive() : syncTheme()))
window.addEventListener('focus', () => {
  if (!livePort && themeSelect.value === 'chrome') syncTheme()
})

function applyBackground(picture) {
  if (!canWrite()) return
  themeSelect.value = 'custom'
  commit(picture)
  syncTheme()
}
function encodePicture(source) {
  let w = source.width,
    h = source.height
  const canvas = document.createElement('canvas'),
    ctx = canvas.getContext('2d')
  for (const size of [2560, 2048, 1600, 1280, 960]) {
    const scale = Math.min(1, size / Math.max(w, h))
    canvas.width = Math.max(1, Math.round(w * scale))
    canvas.height = Math.max(1, Math.round(h * scale))
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
    const url = canvas.toDataURL('image/jpeg', 0.87)
    if (url.length < 900000 && url.startsWith('data:image/jpeg;base64,')) return url
  }
  throw Error('size')
}
find('#choosePhoto').onclick = () => find('#photoFile').click()
find('#photoFile').onchange = async (e) => {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  try {
    if (
      file.size > 40000000 ||
      !['image/jpeg', 'image/webp', 'image/png', 'image/avif'].includes(file.type)
    )
      throw Error()
    const bitmap = await createImageBitmap(file)
    try {
      applyBackground(encodePicture(bitmap))
    } finally {
      bitmap.close()
    }
  } catch {
    alert('Выберите изображение JPG, PNG, WebP или AVIF размером до 40 МБ.')
  }
}
find('#pickColor').onchange = (e) => applyBackground(e.target.value)
find('#newGroup').onclick = () => {
  const name = prompt('Название папки')?.trim()
  if (!name || !canWrite()) return
  data.push({ name: name.slice(0, 100), children: [] })
  save()
  settings.close()
}

systemDark.addEventListener('change', syncTheme)

for (const link of document.querySelectorAll('#services a'))
  link.prepend(icon({ url: link.href, name: link.textContent }))
start()
