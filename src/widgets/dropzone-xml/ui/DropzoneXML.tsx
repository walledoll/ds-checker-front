import { Group, Text } from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { IconFile, IconUpload, IconX } from "@tabler/icons-react";
import { RefObject } from "react";
import { toast } from "react-toastify";

interface Props {
  onFilesUpload: (files: File[]) => void;
  openRef: RefObject<(() => void) | null>;
}

export const DropzoneXML = (props: Props) => {
  return (
    <Dropzone.FullScreen
      openRef={props.openRef}
      onDrop={(files) => {
        props.onFilesUpload(files);

        files.forEach((file) => {
          toast.success(
            <div>
              <strong>"{file.name}"</strong> успешно загружен
            </div>,
            {
              autoClose: 2000,
            }
          );
        });
      }}
      onReject={(files) => {
        files.forEach((obj) => {
          toast.error(
            <div>
              <strong>"{obj.file.name}"</strong> не удалось загрузить
            </div>
          );
        });

        console.log("rejected files", files);
      }}
      maxSize={20 * 1024 ** 2}
      accept={["text/xml"]}
      radius="md"
    >
      <Group
        justify="center"
        gap="xl"
        mih={280}
        style={{ pointerEvents: "none" }}
      >
        <Dropzone.Accept>
          <IconUpload
            size={52}
            color="var(--mantine-color-blue-6)"
            stroke={1.5}
          />
        </Dropzone.Accept>
        <Dropzone.Reject>
          <IconX size={52} color="var(--mantine-color-red-6)" stroke={1.5} />
        </Dropzone.Reject>
        <Dropzone.Idle>
          <IconFile
            size={52}
            color="var(--mantine-color-dimmed)"
            stroke={1.5}
          />
        </Dropzone.Idle>

        <div>
          <Text size="xl" inline>
            Перетащите xml-файлы сюда
          </Text>
          <Text size="sm" c="dimmed" inline mt={7}>
            Прикрепляйте столько файлов, сколько вам нравится, размер каждого
            файла не должен превышать 20 Мб
          </Text>
        </div>
      </Group>
    </Dropzone.FullScreen>
  );
};
