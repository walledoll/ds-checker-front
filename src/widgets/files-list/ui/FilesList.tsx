import { IconX } from '@tabler/icons-react';
import styles from './FilesList.module.scss';
import { useFilesStore } from '@entities/file/model/store';
import { Flex } from '@mantine/core';
import clsx from 'clsx';
import { useGetDoc, useUploadDocs } from '@entities/file/model/useDocs';
import { useGetJob, useStartJob } from '@entities/jobs/model/useJobs';
import { useState } from 'react';

interface Props {
  files: File[];
}

export const FilesList = ({ files}: Props) => {
  const removeFile = useFilesStore((state) => state.removeFile);
  const selectFile = useFilesStore((state) => state.selectFile);
  const selectedFileIndex = useFilesStore((state) => state.selectedFileIndex);

  const { mutate: upload, uploadedDocIds } = useUploadDocs();
  const { mutate: startJob } = useStartJob();

  const [jobId, setJobId] = useState<string | null>(null);

  const handleUploadClick = async () => {
    try {
      await upload(files);
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    }
  };

  const handleStartJobClick = async () => {
    if (!uploadedDocIds.length) return;
    await startJob(uploadedDocIds, {
      onSuccess: (data) => {
        setJobId(data.job_id);
      },
      onError: (error) => {
        console.error('Ошибка запуска задачи:', error);
      },
    });
  };

  const jobQuery = useGetJob(jobId); // опрос статуса задачи

  const { data } = useGetDoc(
    uploadedDocIds[0],
    jobQuery.data?.status, 
  );

  console.log('uploadedDocIds:', uploadedDocIds);
  console.log('jobId:', jobId);
  console.log('jobQuery:', jobQuery);
  return (
    <>
      <ul className={styles.list}>
        {files.map((file, index) => (
          <li
            className={clsx(styles.item, {
              [styles.selected]: selectedFileIndex === index,
            })}
            key={uploadedDocIds[index] ? uploadedDocIds[index] : index}
            onClick={() => selectFile(index)}
            title={file.name}
          >
            <span className={styles.name}>{file.name}</span>
            {data && data.document_id === uploadedDocIds[index] ? (
  <div className={styles.result}>
    <p><strong>Статус задачи:</strong> {data.status}</p>

    {(() => {
      let results = null;
      try {
        results = typeof data.cryptopro_response?.file === 'string'
          ? JSON.parse(data.cryptopro_response.file)
          : data.cryptopro_response?.file;
      } catch (e) {
        console.error('Parse error:', e);
        return <p>❌ Ошибка парсинга отчёта</p>;
      }

      return results?.Results?.length ? (
        results.Results.map((res: any, idx: number) => (
          <div key={idx} className={styles.signatureBlock}>
            <p><strong>Файл:</strong> {res.SignedDocumentName}</p>
            <p><strong>Тип:</strong> {res.SignatureType}</p>
            {res.VerificationResults?.map((vr: any, vidx: number) => (
              <div key={vidx} className={vr.Result ? styles.success : styles.error}>
                {vr.Result ? '✅' : '❌'} {vr.Message}
              </div>
            ))}
          </div>
        ))
      ) : (
        <p>Нет данных о результатах проверки</p>
      );
    })()}
  </div>
) : null}
            <button
              className={styles.deleteBtn}
              onClick={() => removeFile(index)}
              title=""
            >
              <IconX size="1rem" color="red" />
            </button>
          </li>
        ))}
      </ul>
      <Flex justify={'space-between'} gap={'md'}>
        <button onClick={handleUploadClick} className={styles.checkBtn}>
          ЗАГРУЗИТЬ ФАЙЛ
        </button>

        <button
          onClick={handleStartJobClick}
          disabled={!uploadedDocIds.length}
          className={styles.checkBtn}
        >
          ЗАПУСТИТЬ ЗАДАЧУ
        </button>
      </Flex>

      {/* Статус */}
      {jobId && (
        <div>
          <p>Статус задачи: {jobQuery.data?.status || 'ожидание...'}</p>
        </div>
      )}
    </>
  );
};
