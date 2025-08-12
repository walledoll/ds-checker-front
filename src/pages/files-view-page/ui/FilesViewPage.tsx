import { Box, Card, Flex, Text, Title } from "@mantine/core";
import { FilesList } from "@widgets/files-list";

interface Props {
  files: File[];
}

export const FilesViewPage = (props: Props) => {
  return (
    <div>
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

        <FilesList files={props.files} />
      </Flex>
    </div>
  );
};
