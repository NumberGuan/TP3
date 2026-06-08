import { useEffect } from 'react';

export function useGlyphRotator() {
  useEffect(() => {
    const selectors = [
      'h1', 'h2', 'h3',
      '.riso-mis',
      '.band__title',
      '.band__count',
      '.fact dd',
      '.fact dt',
      '.chip',
      '.btn',
      '.card__name',
      '.card__tag',
      '.colophon__body',
      '.masthead__issue'
    ];

    function splitTextNodes(element) {
      // Check if it already has glyph spans. If so, skip.
      const hasGlyphs = element.querySelector('.glyph-span') !== null;
      if (hasGlyphs) return;

      // We only split text nodes to prevent breaking subcomponents
      const childNodes = Array.from(element.childNodes);
      childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text.trim()) return;

          const fragment = document.createDocumentFragment();
          for (let i = 0; i < text.length; i++) {
            const char = text[i];
            if (char === ' ') {
              const spaceSpan = document.createElement('span');
              spaceSpan.className = 'glyph-space';
              spaceSpan.textContent = '\u00A0';
              fragment.appendChild(spaceSpan);
            } else {
              const span = document.createElement('span');
              span.className = 'glyph-span';
              span.textContent = char;

              // Introduce a slight static imperfection to ~8% of the glyphs
              if (Math.random() < 0.08) {
                const randomOffsetType = Math.floor(Math.random() * 4);
                if (randomOffsetType === 0) span.classList.add('glyph-offset-left');
                else if (randomOffsetType === 1) span.classList.add('glyph-offset-right');
                else if (randomOffsetType === 2) span.classList.add('glyph-offset-up');
                else span.classList.add('glyph-offset-down');
              }

              fragment.appendChild(span);
            }
          }
          node.parentNode.replaceChild(fragment, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          // Recurse into span sub-elements, but ignore nested custom elements like .chip__n or inputs
          const tag = node.tagName.toLowerCase();
          if (
            tag === 'span' && 
            !node.classList.contains('chip__n') && 
            !node.classList.contains('glyph-span')
          ) {
            splitTextNodes(node);
          }
        }
      });
    }

    function runSplit() {
      selectors.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el) => {
          // Avoid splitting elements inside inputs, controls, or the form to prevent React reconciliation crashes
          if (
            el.closest('input') ||
            el.closest('select') ||
            el.closest('textarea') ||
            el.closest('.gasto-form')
          ) return;
          splitTextNodes(el);
        });
      });
    }

    // Run initial split
    runSplit();

    // Observe DOM changes to split dynamically loaded/updated text
    const observer = new MutationObserver(() => {
      runSplit();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Periodically spin random glyphs
    const interval = setInterval(() => {
      const glyphs = Array.from(
        document.querySelectorAll('.glyph-span:not(.is-spinning):not(.is-spinning-long)')
      );
      if (glyphs.length === 0) return;

      // Select between 1 and 4 random glyphs to spin
      const countToSpin = Math.min(glyphs.length, Math.floor(Math.random() * 3) + 1);
      const shuffled = glyphs.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, countToSpin);

      selected.forEach((span) => {
        // 15% chance of playing a long duration double-spin animation
        const isLong = Math.random() < 0.15;
        const className = isLong ? 'is-spinning-long' : 'is-spinning';
        
        span.classList.add(className);
        
        // Remove class after animation completes
        const onAnimationEnd = () => {
          span.classList.remove(className);
          span.removeEventListener('animationend', onAnimationEnd);
        };
        span.addEventListener('animationend', onAnimationEnd);
        
        // Fallback in case animation fails
        setTimeout(() => {
          span.classList.remove(className);
        }, isLong ? 3200 : 1500);
      });
    }, 900);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);
}
