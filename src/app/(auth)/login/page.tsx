"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			await signInWithEmailAndPassword(auth, email, password);
			window.location.href = "/dashboard";
		} catch (err: any) {
			setError(err.message ?? "Login failed");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="max-w-sm mx-auto py-12">
			<h1 className="text-2xl font-bold mb-6">Log in</h1>
			<form onSubmit={onSubmit} className="space-y-4">
				<Input type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
				<Input type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
				{error && <p className="text-red-600 text-sm">{error}</p>}
				<Button type="submit" className="w-full" disabled={loading}>
					{loading ? "Logging in..." : "Log in"}
				</Button>
			</form>
			<p className="mt-4 text-sm">
				No account? <a className="underline" href="/signup">Sign up</a>
			</p>
		</div>
	);
}
