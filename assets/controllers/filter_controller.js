import { Controller } from '@hotwired/stimulus';

/*
 * Filters a list as you type. Rows are looked up on every keystroke, and
 * again when a Turbo frame inside reloads, so a refreshed list stays filtered.
 */
export default class extends Controller {
    static targets = ['input', 'empty'];

    connect() {
        this.reapply = () => this.apply();
        this.element.addEventListener('turbo:frame-load', this.reapply);
    }

    disconnect() {
        this.element.removeEventListener('turbo:frame-load', this.reapply);
    }

    apply() {
        const words = this.inputTarget.value.toLowerCase().split(/\s+/).filter(Boolean);
        let shown = 0;
        for (const row of this.element.querySelectorAll('[data-filter-row]')) {
            const text = row.textContent.toLowerCase();
            const match = words.every((word) => text.includes(word));
            row.hidden = !match;
            if (match) shown++;
        }
        if (this.hasEmptyTarget) this.emptyTarget.hidden = shown > 0 || words.length === 0;
    }
}
