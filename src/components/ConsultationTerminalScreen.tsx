import { LanguageSelector } from "@/components/LanguageSelector";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Language, Translation } from "@/lib/i18n";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

interface ConsultationTerminalScreenProps {
	t: Translation;
	onBack: () => void;
	webhookResponse?: string | null;
	currentLanguage: Language;
	onLanguageChange: (language: Language) => void;
}

const terminalLines = [
	"$ Iniciando consulta...",
	"> Conectando aos servidores...",
	"[OK] Conexão estabelecida",
	"> Processando dados enviados...",
	"[INFO] Validando informações",
	"[INFO] Enviando dados para análise...",
	"[OK] Dados recebidos com sucesso",
	"> Criando requisição de consulta...",
	"[OK] Consulta registrada",
	"[INFO] Processamento iniciado",
	"[INFO] Este processo pode levar de 1 a 3 dias",
	"[INFO] Você será notificado quando a consulta estiver pronta",
	"> Sistema aguardando resposta...",
];

export function ConsultationTerminalScreen({
	t,
	onBack,
	webhookResponse,
	currentLanguage,
	onLanguageChange,
}: ConsultationTerminalScreenProps) {
	const [visibleLines, setVisibleLines] = useState<string[]>([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [showResponse, setShowResponse] = useState(false);

	useEffect(() => {
		if (currentIndex < terminalLines.length) {
			const timeout = setTimeout(
				() => {
					setVisibleLines((prev) => [...prev, terminalLines[currentIndex]]);
					setCurrentIndex((prev) => prev + 1);
				},
				Math.random() * 500 + 300,
			); // Random delay between 300-800ms

			return () => clearTimeout(timeout);
		}
	}, [currentIndex]);

	// Quando receber a resposta do webhook, adicionar ao terminal
	useEffect(() => {
		if (
			webhookResponse &&
			currentIndex >= terminalLines.length &&
			!showResponse
		) {
			const timeout = setTimeout(() => {
				setVisibleLines((prev) => [
					...prev,
					"$ Consulta em andamento",
					"",
					"> Resposta do servidor recebida!",
					"[OK] Processamento concluído",
					"",
					"=== RESULTADO DA CONSULTA ===",
					"",
					...webhookResponse.split("\n"),
					"",
					"=== FIM DO RESULTADO ===",
					"",
					"[OK] Consulta finalizada com sucesso",
				]);
				setShowResponse(true);
			}, 500);

			return () => clearTimeout(timeout);
		}
	}, [webhookResponse, currentIndex, showResponse]);

	return (
		<div className="max-w-4xl mx-auto">
			<div className="mb-6 flex items-center justify-between">
				<Button
					onClick={onBack}
					variant="ghost"
					className="text-white hover:text-white hover:bg-white/10 border border-white/20 hover:border-white/40 backdrop-blur-sm"
				>
					<ArrowLeft className="mr-2 size-4" />
					{t.backToDashboard}
				</Button>
				<LanguageSelector
					currentLanguage={currentLanguage}
					onLanguageChange={onLanguageChange}
				/>
			</div>

			<Card className="backdrop-blur-xl bg-black border-green-500/30 overflow-hidden">
				<CardContent className="p-0">
					{/* Terminal Header */}
					<div className="bg-gray-900 border-b border-green-500/30 px-4 py-2 flex items-center gap-2">
						<div className="flex gap-2">
							<div className="size-3 rounded-full bg-red-500" />
							<div className="size-3 rounded-full bg-yellow-500" />
							<div className="size-3 rounded-full bg-green-500" />
						</div>
						<span className="text-white/70 text-sm ml-2">
							terminal — consulta-spymate
						</span>
					</div>

					{/* Terminal Body */}
					<div className="bg-black p-6 font-mono text-sm min-h-[500px] max-h-[600px] overflow-y-auto">
						{visibleLines.map((line, index) => (
							<div
								key={`terminal-line-${index}-${line.substring(0, 10)}`}
								className="mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300"
							>
								<span
									className={
										line.startsWith("[OK]")
											? "text-green-400"
											: line.startsWith("[INFO]")
												? "text-blue-400"
												: line.startsWith("[ERROR]")
													? "text-red-400"
													: line.startsWith(">")
														? "text-yellow-400"
														: "text-white"
									}
								>
									{line}
								</span>
								{index === visibleLines.length - 1 && (
									<span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse" />
								)}
							</div>
						))}
					</div>

					{/* Important Notice */}
					{!showResponse && (
						<div className="bg-yellow-500/10 border-t border-yellow-500/30 p-6">
							<h3 className="text-xl font-bold text-yellow-400 mb-2 flex items-center gap-2">
								<svg
									className="size-6"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									aria-label="Ícone de aviso"
								>
									<title>Aviso</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
									/>
								</svg>
								{t.terminalWarningTitle}
							</h3>
							<p className="text-white/90 text-base leading-relaxed">
								{t.terminalWarningMessage.replace(
									"{days}",
									`${t.terminalWarningDays}`,
								)}
							</p>
						</div>
					)}
					{showResponse && (
						<div className="bg-green-500/10 border-t border-green-500/30 p-6">
							<h3 className="text-xl font-bold text-green-400 mb-2 flex items-center gap-2">
								<svg
									className="size-6"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									aria-label="Ícone de sucesso"
								>
									<title>Sucesso</title>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
								{t.terminalSuccessTitle}
							</h3>
							<p className="text-white/90 text-base leading-relaxed">
								{t.terminalSuccessMessage}
							</p>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
