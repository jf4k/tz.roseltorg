import { useEffect, useRef, useState } from 'react';

export const useIndicator = (items: { id: string; selector: string }[]) => {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            const chapterId = target.getAttribute('data-item-id');
            const tableId = target.getAttribute('data-table-id');
            const isSpecification = target.hasAttribute('data-specification');

            if (chapterId) setActiveItem(chapterId);
            else if (tableId) setActiveItem(tableId);
            else if (isSpecification) setActiveItem('specification');
          }
        });
      },
      { threshold: 0.3, rootMargin: '-40% 0px -18% 0px' }
    );

    const refsSnapshot = itemRefs.current;

    items.forEach((item) => {
      const el = document.querySelector(item.selector);
      if (el) {
        refsSnapshot[item.id] = el as HTMLElement;
        observer.observe(el);
      }
    });

    return () => {
      Object.values(refsSnapshot).forEach((el) => el && observer.unobserve(el));
    };
  }, [items]);

  const scrollToItem = (itemId: string) => {
    const el = itemRefs.current[itemId];
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 60;
    window.scrollTo({ top, behavior: 'smooth' });

    el.classList.add('highlight');
    setTimeout(() => el.classList.remove('highlight'), 2000);
  };

  return { activeItem, scrollToItem };
};
