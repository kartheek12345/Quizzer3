"use client";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button";

export function Navbar() {
	const { user, logout } = useAuth();
	return (
		<header className="sticky top-0 z-20 w-full glass glass-border">
			<div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 text-soft">
				<Link href="/" className="font-semibold">Quizzer</Link>
				<nav className="flex items-center gap-2">
					{user ? (
						<>
							<Link href="/dashboard" className="text-sm underline-offset-4 hover:underline">Dashboard</Link>
							<Button variant="secondary" size="sm" onClick={() => logout()}>Log out</Button>
						</>
					) : (
						<>
							<Link href="/login" className="text-sm underline-offset-4 hover:underline">Log in</Link>
							<Link href="/signup" className="text-sm underline-offset-4 hover:underline">Sign up</Link>
						</>
					)}
				</nav>
			</div>
		</header>
	);
}


