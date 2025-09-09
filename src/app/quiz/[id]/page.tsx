"use client";
import { useEffect, useState } from "react";
import { doc, getDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";

type Question = {
	text: string;
	options: string[];
	correctIndex: number;
};

export default function PublicQuizPage() {
	const { id } = useParams<{ id: string }>();
	const [title, setTitle] = useState("");
	const [ownerUid, setOwnerUid] = useState<string | null>(null);
	const [questions, setQuestions] = useState<Question[]>([]);
	const [name, setName] = useState("");
	const [answers, setAnswers] = useState<number[]>([]);
	const [score, setScore] = useState<number | null>(null);
	const [currentIndex, setCurrentIndex] = useState<number>(0);

	useEffect(() => {
		async function load() {
			if (!id) return;
			const ref = doc(db, "quizzes", id as string);
			const snap = await getDoc(ref);
			if (snap.exists()) {
				const data = snap.data() as any;
				setTitle(data.title ?? "");
				setOwnerUid(data.ownerUid ?? null);
				setQuestions(data.questions ?? []);
				setAnswers(new Array((data.questions ?? []).length).fill(-1));
			}
		}
		load();
	}, [id]);

	function computeScore() {
		let s = 0;
		questions.forEach((q, idx) => {
			if (answers[idx] === q.correctIndex) s += 1;
		});
		return s;
	}

	async function submit() {
		const finalScore = computeScore();
		setScore(finalScore);
		if (!ownerUid) return;
		await addDoc(collection(db, "quizResults"), {
			quizId: id,
			ownerUid,
			name,
			score: finalScore,
			createdAt: serverTimestamp(),
		});
	}

	if (!questions.length) {
		return <div className="max-w-3xl mx-auto py-8 text-zinc-900">Loading...</div>;
	}

	return (
		<div className="max-w-3xl mx-auto py-8 space-y-4 text-zinc-900">
			<h1 className="text-2xl font-bold text-zinc-900">{title}</h1>
			<Progress value={(answers.filter(a => a !== -1).length / questions.length) * 100} />
			<div>
				<Input label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
			</div>
			<div className="space-y-6">
				{questions.length > 0 && (
					<div className="neu-surface p-4">
						<p className="font-medium mb-2 text-zinc-900">{currentIndex + 1}. {questions[currentIndex].text}</p>
						<div className="space-y-2">
							{questions[currentIndex].options.map((opt, oIdx) => (
								<label key={oIdx} className="flex items-center gap-2">
									<input
										type="radio"
										name={`q-${currentIndex}`}
										checked={answers[currentIndex] === oIdx}
										onChange={() => {
											const copy = [...answers];
											copy[currentIndex] = oIdx;
											setAnswers(copy);
										}}
									/>
									{opt}
								</label>
							))}
						</div>
					</div>
				)}
			</div>
			<div className="pt-2 flex items-center justify-between neu-surface p-3">
				<Button variant="ghost" onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}>
					Prev
				</Button>
				<p className="text-sm text-zinc-100">{currentIndex + 1} / {questions.length}</p>
				{currentIndex < questions.length - 1 ? (
					<Button onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}>Next</Button>
				) : (
					<Button onClick={submit}>Submit</Button>
				)}
			</div>
			{score !== null && (
				<p className="mt-2 text-lg">Your score: <span className="font-semibold">{score} / {questions.length}</span></p>
			)}
		</div>
	);
}


