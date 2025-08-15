import { IconX } from "@tabler/icons-react";
import styles from "./FilesList.module.scss";
import { useFilesStore } from "@entities/file/model/store";
import { Flex } from "@mantine/core";
import { RefObject } from "react";
import clsx from "clsx";

interface Props {
  files: File[];
  openRef: RefObject<(() => void) | null>;
}

export const FilesList = ({ files, openRef }: Props) => {
  const removeFile = useFilesStore((state) => state.removeFile);
  const selectFile = useFilesStore((state) => state.selectFile);
  const selectedFileIndex = useFilesStore((state) => state.selectedFileIndex);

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
      <Flex justify={"space-between"} gap={"md"}>
        <button onClick={() => openRef.current?.()} className={styles.checkBtn}>
          ЗАГРУЗИТЬ
        </button>
        <button className={styles.checkBtn}>ПРОВЕРИТЬ</button>
      </Flex>
    </>
  );
};
