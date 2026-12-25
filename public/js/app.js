const root = document.documentElement;

const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be blocked; the choice still applies to this page.
  }
};

/* ---------- Colour and dark mode ---------- */

const skins = [...document.querySelectorAll('input[name="skin"]')];
const darkToggle = document.querySelector('.darkToggle');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

const setMode = (mode) => {
  root.dataset.theme = mode;
  darkToggle.setAttribute('aria-pressed', mode === 'dark');
};

skins.forEach((skin) => {
  skin.checked = skin.value === root.dataset.skin;
  skin.addEventListener('change', () => {
    root.dataset.skin = skin.value;
    save('starby-skin', skin.value);
  });
});

setMode(root.dataset.theme);
darkToggle.addEventListener('click', () => {
  setMode(root.dataset.theme === 'dark' ? 'light' : 'dark');
  save('starby-mode', root.dataset.theme);
});

// Until someone picks a mode here, follow their device.
systemDark.addEventListener('change', (e) => {
  let saved = null;
  try {
    saved = localStorage.getItem('starby-mode');
  } catch {
    // Nothing saved, so keep following.
  }
  if (!saved) setMode(e.matches ? 'dark' : 'light');
});

/* ---------- Menu on small screens ---------- */

const nav = document.querySelector('.siteNav');
const menuButton = document.querySelector('.menuButton');

const setMenu = (open) => {
  menuButton.setAttribute('aria-expanded', open);
  menuButton.firstElementChild.className = `icon icon--${open ? 'close' : 'menu'}`;
  document.querySelector('.navLinks').classList.toggle('open', open);
};
const menuIsOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

menuButton.addEventListener('click', () => setMenu(!menuIsOpen()));
document.addEventListener('pointerdown', (e) => {
  if (menuIsOpen() && !nav.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !menuIsOpen()) return;
  setMenu(false);
  menuButton.focus();
});

/* ---------- Search ---------- */

const search = document.querySelector('.search');
if (search) {
  const cups = [...document.querySelectorAll('.cupItem')];
  const count = search.querySelector('[data-count]');

  const filter = () => {
    const words = search.elements.q.value.toLowerCase().split(/\s+/).filter(Boolean);
    cups.forEach((cup) => {
      cup.hidden = !words.every((word) => cup.dataset.search.includes(word));
    });
    count.textContent = cups.filter((cup) => !cup.hidden).length;
  };

  search.elements.q.addEventListener('input', filter);
  search.addEventListener('submit', (e) => {
    e.preventDefault();
    filter();
    const q = search.elements.q.value.trim();
    history.replaceState(null, '', q ? `/?q=${encodeURIComponent(q)}` : '/');
  });
  // The browser may put an old search back in the box after going back.
  addEventListener('pageshow', filter);
}

/* ---------- Forms ----------
   A form marked data-api is sent without leaving the page. The reply holds
   either somewhere to go or a message to show. */

document.querySelectorAll('form[data-api]').forEach((form) => {
  const message = form.querySelector('.formMessage');
  const button = form.querySelector('[type="submit"]');

  const show = (text) => {
    if (!message) return;
    message.textContent = text;
    message.hidden = !text;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.confirm && !confirm(form.dataset.confirm)) return;

    show('');
    button.disabled = true;
    try {
      const data = new FormData(form);
      const hasFiles = form.enctype === 'multipart/form-data';
      const response = await fetch(form.action, {
        method: 'POST',
        headers: hasFiles ? undefined : { 'Content-Type': 'application/json' },
        body: hasFiles ? data : JSON.stringify(Object.fromEntries(data)),
      });
      const reply = await response.json();
      if (reply.redirect) {
        location.assign(reply.redirect);
        return;
      }
      show(reply.message);
      if (response.ok) form.reset();
    } catch {
      show("Can't reach the site. Check your connection and try again.");
    }
    button.disabled = false;
  });
});

// Coming back with the back button can restore a page whose button was left off.
addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
