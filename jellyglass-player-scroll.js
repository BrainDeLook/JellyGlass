(() => {
    if (CSS.supports('timeline-scope', '--night-hero') &&
        CSS.supports('animation-range', 'exit 0px exit 240px') && CSS.supports('selector(:has(*))')) {
        return;
    }

    const root = document.documentElement;
    let frame = 0;

    function updateBlur() {
        frame = 0;

        const detail = Array.from(document.querySelectorAll('#itemDetailPage:not(.hide)')).find(page =>
            page.getClientRects().length && page.querySelector('#itemBackdrop:not(.personBackdrop)')
        );

        let offset = detail ? document.scrollingElement.scrollTop : 0;
        for (let element = detail; element && element !== document.scrollingElement; element = element.parentElement) {
            offset = Math.max(offset, element.scrollTop);
        }

        const blur = Math.min(18, Math.max(0, offset - 72) * 18 / 240);
        root.toggleAttribute('data-jellyglass-scroll', blur > 0);
        root.style.setProperty('--jellyglass-scroll-blur', `${blur.toFixed(2)}px`);
    }

    function scheduleBlur() {
        if (!frame) frame = requestAnimationFrame(updateBlur);
    }

    window.addEventListener('scroll', scheduleBlur, { capture: true, passive: true });
    window.addEventListener('viewshow', scheduleBlur, true);
    window.addEventListener('viewhide', scheduleBlur, true);
    window.addEventListener('hashchange', scheduleBlur);
    scheduleBlur();
})();
