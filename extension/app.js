const find = (s) => document.querySelector(s),
  create = (tag) => document.createElement(tag);
const grid = find("#grid"),
  folder = find("#folder"),
  edit = find("#edit"),
  form = find("#edit form"),
  groups = find("#groups"),
  filter = find("#filter");
const flat = (list) => list.flatMap((t) => t.children || [t]);
let opened = null,
  drag = null;
let data = structuredClone(original);
const address = (s) => {
  if (!/^(https?:\/\/|localhost[:/]|[^\s/:]+\.[^\s/:]+)/iu.test(s)) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : "https://" + s);
    if (["https:", "http:"].includes(u.protocol) && !u.username && !u.password)
      return u.href;
  } catch {}
};
const host = (url) => new URL(url).hostname.replace(/^www\./, "");
const brands = {
  "youtube.com": "YouTube",
  "youtu.be": "YouTube",
  "github.com": "GitHub",
  "gitlab.com": "GitLab",
  "mail.google.com": "Gmail",
  "docs.google.com": "Google Документы",
  "drive.google.com": "Google Диск",
  "chatgpt.com": "ChatGPT",
  "vk.com": "ВКонтакте",
  "t.me": "Telegram",
  "web.telegram.org": "Telegram",
  "ya.ru": "Яндекс",
  "yandex.ru": "Яндекс",
  "music.yandex.ru": "Яндекс Музыка",
  "translate.yandex.ru": "Яндекс Переводчик",
  "translate.google.com": "Google Переводчик",
  "google.com": "Google",
  "maps.google.com": "Google Карты",
  "tiktok.com": "TikTok",
  "twitch.tv": "Twitch",
  "amdm.ru": "AmDm",
  "222.amdm.ru": "AmDm",
  "discord.com": "Discord",
  "figma.com": "Figma",
  "ozon.ru": "Ozon",
  "wildberries.ru": "Wildberries",
  "ru.tradingview.com": "TradingView",
  "realtimecolors.com": "Realtime Colors",
  "ru.pinterest.com": "Pinterest",
  "store.steampowered.com": "Steam",
  "byrutgame.org": "ByrutGame",
};
function autoName(s) {
  const href = address(s.trim());
  if (!href) return "";
  const h = host(href);
  if (brands[h]) return brands[h];
  const known = flat(original).find((x) => host(x.url) === h);
  if (known) return known.name;
  const name = s
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .split(/[/:?#]/)[0]
    .split(".")[0];
  return name
    .replace(/[-_]+/g, " ")
    .replace(/(^| )\p{L}/gu, (c) => c.toUpperCase())
    .slice(0, 100);
}
find("#search").onsubmit = (e) => {
  const q = e.target.elements.q.value.trim(),
    url = address(q);
  e.preventDefault();
  if (url) location.assign(url);
  else if (q) chrome.search.query({ text: q, disposition: "CURRENT_TAB" });
};
for (const modal of [folder, edit]) {
  modal.querySelector("header button").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal && !modal.matches(":hover")) modal.close();
  };
}
folder.onclose = () => (opened = null);
const symbols = {
  "github.com": "M4 5h16v14H4z M7 9l3 3-3 3m6 0h4",
  "calendar.google.com": "M4 6h16v14H4zM8 3v5m8-5v5M4 11h16m-12 4h2m4 0h2",
  "drive.google.com": "M10 4h5l7 12-3 4H5l-3-4zM10 4l7 12m-15 0h20M15 4L5 20",
  "docs.google.com": "M6 3h8l4 4v14H6zM9 10h6m-6 4h6m-6 4h4",
  "youtube.com": "M3 5h18v14H3zM10 9l5 3-5 3z",
  "music.youtube.com":
    "M10 17V6l10-2v11M10 17a3 3 0 1 1-3-3h3m10 1a3 3 0 1 1-3-3h3",
  "maps.google.com":
    "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  "mail.google.com": "M3 5h18v14H3zM3 6l9 7 9-7",
  "wikipedia.org": "M3 5l5 14 4-10 4 10 5-14",
  "figma.com":
    "M12 3h-3a3 3 0 1 0 0 6h6a3 3 0 1 0 0-6h-3v15a3 3 0 1 1-3-3h3m0-6H9a3 3 0 1 0 0 6m6 0a3 3 0 1 0 0-6 3 3 0 1 0 0 6",
  "translate.google.com":
    "M3 6h11M8 3v3m4 0q-1 8-9 12M5 9l6 6m1 6 5-12 5 12m-8-4h6",
  "photos.google.com": "M3 4h18v16H3zM3 18l6-6 3 3 4-5 5 6M8 8h1",
};
function fallback(box, t) {
  const domain = host(t.url);
  const path = symbols[domain];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "24");
  svg.setAttribute("height", "24");
  const line = document.createElementNS(svg.namespaceURI, "path");
  line.setAttribute("fill", "none");
  line.setAttribute("stroke", "currentColor");
  line.setAttribute("stroke-width", "1.8");
  line.setAttribute("stroke-linejoin", "round");
  line.setAttribute("stroke-linecap", "round");
  line.setAttribute(
    "d",
    path ||
      "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18m-9-9q-8 9 0 18 8-9 0-18",
  );
  svg.append(line);
  box.classList.add("initial");
  box.style.setProperty(
    "--h",
    String([...domain].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 0)),
  );
  box.replaceChildren(svg);
}

