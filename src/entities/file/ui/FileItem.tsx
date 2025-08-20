import { IconX } from '@tabler/icons-react';
import styles from './FilesItem.module.scss';
import { useGetJob } from '@entities/jobs/model/useJobs';
import clsx from 'clsx';
import { useGetDoc } from '../model/useDocs';
import { Loader } from '@mantine/core';
import { useFilesStore } from '../model/store';

interface FileItemProps {
  file: File;
  index: number;
  docId: string | null;
  jobId: string | null;
  isSelected: boolean;
  onSelect: () => void;
  onRemove: () => void;
}

export const FileItem = ({
  file,
  index,
  docId,
  jobId,
  isSelected,
  onSelect,
  onRemove,
}: FileItemProps) => {
  const setReport = useFilesStore(state => state.setReport); 
  const { data: jobData, isPending: isJobPending } = useGetJob(jobId);
  const { data: docData, isPending: isDocPending } = useGetDoc(docId, jobData?.status);

  const getResult = () => {
    if (!docData || !docData.cryptopro_response?.file) return null;
    try {
      const parsed = typeof docData.cryptopro_response.file === 'string'
        ? JSON.parse(docData.cryptopro_response.file)
        : docData.cryptopro_response.file;
      setReport(index, docData);
      const vr = parsed?.Results?.[0]?.VerificationResults?.[0];
      return vr ? { success: vr.Result, message: vr.Message } : null;
    } catch (e) {
      console.error('Parse error:', e);
      return { success: false, message: 'Ошибка парсинга отчёта' };
    }
  };

  const result = getResult();
  const isLoading = isJobPending || isDocPending;

  const getStatusIcon = () => {
    if (isLoading) return null;
    
    if (result) {
      return result.success ? '✅' : '❌';
    }
    
    if (jobData?.status === 'completed') return '✅';
    if (jobData?.status === 'processing') return '⏳';
    if (jobData?.status === 'failed') return '❌';
    if (jobId) return '⏳';
    
    return null;
  };

  const statusIcon = getStatusIcon();

  return (
    <li
      className={clsx(styles.item, {
        [styles.selected]: isSelected,
      })}
      key={docId || index}
      onClick={onSelect}
      title={file.name}
    >
      <div className={styles.row}>
        <span className={styles.name}>{file.name}</span>

        <button
          className={styles.deleteBtn}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Удалить файл"
        >
          <IconX size="1rem" color="red" />
        </button>
      </div>
      
      <div className={styles.status}>
        {isLoading ? (
          <Loader size="xs" />
        ) : statusIcon ? (
          <span>
            {statusIcon}
          </span>
        ) : null}

        {result && (
          <div className={styles.tooltip}>{result.message}</div>
        )}
      </div>
    </li>
  );
};