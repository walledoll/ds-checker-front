import { DropzoneXML } from "@widgets/dropzone-xml";
import styles from "./HomePage.module.scss";
import { useRef } from "react";
import { Box, Button, Card, Flex, Text, Title } from "@mantine/core";
import { FileUploadButton } from "@widgets/file-upload-button";
import { FilesList } from "@widgets/files-list";
import { useFilesStore } from "@entities/file/model/store";
import XMLViewer from "react-xml-viewer";
import { IconTrash } from "@tabler/icons-react";

export const HomePage = () => {
  const files = useFilesStore((state) => state.files);
  const addFiles = useFilesStore((state) => state.addFiles);
  const fileContent = useFilesStore((state) => state.fileContent);
  const clearFiles = useFilesStore((state) => state.clearFiles);
  const openRef = useRef<() => void>(null);

  return (
    <div className={styles.wrapper}>
      <DropzoneXML onFilesUpload={addFiles} openRef={openRef} />

      <Title order={1} mb="xl" ta="center">
        ПРОВЕРКА ПОДПИСИ
      </Title>

      <Flex
        direction={{ base: "column-reverse", md: "row" }}
        justify="space-between"
        align="flex-start"
        gap={20}
      >
        <Card withBorder shadow="sm" radius="md" p={0} w="100%">
          <Box p="md" style={{ backgroundColor: "var(--color-gray-light)" }}>
            <Text fw={500} size="sm">
              Предпросмотр
            </Text>
          </Box>
          <Box p="md">
            <XMLViewer xml={fileContent} showLineNumbers collapsible/>
          </Box>
        </Card>

        <Card
          withBorder
          shadow="sm"
          radius="md"
          miw={{ base: "100%", md: "400px" }}
          w={{ base: "100%", md: "400px" }}
        >
          <Title order={3} mb="md" className={styles.title}>
            Загруженные документы
            <Button style={{backgroundColor: "var(--color-blue)"}} onClick={clearFiles}><IconTrash/></Button>
          </Title>

          {files.length === 0 ? (
            <FileUploadButton openRef={openRef} />
          ) : (
            <FilesList openRef={openRef} files={files} />
          )}
        </Card>
      </Flex>
    </div>
  );
};
