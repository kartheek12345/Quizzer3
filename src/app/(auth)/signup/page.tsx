"use client";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setLoading(true);
		try {
			await createUserWithEmailAndPassword(auth, email, password);
			router.push("/dashboard");
		} catch (err: any) {
			setError(err.message ?? "Signup failed");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="max-w-sm mx-auto py-12">
			<h1 className="text-2xl font-bold mb-6">Sign up</h1>
			<form onSubmit={onSubmit} className="space-y-4">
				<Input type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
				<Input type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
				{error && <p className="text-red-600 text-sm">{error}</p>}
				<Button type="submit" className="w-full" disabled={loading}>
					{loading ? "Creating account..." : "Sign up"}
				</Button>
			</form>
			<p className="mt-4 text-sm">
				Have an account? <a className="underline" href="/login">Log in</a>
			</p>
		</div>
	);
}


