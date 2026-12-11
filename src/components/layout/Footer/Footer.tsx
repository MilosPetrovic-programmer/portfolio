import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-border/60 bg-surface/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <span className="font-bold text-foreground text-sm">
            Miloš Petrović — Junior Frontend Developer
          </span>
          <span className="text-xs text-muted-foreground">
            React • TypeScript • Smart TV interfaces
          </span>
        </div>

        <div className="flex w-full max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground md:w-auto md:justify-end">
          <a
            href="mailto:milos.petrovic.programer@gmail.com"
            className="flex min-w-0 max-w-full items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="break-all sm:break-normal">
              milos.petrovic.programer@gmail.com
            </span>
          </a>
          <a
            href="https://github.com/MilosPetrovic-programmer"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/milos-petrovic-programmer/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Linkedin className="w-4 h-4 text-blue-500" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
