/*
 * Draws the widgets (clock, weather, news ticker) over the content. Shared by
 * the player and by the live preview of the dashboard, so what you set up is
 * what the screen shows.
 *
 * Returns a function that stops the clock, to call before drawing again.
 */
export function drawOverlays(layer, overlays, locale) {
    layer.replaceChildren();
    layer.classList.toggle('has-ticker', Boolean(overlays?.ticker));
    if (!overlays) return () => {};

    let clockTimer = null;

    if (overlays.clock) {
        const box = corner(overlays.clock.position, 'overlay-clock');
        box.dataset.widget = 'clock';
        const text = document.createElement('div');
        const time = div('overlay-clock-time');
        const date = div('overlay-clock-date');
        text.append(time);
        if (overlays.clock.showDate) text.append(date);
        box.append(text);
        layer.append(box);

        const tick = () => {
            const now = new Date();
            const zone = overlays.timezone ? { timeZone: overlays.timezone } : {};
            time.textContent = now.toLocaleTimeString(locale, { ...zone, hour: '2-digit', minute: '2-digit' });
            date.textContent = now.toLocaleDateString(locale, { ...zone, weekday: 'long', day: 'numeric', month: 'long' });
        };
        tick();
        clockTimer = setInterval(tick, 1000);
    }

    if (overlays.weather) {
        const w = overlays.weather;
        const box = corner(w.position, 'overlay-weather');
        box.dataset.widget = 'weather';
        box.innerHTML = weatherIcon(w.condition, w.isDay);
        const text = document.createElement('div');
        const temp = div('overlay-weather-temp');
        temp.textContent = `${w.temperature}°`;
        const label = div('overlay-weather-label');
        label.textContent = w.label;
        text.append(temp, label);
        box.append(text);
        layer.append(box);
    }

    if (overlays.ticker) {
        const bar = div('overlay-ticker');
        const text = div('overlay-ticker-text');
        text.textContent = overlays.ticker.messages.join('   •   ');
        bar.append(text);
        layer.append(bar);
        // Constant reading speed: a long message takes longer to cross.
        requestAnimationFrame(() => {
            const screens = text.scrollWidth / Math.max(1, bar.clientWidth);
            text.style.animationDuration = `${Math.max(5, screens * overlays.ticker.secondsPerScreen)}s`;
        });
    }

    return () => clearInterval(clockTimer);
}

function div(className) {
    const element = document.createElement('div');
    element.className = className;
    return element;
}

function corner(position, className) {
    return div(`overlay-corner ${position} ${className}`);
}

/* A few simple pictures for the sky; no icon font or CDN on the screen. */
function weatherIcon(condition, isDay) {
    const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
    const moon = '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
    const cloud = '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>';
    const shapes = {
        clear: isDay ? sun : moon,
        'partly-cloudy': '<path d="M12 2v2M4.9 4.9l1.4 1.4M20 12h2M19.1 4.9l-1.4 1.4"/><path d="M15.9 13A4 4 0 0 0 8.1 10"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
        cloudy: cloud,
        fog: '<path d="M4 14h16M4 18h16M6 10h12"/>',
        rain: cloud.replace('19H9', '15H9').replace('a4.5 4.5 0 1 1 0 9Z', 'a4.5 4.5 0 1 1 0 5Z') + '<path d="M8 19v2M12 19v2M16 19v2"/>',
        snow: cloud.replace('19H9', '15H9').replace('a4.5 4.5 0 1 1 0 9Z', 'a4.5 4.5 0 1 1 0 5Z') + '<path d="M8 19h.01M12 20h.01M16 19h.01"/>',
        storm: cloud.replace('19H9', '15H9').replace('a4.5 4.5 0 1 1 0 9Z', 'a4.5 4.5 0 1 1 0 5Z') + '<path d="m13 16-3 4h4l-3 4"/>',
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[condition] ?? cloud}</svg>`;
}
