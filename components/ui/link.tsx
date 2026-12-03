
import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import DrawAnimation from "../animations/draw-animation";

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
}

const Link = ({
  href,
  children,
  className = "",
  ...props
}: LinkProps) => {
  return (
    <NextLink
      href={href}
      className={`draw-hover inline-flex items-center justify-center rounded-full bg-[#FFF9F6] text-black cursor-pointer ${className}`}
      {...props}
    >
      <DrawAnimation />

      <span className="draw-hover__content">
        {children}
      </span>
    </NextLink>
  );
};

export default Link;
