import { useGetDocPreview } from '@entities/file/model/useDocs';
import { Loader, Modal } from '@mantine/core';
import styles from './PreviewFileModal.module.scss';
import XMLViewer from 'react-xml-viewer';

interface Props {
  opened: boolean;
  close: () => void;
  selectedDocId: string | null;
}

export const PreviewFileModal = (props: Props) => {
  const { data: previewData, isLoading } = useGetDocPreview(
    props.selectedDocId,
  );

  return (
    <Modal
      opened={props.opened}
      onClose={props.close}
      title="Предпросмотр"
      overlayProps={{
        backgroundOpacity: 0.55,
        blur: 3,
      }}
      size="auto"
      centered
    >
      {isLoading ? (
        <div className={styles.loader}>
          <Loader color="blue" type="bars" />
        </div>
      ) : (
        <XMLViewer xml={previewData || ''} showLineNumbers collapsible />
      )}
    </Modal>
  );
};
