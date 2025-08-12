import { DropzoneXML } from "@widgets/dropzone-xml";
import styles from "./HomePage.module.scss";
import { useState } from "react";
import { FilesViewPage } from "@pages/files-view-page";

export const HomePage = () => {
  const [files, setFiles] = useState<File[]>([]);

  const handleFilesUpload = (uploadedFiles: File[]) => {
    setFiles((files) => [...files, ...uploadedFiles]);
  };

  return (
    <div className={styles.wrapper}>
      <DropzoneXML onFilesUpload={handleFilesUpload} />

      <FilesViewPage files={files} />
    </div>
  );
};
