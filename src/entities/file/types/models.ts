export interface HistoryFile {
  id: string;
  originalName: string;
  status:
    | 'Изменения не вносились'
    | 'Изменения внесены'
    | 'Некорректный файл'
    | 'В обработке';
  uploadedAt: Date;
}

export interface VerificationResult {
  Result: boolean;
  Message: string;
  SignatureInfo: null | string; 
  SignerCertificate: null | string;
  SignerCertificateInfo: null | string;
  AdditionalCertificatesInfo: null | string;
  AdditionalCertificateResult: null | string;
}

export interface VerificationResultItem {
  SignatureType: string; // например, "XMLDSig"
  VerificationTime: string; // ISO-дата
  CanExtractContent: null | boolean;
  SignedDocumentName: string;
  VerificationResults: VerificationResult[];
  OriginalDocumentName: null | string;
  SignatureDocumentHash: string;
  ResultsReportBase64: null | string;
}

export interface CryptoProResponse {
  file: string | { Results: VerificationResultItem[] };
}

export interface VerificationReport {
  cryptopro_response: CryptoProResponse;
}
