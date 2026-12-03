import { ExternalLink } from "lucide-react";
import { FOODORA_URL } from "../data/config";

export default function FoodoraLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={FOODORA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 text-sm font-medium text-paper/80 underline-offset-4 transition hover:text-crust hover:underline ${className}`}
    >
      Beställ via foodora
      <ExternalLink className="size-4" aria-hidden />
      <span className="sr-only">(öppnas i ny flik)</span>
    </a>
  );
}
