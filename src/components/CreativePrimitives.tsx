import React, { useEffect, useRef, useState } from 'react';

/**
 * Smooth scroll-reveal container powered by IntersectionObserver.
 */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? 'reveal-visible' : 'reveal-hidden'} ${className}`}
    >
      {children}
    </div>
  );
};

/**
 * Interactive 3D hover tilt + cursor-tracking warm gold radial glow card.
 */
export const TiltGlowCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [glowPos, setGlowPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const rotateY = ((xPct - 50) / 50) * 3.5;
    const rotateX = ((50 - yPct) / 50) * 3.5;

    setGlowPos({ x: xPct, y: yPct, active: true });
    setTiltStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateY(-3px)`,
    });
  };

  const handleMouseLeave = () => {
    setGlowPos((prev) => ({ ...prev, active: false }));
    setTiltStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`glass-card relative overflow-hidden ${className}`}
    >
      {/* Dynamic gold spotlight following cursor */}
      <div
        aria-hidden="true"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${glowPos.x}% ${glowPos.y}%, rgba(212, 175, 99, 0.2), transparent 72%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
};

/**
 * Magnetic primary button/anchor with cursor attraction, golden glow, and shine sweep.
 */
interface MagneticCtaProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const MagneticCta: React.FC<MagneticCtaProps> = ({
  children,
  href,
  onClick,
  className = '',
}) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const sharedClasses = `btn-shine inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0A5C49] via-[#0E6D57] to-[#0A5C49] px-7 py-3 text-base font-bold text-[#FAF7F0] shadow-[0_12px_32px_rgba(10,92,73,0.3)] transition-all duration-200 hover:shadow-[0_14px_38px_rgba(184,137,45,0.35)] dark:from-[#C99F4B] dark:via-[#E3C175] dark:to-[#C99F4B] dark:text-[#04110F] dark:shadow-[0_10px_34px_rgba(212,175,99,0.28)] dark:hover:shadow-[0_14px_42px_rgba(235,208,142,0.42)] whitespace-nowrap shrink-0 cursor-pointer ${className}`;

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
  };

  if (href) {
    return (
      <a
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={style}
        className={sharedClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={sharedClasses}
    >
      {children}
    </button>
  );
};
