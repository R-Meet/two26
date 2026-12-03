
import { ButtonHTMLAttributes, ReactNode } from "react";
import DrawAnimation from "../animations/draw-animation";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const Button = ({
  children,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`draw-hover inline-flex items-center justify-center rounded-full bg-[#FFF9F6] text-black cursor-pointer ${className}`}
      {...props}
    >
      <DrawAnimation/>

      <span className="draw-hover__content">
        {children}
      </span>
    </button>
  );
};

export default Button;
