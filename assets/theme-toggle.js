/*
 * Light/dark theme toggle for Reveal.js decks.
 * Include in <head> (synchronously, before reveal.js is initialised) INSTEAD of
 * the static black.css <link>. Dark is the default.
 *
 *   <script src="../assets/theme-toggle.js"></script>
 *   <link rel="stylesheet" href="../assets/theme-toggle.css" />
 *
 * Switch with the button (bottom-right), the "T" key, or ?theme=light|dark.
 * The choice is saved in localStorage and shared by all decks on the site.
 */
(function () {
    var KEY = 'slides-theme';
    var BASE = 'https://cdn.jsdelivr.net/npm/reveal.js@5/dist/theme/';
    var root = document.documentElement;

    var q = new URLSearchParams(location.search).get('theme');
    var initial = (q === 'light' || q === 'dark') ? q : (localStorage.getItem(KEY) || 'dark');
    if (q === 'light' || q === 'dark') localStorage.setItem(KEY, q);
    root.classList.add('theme-' + initial);
    document.write('<link rel="stylesheet" href="' + BASE + (initial === 'light' ? 'white' : 'black') + '.css" id="theme" />');

    function current() { return root.classList.contains('theme-light') ? 'light' : 'dark'; }

    function set(t) {
        root.classList.remove('theme-light', 'theme-dark');
        root.classList.add('theme-' + t);
        document.getElementById('theme').href = BASE + (t === 'light' ? 'white' : 'black') + '.css';
        localStorage.setItem(KEY, t);
        var btn = document.getElementById('theme-toggle');
        if (btn) btn.textContent = t === 'light' ? '\uD83C\uDF19 Dark' : '\u2600\uFE0F Light';
        // Keep Chart.js (if present) readable in both themes
        if (window.Chart) {
            Chart.defaults.color = t === 'light' ? '#333' : '#ccc';
            Chart.defaults.borderColor = t === 'light' ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.1)';
        }
    }

    function toggle() { set(current() === 'light' ? 'dark' : 'light'); }

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.createElement('button');
        btn.id = 'theme-toggle';
        btn.type = 'button';
        btn.title = 'Toggle light/dark theme (T)';
        btn.addEventListener('click', function () { toggle(); btn.blur(); });
        document.body.appendChild(btn);
        set(current());
    });

    document.addEventListener('keydown', function (e) {
        if ((e.key === 't' || e.key === 'T') && !e.ctrlKey && !e.metaKey && !e.altKey) toggle();
    });

    window.slideTheme = { set: set, toggle: toggle, current: current };
})();
