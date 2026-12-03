
"use client";

import { useEffect, useRef } from "react";
import NextLink from "next/link";
import type { AnchorHTMLAttributes } from "react";
import gsap from "gsap";

interface LetsTalkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href?: string;
}

const LetsTalk = ({
  href = "/contact",
  className = "",
  ...props
}: LetsTalkProps) => {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const arrowLoop = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    return () => {
      arrowLoop.current?.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    gsap.to(fillRef.current, {
      scale: 10,
      duration: 0.55,
      ease: "power2.out",
      overwrite: "auto",
    });

    arrowLoop.current?.kill();

    arrowLoop.current = gsap.timeline({
      repeat: -1,
      repeatDelay: 0.2,
    });

    arrowLoop.current
      .to(arrowRef.current, {
        rotation: -25,
        duration: 0.22,
        ease: "power2.out",
      })
      .to(arrowRef.current, {
        rotation: 0,
        duration: 0.4,
        ease: "back.out(2.5)",
      });
  };

  const handleMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();

    const x = Number(gsap.getProperty(button, "x")) || 0;
    const y = Number(gsap.getProperty(button, "y")) || 0;

    const deltaX = e.clientX - (rect.left - x + rect.width / 2);
    const deltaY = e.clientY - (rect.top - y + rect.height / 2);

    gsap.to(button, {
      x: deltaX * 0.35,
      y: deltaY * 0.35,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to([textRef.current, arrowRef.current], {
      x: deltaX * 0.15,
      y: deltaY * 0.15,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    arrowLoop.current?.kill();
    arrowLoop.current = null;

    gsap.to(
      [buttonRef.current, textRef.current, arrowRef.current],
      {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.8,
        ease: "elastic.out(1.1, 0.4)",
        overwrite: "auto",
      }
    );

    gsap.to(fillRef.current, {
      scale: 1,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return (
    <NextLink
      ref={buttonRef}
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`
        relative isolate inline-flex items-center justify-between 
        gap-3 overflow-hidden rounded-full
        bg-zinc-900 px-4 py-2 pr-2
        text-[#FFF9F6] cursor-pointer
        will-change-transform
        ${className}
      `}
      {...props}
    >
      <span
        ref={textRef}
        className="relative z-10 whitespace-nowrap font-neue-medium text-sm will-change-transform text-white"
      >
        Let's Talk
      </span>


      <span className="relative -z-10 flex size-6 shrink-0 items-center justify-center rounded-full bg-color-main ">
        <span
          ref={arrowRef}
          className="relative z-10 flex items-center justify-center will-change-transform"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.46439 8.53621L8.53546 1.46515M3.05538 1.28837L8.53546 1.46515L8.71223 6.94522"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <span
          ref={fillRef}
          className="absolute inset-0 -z-10 rounded-full bg-main will-change-transform"
        />
      </span>
    </NextLink>
  );
};

export default LetsTalk;
