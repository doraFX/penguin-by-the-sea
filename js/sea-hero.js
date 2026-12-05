(function (root) {
    'use strict';

    const WRITING_MS = 2500;
    const runs = new WeakMap();
    const glassListeners = new WeakMap();
    let artwork;
    let hasPlayed = false;

    // Edit data-name in the source SVG: "8" uses one slot; "7-12" occupies
    // slots 7 through 12 while the other numbered paths keep their own slots.
    function strokeTimings(strokes) {
        const ranges = strokes.map(({ label, length }) => {
            const match = /^(\d+)(?:-(\d+))?$/.exec(label);
            if (!match) throw Error('Invalid stroke timing: ' + label);
            const start = Number(match[1]);
            const end = Number(match[2] || start);
            if (start < 1 || end < start) throw Error('Invalid stroke range: ' + label);
            if (!Number.isFinite(length) || length <= 0) throw Error('Invalid stroke length: ' + label);
            return { start, end, length };
        });
        if (!ranges.length) return [];
        const weights = Array(Math.max(...ranges.map(range => range.end))).fill(0);
        for (const { start, end, length } of ranges) {
            const share = length / (end - start + 1);
            for (let slot = start - 1; slot < end; slot++) {
                // Concurrent strokes share the time slot. The longest share sets its length.
                weights[slot] = Math.max(weights[slot], share);
            }
        }
        const offsets = [0];
        for (const weight of weights) offsets.push(offsets.at(-1) + weight);
        const msPerUnit = WRITING_MS / offsets.at(-1);
        return ranges.map(({ start, end }) => ({
            delay: offsets[start - 1] * msPerUnit,
            duration: (offsets[end] - offsets[start - 1]) * msPerUnit
        }));
    }

    function loadArtwork(url) {
        if (!artwork) artwork = fetch(url, { signal: AbortSignal.timeout(1500) })
            .then(response => {
                if (!response.ok) throw Error('Unable to load handwriting');
                return response.text();
            })
            .then(text => {
                const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
                if (svg.localName !== 'svg') throw Error('Invalid handwriting SVG');
                return svg;
            })
            .catch(error => {
                artwork = null;
                throw error;
            });
        return artwork;
    }

    function trackGlass(page) {
        const button = page.querySelector('.sea-hero__cta');
        if (!button || !root.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches) return;
        const reach = 88;
        let pointer, frame = 0;
        function update() {
            frame = 0;
            const { width, height, left, right, top, bottom } = button.getBoundingClientRect();
            if (!width || !height) return;
            const dx = Math.max(left - pointer.clientX, 0, pointer.clientX - right);
            const dy = Math.max(top - pointer.clientY, 0, pointer.clientY - bottom);
            const strength = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
            const percent = number => Math.max(-20, Math.min(120, number * 100)) + '%';
            button.style.setProperty('--glass-proximity', strength.toFixed(3));
            button.style.setProperty('--glass-x', percent((pointer.clientX - left) / width));
            button.style.setProperty('--glass-y', percent((pointer.clientY - top) / height));
        }
        function move(event) {
            if (event.pointerType === 'touch') return;
            pointer = event;
            if (!frame) frame = requestAnimationFrame(update);
        }
        function reset() {
            cancelAnimationFrame(frame);
            frame = 0;
            button.style.removeProperty('--glass-proximity');
        }
        page.addEventListener('pointermove', move, { passive: true });
        page.addEventListener('pointerleave', reset);
        glassListeners.set(page, () => {
            page.removeEventListener('pointermove', move);
            page.removeEventListener('pointerleave', reset);
            reset();
            button.style.removeProperty('--glass-x');
            button.style.removeProperty('--glass-y');
        });
    }

    function stop(page) {
        glassListeners.get(page)?.();
        glassListeners.delete(page);
        const mount = page.querySelector('[data-sea-writing]');
        if (!mount) return;
        runs.get(mount)?.animations.forEach(animation => animation.cancel());
        runs.delete(mount);
        mount.replaceChildren();
        delete mount.parentElement.dataset.writing;
    }

    async function play(page) {
        stop(page);
        trackGlass(page);
        const mount = page.querySelector('[data-sea-writing]');
        if (!mount || hasPlayed) return;
        hasPlayed = true;
        if (!root.Element?.prototype.animate || root.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const title = mount.parentElement;
        const run = { animations: [] };
        runs.set(mount, run);
        title.dataset.writing = 'loading';
        try {
            const source = await loadArtwork(title.querySelector('img').src);
            if (runs.get(mount) !== run || !mount.isConnected) return;
            const svg = document.importNode(source, true);
            svg.removeAttribute('width');
            svg.removeAttribute('height');
            const paths = Array.from(svg.querySelectorAll('path'));
            mount.append(svg);
            const strokes = paths.map(path => ({ label: path.dataset.name, length: path.getTotalLength() }));
            const timings = strokeTimings(strokes);
            paths.forEach((path, index) => {
                const { length } = strokes[index];
                path.style.strokeDasharray = String(length);
                run.animations.push(path.animate([
                    { strokeDashoffset: length, opacity: 0 },
                    { strokeDashoffset: length, opacity: 1, offset: 0.001 },
                    { strokeDashoffset: 0, opacity: 1 }
                ], { ...timings[index], fill: 'both', easing: 'linear' }));
            });
            run.animations.push(
                mount.animate([
                    { transform: 'perspective(900px) translateZ(85px) scale(1.08)' },
                    { transform: 'perspective(900px) translateZ(0) scale(1)' }
                ], { duration: WRITING_MS, easing: 'cubic-bezier(0.20, 0.00, 0.00, 1.00)' }),
                mount.animate([
                    { filter: 'blur(9px)', opacity: 0.18 },
                    { filter: 'blur(0)', opacity: 1 }
                ], { duration: WRITING_MS / 2, easing: 'cubic-bezier(0.20, 0.00, 0.40, 1.00)' })
            );
            title.dataset.writing = 'playing';
        } catch {
            if (runs.get(mount) === run) stop(page);
        }
    }

    if (typeof module === 'object' && module.exports) module.exports = { strokeTimings };
    else root.SeaHero = { play, stop };
})(typeof window === 'object' ? window : globalThis);
