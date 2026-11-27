import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

type FadeDirection = 'up' | 'down' | 'left' | 'right' | 'none';
type FadeDelay = 0 | 100 | 150 | 200 | 300 | 400 | 500;

interface FadeInProps {
  children: ReactNode;
  direction?: FadeDirection;
  delay?: FadeDelay;
  threshold?: number;
  className?: string;
}

const hiddenTransformByDirection: Record<FadeDirection, string> = {
  up: 'translate-y-6',
  down: '-translate-y-6',
  left: 'translate-x-6',
  right: '-translate-x-6',
  none: '',
};

const delayClassMap: Record<FadeDelay, string> = {
  0: 'delay-0',
  100: 'delay-100',
  150: 'delay-150',
  200: 'delay-200',
  300: 'delay-300',
  400: 'delay-400',
  500: 'delay-500',
};

export default function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  threshold = 0.12,
  className = '',
}: FadeInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold });

  const visibilityClasses = isInView
    ? 'opacity-100 translate-x-0 translate-y-0'
    : `opacity-0 ${hiddenTransformByDirection[direction]}`;

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${delayClassMap[delay]} ${visibilityClasses} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
