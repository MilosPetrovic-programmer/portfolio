import React from 'react';
import { Eye, Download, FileText } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button, ButtonLink } from '@/components/common/Button';
import type { CredentialDocument } from '@/types/credentials';

export interface CredentialCardProps {
  readonly document: CredentialDocument;
  readonly onPreview: (doc: CredentialDocument) => void;
}

export const CredentialCard: React.FC<CredentialCardProps> = ({
  document,
  onPreview,
}) => {
  return (
    <Card variant="surface" className="flex flex-col justify-between h-full p-6 border-border/80">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/20">
            <FileText className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            {document.badge}
          </span>
          <span className="text-xs font-mono text-muted-foreground">{document.date}</span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-foreground leading-snug">
            {document.title}
          </h3>
          <p className="text-xs font-medium text-primary/80 mt-1">{document.subtitle}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{document.issuer}</p>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mt-1">
          {document.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-2">
          {document.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border/60"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-5 mt-4 border-t border-border/60">
        <Button
          variant="primary"
          size="sm"
          onClick={() => onPreview(document)}
          className="gap-1.5 text-xs flex-1"
        >
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>View PDF Preview</span>
        </Button>

        <ButtonLink
          href={document.fileUrl}
          download={document.downloadFilename}
          variant="outline"
          size="sm"
          className="w-full flex-1 gap-1.5 text-xs"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {document.id === 'master-thesis'
              ? "Download Master's Thesis"
              : 'Download Recommendation Letter'}
          </span>
        </ButtonLink>
      </div>
    </Card>
  );
};
