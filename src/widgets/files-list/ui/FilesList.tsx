import { Card, Text, Title } from "@mantine/core";
import { IconUpload, IconX } from "@tabler/icons-react";
import styles from "./FilesList.module.scss";

interface Props {
  files: File[];
}

export const FilesList = (props: Props) => {
  return (
    <Card
      withBorder
      shadow="sm"
      radius="md"
      miw={{ base: "100%", md: "400px" }}
      w={{ base: "100%", md: "400px" }}
    >
      <Title order={3}>Загруженные документы</Title>

      <ul className={styles.list}>
        {props.files.length === 0 && (
          <li className={styles.empty}>
            <span className={styles.emptyText}>
              <IconUpload size="42px" color="var(--color-gray)" stroke={1.5} />

              <div>
                <Text size="xl" inline>
                  Перетащите xml-файлы сюда
                </Text>
                <Text size="sm" c="dimmed" inline mt={7}>
                  Прикрепляйте столько файлов, сколько вам нравится, размер
                  каждого файла не должен превышать 20 Мб
                </Text>
              </div>
            </span>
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
