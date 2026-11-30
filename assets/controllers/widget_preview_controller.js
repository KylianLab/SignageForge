import { Controller } from '@hotwired/stimulus';
import { drawOverlays } from '../player/overlays.js';

const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

/*
 * Live preview of the widgets form: a miniature screen drawn with the
 * player's own code, redrawn on every change. The clock and the weather can
 * be dragged to a corner, which sets their position in the form.
 */
export default class extends Controller {
    static targets = ['layer', 'screen'];
    static values = { timezone: String, speeds: Object, sampleLabel: String, sampleTicker: String, editable: Boolean };

    connect() {
        this.draw();
    }

    disconnect() {
        this.stop?.();
    }

    draw() {
        this.stop?.();
        const field = (name) => this.element.querySelector(`[name="${name}"]`);
        const on = (name) => Boolean(field(name)?.checked);
        const overlays = { timezone: this.timezoneValue };

        if (on('clock')) {
            overlays.clock = { position: field('clock_position').value, showDate: on('clock_show_date') };
        }
        if (on('weather')) {
            // The real temperature comes from the server once saved; this is a sample.
            overlays.weather = {
                position: field('weather_position').value,
                label: field('weather_place').value.trim() || this.sampleLabelValue,
                temperature: 18,
                condition: 'partly-cloudy',
                isDay: true,
            };
        }
        if (on('ticker')) {
            const messages = field('ticker_text').value.split('\n').map((line) => line.trim()).filter(Boolean);
            overlays.ticker = {
                messages: messages.length ? messages : [this.sampleTickerValue],
                secondsPerScreen: this.speedsValue[field('ticker_speed').value] ?? 15,
            };
        }

        this.stop = drawOverlays(this.layerTarget, overlays, document.documentElement.lang || undefined);
    }

    /* Start dragging a corner widget. */
    grab(event) {
        if (!this.editableValue) return;
        const box = event.target.closest('[data-widget]');
        if (!box) return;
        event.preventDefault();
        this.dragged = { box, x: event.clientX, y: event.clientY };
        box.setPointerCapture(event.pointerId);
        box.classList.add('is-dragged');
    }

    move(event) {
        if (!this.dragged) return;
        const { box, x, y } = this.dragged;
        box.style.transform = `translate(${event.clientX - x}px, ${event.clientY - y}px)`;
    }

    /* Drop: the nearest corner becomes the widget's position. */
    drop(event) {
        if (!this.dragged) return;
        const { box } = this.dragged;
        this.dragged = null;
        const frame = this.screenTarget.getBoundingClientRect();
        const vertical = event.clientY < frame.top + frame.height / 2 ? 'top' : 'bottom';
        const horizontal = event.clientX < frame.left + frame.width / 2 ? 'left' : 'right';
        const select = this.element.querySelector(`[name="${box.dataset.widget}_position"]`);
        if (select && CORNERS.includes(`${vertical}-${horizontal}`)) {
            select.value = `${vertical}-${horizontal}`;
        }
        this.draw();
    }
}
