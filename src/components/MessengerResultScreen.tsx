import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Translation } from "@/lib/i18n";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

interface MessengerResultScreenProps {
	profileData: {
		name: string;
		img: string;
	};
	onBack: () => void;
	t: Translation;
}

export function MessengerResultScreen({
	profileData,
	onBack,
	t,
}: MessengerResultScreenProps) {
	const [imageUrl, setImageUrl] = useState<string>("");

	// Converter base64 em URL de imagem
	useEffect(() => {
		if (profileData.img) {
			// Verificar se já é uma URL ou se é base64
			if (profileData.img.startsWith("http")) {
				setImageUrl(profileData.img);
			} else if (profileData.img.startsWith("data:image")) {
				setImageUrl(profileData.img);
			} else {
				// Assumir que é base64 puro sem o prefixo
				setImageUrl(`data:image/jpeg;base64,${profileData.img}`);
			}
		}
	}, [profileData.img]);

	return (
		<div className="max-w-4xl mx-auto">
			<Button
				onClick={onBack}
				variant="ghost"
				className="mb-6 text-white hover:text-white hover:bg-white/10 border border-white/20 hover:border-white/40 backdrop-blur-sm"
			>
				<ArrowLeft className="mr-2 size-4" />
				{t.backToMenu}
			</Button>

			<Card className="backdrop-blur-xl bg-white/10 border-white/20">
				<CardHeader>
					<CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent text-center">
						{t.messengerResultTitle}
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-6">
					{/* Foto do perfil e nome */}
					<div className="flex flex-col items-center justify-center space-y-4 py-6">
						{imageUrl && (
							<div className="relative">
								<div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full blur-xl opacity-50" />
								<img
									src={imageUrl}
									alt={profileData.name}
									className="relative size-32 rounded-full border-4 border-blue-500/50 object-cover shadow-2xl"
								/>
							</div>
						)}
						<h2 className="text-2xl font-bold text-white">
							{profileData.name}
						</h2>
					</div>

					{/* Estatísticas da análise */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<Card className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
							<CardContent className="pt-6">
								<div className="text-center">
									<p className="text-sm text-white/70 mb-2">
										{t.messengerSuspiciousConversations}
									</p>
									<p className="text-4xl font-bold text-blue-400">0</p>
								</div>
							</CardContent>
						</Card>

						<Card className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
							<CardContent className="pt-6">
								<div className="text-center">
									<p className="text-sm text-white/70 mb-2">
										{t.messengerSuspiciousPhotos}
									</p>
									<p className="text-4xl font-bold text-blue-400">0</p>
								</div>
							</CardContent>
						</Card>

						<Card className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
							<CardContent className="pt-6">
								<div className="text-center">
									<p className="text-sm text-white/70 mb-2">
										{t.messengerDeletedMessages}
									</p>
									<p className="text-4xl font-bold text-blue-400">3</p>
								</div>
							</CardContent>
						</Card>
					</div>

					{/* Resultado da análise */}
					<Card className="backdrop-blur-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30">
						<CardContent className="pt-6">
							<p className="text-white/90 text-center leading-relaxed">
								{t.messengerAnalysisResult}
							</p>
						</CardContent>
					</Card>

					{/* Mensagem de monitoramento */}
					<Card className="backdrop-blur-xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border-orange-500/30">
						<CardContent className="pt-6">
							<p className="text-white/90 text-center leading-relaxed font-medium">
								{t.messengerMonitoringMessage}
							</p>
						</CardContent>
					</Card>
				</CardContent>
			</Card>
		</div>
	);
}
