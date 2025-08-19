import { HistoryFile } from '@entities/file';
import { Badge, Table } from '@mantine/core';
import styles from './HistoryTable.module.scss';

interface Props {
  historyFiles: HistoryFile[];
}

const statusColors: Record<HistoryFile['status'], string> = {
  'Изменения не вносились': 'green',
  'Изменения внесены': 'green',
  'Некорректный файл': 'red',
  'В обработке': 'blue',
};

export const HistoryTable = (props: Props) => {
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
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};
