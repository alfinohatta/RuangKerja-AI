import Link from "next/link";
import { Bot } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card/50 py-8 border-t border-border/20">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary drop-shadow-lg" />
          <span className="font-headline text-lg font-bold text-foreground">RuangKerja AI</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} RuangKerja AI. All rights reserved.
        </p>
        <nav className="flex gap-4">
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
            Terms of Service
          </Link>
        </nav>
      </div>
    </footer>
  );
}
