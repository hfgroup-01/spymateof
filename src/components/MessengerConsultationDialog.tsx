import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Translation } from "@/lib/i18n";
import { useState } from "react";

interface MessengerConsultationDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSubmit: (profileUrl: string) => void;
	t: Translation;
}

export function MessengerConsultationDialog({
	open,
	onOpenChange,
	onSubmit,
	t,
}: MessengerConsultationDialogProps) {
	const [profileUrl, setProfileUrl] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		onSubmit(profileUrl);
		// Reset form
		setProfileUrl("");
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[500px] bg-black/95 border-blue-500/30 text-white backdrop-blur-xl">
				<DialogHeader>
					<DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
						{t.messengerConsultationTitle}
					</DialogTitle>
					<DialogDescription className="text-white/70">
						{t.messengerConsultationDesc}
					</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit}>
					<div className="grid gap-4 py-4">
						<div className="space-y-2">
							<Label htmlFor="profileUrl" className="text-white">
								{t.messengerProfileUrl}
							</Label>
							<Input
								id="profileUrl"
								value={profileUrl}
								onChange={(e) => setProfileUrl(e.target.value)}
								placeholder={t.messengerProfileUrlPlaceholder}
								className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
								required
								type="url"
							/>
						</div>
					</div>
					<DialogFooter className="gap-2">
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
							className="bg-white/10 border-white/20 text-white hover:bg-white/20"
						>
							{t.consultationCancel}
						</Button>
						<Button
							type="submit"
							className="bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white"
						>
							{t.consultationSubmit}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
