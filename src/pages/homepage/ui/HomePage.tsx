import { DropzoneXML } from '@widgets/dropzone-xml';
import styles from './HomePage.module.scss';
import { useRef } from 'react';
import { Box, Button, Card, Flex, Text, Title } from '@mantine/core';
import { FileUploadButton } from '@widgets/file-upload-button';
import { FilesList } from '@widgets/files-list';
import { useFilesStore } from '@entities/file/model/store';
import XMLViewer from 'react-xml-viewer';
import { IconTrash, IconUpload } from '@tabler/icons-react';
import { CryptoProReport } from '@widgets/report/ui/Report';

export const HomePage = () => {
  const files = useFilesStore((state) => state.files);
  const addFiles = useFilesStore((state) => state.addFiles);
  const fileContent = useFilesStore((state) => state.fileContent);
  const clearFiles = useFilesStore((state) => state.clearFiles);
  const selectedFileIndex = useFilesStore((state) => state.selectedFileIndex);
  const report = useFilesStore((state) =>
    selectedFileIndex !== null ? state.getReport(selectedFileIndex) : null,
  );
  const openRef = useRef<() => void>(null);

  return (
    <div>
      <DropzoneXML onFilesUpload={addFiles} openRef={openRef} />

      <Flex
        direction={{ base: 'column-reverse', md: 'row' }}
        justify="space-between"
        align="flex-start"
        gap={20}
      >
        <Card withBorder shadow="sm" radius="md" p={0} w="100%">
          <Box p="md" style={{ backgroundColor: 'var(--color-gray-light)' }}>
            <Text
              className={styles.previewTitle}
              fw={500}
              size="sm"
              title={
                (selectedFileIndex !== null &&
                  files[selectedFileIndex]?.name) ||
                ''
              }
            >
              Предпросмотр{' '}
              {selectedFileIndex !== null &&
                `(${files[selectedFileIndex]?.name})`}
            </Text>
          </Box>
          <Box p="md">
            {selectedFileIndex !== null ? (
              <XMLViewer
                xml={fileContent}
                showLineNumbers
                collapsible
                initialCollapsedDepth={1}
              />
            ) : (
              <Text fw={500} size="sm" c="dimmed">
                Выберите файл
              </Text>
            )}
          </Box>
        </Card>

        <Card withBorder shadow="sm" radius="md" p={0} w="100%">
          <Box p="md" style={{ backgroundColor: 'var(--color-gray-light)' }}>
            <Text
              className={styles.reportTitle}
              fw={500}
              size="sm"
              title={
                (selectedFileIndex !== null &&
                  files[selectedFileIndex]?.name) ||
                ''
              }
            >
              Отчет{' '}
              {selectedFileIndex !== null &&
                `(${files[selectedFileIndex]?.name})`}
            </Text>
          </Box>
          <Box p="md">
            {selectedFileIndex !== null ? (
              <CryptoProReport report={report} />
            ) : (
              <Text fw={500} size="sm" c="dimmed">
                Выберите файл
              </Text>
            )}
          </Box>
        </Card>

        <Card
          withBorder
          shadow="sm"
          radius="md"
          miw={{ base: '100%', md: '400px' }}
          w={{ base: '100%', md: '400px' }}
        >
          <Title order={3} mb="md" className={styles.title} size="lg">
            {files.length > 0 && (
              <Button
                onClick={() => openRef.current?.()}
                style={{ backgroundColor: 'var(--color-blue)' }}
              >
                <IconUpload />
              </Button>
            )}
            Загруженные документы
            {files.length > 0 && (
              <Button
                style={{ backgroundColor: 'var(--color-blue)' }}
                onClick={clearFiles}
              >
                <IconTrash />
              </Button>
            )}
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
