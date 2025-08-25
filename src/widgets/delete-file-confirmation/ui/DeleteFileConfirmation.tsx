import { HistoryFile } from '@entities/file';
import { useDeleteDoc } from '@entities/file/model/useDocs';
import { Button, Modal } from '@mantine/core';
import styles from './DeleteFileConfirmation.module.scss';

interface Props {
  opened: boolean;
  close: () => void;
  selectedDoc: HistoryFile | null;
}

export const DeleteFileConfirmation = (props: Props) => {
  const { mutate: deleteDoc } = useDeleteDoc();

  const handleDelete = (id: string) => {
    try {
      deleteDoc(id);
    } catch (error) {
      console.error('Ошибка удаления:', error);
    }

    props.close();
  };

  return (
    <Modal
      opened={props.opened}
      onClose={props.close}
      title="Подтвердите удаление"
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
      size="auto"
      centered
    >
      <p className={styles.text}>
        Вы действительно хотите удалить файл{' '}
        <strong>"{props.selectedDoc?.originalName}"</strong>?
      </p>

      <Button
        mt="md"
        w={'100%'}
        color={'red'}
        onClick={() => handleDelete(props.selectedDoc?.id || '')}
      >
        Удалить
      </Button>
    </Modal>
  );
};
