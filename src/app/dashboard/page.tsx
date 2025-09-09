"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { addDoc, collection, onSnapshot, query, serverTimestamp, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

type Quiz = {
	id: string;
	title: string;
	createdAt?: any;
};

type QuizResult = {
	id: string;
	quizId: string;
	name: string;
	score: number;
	createdAt?: any;
};

export default function DashboardPage() {
	const { user, loading, logout } = useAuth();
	const router = useRouter();
	const [quizzes, setQuizzes] = useState<Quiz[]>([]);
	const [results, setResults] = useState<QuizResult[]>([]);

	useEffect(() => {
		if (!loading && !user) router.replace("/login");
	}, [loading, user, router]);

	useEffect(() => {
		if (!user) return;
		const q = query(
			collection(db, "quizzes"),
			where("ownerUid", "==", user.uid)
		);
		const unsub = onSnapshot(q, (snap) => {
			const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Quiz[];
			items.sort((a: any, b: any) => (b?.createdAt?.seconds || 0) - (a?.createdAt?.seconds || 0));
			setQuizzes(items);
		});
		return () => unsub();
	}, [user]);

	useEffect(() => {
		if (!user) return;
		const q = query(
			collection(db, "quizResults"),
			where("ownerUid", "==", user.uid)
		);
		const unsub = onSnapshot(q, (snap) => {
			const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as QuizResult[];
			items.sort((a: any, b: any) => (b?.createdAt?.seconds || 0) - (a?.createdAt?.seconds || 0));
			setResults(items);
		});
		return () => unsub();
	}, [user]);

	async function createQuickQuiz() {
		if (!user) return;
		const newQuiz = {
			title: "Untitled Quiz",
			ownerUid: user.uid,
			createdAt: serverTimestamp(),
			questions: [],
		};
		const docRef = await addDoc(collection(db, "quizzes"), newQuiz);
		router.push(`/quiz/${docRef.id}/edit`);
	}

	return (
		<div className="max-w-5xl mx-auto p-6 text-zinc-900">
			<div className="mb-6 flex items-center justify-between">
				<h1 className="text-2xl font-bold">Dashboard</h1>
				<div className="flex gap-2">
					<Button variant="secondary" onClick={() => createQuickQuiz()}>New quiz</Button>
					<Button variant="ghost" onClick={() => logout()}>Log out</Button>
				</div>
			</div>

			{/* Debug panel */}
			<div className="mb-6 rounded-lg border bg-white p-3 text-sm">
				<p><span className="font-medium">UID:</span> {user?.uid ?? "(not signed in)"}</p>
				<p className="mt-1"><span className="font-medium">Quizzes fetched:</span> {quizzes.length}</p>
				<p className="mt-1"><span className="font-medium">Results fetched:</span> {results.length}</p>
			</div>

			<h2 className="text-xl font-semibold mb-3">Your quizzes</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{quizzes.map((q) => (
					<Card key={q.id}>
						<CardHeader>
							<CardTitle>{q.title}</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-sm text-gray-500 break-all">Share: {typeof window !== "undefined" ? `${window.location.origin}/quiz/${q.id}` : `/quiz/${q.id}`}</p>
							<div className="flex gap-2 pt-2">
								<a className="underline" href={`/quiz/${q.id}/edit`}>Edit</a>
								<a className="underline" href={`/quiz/${q.id}`}>Open</a>
							</div>
						</CardContent>
					</Card>
				))}
			</div>

			<h2 className="text-xl font-semibold mt-8 mb-3">Recent results</h2>
			<div className="overflow-hidden rounded-lg border bg-white">
				<table className="w-full text-sm">
					<thead className="bg-zinc-50">
						<tr>
							<th className="px-3 py-2 text-left font-medium">Name</th>
							<th className="px-3 py-2 text-left font-medium">Score</th>
							<th className="px-3 py-2 text-left font-medium">Quiz</th>
						</tr>
					</thead>
					<tbody>
						{results.map((r) => (
							<tr key={r.id} className="border-t">
								<td className="px-3 py-2">{r.name}</td>
								<td className="px-3 py-2">{r.score}</td>
								<td className="px-3 py-2">
									<a className="underline" href={`/quiz/${r.quizId}`}>{r.quizId}</a>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}


