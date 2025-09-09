"use client";
import { InputHTMLAttributes, forwardRef } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
	helpText?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
	({ label, helpText, className = "", id, ...props }, ref) => {
		const inputId = id || props.name || Math.random().toString(36).slice(2);
		return (
			<div className={`w-full ${className}`}>
				{label && (
					<label htmlFor={inputId} className="block text-sm font-medium text-zinc-800 mb-1">
						{label}
					</label>
				)}
				<input
					id={inputId}
					ref={ref}
					className="w-full h-10 rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
					{...props}
				/>
				{helpText && <p className="mt-1 text-xs text-zinc-500">{helpText}</p>}
			</div>
		);
	}
);

Input.displayName = "Input";


