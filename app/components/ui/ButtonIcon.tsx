"use client";
import { tv, VariantProps } from "tailwind-variants";

const buttonIconStyles = tv({
  base: "p-2 rounded-full transition-all duration-300 active:scale-90 flex items-center justify-center",
  variants: {
    intent: {
      primary: "bg-emerald-500 text-black hover:bg-emerald-400",
      secondary: "bg-gray-700 text-white hover:bg-gray-600",
      danger:
        "bg-red-500/10 backdrop-blur-md text-red-500 hover:text-red-600 border border-red-500/20",
      ghost: "bg-black/60 backdrop-blur-md text-white hover:text-emerald-400",
      wishlist: "bg-black/40 backdrop-blur-sm text-white hover:text-yellow-400",
    },
    size: {
      sm: "1.5",
      md: "2",
      lg: "3",
    },
    isActive: {
      true: "ring ring-yellow-500",
    },
  },
  defaultVariants: {
    intent: "ghost",
    size: "md",
  },
});

type ButtonIconVariants = VariantProps<typeof buttonIconStyles>;

interface ButtonIconProps extends ButtonIconVariants {
  icon: React.ReactNode;
  onClick: (e: React.MouseEvent) => void;
  className?: string;
}
export default function ButonIcon({
  icon,
  onClick,
  intent,
  size,
  isActive,
  className,
}: ButtonIconProps) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick(e);
      }}
      className={buttonIconStyles({ intent, size, isActive, className })}
    >
      {icon}
    </button>
  );
}
