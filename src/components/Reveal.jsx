import { useEffect, useRef, useState } from 'react';

const DIRECTION_STYLES = {
  up: 'translate-y-10 scale-[0.97] blur-[5px] opacity-0',
  down: '-translate-y-10 scale-[0.97] blur-[5px] opacity-0',
  left: '-translate-x-10 scale-[0.97] blur-[5px] opacity-0',
  right: 'translate-x-10 scale-[0.97] blur-[5px] opacity-0',
  scale: 'scale-[0.92] blur-[6px] opacity-0',
};

export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = DIRECTION_STYLES[direction] || DIRECTION_STYLES.up;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible
          ? 'translate-x-0 translate-y-0 scale-100 blur-0 opacity-100'
          : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
