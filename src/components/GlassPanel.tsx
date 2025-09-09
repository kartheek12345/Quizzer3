import { PropsWithChildren } from "react";

export function GlassPanel({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
	return (
		<div className={`glass glass-border rounded-xl ${className}`}>
			{children}
		</div>
	);
}


