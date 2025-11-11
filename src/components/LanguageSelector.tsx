import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Language } from "@/lib/i18n";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
	currentLanguage: Language;
	onLanguageChange: (language: Language) => void;
}

const languageNames: Record<Language, string> = {
	en: "English",
	es: "Español",
	fr: "Français",
	pt: "Português",
	it: "Italiano",
};

export function LanguageSelector({
	currentLanguage,
	onLanguageChange,
}: LanguageSelectorProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					size="icon"
					className="text-white hover:text-white hover:bg-white/10 border border-white/20 hover:border-white/40 backdrop-blur-sm transition-all"
					aria-label="Select language"
				>
					<Globe className="size-5" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				align="end"
				className="backdrop-blur-xl bg-white/10 border-white/20 text-white"
			>
				{(Object.keys(languageNames) as Language[]).map((lang) => (
					<DropdownMenuItem
						key={lang}
						onClick={() => onLanguageChange(lang)}
						className="cursor-pointer hover:bg-white/20 focus:bg-white/20 focus:text-white"
					>
						<span className="mr-2 text-purple-400">
							{currentLanguage === lang ? "✓" : " "}
						</span>
						{languageNames[lang]}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
