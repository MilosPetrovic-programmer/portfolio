import React, { useEffect, useState } from 'react';
import { Mail, Check, Copy, Github, Linkedin, Send, Sparkles } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button, ButtonLink } from '@/components/common/Button';

export const ContactSection: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback' | 'failed'>('idle');
  const email = 'milos.petrovic.programer@gmail.com';
  const githubUrl = 'https://github.com/MilosPetrovic-programmer';
  const linkedinUrl = 'https://www.linkedin.com/in/milos-petrovic-programmer/';

  const handleCopy = async (): Promise<void> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        setCopyStatus('copied');
        return;
      }

      throw new Error('Clipboard API unavailable');
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();

      try {
        const wasCopied = document.execCommand('copy');
        setCopyStatus(wasCopied ? 'fallback' : 'failed');
      } catch {
        setCopyStatus('failed');
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  useEffect(() => {
    if (copyStatus === 'idle') return;

    const timeoutId = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [copyStatus]);

  return (
    <Card variant="surface" className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 border-border/80">
      <div className="flex flex-col gap-3 max-w-xl text-center md:text-left">
        <div className="inline-flex items-center gap-2 self-center md:self-start px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Open to Junior Frontend Developer / Junior Web Developer roles</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Let&apos;s Connect
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          I&apos;m looking for a Junior Frontend Developer or Junior Web Developer opportunity. Feel
          free to get in touch by email or connect with me on GitHub or LinkedIn.
        </p>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub Profile</span>
          </a>
          <span className="text-muted-foreground/40">•</span>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin className="w-4 h-4 text-blue-500" aria-hidden="true" />
            <span>LinkedIn Network</span>
          </a>
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-col items-center gap-3 md:w-auto md:shrink-0">
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 rounded-xl border border-border bg-background p-2 shadow-inner sm:w-auto sm:flex-nowrap">
          <Mail className="w-4 h-4 text-primary ml-2 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1 break-all px-2 text-xs font-mono text-foreground select-all sm:break-normal sm:text-sm">
            {email}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            aria-label="Copy email address"
            className="h-8 w-8 shrink-0 p-0 text-xs text-muted-foreground hover:text-foreground"
          >
            {copyStatus === 'copied' || copyStatus === 'fallback' ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </Button>
        </div>

        <p role="status" aria-live="polite" className="text-xs text-muted-foreground text-center">
          {copyStatus === 'copied'
            ? 'Email address copied.'
            : copyStatus === 'fallback'
              ? 'Email address copied using fallback.'
              : copyStatus === 'failed'
                ? `Copy failed. Email: ${email}`
                : ''}
        </p>

        <div className="flex gap-2 w-full">
          <ButtonLink
            href={`mailto:${email}`}
            variant="primary"
            size="md"
            className="w-full flex-1 gap-2 text-xs"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send Email</span>
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
};
