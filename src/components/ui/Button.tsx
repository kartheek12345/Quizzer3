"use client";
import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: "primary" | "secondary" | "ghost";
	size?: "sm" | "md" | "lg";
};

const base = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none hover-scale";

const variants: Record<string, string> = {
	primary: "bg-gradient-to-r from-violet-500 to-cyan-400 text-white focus:ring-violet-300",
	secondary: "neu-button text-white",
	ghost: "bg-transparent text-white hover:bg-white/10 focus:ring-white/30",
};

const sizes: Record<string, string> = {
	sm: "h-9 px-3 text-sm",
	md: "h-10 px-4 text-sm",
	lg: "h-11 px-6 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ className = "", variant = "primary", size = "md", ...props }, ref) => {
		return (
			<button ref={ref} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
		);
	}
);

Button.displayName = "Button";


