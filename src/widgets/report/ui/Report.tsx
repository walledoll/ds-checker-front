import { VerificationReport, VerificationResultItem } from '@entities/file/types/models';

interface CryptoProReportProps {
  report: VerificationReport | null;
}

export const CryptoProReport = ({ report }: CryptoProReportProps) => {
  if (!report || !report.cryptopro_response?.file) {
    return <div>Нет данных о подписи</div>;
  }

  let parsedResults;

  try {
    const raw = report.cryptopro_response.file;
    parsedResults = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch (e) {
    console.log(e);
    return <div>❌ Ошибка парсинга отчёта</div>;
  }

  const results = parsedResults.Results as VerificationResultItem[] | undefined;

  if (!results || results.length === 0) {
    return <div>Не найдено результатов проверки подписи</div>;
  }

  const firstResult = results[0];
  const verification = firstResult.VerificationResults[0];

  return (
    <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
      <p>
        <strong>Тип подписи:</strong> {firstResult.SignatureType}
      </p>
      <p style={{fontFamily:'sans-serif'}}>
        <strong>Время проверки:</strong> {new Date(firstResult.VerificationTime).toLocaleString()}
      </p>
      <p>
        <strong>Файл:</strong> {firstResult.SignedDocumentName}
      </p>
      <p>
        <strong>Результат:</strong>{' '}
        <span style={{ color: verification.Result ? 'green' : 'red' }}>
          {verification.Result ? '✅ Успешно' : '❌ Ошибка'}
        </span>
      </p>
      <p>
        <strong>Сообщение:</strong> {verification.Message}
      </p>
      <p>
        <strong>Хэш подписи:</strong> {firstResult.SignatureDocumentHash}
      </p>
    </div>
  );
};