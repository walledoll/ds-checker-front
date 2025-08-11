import { Card, Title } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import styles from "./FilesList.module.scss";

interface Props {
  files: File[];
}

export const FilesList = (props: Props) => {
  return (
    <Card withBorder shadow="sm" radius="md" miw={480}>
      <Title order={3}>Загруженные документы</Title>

      <ul className={styles.list}>
        {props.files.length === 0 && (
          <li className={styles.empty}>
            <span>Пусто</span>
          </li>
        )}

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
    </Card>
  );
};
