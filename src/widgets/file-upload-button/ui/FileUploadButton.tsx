import { IconUpload } from "@tabler/icons-react";
import { RefObject } from "react";
import styles from "./FileUploadButton.module.scss";

interface Props {
  openRef: RefObject<(() => void) | null>;
}

export const FileUploadButton = (props: Props) => {
  return (
    <button className={styles.button} onClick={() => props.openRef.current?.()}>
      <IconUpload size="42px" color="var(--color-blue)" stroke={1.5} />

      <div className={styles.text}>
        <span className={styles.mainText}>
          Перетащите .xml файлы или нажмите сюда, чтобы выбрать файлы
        </span>
        <span className={styles.secondaryText}>
          Прикрепляйте столько файлов, сколько нужно, размер каждого файла не
          должен превышать 20Мб
        </span>
      </div>
    </button>
  );
};
