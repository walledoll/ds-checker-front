import { IconX } from '@tabler/icons-react';
import styles from './FilesList.module.scss';
import { useFilesStore } from '@entities/file/model/store';
import { Flex } from '@mantine/core';
import clsx from 'clsx';
import { useGetDoc, useUploadDocs } from '@entities/file/model/useDocs';

interface Props {
  files: File[];
}

export const FilesList = ({ files }: Props) => {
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
      console.error("Ошибка загрузки:", error);
    }
  };

  const handleStartJobClick = async () => {
    if (!uploadedDocIds.length) return;
    await startJob(uploadedDocIds, {
      onSuccess: (data) => {
        setJobId(data.job_id);
      },
      onError: (error) => {
        console.error("Ошибка запуска задачи:", error);
      },
    });
  };

  const jobQuery = useGetJob(jobId); // опрос статуса задачи

  const {data} = useGetDoc(
    uploadedDocIds[0], 
    jobQuery.data?.status // только если status == completed/failed
  );

  console.log("uploadedDocIds:", uploadedDocIds);
  console.log("jobId:", jobId);
  console.log("jobQuery:", jobQuery);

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
            { data && data.document_id === uploadedDocIds[index] ?
            <div>
              <div>{JSON.stringify(data.status)}</div>
              <div>{JSON.stringify(data?.cryptopro_response, null, 2)}</div>
            </div>
            :
            <div></div>
            }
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
<<<<<<< HEAD
      <Flex justify={'space-between'} gap={'md'}>
=======

      <Flex justify="space-between" gap="md">
>>>>>>> bb2310c (feat: add minimal response sending api)
        <button onClick={handleUploadClick} className={styles.checkBtn}>
          ЗАГРУЗИТЬ ФАЙЛ
        </button>

        <button onClick={handleStartJobClick} disabled={!uploadedDocIds.length} className={styles.checkBtn}>
          ЗАПУСТИТЬ ЗАДАЧУ
        </button>
<<<<<<< HEAD
        <button onClick={handleCheckClick} className={styles.checkBtn}>
          ПРОВЕРИТЬ
        </button>
=======
>>>>>>> bb2310c (feat: add minimal response sending api)
      </Flex>

      {/* Статус */}
      {jobId && (
        <div>
          <p>Статус задачи: {jobQuery.data?.status || "ожидание..."}</p>
        </div>
      )}
    </>
  );
};