import { createElement } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

type RevealTag = 'div' | 'section' | 'article' | 'header' | 'li' | 'p' | 'figure';

interface RevealProps {
  as?: RevealTag;
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ as = 'div', delay = 0, className = '', children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;
  return createElement(
    as,
    {
      ref,
      style,
      className: `reveal ${inView ? 'is-visible' : ''} ${className}`.trim(),
    },
    children,
  );
}
