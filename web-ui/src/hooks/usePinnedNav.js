import { useLayoutEffect, useState } from 'react';

const GAP = 12;

const overlaps = (a, b) => (
  a.left < b.right + GAP &&
  a.right > b.left - GAP &&
  a.top < b.bottom + GAP &&
  a.bottom > b.top - GAP
);

const titleTextRect = (title) => {
  const range = document.createRange();
  range.selectNodeContents(title);
  return range.getBoundingClientRect();
};

const usePinnedNav = (pageRef, contentSelector, layoutKey) => {
  const [compactNav, setCompactNav] = useState(() => (
    typeof window !== 'undefined' ? window.innerWidth < 1100 : true
  ));

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) {
      return undefined;
    }

    const updateNavLayout = () => {
      const hadCompact = page.classList.contains('compact-nav');
      page.classList.remove('compact-nav');
      page.classList.add('desktop-nav');

      const title = page.querySelector('h1');
      const buttons = [...page.querySelectorAll('.solver-nav a, .solver-nav button, .solver-bar a, .solver-bar button')];
      if (!title || buttons.length === 0) {
        page.classList.toggle('compact-nav', hadCompact);
        page.classList.toggle('desktop-nav', !hadCompact);
        return;
      }

      const titleRect = titleTextRect(title);
      const contentRects = [...page.querySelectorAll(contentSelector)]
        .map((element) => element.getBoundingClientRect())
        .filter((rect) => rect.width > 0 && rect.height > 0);

      const coversBody = buttons.some((button) => {
        const buttonRect = button.getBoundingClientRect();
        return overlaps(buttonRect, titleRect) || contentRects.some((rect) => overlaps(buttonRect, rect));
      });

      setCompactNav(coversBody);
      page.classList.toggle('compact-nav', hadCompact);
      page.classList.toggle('desktop-nav', !hadCompact);
    };

    updateNavLayout();
    window.addEventListener('resize', updateNavLayout);
    window.addEventListener('orientationchange', updateNavLayout);
    document.fonts?.ready?.then(updateNavLayout);

    return () => {
      window.removeEventListener('resize', updateNavLayout);
      window.removeEventListener('orientationchange', updateNavLayout);
    };
  }, [pageRef, contentSelector, layoutKey]);

  return compactNav;
};

export default usePinnedNav;