function siteIcon(box, t) {
  const img = create("img"),
    sources = [];
  img.alt = "";
  img.referrerPolicy = "no-referrer";
  if (
    t.customIcon &&
    /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(t.customIcon)
  )
    sources.push(t.customIcon);
  if (t.icon) sources.push(t.icon);
  if (globalThis.chrome?.runtime?.getURL) {
    const u = new URL(t.url);
    for (const page of new Set([u.origin + "/", u.href])) {
      const resource = new URL(chrome.runtime.getURL("/_favicon/"));
      resource.searchParams.set("pageUrl", page);
      resource.searchParams.set("size", "32");
      sources.push(resource.href);
    }
  }
  const next = () => {
    if (sources.length) {
      img.src = sources.shift();
      return;
    }
    fallback(box, t);
  };
  img.onerror = next;
  box.append(img);
  next();
}

function icon(t) {
  const box = create("i");
  box.setAttribute("aria-hidden", "true");
  if (!t) {
    box.textContent = "+";
    return box;
  }
  if (t.children) {
    box.className = "group";
    if (!t.children.length) box.classList.add("emptyFolder");
    box.append(...t.children.slice(0, 4).map(icon));
  } else siteIcon(box, t);
  return box;
}
function save() {
  if (!canWrite()) return;
  commit();
  refresh();
  if (opened) render(folder.querySelector("section"), opened.children, true);
}
function change(list, t) {
  const label = form.elements.label,
    url = form.elements.address,
    group = !!t?.children,
    dest = form.elements.destination;
  find("#edit h2").textContent = group
    ? "Название папки"
    : t
      ? "Изменить ярлык"
      : "Добавить ярлык";
  const places = [
    data,
    ...data.filter((x) => x.children).map((x) => x.children),
  ];
  dest.replaceChildren(
    ...["На главной", ...data.filter((x) => x.children).map((x) => x.name)].map(
      (s) => new Option(s, s),
    ),
  );
  dest.selectedIndex = places.indexOf(list);
  label.value = t?.name || "";
  url.value = t?.url || "";
  url.parentElement.hidden = dest.parentElement.hidden = group;
  let manual = false;
  label.oninput = () => {
    manual = !!label.value.trim();
  };
  url.setCustomValidity("");
  url.oninput = () => {
    url.setCustomValidity("");
    if (!manual) label.value = autoName(url.value);
  };
  const preview = find("#preview");
  preview.hidden = group;
  const paint = () => {
    const href = address(url.value.trim());
    preview.replaceChildren();
    if (href)
      preview.append(
        icon({
          url: href,
          icon: flat(original).find((x) => host(x.url) === host(href))?.icon,
        }),
      );
  };
  const onURL = url.oninput;
  url.oninput = () => {
    onURL();
    paint();
  };
  paint();
  const remove = find("#remove");
  remove.hidden = !t || group;
  remove.onclick = () => {
    if (confirm("Убрать ярлык «" + t.name + "» с табло?")) {
      list.splice(list.indexOf(t), 1);
      edit.close();
      save();
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const href = address(url.value.trim()),
      name = label.value.trim() || autoName(url.value);
    if (!group && !href) {
      url.setCustomValidity("Укажите адрес сайта");
      url.reportValidity();
      return;
    }
    if (!name) {
      label.focus();
      return;
    }
    if (group) t.name = name;
    else {
      const target = places[dest.selectedIndex],
        obj = t || {};
      if (href !== obj.url)
        obj.icon = flat(original).find((x) => host(x.url) === host(href))?.icon;
      Object.assign(obj, { name, url: href });
      if (t && target !== list) list.splice(list.indexOf(t), 1);
      if (!t || target !== list) target.push(obj);
    }
    edit.close();
    save();
  };
  edit.showModal();
  (t ? label : url).focus();
}
function matchesBoard(list, q) {
  const key = q.trim().toLowerCase();
  return flat(list).filter((t) =>
    (t.name + " " + host(t.url)).toLowerCase().includes(key),
  );
}
function moveTile(list, item, target, kind, name) {
  if (!list.includes(item) || item === target) return false;
  if (kind === "inside") {
    if (!item.url || !target.children || target.children === list) return false;
    list.splice(list.indexOf(item), 1);
    target.children.push(item);
  } else {
    if (!list.includes(target)) return false;
    if (kind === "merge" && (!item.url || !target.url || !name?.trim()))
      return false;
    list.splice(list.indexOf(item), 1);
    const pos = list.indexOf(target);
    if (kind === "merge")
      list.splice(pos, 1, {
        name: name.trim().slice(0, 100),
        children: [target, item],
      });
    else list.splice(pos + (kind === "after" ? 1 : 0), 0, item);
  }
  return true;
}
function allTabs(t) {
  if (!t.children.length) return;
  if (
    t.children.length > 8 &&
    !confirm("Открыть все вкладки (" + t.children.length + ")?")
  )
    return;
  for (const x of t.children) chrome.tabs.create({ url: x.url, active: false });
}
function menuFor(e, t, list, anchor) {
  e.preventDefault();
  const menu = create("div");
  menu.className = "quickMenu";
  menu.popover = "auto";
  function option(name, run) {
    const btn = create("button");
    btn.textContent = name;
    btn.onclick = () => {
      menu.hidePopover();
      if (list.includes(t)) run();
    };
    menu.append(btn);
  }
  option(t.url ? "Изменить" : "Переименовать", () => change(list, t));
  if (t.url) {
    option("Переместить…", () => {
      change(list, t);
      form.elements.destination.focus();
    });
    option(t.customIcon ? "Заменить значок" : "Выбрать значок", () => {
      const input = create("input");
      input.type = "file";
      input.accept = "image/png,image/jpeg,image/webp,image/avif";
      input.onchange = async () => {
        if (!input.files.length) return;
        try {
          const pic = await avatarUI.crop(input.files[0]);
          if (!flat(data).includes(t)) return;
          t.customIcon = pic;
          save();
        } catch {
          alert("Выберите изображение до 12 МБ.");
        }
      };
      input.click();
    });
    if (t.customIcon)
      option("Вернуть значок сайта", () => {
        delete t.customIcon;
        save();
      });
  } else {
    option("Добавить ярлык", () => change(t.children));
    if (t.children.length) option("Открыть все вкладки", () => allTabs(t));
  }
  option(t.url ? "Удалить ярлык" : "Расформировать папку", () => {
    if (!t.url && !confirm("Удалить папку и перенести её ярлыки на главную?"))
      return;
    list.splice(list.indexOf(t), 1, ...(t.children || []));
    save();
  });
  (anchor.closest("dialog") || document.body).append(menu);
  menu.ontoggle = (ev) => {
    if (ev.newState === "closed") menu.remove();
  };
  menu.showPopover();
  const r = anchor.getBoundingClientRect();
  menu.style.left =
    Math.max(
      4,
      Math.min(e.clientX || r.left, innerWidth - menu.offsetWidth - 6),
    ) + "px";
  menu.style.top =
    Math.max(
      4,
      Math.min(e.clientY || r.bottom, innerHeight - menu.offsetHeight - 6),
    ) + "px";
  menu.firstChild.focus();
}
function clearDrop() {
  document
    .querySelectorAll("[data-drop]")
    .forEach((x) => delete x.dataset.drop);
}
function render(container, items, add = false, filtered = false) {
  container.replaceChildren();
  for (const t of add ? [...items, null] : items) {
    const list = filtered
      ? data.find((d) => d.children?.includes(t))?.children || data
      : container === grid || container === groups
        ? data
        : items;
    const tile = create("div"),
      action = create(t?.url ? "a" : "button"),
      title = create("span");
    tile.className = "tile";
    action.className = "item";
    title.textContent = t?.name || "Добавить ярлык";
    action.title = title.textContent;
    action.setAttribute("aria-label", title.textContent);
    action.append(icon(t), title);
    tile.append(action);
    container.append(tile);
    if (!t) {
      tile.classList.add("addTile");
      action.onclick = () => change(list);
      continue;
    }
    if (t.url) action.href = t.url;
    else {
      action.onclick = () => {
        opened = t;
        folder.querySelector("h2").textContent = t.name;
        render(folder.querySelector("section"), t.children, true);
        folder.showModal();
      };
      action.onauxclick = (e) => {
        if (e.button === 1) {
          e.preventDefault();
          allTabs(t);
        }
      };
    }
    const more = create("button");
    more.className = "more";
    more.textContent = "⋮";
    more.setAttribute("aria-label", "Действия с «" + t.name + "»");
    more.onclick = tile.oncontextmenu = (e) => menuFor(e, t, list, action);
    tile.append(more);
    if (filtered) continue;
    action.draggable = true;
    action.ondragstart = (e) => {
      drag = { t, list, container };
      e.dataTransfer.setData("text/plain", t.name);
    };
    action.ondragend = () => {
      drag = null;
      clearDrop();
    };
    function dropKind(e) {
      if (!drag || drag.t === t) return;
      if (drag.t.url && t.children && drag.container === grid) return "inside";
      if (container !== drag.container) return;
      const r = tile.getBoundingClientRect(),
        at = (e.clientX - r.left) / r.width;
      if (container === grid && at > 0.26 && at < 0.74) return "merge";
      return at < 0.5 ? "before" : "after";
    }
    tile.ondragover = (e) => {
      const kind = dropKind(e);
      clearDrop();
      if (kind) {
        e.preventDefault();
        tile.dataset.drop = kind;
      }
    };
    tile.ondragleave = (e) => {
      if (!tile.contains(e.relatedTarget)) delete tile.dataset.drop;
    };
    tile.ondrop = (e) => {
      e.preventDefault();
      const kind = dropKind(e),
        source = drag;
      drag = null;
      clearDrop();
      if (!kind) return;
      const name =
        kind === "merge" ? prompt("Название папки", "Новая папка") : null;
      if (moveTile(source.list, source.t, t, kind, name)) save();
    };
  }
}
function refresh() {
  const q = filter.value.trim();
  grid.hidden = !!q;
  if (!q)
    render(
      grid,
      data.filter((t) => t.url),
      true,
    );
  const items = q ? matchesBoard(data, q) : data.filter((t) => t.children);
  groups.setAttribute("aria-label", q ? "Результаты поиска" : "Папки");
  render(groups, items, false, !!q);
  find("#empty").hidden = !q || !!items.length;
}
filter.oninput = refresh;
filter.onkeydown = (e) => {
  if (e.key === "Escape") {
    filter.value = "";
    refresh();
  }
  if (
    e.key === "ArrowDown" &&
    filter.value.trim() &&
    groups.querySelector("a")
  ) {
    e.preventDefault();
    groups.querySelector("a").focus();
  }
};
document.addEventListener("keydown", (e) => {
  if (
    !(e.ctrlKey || e.metaKey) ||
    e.code !== "KeyZ" ||
    e.shiftKey ||
    e.altKey ||
    e.target.closest("input,textarea,select,[contenteditable]") ||
    edit.open ||
    settings.open ||
    !prior ||
    !canWrite()
  )
    return;
  e.preventDefault();
  const old = prior;
  folder.close();
  data = structuredClone(old.tiles);
  themeSelect.value =
    old.mode === "chrome" && !find('option[value="chrome"]')
      ? "system"
      : old.mode;
  commit(old.picture || null);
  refresh();
  syncTheme();
});

const store = globalThis.chrome?.storage?.local,
  settings = find("#settings"),
  themeSelect = find("#appearance");
let current,
  prior,
  ready = false,
  storageOK = false;
function note(msg) {
  find("#notice").hidden = false;
  find("#notice").textContent = msg;
}
function valid(s) {
  const item = (t, root) =>
    t &&
    typeof t.name === "string" &&
    t.name.trim() &&
    (Array.isArray(t.children)
      ? root && !t.url && t.children.every((x) => item(x, false))
      : typeof t.url === "string" &&
        /^https?:\/\//i.test(t.url) &&
        address(t.url) &&
        (!t.customIcon ||
          (typeof t.customIcon === "string" &&
            t.customIcon.length < 65000 &&
            /^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(t.customIcon))) &&
        (!t.icon || /^icons\/\d+\.png$/.test(t.icon)));
  return (
    s &&
    (s.picture == null ||
      (typeof s.picture === "string" &&
        s.picture.length < 900000 &&
        /^(#[0-9a-f]{6}|data:image\/jpeg;base64,[A-Za-z0-9+/]+=*)$/i.test(
          s.picture,
        ))) &&
    ["chrome", "system", "light", "dark", "custom"].includes(s.mode) &&
    Number.isSafeInteger(s.time) &&
    Array.isArray(s.tiles) &&
    s.tiles.every((t) => item(t, true))
  );
}
function readLocal(k) {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
}
function plural(n, forms) {
  return (
    n +
    " " +
    forms[
      n % 100 >= 11 && n % 100 <= 14
        ? 2
        : n % 10 === 1
          ? 0
          : n % 10 >= 2 && n % 10 <= 4
            ? 1
            : 2
    ]
  );
}
function info() {
  find("#undo").disabled = !prior;
  find("#ownMode").disabled = !current?.picture;
  if (current?.picture?.startsWith("#"))
    find("#pickColor").value = current.picture;
  find("#stateStatus").textContent =
    plural(flat(data).length, ["ссылка", "ссылки", "ссылок"]) +
    " · " +
    plural(data.filter((t) => t.children).length, ["папка", "папки", "папок"]) +
    ". " +
    (storageOK ? "Сохранено в браузере." : "Локальная копия.");
}
function mirror() {
  try {
    localStorage.setItem("tablo.current", JSON.stringify(current));
    if (prior) localStorage.setItem("tablo.previous", JSON.stringify(prior));
    localStorage.setItem("tiles", JSON.stringify(current.tiles));
    localStorage.setItem("layoutVersion", "2");
  } catch {
    note(
      "Не удалось записать дополнительную копию. Сохраните файл в настройках.",
    );
  }
}
function persist() {
  mirror();
  if (store)
    store
      .set({ board: current, previous: prior || null })
      .then(() => {
        storageOK = true;
        info();
      })
      .catch(() => {
        storageOK = false;
        info();
        note("Проверьте сохранение в настройках табло.");
      });
  info();
}
function canWrite() {
  if (!ready) return false;
  const newer = readLocal("tablo.current");
  if (valid(newer) && newer.time > current.time) {
    accept(newer);
    note("Табло изменилось в другой вкладке. Повторите правку.");
    return false;
  }
  return true;
}
function commit(picture = current.picture, remoteChange = false) {
  prior = current;
  current = {
    time: Math.max(Date.now(), current.time + 1),
    tiles: structuredClone(data),
    picture,
    mode: themeSelect.value,
  };
  persist();
  if (!remoteChange) shareBoard(current.tiles, prior.tiles);
}
function accept(s) {
  if (!valid(s) || s.time <= current.time) return;
  prior = current;
  current = s;
  data = structuredClone(s.tiles);
  themeSelect.value = s.mode === "chrome" ? "system" : s.mode;
  folder.close();
  edit.close();
  refresh();
  info();
  syncTheme();
}
async function start() {
  let remote = {};
  try {
    if (store) {
      remote = await store.get(["board", "previous"]);
      storageOK = true;
    }
  } catch {}
  const states = [
    remote.board,
    readLocal("tablo.current"),
    remote.previous,
    readLocal("tablo.previous"),
  ]
    .filter(valid)
    .sort((a, b) => b.time - a.time);
  current = states[0] || {
    tiles: structuredClone(data),
    mode: "system",
    time: Date.now(),
  };
  prior = states.find((s) => s.time < current.time);
  data = structuredClone(current.tiles);
  themeSelect.value = current.mode;
  if (!remote.board || remote.board.time < current.time) persist();
  else mirror();
  ready = true;
  refresh();
  info();
  syncTheme();
}
window.addEventListener("storage", (e) => {
  if (ready && e.key === "tablo.current") accept(readLocal(e.key));
});
globalThis.chrome?.storage?.onChanged?.addListener((changes, area) => {
  if (ready && area === "local" && changes.board)
    accept(changes.board.newValue);
});
find("#customizeBoard").onclick = () => {
  info();
  settings.showModal();
  settings.scrollTop = 0;
  syncTheme();
};
for (const [name, color] of Object.entries({
  Графит: "#3c3c3c",
  Ночь: "#202124",
  Индиго: "#222c46",
  Хвоя: "#193732",
  Слива: "#392944",
  Кофе: "#413431",
  Белый: "#ffffff",
  Серебро: "#e8eaed",
  Небо: "#d7e6ff",
  Мята: "#d2eee5",
  Сирень: "#ede1fc",
  Персик: "#ffe3d5",
})) {
  const b = document.createElement("button");
  b.title = name;
  b.setAttribute("aria-label", name);
  b.dataset.color = color;
  b.style.backgroundColor = color;
  b.onclick = () => applyBackground(color);
  find("#palette").append(b);
}

find("#settings header button").onclick = () => settings.close();
themeSelect.onchange = () => {
  if (canWrite()) {
    commit();
    syncTheme();
  }
};
function restore(s) {
  if (!valid(s)) {
    alert("Файл не содержит корректной копии табло.");
    return;
  }
  if (
    !confirm(
      "Восстановить табло? Ссылок в копии — " + flat(s.tiles).length + ".",
    ) ||
    !canWrite()
  )
    return;
  data = structuredClone(s.tiles);
  themeSelect.value = s.mode === "chrome" ? "system" : s.mode;
  commit(s.picture || null);
  refresh();
  syncTheme();
}
find("#undo").onclick = () => restore(prior);
find("#backup").onclick = () => {
  const link = create("a");
  link.download = "Tablo-" + new Date().toISOString().slice(0, 10) + ".json";
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(current)], { type: "application/json" }),
  );
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
};
find("#restore").onclick = () => find("#import").click();
find("#import").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    if (file.size > 3000000) throw Error();
    restore(JSON.parse(await file.text()));
  } catch {
    alert("Не удалось прочитать копию.");
  }
};
const systemDark = matchMedia("(prefers-color-scheme: dark)");
function paintTheme(t = {}) {
  const root = document.documentElement;
  const bg = /^#[0-9a-f]{6}$/i.test(t.color) ? t.color : null;
  const acc = /^#[0-9a-f]{6}$/i.test(t.accent) ? t.accent : null;
  const photo = t.image || t.url;
  let dark = t.mode === 2 || (t.mode !== 1 && systemDark.matches);
  if (bg) {
    let [r, g, b] = bg
      .slice(1)
      .match(/../g)
      .map((s) => parseInt(s, 16));
    dark = r * 0.299 + g * 0.587 + b * 0.114 < 150;
  }
  root.dataset.tone = dark || photo ? "dark" : "light";
  root.style.removeProperty("--bg");
  root.style.removeProperty("--chip");
  if (bg) root.style.setProperty("--bg", bg);
  if (acc && !bg)
    root.style.setProperty(
      "--bg",
      "color-mix(in srgb," +
        acc +
        " " +
        (dark ? 24 : 15) +
        "%," +
        (dark ? "#202124" : "white") +
        ")",
    );
  if (acc)
    root.style.setProperty(
      "--chip",
      "color-mix(in srgb," + acc + " 25%," + (dark ? "#292a2d" : "white") + ")",
    );
  document.body.classList.toggle("photo", !!photo);
  document.body.style.backgroundImage = photo ? 'url("' + photo + '")' : "none";
}
function syncTheme() {
  if (!ready) return;

  const mode = themeSelect.value,
    status = find("#themeStatus");
  const customColor =
    mode === "custom" && current.picture?.startsWith("#")
      ? current.picture
      : null;
  if (customColor) find("#pickColor").value = customColor;
  for (const b of find("#palette").children)
    b.setAttribute("aria-pressed", String(customColor === b.dataset.color));
  if (mode === "custom" && current.picture) {
    const pic = current.picture;
    paintTheme(pic.startsWith("#") ? { color: pic } : { image: pic });
    status.textContent = "Свой фон сохранён на этом устройстве.";
  } else {
    paintTheme({ mode: { dark: 2, light: 1, system: 0 }[mode] });
    status.textContent = "Выбранное оформление сохранено.";
  }
}
function applyBackground(picture) {
  if (!canWrite()) return;
  themeSelect.value = "custom";
  commit(picture);
  syncTheme();
}
function encodePicture(source) {
  let w = source.width,
    h = source.height;
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d");
  for (const size of [2560, 2048, 1600, 1280, 960]) {
    const scale = Math.min(1, size / Math.max(w, h));
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL("image/jpeg", 0.87);
    if (url.length < 900000 && url.startsWith("data:image/jpeg;base64,"))
      return url;
  }
  throw Error("size");
}
find("#choosePhoto").onclick = () => find("#photoFile").click();
find("#photoFile").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    if (
      file.size > 40000000 ||
      !["image/jpeg", "image/webp", "image/png", "image/avif"].includes(
        file.type,
      )
    )
      throw Error();
    const bitmap = await createImageBitmap(file);
    try {
      applyBackground(encodePicture(bitmap));
    } finally {
      bitmap.close();
    }
  } catch {
    alert("Выберите изображение JPG, PNG, WebP или AVIF размером до 40 МБ.");
  }
};
find("#pickColor").onchange = (e) => applyBackground(e.target.value);
find("#newGroup").onclick = () => {
  const name = prompt("Название папки")?.trim();
  if (!name || !canWrite()) return;
  data.push({ name: name.slice(0, 100), children: [] });
  save();
  settings.close();
};

