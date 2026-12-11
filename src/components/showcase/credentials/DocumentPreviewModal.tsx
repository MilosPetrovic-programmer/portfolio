import React, { useEffect, useRef, useState } from 'react';
import { X, ExternalLink, Download, FileText } from 'lucide-react';
import { Button, ButtonLink } from '@/components/common/Button';
import type { CredentialDocument } from '@/types/credentials';

export interface DocumentPreviewModalProps {
  readonly credential: CredentialDocument | null;
  readonly onClose: () => void;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  credential,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const previousOverflowRef = useRef<string>('');
  const [isPdfLoading, setIsPdfLoading] = useState<boolean>(true);
  const [hasPdfError, setHasPdfError] = useState<boolean>(false);

  useEffect(() => {
    if (!credential) return;

    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setIsPdfLoading(true);
    setHasPdfError(false);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hasAttribute('hidden'));

      if (focusableElements.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    dialogRef.current
      ?.querySelector<HTMLButtonElement>('button[aria-label="Close document preview dialog"]')
      ?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflowRef.current;
      openerRef.current?.focus();
    };
  }, [credential, onClose]);

  useEffect(() => {
    if (!credential || !isPdfLoading || hasPdfError) return;

    const fallbackTimeout = window.setTimeout(() => {
      setIsPdfLoading(false);
      setHasPdfError(true);
    }, 10000);

    return () => {
      window.clearTimeout(fallbackTimeout);
    };
  }, [credential, hasPdfError, isPdfLoading]);

  if (!credential) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="credential-document-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-5xl h-[90vh] bg-surface border border-border/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border/70 bg-surface/90">
          <div className="flex items-center gap-3 min-w-0 pr-4">
            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3
                id="credential-document-modal-title"
                className="font-bold text-foreground text-sm sm:text-base truncate"
              >
                {credential.title}
              </h3>
              <p className="text-xs text-muted-foreground truncate">{credential.issuer}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={credential.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open document in new browser tab"
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-hover transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <ButtonLink
              href={credential.fileUrl}
              download={credential.downloadFilename}
              aria-label="Download document file"
              variant="primary"
              size="sm"
              className="gap-1.5 text-xs"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </ButtonLink>

            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              aria-label="Close document preview dialog"
              className="w-8 h-8 p-0 ml-1 rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* PDF Embedded Viewport */}
        <div className="flex-1 w-full bg-slate-900/40 relative">
          {isPdfLoading ? (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/60 text-sm text-slate-200"
            >
              Loading PDF preview...
            </div>
          ) : null}
          {hasPdfError ? (
            <div
              role="alert"
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-900/90 text-sm text-slate-200"
            >
              <span>PDF preview could not be loaded.</span>
              <a
                href={credential.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-primary px-3 py-2 text-primary-foreground"
              >
                Open PDF directly
              </a>
            </div>
          ) : null}
          <iframe
            src={`${credential.fileUrl}#toolbar=1&navpanes=0`}
            title={credential.title}
            className="w-full h-full border-0"
            onLoad={() => setIsPdfLoading(false)}
            onError={() => {
              setIsPdfLoading(false);
              setHasPdfError(true);
            }}
          />
          {!isPdfLoading ? (
            <a
              href={credential.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-4 focus:z-20 focus:px-3 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground"
            >
              Open PDF directly in a new tab
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};
