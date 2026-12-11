export interface CredentialDocument {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly issuer: string;
  readonly date: string;
  readonly fileUrl: string;
  readonly downloadFilename: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly badge: string;
}
