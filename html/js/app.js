(() => {
    'use strict';

    const C = window.BLINDX || {};
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const IS_FIVEM = typeof window.invokeNative === 'function';
    const HANDOVER = window.nuiHandoverData || {};
    const body = document.body;
    const root = document.documentElement.style;
    const LOGO_VIDEO = /\.(webm|mp4)(\?.*)?$/i;

    const store = {
        get(k, d) { try { const v = localStorage.getItem('blindx:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem('blindx:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
    };
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const pad = (n, l = 2) => String(n).padStart(l, '0');
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const fmtTime = (s) => { if (!isFinite(s) || s < 0) s = 0; return Math.floor(s / 60) + ':' + pad(Math.floor(s % 60)); };

    function openUrl(url) {
        if (!url || url === '#') return;
        if (IS_FIVEM) window.invokeNative('openUrl', url);
        else window.open(url, '_blank');
    }

    const S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    const ICONS = {
        play: '<path d="M8 5.6v12.8a1 1 0 0 0 1.52.85l10.3-6.4a1 1 0 0 0 0-1.7L9.52 4.75A1 1 0 0 0 8 5.6z" fill="currentColor"/>',
        pause: '<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/>',
        prev: '<path d="M6 5v14" ' + S + ' stroke-width="2"/><path d="M19 6.2v11.6a.8.8 0 0 1-1.25.66l-8.25-5.8a.8.8 0 0 1 0-1.32l8.25-5.8A.8.8 0 0 1 19 6.2z" fill="currentColor"/>',
        next: '<path d="M18 5v14" ' + S + ' stroke-width="2"/><path d="M5 6.2v11.6a.8.8 0 0 0 1.25.66l8.25-5.8a.8.8 0 0 0 0-1.32L6.25 5.54A.8.8 0 0 0 5 6.2z" fill="currentColor"/>',
        volume: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.2 6a8.5 8.5 0 0 1 0 12" ' + S + '/>',
        mute: '<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" ' + S + '/>',
        film: '<rect x="3" y="5" width="18" height="14" rx="3" ' + S + '/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/>',
        sparkle: '<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z" fill="currentColor"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="currentColor"/>',
        eyeOff: '<path d="M3 3l18 18" ' + S + '/><path d="M10.6 5.1A9.6 9.6 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13.4 13.4 0 0 1-2.6 3.7M6.6 6.6C4.6 8 3.2 10 2.5 12c1 2.5 4.5 7 9.5 7 1.9 0 3.6-.6 5-1.5" ' + S + '/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" ' + S + '/>',
        close: '<path d="M6 6l12 12M18 6L6 18" ' + S + ' stroke-width="2"/>',
        globe: '<circle cx="12" cy="12" r="9" ' + S + '/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" ' + S + '/>',
        store: '<path d="M5 8h14l-1.2 12H6.2L5 8z" ' + S + '/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" ' + S + '/>',
        instagram: '<rect x="3" y="3" width="18" height="18" rx="5" ' + S + '/><circle cx="12" cy="12" r="4" ' + S + '/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/>',
        facebook: '<path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.5h-2.6C11.8 2.5 10.5 4 10.5 6.6v1.9H8V12h2.5v9.5H14V12h2.6l.4-3.5h-3z" fill="currentColor"/>',
        twitch: '<path d="M4.5 3L3 6.8v13.4h4.6V23h2.6l2.7-2.8h3.8L22 15V3H4.5zm15.3 11l-3 3h-4.1l-2.7 2.7V17H6.4V5h13.4v9zM16 8.2h-2v5.6h2V8.2zm-5.4 0h-2v5.6h2V8.2z" fill="currentColor"/>',
        youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" fill="currentColor"/>',
        tiktok: '<path d="M12.5.02c1.3-.02 2.6-.01 3.9-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03a10.7 10.7 0 0 1-5.82-1.9c-.01 2.92.01 5.84-.02 8.75a7.64 7.64 0 0 1-1.35 3.94 7.46 7.46 0 0 1-5.91 3.21 7.3 7.3 0 0 1-4.08-1.03A7.55 7.55 0 0 1 1.56 17.3c-.02-.5-.03-1-.01-1.49a7.53 7.53 0 0 1 8.73-6.68c.02 1.48-.04 2.96-.04 4.44a3.42 3.42 0 0 0-4.38 2.12c-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" fill="currentColor"/>',
        discord: '<path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.86-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01l.37.29a.08.08 0 0 1-.01.13 12.3 12.3 0 0 1-1.87.89.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .09.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.96-2.42 2.16-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42s.95-2.42 2.15-2.42c1.21 0 2.18 1.1 2.16 2.42 0 1.33-.95 2.42-2.16 2.42z" fill="currentColor"/>'
    };
    const icon = (n) => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || ICONS.globe) + '</svg>';

    function hexToRgb(hex) {
        let h = String(hex || '').replace('#', '');
        if (h.length === 3) h = h.split('').map((c) => c + c).join('');
        const n = parseInt(h, 16);
        if (isNaN(n)) return '42, 253, 35';
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(', ');
    }

    function applyTheme() {
        const t = C.theme || {};
        const accent = t.accent || '#2afd23';
        root.setProperty('--accent', accent);
        root.setProperty('--accent-rgb', hexToRgb(accent));
        if (t.background) root.setProperty('--bg', t.background);
        if (t.text) root.setProperty('--text', t.text);
        if (t.muted) root.setProperty('--muted', t.muted);
    }

    function initBrand() {
        const s = C.server || {};
        document.title = s.pageTitle || 'BLIND X Loading';

        const logo = s.logo || '';
        const showLogo = logo && s.showLogo !== false;
        ['#brandLogo', '#bootLogo'].forEach((sel) => {
            const el = $(sel);
            if (!el) return;
            if (!showLogo) { el.style.display = 'none'; return; }
            if (LOGO_VIDEO.test(logo)) {
                if (el.tagName === 'VIDEO') return;
                const v = document.createElement('video');
                v.id = el.id;
                v.className = el.className;
                v.autoplay = true;
                v.loop = true;
                v.muted = true;
                v.playsInline = true;
                v.setAttribute('muted', '');
                v.setAttribute('playsinline', '');
                v.src = logo;
                el.replaceWith(v);
            } else {
                el.src = logo;
            }
        });

        $('#brandName').textContent = s.name || 'BLIND X';
        $('#brandSub').textContent = s.subtitle || '';
        $('#bootName').textContent = s.name || 'BLIND X';
        $('#heroBadge').textContent = s.badge || '';
        $('#heroTitle').textContent = s.name || 'BLIND X';
        $('#heroSub').textContent = s.subtitle || '';
        $('#heroTagline').textContent = s.tagline || '';
        $('#welcomeText').textContent = s.welcomeText || 'Welcome,';
        $('#playerName').textContent = HANDOVER.name || s.defaultPlayerName || 'Citizen';

        if (!s.badge) $('.hero-badge').style.display = 'none';

        if (HANDOVER.players != null) {
            $('#onlineText').textContent = HANDOVER.players + ' / ' + (HANDOVER.maxPlayers || '?') + ' ONLINE';
            $('#online').classList.add('show');
        }
    }

    function initSocials() {
        const list = (C.socials || []).filter((s) => s && s.url && s.url !== '#');
        const wrap = $('#socials');
        wrap.innerHTML = list.map((s, i) =>
            '<button class="soc" data-i="' + i + '" title="' + esc(s.label || s.type) + '">' + icon(s.type) + '</button>'
        ).join('');
        wrap.addEventListener('click', (e) => {
            const b = e.target.closest('.soc');
            if (b) openUrl(list[+b.dataset.i].url);
        });
    }

    const RENDER = {
        rules: () => (C.rules || []).map((r, i) =>
            '<div class="rule"><span class="rule-n">' + pad(i + 1) + '</span><div><h4>' + esc(r.title) + '</h4><p>' + esc(r.text) + '</p></div></div>'
        ).join(''),

        keybinds: () => '<div class="keys">' + (C.keybinds || []).map((k) =>
            '<div class="key"><span class="kbd">' + esc(k.key) + '</span><span>' + esc(k.action) + '</span></div>'
        ).join('') + '</div>',

        staff: () => (C.staff || []).map((g) =>
            '<div class="staff-group"><div class="staff-role">' + esc(g.role) + '</div><div class="staff-list">' +
            (g.members || []).map((m) =>
                '<div class="member"><div class="avatar"' + (m.color ? ' style="background:' + esc(m.color) + '"' : '') + '>' +
                (m.avatar ? '<img src="' + esc(m.avatar) + '" alt="">' : esc((m.name || '?').charAt(0).toUpperCase())) +
                '</div><div><b>' + esc(m.name) + '</b><small>' + esc(m.title) + '</small></div></div>'
            ).join('') + '</div></div>'
        ).join(''),

        updates: () => '<div class="updates">' + (C.updates || []).map((u) =>
            '<div class="update"><div class="update-meta">' + (u.version ? '<em>' + esc(u.version) + '</em>' : '') + '<span>' + esc(u.date) + '</span></div>' +
            '<h4>' + esc(u.title) + '</h4><ul>' + (u.items || []).map((it) => '<li>' + esc(it) + '</li>').join('') + '</ul></div>'
        ).join('') + '</div>'
    };

    function hasData(id) {
        const d = C[id];
        return Array.isArray(d) && d.length > 0;
    }

    function initTabs() {
        const tabs = (C.tabs || [{ id: 'home', label: 'Home' }])
            .filter((t) => t.enabled !== false && (t.id === 'home' || (RENDER[t.id] && hasData(t.id))));
        const nav = $('#tabs');
        if (tabs.length < 2) { nav.style.visibility = 'hidden'; return; }

        nav.innerHTML = tabs.map((t) =>
            '<button class="tab' + (t.id === 'home' ? ' active' : '') + '" data-id="' + esc(t.id) + '">' + esc(t.label || t.id) + '</button>'
        ).join('');
        nav.addEventListener('click', (e) => {
            const b = e.target.closest('.tab');
            if (b) openPanel(b.dataset.id);
        });
        $('#panelClose').innerHTML = icon('close');
        $('#panelClose').addEventListener('click', () => openPanel('home'));
    }

    let currentPanel = 'home';
    function openPanel(id) {
        if (id === currentPanel && id !== 'home') id = 'home';
        currentPanel = id;
        $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.id === id));

        const panel = $('#panel');
        if (id === 'home' || !RENDER[id]) {
            panel.classList.remove('open');
            return;
        }
        const tab = (C.tabs || []).find((t) => t.id === id) || {};
        $('#panelKicker').textContent = tab.kicker || id.toUpperCase();
        $('#panelTitle').textContent = tab.title || tab.label || id;
        const bodyEl = $('#panelBody');
        bodyEl.innerHTML = RENDER[id]();
        bodyEl.scrollTop = 0;
        panel.classList.add('open');
    }

    function initTips() {
        const L = C.loading || {};
        const tips = L.tips || [];
        const card = $('#tipCard');
        if (!tips.length) { card.style.display = 'none'; return; }

        const interval = Math.max(2500, L.tipInterval || 7000);
        card.style.setProperty('--tip', interval + 'ms');
        const txt = $('#tipText'), idx = $('#tipIndex'), bar = $('#tipBar');
        let i = 0;

        const show = (first) => {
            txt.classList.add('out');
            setTimeout(() => {
                txt.textContent = tips[i];
                idx.textContent = pad(i + 1) + ' / ' + pad(tips.length);
                txt.classList.remove('out');
                bar.style.animation = 'none';
                void bar.offsetWidth;
                bar.style.animation = '';
                i = (i + 1) % tips.length;
            }, first ? 0 : 350);
        };
        show(true);
        setInterval(show, interval);
    }

    function initClock() {
        const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        const t = $('#clockTime'), d = $('#clockDate');
        const tick = () => {
            const n = new Date();
            t.textContent = pad(n.getHours()) + ':' + pad(n.getMinutes());
            d.textContent = days[n.getDay()] + ' ' + pad(n.getDate()) + ' ' + months[n.getMonth()];
        };
        tick();
        setInterval(tick, 5000);
    }

    const Video = {
        list: [], idx: 0, errors: 0,
        available: false, loaded: false, paused: false, sound: false, switching: false,

        init() {
            const B = C.background || {};
            this.wrap = $('#bgVideo');
            this.a = $('#vidA');
            this.b = $('#vidB');
            this.xfade = Math.max(0, Number(B.crossfade != null ? B.crossfade : 1.2));
            this.volume = clamp(Number(B.videoVolume != null ? B.videoVolume : 40) / 100, 0, 1);
            this.sound = !!store.get('videoSound', !!B.videoSound);

            root.setProperty('--xfade', this.xfade + 's');
            if (B.poster) this.wrap.style.backgroundImage = 'url("' + B.poster + '")';
            if (B.overlay != null) root.setProperty('--shade', clamp(Number(B.overlay), 0, 1));

            this.list = (B.videos || []).filter(Boolean);
            if (B.shuffle) shuffle(this.list);
            if (!this.list.length) return;

            this.available = true;
            this.active = this.a;
            this.idle = this.b;

            [this.a, this.b].forEach((v) => {
                v.muted = true;
                v.volume = this.volume;
                v.addEventListener('timeupdate', () => {
                    if (v !== this.active || this.list.length < 2 || this.switching || !v.duration) return;
                    if (v.duration - v.currentTime <= this.xfade) this.next();
                });
                v.addEventListener('ended', () => { if (v === this.active) this.next(); });
                v.addEventListener('playing', () => { if (v === this.active) this.errors = 0; });
                v.addEventListener('error', () => {
                    if (v !== this.active) return;
                    this.errors++;
                    if (this.errors >= this.list.length * 2) { this.available = false; Mode.set('clean', true); return; }
                    this.next();
                });
            });
            if (this.list.length === 1) this.a.loop = true;
        },

        ensureLoaded() {
            if (this.loaded || !this.available) return;
            this.loaded = true;
            this.active.src = this.list[0];
            this.active.classList.add('on');
            this.applySound();
        },

        play() {
            if (!this.available || this.paused || body.dataset.mode === 'clean') return;
            this.ensureLoaded();
            const v = this.active;
            const p = v.play();
            if (p && p.catch) p.catch(() => {
                if (!v.muted) { v.muted = true; this.sound = false; updateRail(); v.play().catch(() => {}); }
            });
        },

        pause() { if (this.active) this.active.pause(); },

        next() {
            if (this.list.length < 2) { this.active.currentTime = 0; this.play(); return; }
            this.switching = true;
            this.idx = (this.idx + 1) % this.list.length;
            const nxt = this.idle, old = this.active;
            this.active = nxt;
            this.idle = old;
            nxt.src = this.list[this.idx];
            nxt.muted = !this.sound;
            nxt.volume = this.volume;

            const swap = () => {
                nxt.classList.add('on');
                old.classList.remove('on');
                old.muted = true;
                setTimeout(() => { old.pause(); this.switching = false; }, this.xfade * 1000 + 60);
            };
            if (this.paused || body.dataset.mode === 'clean') { swap(); return; }
            const p = nxt.play();
            if (p && p.then) p.then(swap).catch(() => { nxt.muted = true; nxt.play().then(swap).catch(swap); });
            else swap();
        },

        applySound() {
            if (this.active) { this.active.muted = !this.sound; this.active.volume = this.volume; }
        },

        setSound(on, silent) {
            if (this.sound === on) return;
            this.sound = on;
            if (!silent) store.set('videoSound', on);
            this.applySound();
            if (on) Music.pause();
            updateRail();
        },

        togglePause() {
            this.paused = !this.paused;
            if (this.paused) this.pause(); else this.play();
            updateRail();
        }
    };

    const Mode = {
        init() {
            const B = C.background || {};
            const allow = B.allowToggle !== false;
            let m = allow ? store.get('mode', B.mode || 'video') : (B.mode || 'video');
            if (m !== 'clean' && m !== 'video') m = 'video';
            if (!Video.available) m = 'clean';
            if (!allow || !Video.available) $('#btnMode').style.display = 'none';
            this.set(m, true);
        },
        set(m, silent) {
            body.dataset.mode = m;
            if (!silent) store.set('mode', m);
            if (m === 'clean') Video.pause(); else Video.play();
            updateRail();
        },
        toggle() {
            if ($('#btnMode').style.display === 'none') return;
            this.set(body.dataset.mode === 'clean' ? 'video' : 'clean');
        }
    };

    const Music = {
        tracks: [], idx: 0, errors: 0, disabled: false,
        ctx: null, analyser: null, data: null, noCtx: false, zeroFrames: 0, armed: false,

        init() {
            const M = C.music || {};
            this.audio = $('#audio');
            this.el = $('#player');
            this.tracks = (M.tracks || []).filter((t) => t && t.src);
            if (M.shuffle) shuffle(this.tracks);

            if (M.enabled === false || !this.tracks.length) {
                this.disabled = true;
                this.el.classList.add('hidden');
                $('.dock').classList.add('no-player');
                return;
            }

            this.vol = clamp(Number(store.get('volume', M.volume != null ? M.volume : 35)), 0, 100);
            this.muted = !!store.get('muted', false);

            const a = this.audio;
            a.addEventListener('play', () => { this.el.classList.add('playing'); this.updateBtn(); });
            a.addEventListener('pause', () => { this.el.classList.remove('playing'); this.updateBtn(); });
            a.addEventListener('ended', () => this.next(true));
            a.addEventListener('timeupdate', () => this.time());
            a.addEventListener('loadedmetadata', () => this.time());
            a.addEventListener('playing', () => { this.errors = 0; });
            a.addEventListener('error', () => { this.errors++; if (this.errors < this.tracks.length) this.next(true); });

            $('#btnPrev').innerHTML = icon('prev');
            $('#btnNext').innerHTML = icon('next');
            $('#btnPlay').addEventListener('click', () => this.toggle());
            $('#btnPrev').addEventListener('click', () => this.prev());
            $('#btnNext').addEventListener('click', () => this.next());
            $('#btnMute').addEventListener('click', () => this.toggleMute());

            const range = $('#volRange');
            range.addEventListener('input', () => {
                this.vol = +range.value;
                if (this.vol > 0) this.muted = false;
                this.applyVolume();
            });
            range.addEventListener('change', () => range.blur());

            $('#seekBar').addEventListener('click', (e) => {
                const r = e.currentTarget.getBoundingClientRect();
                if (a.duration) a.currentTime = clamp((e.clientX - r.left) / r.width, 0, 1) * a.duration;
            });

            this.buildViz();
            this.applyVolume();
            this.load(0);
            this.updateBtn();
            if (M.autoplay !== false) this.play();
        },

        load(i) {
            const n = this.tracks.length;
            this.idx = ((i % n) + n) % n;
            const t = this.tracks[this.idx];
            this.audio.src = t.src;
            $('#trackName').textContent = t.name || 'Unknown track';
            $('#trackArtist').textContent = t.artist || '';
            $('#trackIndex').textContent = pad(this.idx + 1) + '/' + pad(n);
            const fallbackLogo = (C.server && C.server.logo && !LOGO_VIDEO.test(C.server.logo)) ? C.server.logo : '';
            const cover = t.cover || fallbackLogo;
            const img = $('#discImg');
            if (cover) { img.src = cover; img.style.display = ''; } else img.style.display = 'none';
            this.time();
        },

        play() {
            if (this.disabled) return;
            Video.setSound(false, true);
            const p = this.audio.play();
            if (p && p.then) {
                p.then(() => { this.disarm(); this.setupAnalyser(); })
                 .catch(() => this.armGesture());
            }
        },
        pause() { if (!this.disabled) this.audio.pause(); },
        toggle() { if (this.disabled) return; this.audio.paused ? this.play() : this.pause(); },

        next(auto) {
            if (this.disabled) return;
            const resume = auto === true || !this.audio.paused;
            this.load(this.idx + 1);
            if (resume) this.play();
        },
        prev() {
            if (this.disabled) return;
            if (this.audio.currentTime > 3) { this.audio.currentTime = 0; return; }
            const resume = !this.audio.paused;
            this.load(this.idx - 1);
            if (resume) this.play();
        },

        toggleMute() {
            if (this.disabled) return;
            this.muted = !this.muted;
            if (!this.muted && this.vol === 0) this.vol = 30;
            this.applyVolume();
        },

        applyVolume() {
            this.audio.volume = this.vol / 100;
            this.audio.muted = this.muted;
            const range = $('#volRange');
            const shown = this.muted ? 0 : this.vol;
            range.value = shown;
            range.style.setProperty('--val', shown + '%');
            $('#btnMute').innerHTML = icon(this.muted || this.vol === 0 ? 'mute' : 'volume');
            store.set('volume', this.vol);
            store.set('muted', this.muted);
        },

        updateBtn() { $('#btnPlay').innerHTML = icon(this.audio.paused ? 'play' : 'pause'); },

        time() {
            const a = this.audio;
            $('#tCur').textContent = fmtTime(a.currentTime);
            $('#tDur').textContent = fmtTime(a.duration);
            $('#seekFill').style.width = (a.duration ? (a.currentTime / a.duration) * 100 : 0) + '%';
        },

        armGesture() {
            if (this.armed) return;
            this.armed = true;
            this._gesture = (e) => {
                if (e.target && e.target.closest && e.target.closest('#player')) return;
                if (e.type === 'keydown' && e.code === 'Space') return;
                this.disarm();
                this.play();
            };
            document.addEventListener('pointerdown', this._gesture, true);
            document.addEventListener('keydown', this._gesture, true);
        },
        disarm() {
            if (!this.armed) return;
            this.armed = false;
            document.removeEventListener('pointerdown', this._gesture, true);
            document.removeEventListener('keydown', this._gesture, true);
        },

        buildViz() {
            $('#viz').innerHTML = '<i></i>'.repeat(14);
            this.bars = $$('#viz i');
            this.vizIdle = false;
            const loop = (t) => { this.drawViz(t); requestAnimationFrame(loop); };
            requestAnimationFrame(loop);
        },

        setupAnalyser() {
            if (this.ctx || this.noCtx || location.protocol === 'file:') { this.noCtx = true; return; }
            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                const ctx = new AC();
                const src = ctx.createMediaElementSource(this.audio);
                const an = ctx.createAnalyser();
                an.fftSize = 64;
                an.smoothingTimeConstant = 0.78;
                src.connect(an);
                an.connect(ctx.destination);
                if (ctx.state === 'suspended') ctx.resume();
                this.ctx = ctx;
                this.analyser = an;
                this.data = new Uint8Array(an.frequencyBinCount);
            } catch (e) { this.noCtx = true; }
        },

        drawViz(t) {
            const bars = this.bars, n = bars.length;
            const playing = !this.audio.paused && !this.audio.muted;
            if (!playing) {
                if (!this.vizIdle) { bars.forEach((b) => { b.style.transform = 'scaleY(.08)'; }); this.vizIdle = true; }
                return;
            }
            this.vizIdle = false;

            let real = false;
            if (this.analyser && this.zeroFrames < 180) {
                this.analyser.getByteFrequencyData(this.data);
                let sum = 0;
                for (let i = 0; i < this.data.length; i++) sum += this.data[i];
                if (sum > 0) { real = true; this.zeroFrames = 0; } else this.zeroFrames++;
            }

            for (let i = 0; i < n; i++) {
                let v;
                if (real) {
                    const bin = Math.min(this.data.length - 1, Math.floor((i / n) * this.data.length * 0.75));
                    v = this.data[bin] / 255;
                } else {
                    v = 0.18 + 0.6 * Math.abs(Math.sin(t / 240 + i * 0.75) * Math.cos(t / 510 + i * 1.6));
                }
                bars[i].style.transform = 'scaleY(' + Math.max(0.08, v).toFixed(3) + ')';
            }
        }
    };

    const Loader = {
        N: 56, target: 0, shown: 0, pct: -1, lit: -1, done: false,
        mapCount: 0, mapIdx: 0,

        init() {
            const L = C.loading || {};
            this.statuses = (L.statuses || [{ at: 0, text: 'Loading...' }]).slice().sort((a, b) => a.at - b.at);
            this.stages = (L.stages || [{ at: 0, label: 'Connect' }, { at: 25, label: 'Resources' }, { at: 50, label: 'World' }, { at: 85, label: 'Session' }])
                .slice().sort((a, b) => a.at - b.at);
            this.start = Date.now();

            $('#segs').innerHTML = '<i class="seg"></i>'.repeat(this.N);
            this.segs = $$('#segs .seg');
            $('#stages').innerHTML = this.stages.map((s) => '<span class="stage-chip"><i></i>' + esc(s.label) + '</span>').join('');
            this.chips = $$('#stages .stage-chip');

            window.addEventListener('message', (e) => this.onMessage(e.data));

            const loop = () => { this.frame(); requestAnimationFrame(loop); };
            requestAnimationFrame(loop);

            const tickElapsed = () => {
                const s = Math.floor((Date.now() - this.start) / 1000);
                $('#elapsed').textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
            };
            tickElapsed();
            this.elapsedTimer = setInterval(tickElapsed, 1000);

            if (!IS_FIVEM || L.demoMode) this.demo();
        },

        set(p) {
            p = clamp(Number(p) || 0, 0, 100);
            if (p > this.target) this.target = p;
        },

        log(msg) {
            if (!msg) return;
            $('#logText').textContent = String(msg).replace(/\s+/g, ' ').trim().slice(0, 160);
        },

        onMessage(d) {
            if (!d || typeof d !== 'object') return;
            switch (d.eventName) {
                case 'loadProgress':
                    this.set(d.loadFraction * 100);
                    break;
                case 'startInitFunctionOrder':
                    this.log('Init order » ' + (d.type || '').replace(/_/g, ' ').toLowerCase());
                    break;
                case 'initFunctionInvoking':
                    this.log('Initializing ' + (d.name || '') + (d.idx != null ? ' (' + d.idx + ')' : ''));
                    break;
                case 'startDataFileEntries':
                    this.mapCount = d.count || 0;
                    this.mapIdx = 0;
                    this.log('Loading data file entries...');
                    break;
                case 'onDataFileEntry':
                    this.log('Data » ' + (d.name || ''));
                    break;
                case 'performMapLoadFunction':
                    this.mapIdx++;
                    this.log('Loading map ' + this.mapIdx + (this.mapCount ? ' / ' + this.mapCount : ''));
                    break;
                case 'onLogLine':
                    this.log(d.message);
                    break;
            }
        },

        frame() {
            const diff = this.target - this.shown;
            if (diff > 0) {
                this.shown += diff * 0.06 + 0.03;
                if (this.shown > this.target) this.shown = this.target;
            }
            const p = this.shown;
            const pct = Math.floor(p);

            if (pct !== this.pct) {
                this.pct = pct;
                $('#pctNum').textContent = pad(pct);
                $('#cinePct').textContent = pct + '%';
                root.setProperty('--progress', p.toFixed(1) + '%');
                this.updateStatus(pct);
                this.updateStages(pct);
            }

            const lit = Math.round((p / 100) * this.N);
            if (lit !== this.lit) {
                this.lit = lit;
                for (let i = 0; i < this.N; i++) {
                    this.segs[i].classList.toggle('on', i < lit);
                    this.segs[i].classList.toggle('head', i === lit - 1 && lit < this.N);
                }
            }

            if (pct >= 100 && !this.done) {
                this.done = true;
                body.classList.add('loaded');
                clearInterval(this.elapsedTimer);
                $('#statusText').textContent = (C.loading && C.loading.completeText) || 'Ready';
                this.chips.forEach((c) => { c.classList.remove('active'); c.classList.add('done'); });
            }
        },

        updateStatus(pct) {
            if (this.done) return;
            let s = this.statuses[0];
            for (const st of this.statuses) if (pct >= st.at) s = st;
            const el = $('#statusText');
            if (s && el.textContent !== s.text) el.textContent = s.text;
        },

        updateStages(pct) {
            if (this.done) return;
            let active = 0;
            this.stages.forEach((s, i) => { if (pct >= s.at) active = i; });
            this.chips.forEach((c, i) => {
                c.classList.toggle('done', i < active);
                c.classList.toggle('active', i === active);
            });
        },

        demo() {
            const lines = [
                'Mounting resource » qb-core', 'Streaming » vehicles.rpf', 'Initializing CStreaming',
                'Loading map data', 'Syncing player state', 'Loading data file » peds.meta', 'Building collision'
            ];
            let t = 0;
            const iv = setInterval(() => {
                t += Math.random() * 3.2;
                this.set(t);
                if (Math.random() < 0.4) this.log(lines[Math.floor(Math.random() * lines.length)]);
                if (t >= 100) clearInterval(iv);
            }, 380);
        }
    };

    function updateRail() {
        const clean = body.dataset.mode === 'clean';
        const noVid = clean || !Video.available;

        const bm = $('#btnMode');
        bm.innerHTML = icon(clean ? 'sparkle' : 'film');
        bm.dataset.tip = clean ? 'Clean UI  ·  switch to Video  [V]' : 'Video BG  ·  switch to Clean UI  [V]';
        bm.classList.add('on');

        const bv = $('#btnVideo');
        bv.innerHTML = icon(Video.paused ? 'play' : 'pause');
        bv.dataset.tip = Video.paused ? 'Play video' : 'Pause video';
        bv.classList.toggle('disabled', noVid);

        const bs = $('#btnVideoSound');
        bs.innerHTML = icon(Video.sound ? 'volume' : 'mute');
        bs.dataset.tip = Video.sound ? 'Mute video audio' : 'Unmute video audio';
        bs.classList.toggle('on', Video.sound && !noVid);
        bs.classList.toggle('disabled', noVid);

        const bh = $('#btnHide');
        bh.innerHTML = icon('eyeOff');
        bh.dataset.tip = 'Hide UI  [H]';
    }

    function toggleCinema(force) {
        const on = typeof force === 'boolean' ? force : !body.classList.contains('cinema');
        body.classList.toggle('cinema', on);
    }

    function initRail() {
        $('#btnMode').addEventListener('click', () => Mode.toggle());
        $('#btnVideo').addEventListener('click', () => Video.togglePause());
        $('#btnVideoSound').addEventListener('click', () => Video.setSound(!Video.sound));
        $('#btnHide').addEventListener('click', () => toggleCinema(true));
        $('#cineCatch').addEventListener('click', () => toggleCinema(false));
    }

    function initKeys() {
        document.addEventListener('keydown', (e) => {
            if (e.repeat) return;
            switch (e.code) {
                case 'KeyH': toggleCinema(); break;
                case 'Space': e.preventDefault(); Music.toggle(); break;
                case 'ArrowRight': e.preventDefault(); Music.next(); break;
                case 'ArrowLeft': e.preventDefault(); Music.prev(); break;
                case 'KeyM': Music.toggleMute(); break;
                case 'KeyV': Mode.toggle(); break;
                case 'Escape':
                    if (body.classList.contains('cinema')) toggleCinema(false);
                    else openPanel('home');
                    break;
            }
        });
    }

    function boot() {
        const minDur = C.bootDuration != null ? C.bootDuration : 1600;
        const started = Date.now();
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            setTimeout(() => {
                $('#boot').classList.add('gone');
                body.classList.add('ready');
            }, Math.max(0, minDur - (Date.now() - started)));
        };
        if (document.readyState === 'complete') finish();
        else window.addEventListener('load', finish);
        setTimeout(finish, 4000);
    }

    const safe = (fn, name) => { try { fn(); } catch (e) { console.error('[blindx_loading] ' + name + ' failed:', e); } };

    safe(applyTheme, 'theme');
    safe(initBrand, 'brand');
    safe(initSocials, 'socials');
    safe(initTabs, 'tabs');
    safe(initTips, 'tips');
    safe(initClock, 'clock');
    safe(() => Video.init(), 'video');
    safe(() => Mode.init(), 'mode');
    safe(() => Music.init(), 'music');
    safe(() => Loader.init(), 'loader');
    safe(initRail, 'rail');
    safe(initKeys, 'keys');
    safe(boot, 'boot');
})();

