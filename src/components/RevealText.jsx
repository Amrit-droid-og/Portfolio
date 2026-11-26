'use client';

import { useReveal } from '@/hooks/useReveal';

export default function RevealText({
  children,
  className = '',
  as: Tag = 'p',
  delay = 0,
}) {
  const { ref, revealed } = useReveal();

  if (typeof children !== 'string') {
    return (
      <Tag
        ref={ref}
        style={{ transitionDelay: `${Math.round(delay * 1000)}ms` }}
        className={`transition-all duration-500 ease-out ${
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        } ${className}`}
      >
        {children}
      </Tag>
    );
  }

  const words = children.split(' ');

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          style={{ transitionDelay: `${Math.round(delay * 1000 + index * 18)}ms` }}
          className={`inline-block mr-[0.25em] last:mr-0 transition-all duration-500 ease-out ${
            revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
