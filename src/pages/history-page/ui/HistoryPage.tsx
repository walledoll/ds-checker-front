import { Loader, Pagination, Select, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { HistoryTable } from '@widgets/history-table';
import { useMemo, useState } from 'react';
import styles from './HistoryPage.module.scss';
import { useGetDocs } from '@entities/file/model/useDocs';
import { useDebouncedValue, useDisclosure } from '@mantine/hooks';
import { PreviewFileModal } from '@widgets/preview-file-modal';
import { DeleteFileConfirmation } from '@widgets/delete-file-confirmation';
import { HistoryFile } from '@entities/file';
import { useURLState } from '@shared/hooks/use-url-state';

const SORT_ORDER = {
  NEWEST: 'date_desc',
  OLDEST: 'date_asc',
} as const;

type TimeSortOrder = (typeof SORT_ORDER)[keyof typeof SORT_ORDER];

const HistoryPage = () => {
  const { getParam, setParam } = useURLState();

  const [previewOpened, { open: openPreview, close: closePreview }] =
    useDisclosure(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure(false);
  const [selectedDocToDelete, setSelectedDocToDelete] =
    useState<HistoryFile | null>(null);

  const [searchQuery, setSearchQuery] = useState(getParam('search') || '');
  const [debouncedSearch] = useDebouncedValue(searchQuery, 200);

  const activePage = Number(getParam('page')) || 1;
  const pageSize = getParam('limit') || '10';
  const statusFilter = getParam('filterByStatus') || null;
  const timeSort = (getParam('sort') as TimeSortOrder) || SORT_ORDER.NEWEST;

  const { data, isLoading } = useGetDocs({
    page: activePage - 1,
    limit: Number(pageSize) || 10,
    search: debouncedSearch,
    sortByDate: timeSort,
    filterByStatus: statusFilter || undefined,
  });

  const totalPages = useMemo(
    () => (data ? Math.ceil(data.total / Number(pageSize)) : 0),
    [data, pageSize],
  );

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

  const handleSearchChange = (value: string) => {
    setParam('search', value, true);
    setSearchQuery(value);
  };

  const handlePageChange = (page: number) => {
    setParam('page', page.toString());
  };

  const handlePageSizeChange = (value: string | null) => {
    setParam('limit', value, true);
  };

  const handleSortChange = (value: string | null) => {
    setParam('sort', value as TimeSortOrder, true);
  };

  const handleStatusChange = (value: string | null) => {
    setParam('filterByStatus', value || '', true);
  };

  return (
    <div>
      <div className={styles.filters}>
        <TextInput
          placeholder="Поиск по названию"
          leftSection={<IconSearch size="1rem" />}
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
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
          onChange={handleStatusChange}
          clearable
        />

        <Select
          placeholder="Сортировка по времени"
          data={[
            { value: SORT_ORDER.NEWEST, label: 'Сначала новые' },
            { value: SORT_ORDER.OLDEST, label: 'Сначала старые' },
          ]}
          value={timeSort}
          onChange={handleSortChange}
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
                onChange={handlePageChange}
                total={totalPages}
                color={'var(--color-blue)'}
              />

              <Select
                value={pageSize}
                onChange={handlePageSizeChange}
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
