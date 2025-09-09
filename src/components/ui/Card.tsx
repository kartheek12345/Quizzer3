import { PropsWithChildren } from "react";

export function Card({ children }: PropsWithChildren) {
	return <div className="neu-surface p-4 hover-scale">{children}</div>;
}

export function CardHeader({ children }: PropsWithChildren) {
	return <div className="mb-3 flex items-center justify-between">{children}</div>;
}

export function CardTitle({ children }: PropsWithChildren) {
	return <h3 className="text-base font-semibold text-soft">{children}</h3>;
}

export function CardContent({ children }: PropsWithChildren) {
	return <div className="space-y-3">{children}</div>;
}


