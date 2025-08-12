import { DropzoneXML } from "@widgets/dropzone-xml";
import styles from "./HomePage.module.scss";
import { useRef, useState } from "react";
import { Box, Card, Flex, Text, Title } from "@mantine/core";
import { FileUploadButton } from "@widgets/file-upload-button";
import { FilesList } from "@widgets/files-list";

export const HomePage = () => {
  const [files, setFiles] = useState<File[]>([]);
  const openRef = useRef<() => void>(null);

  const handleFilesUpload = (uploadedFiles: File[]) => {
    setFiles((files) => [...files, ...uploadedFiles]);
  };

  return (
    <div className={styles.wrapper}>
      <DropzoneXML onFilesUpload={handleFilesUpload} openRef={openRef} />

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
            <Text
              size="sm"
              style={{ fontFamily: "monospace", overflowX: "auto" }}
            >
              {`<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
  <book category="cooking">
    <title lang="en">Everyday Italian</title>
    <author>Giada De Laurentiis</author>
    <year>2005</year>
    <price>30.00</price>
  </book>`}
            </Text>
          </Box>
        </Card>

        <Card
          withBorder
          shadow="sm"
          radius="md"
          miw={{ base: "100%", md: "400px" }}
          w={{ base: "100%", md: "400px" }}
        >
          <Title order={3} mb="md">
            Загруженные документы
          </Title>

          {files.length === 0 ? (
            <FileUploadButton openRef={openRef} />
          ) : (
            <FilesList files={files} />
          )}
        </Card>
      </Flex>
    </div>
  );
};
