import { HistoryFile } from '@entities/file';
import { Badge, Button, Table } from '@mantine/core';
import styles from './HistoryTable.module.scss';
import { IconEye, IconTrash } from '@tabler/icons-react';
import { useDeleteDoc } from '@entities/file/model/useDocs';

interface Props {
  historyFiles: HistoryFile[];
  handlePreview: (id: string) => void;
}

const statusColors: Record<HistoryFile['status'], string> = {
  'Изменения не вносились': 'green',
  'Изменения внесены': 'green',
  'Некорректный файл': 'red',
  'В обработке': 'blue',
};

export const HistoryTable = (props: Props) => {
  const { mutate: deleteDoc } = useDeleteDoc();

  const handleDelete = (id: string) => {
    try {
      deleteDoc(id);
    } catch (error) {
      console.error('Ошибка удаления:', error);
    }
  };

  if (props.historyFiles.length === 0) {
    return <div>Нет загруженных файлов</div>;
  }

  return (
    <Table
      className={styles.table}
      striped
      highlightOnHover
      withTableBorder
      withColumnBorders
    >
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Название файла</Table.Th>
          <Table.Th>Статус</Table.Th>
          <Table.Th>Время загрузки</Table.Th>
          <Table.Th>Предпросмотр</Table.Th>
          <Table.Th>Удалить</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {props.historyFiles.map((file) => (
          <Table.Tr key={file.id}>
            <Table.Td>{file.originalName}</Table.Td>
            <Table.Td>
              <Badge variant="light" color={statusColors[file.status]}>
                {file.status}
              </Badge>
            </Table.Td>
            <Table.Td>
              {new Date(file.uploadedAt).toLocaleString('ru-RU', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Table.Td>
            <Table.Td>
              <Button
                variant="subtle"
                color={'var(--color-blue)'}
                onClick={() => props.handlePreview(file.id)}
                w={'100%'}
              >
                <IconEye />
              </Button>
            </Table.Td>
            <Table.Td>
              <Button
                variant="subtle"
                color="red"
                onClick={() => handleDelete(file.id)}
                w={'100%'}
              >
                <IconTrash />
              </Button>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};
