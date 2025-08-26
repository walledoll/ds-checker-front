import { Loader, Pagination, Select, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { HistoryTable } from '@widgets/history-table';
import { useState } from 'react';
import styles from './HistoryPage.module.scss';
import { useGetDocs } from '@entities/file/model/useDocs';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { PreviewFileModal } from '@widgets/preview-file-modal';
import { DeleteFileConfirmation } from '@widgets/delete-file-confirmation';
import { HistoryFile } from '@entities/file';

const SortOrder = {
  NEWEST: 'date_desc',
  OLDEST: 'date_asc',
} as const;

type TimeSortOrder = (typeof SortOrder)[keyof typeof SortOrder];

const HistoryPage = () => {
  const [previewOpened, { open: openPreview, close: closePreview }] =
    useDisclosure(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure(false);
  const [selectedDocToDelete, setSelectedDocToDelete] =
    useState<HistoryFile | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [debounced] = useDebouncedValue(searchQuery, 200);

  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [timeSort, setTimeSort] = useState<TimeSortOrder>(SortOrder.NEWEST);
  const [activePage, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<string | null>('10');
  const { data, isLoading } = useGetDocs({
    page: activePage - 1,
    limit: Number(pageSize) || 10,
    search: debounced,
    sortByDate: timeSort,
    filterByStatus: statusFilter || undefined,
  });

  const handlePreview = (id: string) => {
    setSelectedDocId(id);
    openPreview();
  };

  const handleDelete = (id: string) => {
    setSelectedDocToDelete(() =>
      data.items.find((doc: HistoryFile) => doc.id === id),
    );
    openDelete();
  };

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
            { value: 'pending', label: 'В обработке' },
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

      {isLoading ? (
        <div className={styles.loader}>
          <Loader color="blue" type="bars" />
        </div>
      ) : (
        <>
          <HistoryTable
            historyFiles={data.items}
            handlePreview={handlePreview}
            handleDelete={handleDelete}
          />

          {data.total > 0 && (
            <div className={styles.pagination}>
              <Pagination
                value={activePage}
                onChange={setPage}
                total={Math.ceil(data.total / Number(pageSize))}
                color={'var(--color-blue)'}
              />

              <Select
                value={pageSize}
                onChange={setPageSize}
                placeholder="Количество элементов на странице"
                w={70}
                data={[
                  { value: '10', label: '10' },
                  { value: '15', label: '15' },
                  { value: '20', label: '20' },
                ]}
              />
            </div>
          )}
        </>
      )}

      <PreviewFileModal
        opened={previewOpened}
        close={closePreview}
        selectedDocId={selectedDocId}
      />

      <DeleteFileConfirmation
        opened={deleteOpened}
        close={closeDelete}
        selectedDoc={selectedDocToDelete}
      />
    </div>
  );
};

export default HistoryPage;
