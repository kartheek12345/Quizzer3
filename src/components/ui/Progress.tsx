type ProgressProps = { value: number };

export function Progress({ value }: ProgressProps) {
	const clamped = Math.max(0, Math.min(100, value));
	return (
		<div className="neu-surface h-3 w-full overflow-hidden">
			<div
				className="h-full rounded-[14px] bg-gradient-to-r from-teal-400 to-violet-500"
				style={{ width: `${clamped}%` }}
			/>
		</div>
	);
}


