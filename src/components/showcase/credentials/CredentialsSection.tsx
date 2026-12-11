import React, { useState } from 'react';
import { CREDENTIALS_DOCUMENTS } from '@/services/credentials/credentialsData';
import { CredentialCard } from './CredentialCard';
import { DocumentPreviewModal } from './DocumentPreviewModal';
import type { CredentialDocument } from '@/types/credentials';

export const CredentialsSection: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<CredentialDocument | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CREDENTIALS_DOCUMENTS.map((doc) => (
          <CredentialCard
            key={doc.id}
            document={doc}
            onPreview={setSelectedDoc}
          />
        ))}
      </div>

      <DocumentPreviewModal
        credential={selectedDoc}
        onClose={() => setSelectedDoc(null)}
      />
    </>
  );
};
