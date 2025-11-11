import { ModernBackground } from "@/components/ModernBackground";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthContext } from "@/contexts/AuthContext";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Lock, Mail } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/login")({
	component: LoginPage,
});

export function LoginPage() {
	const { login, isLoading } = useAuthContext();
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");

		if (!email || !password) {
			setError("Por favor, preencha todos os campos");
			return;
		}

		try {
			await login(email, password);
			navigate({ to: "/" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Erro ao fazer login");
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center relative overflow-hidden">
			<ModernBackground />

			<div className="relative z-10 w-full max-w-md px-4">
				<Card className="backdrop-blur-xl bg-black/40 border-white/20 shadow-2xl">
					<CardHeader className="space-y-1">
						<CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 bg-clip-text text-transparent">
							Bem-vindo de Volta
						</CardTitle>
						<CardDescription className="text-white/70 text-center">
							Entre com suas credenciais para acessar o SPY MATE
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleSubmit} className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="email" className="text-white">
									Email
								</Label>
								<div className="relative">
									<Mail className="absolute left-3 top-3 size-4 text-white/50" />
									<Input
										id="email"
										type="email"
										placeholder="seu@email.com"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50"
										disabled={isLoading}
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="password" className="text-white">
									Senha
								</Label>
								<div className="relative">
									<Lock className="absolute left-3 top-3 size-4 text-white/50" />
									<Input
										id="password"
										type="password"
										placeholder="••••••••"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50"
										disabled={isLoading}
									/>
								</div>
							</div>

							{error && (
								<div className="p-3 rounded-lg bg-red-500/20 border border-red-500/50">
									<p className="text-red-400 text-sm">{error}</p>
								</div>
							)}

							<Button
								type="submit"
								className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold"
								disabled={isLoading}
							>
								{isLoading ? "Entrando..." : "Entrar"}
							</Button>

							<div className="space-y-2 text-center text-sm">
								<button
									type="button"
									onClick={() => navigate({ to: "/forgot-password" })}
									className="text-blue-400 hover:text-blue-300 transition-colors"
								>
									Esqueceu sua senha?
								</button>

								<div className="text-white/70">
									Não tem uma conta?{" "}
									<button
										type="button"
										onClick={() => navigate({ to: "/register" })}
										className="text-purple-400 hover:text-purple-300 transition-colors font-semibold"
									>
										Criar conta
									</button>
								</div>
							</div>
						</form>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
