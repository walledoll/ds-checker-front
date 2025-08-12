import { IconX } from "@tabler/icons-react";
import styles from "./FilesList.module.scss";

interface Props {
  files: File[];
}

export const FilesList = (props: Props) => {
  return (
    <>
      <ul className={styles.list}>
        {props.files.map((file, index) => (
          <li className={styles.item} key={index + file.name}>
            <span>{file.name}</span>
            <button className={styles.deleteBtn}>
              <IconX size="1rem" color="red" />
            </button>
          </li>
        ))}
      </ul>

      <button className={styles.checkBtn}>ПРОВЕРИТЬ</button>
    </>
  );
};
