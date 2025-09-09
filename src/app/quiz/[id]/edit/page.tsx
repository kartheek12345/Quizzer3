"use client";
import { useEffect, useMemo, useState } from "react";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/GlassPanel";

type Question = {
	text: string;
	options: string[];
	correctIndex: number;
};

export default function EditQuizPage() {
	const { id } = useParams<{ id: string }>();
	const router = useRouter();
	const { user, loading } = useAuth();
	const [title, setTitle] = useState("");
	const [questions, setQuestions] = useState<Question[]>([]);
	const [saving, setSaving] = useState(false);
	const [timerMinutes, setTimerMinutes] = useState<number | null>(null);
	const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(false);
	const [isPublic, setIsPublic] = useState<boolean>(true);

	useEffect(() => {
		if (!loading && !user) router.replace("/login");
	}, [loading, user, router]);

	useEffect(() => {
		async function load() {
			if (!id) return;
			const ref = doc(db, "quizzes", id as string);
			const snap = await getDoc(ref);
			if (snap.exists()) {
				const data = snap.data() as any;
				setTitle(data.title ?? "");
				setQuestions(data.questions ?? []);
				setTimerMinutes(data.timerMinutes ?? null);
				setShuffleQuestions(Boolean(data.shuffleQuestions));
				setIsPublic(data.isPublic ?? true);
			}
		}
		load();
	}, [id]);

	function addQuestion() {
		setQuestions((prev) => [
			...prev,
			{ text: "", options: ["", "", "", ""], correctIndex: 0 },
		]);
	}

	async function saveQuiz() {
		if (!user || !id) return;
		setSaving(true);
		await setDoc(
			doc(db, "quizzes", id as string),
			{
				title,
				questions,
				ownerUid: user.uid,
				settingsUpdatedAt: serverTimestamp(),
				timerMinutes,
				shuffleQuestions,
				isPublic,
				updatedAt: serverTimestamp(),
			},
			{ merge: true }
		);
		setSaving(false);
	}

	return (
		<div className="max-w-5xl mx-auto py-8 text-zinc-900">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-bold">Edit quiz</h1>
				<a className="underline" href={`/quiz/${id}`}>Open public link</a>
			</div>
			<div className="mt-6 space-y-6">
				<Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
				<div className="flex items-center justify-between">
					<h2 className="text-xl font-semibold">Questions</h2>
					<Button variant="secondary" onClick={addQuestion}>Add question</Button>
				</div>
				<div className="space-y-4">
					{questions.map((q, idx) => (
						<div key={idx} className="neu-surface p-4">
							<Input
								label={`Question ${idx + 1}`}
								value={q.text}
								onChange={(e) => {
									const copy = [...questions];
									copy[idx] = { ...q, text: e.target.value };
									setQuestions(copy);
								}}
							/>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
								{q.options.map((opt, oIdx) => (
									<div key={oIdx} className="flex items-center gap-2">
										<Input
											placeholder={`Option ${oIdx + 1}`}
											value={opt}
											onChange={(e) => {
												const copy = [...questions];
												const opts = [...copy[idx].options];
												opts[oIdx] = e.target.value;
												copy[idx] = { ...copy[idx], options: opts };
												setQuestions(copy);
											}}
										/>
										<label className="inline-flex items-center gap-1 text-sm">
											<input
												type="radio"
												checked={q.correctIndex === oIdx}
												onChange={() => {
													const copy = [...questions];
													copy[idx] = { ...copy[idx], correctIndex: oIdx };
													setQuestions(copy);
												}}
											/>
											Correct
										</label>
									</div>
								))}
							</div>
						</div>
					))}
				</div>

				{/* Settings Panel */}
				<aside className="block mt-16">
					<GlassPanel className="p-4 text-dim">
						<h2 className="text-soft font-semibold mb-3">Settings</h2>
						<div className="space-y-3">
							<label className="block text-sm">Timer (minutes)
								<input
									type="number"
									min={0}
									placeholder="e.g. 15"
									value={timerMinutes ?? ""}
									onChange={(e) => setTimerMinutes(e.target.value === "" ? null : Number(e.target.value))}
									className="mt-1 w-full h-10 rounded-md border border-white/30 bg-white/10 px-3 text-soft placeholder:text-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
								/>
							</label>
							<label className="flex items-center justify-between text-sm">
								<span>Shuffle questions</span>
								<input type="checkbox" checked={shuffleQuestions} onChange={(e) => setShuffleQuestions(e.target.checked)} />
							</label>
							<label className="flex items-center justify-between text-sm">
								<span>Publicly accessible</span>
								<input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} />
							</label>
						</div>
					</GlassPanel>
				</aside>
				
				<div className="pt-4">
					<Button disabled={saving} onClick={saveQuiz}>
						{saving ? "Saving..." : "Save"}
					</Button>
				</div>
			</div>
		</div>
	);
}
