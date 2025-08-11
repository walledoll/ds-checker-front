import { Box, Card, Flex, Text, Title } from "@mantine/core";
import { FilesList } from "@widgets/files-list";
import styles from "./FilesViewPage.module.scss";

interface Props {
  files: File[];
  onBack: () => void;
}

export const FilesViewPage = (props: Props) => {
  return (
    <div>
      <Title order={1} mb="xl" ta="center">
        ПРОВЕРКА ПОДПИСИ
      </Title>

      <Flex justify="space-between" gap={20}>
        <Card withBorder shadow="sm" radius="md" p={0} w="100%">
          <Box p="md" style={{ backgroundColor: "var(--color-gray)" }}>
            <Text fw={500} size="sm">
              Preview file
            </Text>
          </Box>
          <Box p="md">
            <Text
              size="sm"
              style={{ fontFamily: "monospace", overflowX: "auto" }}
            >
              {`<xml data />`}
            </Text>
          </Box>
        </Card>

        <FilesList files={props.files} />
      </Flex>

      <button className={styles.backBtn} onClick={props.onBack}>
        Вернуться назад
      </button>
    </div>
  );
};
