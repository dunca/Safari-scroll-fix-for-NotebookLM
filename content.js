/**
 * NotebookLM Safari "Zero-Jitter" Patch
 * Strategy: Property Interception & Scroll-Behavior override.
 */

(function() {
    const patchNotebook = () => {
        const container = document.querySelector('.chat-panel-content');
        if (!container || container.dataset.patched) return;

        // 1. Force CSS to stop "helping"
        container.style.scrollBehavior = 'auto';
        container.style.overflowAnchor = 'none';
        container.dataset.patched = "true";

        // 2. Intercept the scrollTop property
        // This prevents Safari from "reporting" 0 to the Angular engine
        const originalScrollTop = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop');

        Object.defineProperty(container, 'scrollTop', {
            get: function() {
                return originalScrollTop.get.call(this);
            },
            set: function(val) {
                // If the system tries to set scroll to 0 while we are generating...
                if (val === 0 && this.scrollHeight > this.clientHeight && !window.userIsScrolling) {
                    // Force it to stay at the bottom instead
                    return originalScrollTop.set.call(this, this.scrollHeight);
                }
                return originalScrollTop.set.call(this, val);
            }
        });

        // 3. Keep the bottom in view during character streaming
        const observer = new MutationObserver(() => {
            if (!window.userIsScrolling) {
                container.scrollTop = container.scrollHeight;
            }
        });

        observer.observe(container, { childList: true, subtree: true, characterData: true });

        // 4. Track user intent
        container.addEventListener('wheel', () => {
            window.userIsScrolling = true;
            clearTimeout(window.uTimer);
            window.uTimer = setTimeout(() => window.userIsScrolling = false, 2500);
        }, { passive: true });
    };

    // Initialize every time the URL changes or the panel is swapped
    setInterval(patchNotebook, 1000);
})();
