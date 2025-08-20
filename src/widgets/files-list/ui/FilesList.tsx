import { Flex } from '@mantine/core';
import styles from './FilesList.module.scss';
import { useFilesStore } from '@entities/file/model/store';
import { useUploadDocs } from '@entities/file/model/useDocs';
import { useStartJob } from '@entities/jobs/model/useJobs';
import { FileItem } from '@entities/file/ui/FileItem';
import { toast } from 'react-toastify';

interface Props {
  files: File[];
}

export const FilesList = ({ files }: Props) => {
  const removeFile = useFilesStore((state) => state.removeFile);
  const selectFile = useFilesStore((state) => state.selectFile);
  const selectedFileIndex = useFilesStore((state) => state.selectedFileIndex);
  const isCheckStarted = useFilesStore((state) => state.isCheckStarted);
  const setCheckStarted = useFilesStore((state) => state.setCheckStarted);
  const { mutate:upload, uploadedDocIds } = useUploadDocs();
  const { mutate: startJob, jobIds, isPending } = useStartJob();

  const handleUploadClick = async () => {
    try {
      await upload(files);
      toast.success('Файлы успешно загружены на сервер');
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      toast.error('Ошибка загрузки файлов на сервер');
    }
  };

  const handleStartJobClick = async () => {
    setCheckStarted(true);
    try{
      if (uploadedDocIds.length) {
        await startJob(uploadedDocIds);
      toast.success('Файлы отправлены на проверку');
    }
    }
    catch(e){
      console.log(e);
      toast.error('Ошибка отправки файлов');
    }
  };

  return (
    <>
      <ul className={styles.list}>
        {files.map((file, index) => (
          <FileItem
            key={uploadedDocIds[index] || index}
            file={file}
            index={index}
            docId={uploadedDocIds[index]}
            jobId={jobIds[index]}
            isSelected={selectedFileIndex === index}
            onSelect={() => selectFile(index)}
            onRemove={() => removeFile(index)}
            isCheckStarted={isCheckStarted}
          />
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
          {isPending ? 'ПРОВЕРКА...' : 'ЗАПУСТИТЬ ПРОВЕРКУ'}
        </button>
      </Flex>
    </>
  );
};