systemDark.addEventListener("change", syncTheme);

function syncShape(items) {
  return items.map((t) =>
    t.url
      ? { name: t.name, url: t.url }
      : { name: t.name, children: syncShape(t.children) },
  );
}
async function packLinks(items) {
  const stream = new Blob([JSON.stringify(syncShape(items))])
    .stream()
    .pipeThrough(new CompressionStream("gzip"));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  if (bytes.length > 5900) throw Error("size");
  return btoa(String.fromCharCode(...bytes));
}
async function unpackLinks(encoded) {
  if (typeof encoded !== "string" || encoded.length > 7900) throw Error();
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
  const reader = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream("gzip"))
    .getReader();
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 500000) {
      await reader.cancel();
      throw Error();
    }
    chunks.push(value);
  }
  const items = JSON.parse(await new Blob(chunks).text());
  if (!valid({ time: 1, mode: "system", tiles: items })) throw Error();
  return syncShape(items);
}
const cloud = globalThis.chrome?.storage?.sync;
const switchSync = find("#switchSync"),
  syncInfo = find("#syncInfo");
const activeSync = () => localStorage.getItem("tablo.sync") === "yes";
function syncLabel(msg) {
  switchSync.textContent = activeSync()
    ? "Отключить синхронизацию"
    : "Включить синхронизацию";
  syncInfo.textContent =
    msg ||
    (activeSync()
      ? "Папки и ссылки сохраняются через браузер."
      : "Только ярлыки и папки. Нужна синхронизация браузера для расширений.");
}
function pauseSync(err) {
  localStorage.removeItem("tablo.sync");
  syncLabel(
    err?.message === "size"
      ? "Слишком много ссылок для одной копии. Синхронизация выключена."
      : "Синхронизация приостановлена. Проверьте копии при повторном включении.",
  );
}
async function shareBoard(items, previous) {
  if (
    !activeSync() ||
    !cloud ||
    JSON.stringify(syncShape(items)) === JSON.stringify(syncShape(previous))
  )
    return;
  try {
    const payload = await packLinks(items);
    if (
      !activeSync() ||
      JSON.stringify(syncShape(items)) !==
        JSON.stringify(syncShape(current.tiles))
    )
      return;
    await cloud.set({ tabloLinks: payload });
    syncLabel();
  } catch (err) {
    pauseSync(err);
  }
}
async function receiveBoard(payload, initial = false) {
  if (!activeSync() || !payload || !ready) return;
  const before = current;
  const items = await unpackLinks(payload);
  if (
    !activeSync() ||
    JSON.stringify(items) === JSON.stringify(syncShape(current.tiles))
  )
    return;
  if (
    initial &&
    !confirm(
      "Загрузить папки и ссылки из браузера вместо текущих? Нажмите «Отмена», чтобы выбрать локальную копию.",
    )
  ) {
    if (!confirm("Заменить копию в браузере текущими ссылками?")) {
      pauseSync();
      return;
    }
    await cloud.set({ tabloLinks: await packLinks(current.tiles) });
    return;
  }
  if (before !== current || edit.open || drag || !canWrite()) {
    pauseSync();
    return;
  }
  const existing = new Map(flat(data).map((t) => [t.url, t]));
  for (const t of flat(items)) {
    const old = existing.get(t.url);
    if (old?.customIcon) t.customIcon = old.customIcon;
    if (old?.icon) t.icon = old.icon;
  }
  folder.close();
  data = items;
  commit(current.picture, true);
  refresh();
}
async function initSync() {
  if (!cloud || !activeSync()) return;
  try {
    const { tabloLinks } = await cloud.get("tabloLinks");
    if (tabloLinks) await receiveBoard(tabloLinks, true);
    else if (activeSync())
      await cloud.set({ tabloLinks: await packLinks(current.tiles) });
    syncLabel();
  } catch (err) {
    pauseSync(err);
  }
}
switchSync.onclick = async () => {
  if (!ready || !cloud) return;
  if (activeSync()) {
    localStorage.removeItem("tablo.sync");
    syncLabel(
      "На этом устройстве синхронизация отключена. Копия в браузере сохранена.",
    );
    return;
  }
  if (
    !confirm(
      "Передавать названия, полные адреса сайтов и папки через синхронизацию браузера? Фон, фото профиля и собственные значки останутся на устройстве.",
    )
  )
    return;
  localStorage.setItem("tablo.sync", "yes");
  await initSync();
};
if (cloud) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && changes.tabloLinks?.newValue)
      receiveBoard(changes.tabloLinks.newValue).catch(pauseSync);
  });
  window.addEventListener("storage", (e) => {
    if (e.key === "tablo.sync") syncLabel();
  });
}
syncLabel();

