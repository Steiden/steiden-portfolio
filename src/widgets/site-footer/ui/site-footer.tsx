import { contactLinks } from "@/shared/config/contacts";
import { Github, MessageCircle, Send } from "lucide-react";

type SiteFooterProps = {
  copyright: string;
  credit: string;
  socialLabel: string;
};

export function SiteFooter({ copyright, credit, socialLabel }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border border-t px-5 py-7 sm:px-8">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-foreground text-sm font-medium">
            © {year} {copyright}
          </p>
          <p className="text-muted mt-1 text-xs">{credit}</p>
        </div>
        <nav aria-label={socialLabel} className="flex items-center gap-2">
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="border-border text-muted hover:border-accent/50 hover:bg-accent-soft hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-[border-color,color,background-color,box-shadow] duration-200 hover:shadow-[0_6px_18px_rgba(89,79,219,0.12)]"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            href={contactLinks.telegram}
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="border-border text-muted hover:border-accent/50 hover:bg-accent-soft hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-[border-color,color,background-color,box-shadow] duration-200 hover:shadow-[0_6px_18px_rgba(89,79,219,0.12)]"
          >
            <Send size={17} aria-hidden="true" />
          </a>
          <a
            href={contactLinks.vk}
            target="_blank"
            rel="noreferrer"
            aria-label="VK"
            className="border-border text-muted hover:border-accent/50 hover:bg-accent-soft hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-[border-color,color,background-color,box-shadow] duration-200 hover:shadow-[0_6px_18px_rgba(89,79,219,0.12)]"
          >
            <MessageCircle size={17} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
