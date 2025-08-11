import { Button, Card, Title } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import styles from "./FilesList.module.scss";

interface Props {
  files: File[];
}

export const FilesList = (props: Props) => {
  return (
    <Card withBorder shadow="sm" radius="md" miw={480}>
      <Title order={3} mb="md">
        Загруженные документы
      </Title>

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

      <Button size="lg" fullWidth>
        ПРОВЕРИТЬ
      </Button>
    </Card>
  );
};