start().then(initSync);

const avatarUI = (() => {
  const account = find("nav .account"),
    fallback = account.querySelector("svg");
  const choose = find("#avatarFile"),
    reset = find("#avatarReset");
  const key = "tablo.avatar.v1";
  const get = () => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  function render() {
    const url = get();
    const hasPhoto = url?.startsWith("data:image/png;base64,");
    reset.hidden = !hasPhoto;
    if (!hasPhoto) {
      account.replaceChildren(fallback);
      return;
    }
    const img = new Image();
    img.alt = "";
    img.onerror = () => {
      if (account.contains(img)) account.replaceChildren(fallback);
    };
    img.src = url;
    account.replaceChildren(img);
  }
  function save(value) {
    localStorage.setItem(key, value);
    render();
  }
  async function crop(file) {
    if (
      !file ||
      file.size > 12 * 1024 * 1024 ||
      !/^image\/(png|jpeg|webp|avif)$/.test(file.type)
    )
      throw Error();
    const bitmap = await createImageBitmap(file);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 96;
      const size = Math.min(bitmap.width, bitmap.height);
      canvas
        .getContext("2d")
        .drawImage(
          bitmap,
          (bitmap.width - size) / 2,
          (bitmap.height - size) / 2,
          size,
          size,
          0,
          0,
          96,
          96,
        );
      return canvas.toDataURL("image/png");
    } finally {
      bitmap.close();
    }
  }
  find("#avatarChoose").onclick = () => choose.click();
  choose.onchange = async () => {
    const file = choose.files[0];
    choose.value = "";
    if (!file) return;
    try {
      save(await crop(file));
      find("#avatarHint").textContent = "Фото сохранено на этом устройстве.";
    } catch {
      find("#avatarHint").textContent =
        "Не удалось сохранить фото. Выберите изображение до 12 МБ.";
    }
  };
  reset.onclick = () => {
    save("");
    find("#avatarHint").textContent = "Фото удалено из табло.";
  };
  window.addEventListener("storage", (e) => {
    if (e.key === key || !e.key) render();
  });
  render();
  return { get, save, crop };
})();

for (const id of ["blur", "shade"]) {
  const input = find("#" + id);
  const key = "tablo.effect." + id;
  const paint = () =>
    document.body.style.setProperty(
      "--" + id,
      input.value + (id === "blur" ? "px" : "%"),
    );
  input.value = localStorage.getItem(key) ?? input.defaultValue;
  paint();
  input.oninput = paint;
  input.onchange = () => localStorage.setItem(key, input.value);
  window.addEventListener("storage", (e) => {
    if (e.key === key) {
      input.value = e.newValue ?? input.defaultValue;
      paint();
    }
  });
}
