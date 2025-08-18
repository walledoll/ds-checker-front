import { HistoryFile } from '@entities/file';
import { Select, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { HistoryTable } from '@widgets/history-table';
import { useMemo, useState } from 'react';
import styles from './HistoryPage.module.scss';

const mockData: HistoryFile[] = [
  {
    id: '1',
    fileName: 'Отчет_2023.xml',
    status: 'Изменения внесены',
    uploadTime: new Date('2023-08-10T14:30:00'),
  },
  {
    id: '2',
    fileName: 'Финансы_Q2.xml',
    status: 'Изменения не вносились',
    uploadTime: new Date('2023-08-12T09:15:00'),
  },
  {
    id: '3',
    fileName: 'Презентация.pptx',
    status: 'Некорректный файл',
    uploadTime: new Date('2023-08-11T11:20:00'),
  },
  {
    id: '4',
    fileName: 'Документация.xml',
    status: 'В обработке',
    uploadTime: new Date('2023-08-13T16:45:00'),
  },
  {
    id: '5',
    fileName: 'Итоги_года.xml',
    status: 'Изменения внесены',
    uploadTime: new Date('2023-08-09T13:00:00'),
  },
];

const SortOrder = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
} as const;

type TimeSortOrder = (typeof SortOrder)[keyof typeof SortOrder];

const HistoryPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [timeSort, setTimeSort] = useState<TimeSortOrder>(SortOrder.NEWEST);

  const filteredFiles = useMemo(() => {
    let result = [...mockData];

    if (searchQuery) {
      result = result.filter((file) =>
        file.fileName.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (statusFilter) {
      result = result.filter((file) => file.status === statusFilter);
    }

    result.sort((a, b) => {
      if (timeSort === SortOrder.NEWEST) {
        return b.uploadTime.getTime() - a.uploadTime.getTime();
      } else {
        return a.uploadTime.getTime() - b.uploadTime.getTime();
      }
    });

    return result;
  }, [searchQuery, statusFilter, timeSort]);

  return (
    <div>
      <div className={styles.filters}>
        <TextInput
          placeholder="Поиск по названию"
          leftSection={<IconSearch size="1rem" />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
        />

        <Select
          placeholder="Статус"
          data={[
            {
              value: 'Изменения не вносились',
              label: 'Изменения не вносились',
            },
            { value: 'Изменения внесены', label: 'Изменения внесены' },
            { value: 'Некорректный файл', label: 'Некорректный файл' },
            { value: 'В обработке', label: 'В обработке' },
          ]}
          value={statusFilter}
          onChange={setStatusFilter}
          clearable
        />

        <Select
          placeholder="Сортировка по времени"
          data={[
            { value: SortOrder.NEWEST, label: 'Сначала новые' },
            { value: SortOrder.OLDEST, label: 'Сначала старые' },
          ]}
          value={timeSort}
          onChange={(value) => setTimeSort(value as TimeSortOrder)}
        />
      </div>

      <HistoryTable filteredFiles={filteredFiles} />
    </div>
  );
};

export default HistoryPage;
