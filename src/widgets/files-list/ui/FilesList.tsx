<<<<<<< HEAD
import { IconX } from '@tabler/icons-react';
import styles from './FilesList.module.scss';
import { useFilesStore } from '@entities/file/model/store';
import { Flex } from '@mantine/core';
import clsx from 'clsx';
import { useGetDoc, useUploadDocs } from '@entities/file/model/useDocs';

=======
import { IconX } from "@tabler/icons-react";
import styles from "./FilesList.module.scss";
import { useFilesStore } from "@entities/file/model/store";
import { Flex } from "@mantine/core";
import clsx from "clsx";
import { useUploadDocs } from "@entities/file/model/useDocs";
import { toast } from "react-toastify";
>>>>>>> 9f30967 (feat: add minimal document api integration)

interface Props {
  files: File[];
}

export const FilesList = ({ files }: Props) => {
  const removeFile = useFilesStore((state) => state.removeFile);
  const selectFile = useFilesStore((state) => state.selectFile);
  const selectedFileIndex = useFilesStore((state) => state.selectedFileIndex);
  const { mutate: upload, uploadedDocIds } = useUploadDocs();

  const handleUploadClick = async () => {
    try {
      await upload(files);
    } catch (error) {
      console.log(error);
    }
  };

  console.log(uploadedDocIds[0]);
  const report = useGetDoc(uploadedDocIds[0]);

  const handleCheckClick = async () => {
    try {
      await report;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <ul className={styles.list}>
        {files.map((file, index) => (
          <li
            className={clsx(styles.item, {
              [styles.selected]: selectedFileIndex === index,
            })}
            key={index + file.name}
            onClick={() => selectFile(index)}
            title={file.name}
          >
            <span className={styles.name}>{file.name}</span>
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
          ЗАГРУЗИТЬ
        </button>
        <button onClick={handleCheckClick} className={styles.checkBtn}>
          ПРОВЕРИТЬ
        </button>
      </Flex>
    </>
  );
};
