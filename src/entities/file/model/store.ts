import { create } from "zustand"

interface FileStore{
    files: File[];
    fileContent: string;
    selectedFileIndex: number | null;

    addFiles: (files: File[]) => void;
    removeFile: (index: number) => void;
    setFileContent: (content: string) => void;
    selectFile: (index: number) => void;
    clearFiles: () => void;
}

export const useFilesStore = create<FileStore>((set, get) => ({
    files: [],
    selectedFileIndex: null,
    fileContent: '',
    addFiles: (newFiles) => {
        set({files: [...get().files, ...newFiles]});
        if (get().selectedFileIndex === null && newFiles.length > 0) {
            get().selectFile(0);
        }
    },
    removeFile: (index) => {
        const {files, selectedFileIndex, selectFile } = get();
        const newFiles = files.filter((_, id) => id !== index);
        set({files: newFiles});
        if (selectedFileIndex === index) {
            if (newFiles.length > 0) {
                const nextIndex = index >= newFiles.length ? newFiles.length - 1 : index;
                selectFile(nextIndex);
            } 
            else {
                set({ selectedFileIndex: null, fileContent: "" });
            }
        } 
        else if (selectedFileIndex !== null && index < selectedFileIndex) {
            set({ selectedFileIndex: selectedFileIndex - 1 });
        }
    },
    setFileContent: (content) => set({fileContent: content}),
    selectFile: (index) => {
        const { files } = get();
        const file = files[index];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            get().setFileContent(reader.result as string);
        }
        reader.onerror = () => {
            get().setFileContent('Error to read file');
        }
        reader.readAsText(file, 'UTF-8');
        set({selectedFileIndex: index});
    },
    clearFiles: () => set({files: [], selectedFileIndex: null, fileContent: ''})
}))