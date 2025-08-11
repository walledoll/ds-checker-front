import { DropzoneXML } from "@widgets/dropzone-xml";
import styles from "./HomePage.module.scss";
import { useState } from "react";
import { FilesViewPage } from "@pages/files-view-page";

enum ContentView {
  DROPZONE = "dropzone",
  FILES_VIEW = "files-view-page",
}

export const HomePage = () => {
  const [content, setContent] = useState<ContentView>(ContentView.DROPZONE);
  const [files, setFiles] = useState<File[]>([]);

  const handleFilesUpload = (uploadedFiles: File[]) => {
    setFiles(uploadedFiles);
    setContent(ContentView.FILES_VIEW);
  };

  const handleBack = () => {
    setFiles([]);
    setContent(ContentView.DROPZONE);
  };

  return (
    <div className={styles.wrapper}>
      {content === ContentView.DROPZONE && (
        <div className={styles.dropzone}>
          <DropzoneXML onFilesUpload={handleFilesUpload} />
        </div>
      )}

      {content === ContentView.FILES_VIEW && (
        <FilesViewPage files={files} onBack={handleBack} />
      )}
    </div>
  );
};
