import { create } from 'zustand';
import { VerificationReport } from '../types/models';

interface FileStore {
  files: File[];
  fileContent: string;
  selectedFileIndex: number | null;
  status: string;
  reports: Record<number, VerificationReport | null>; 
  isCheckStarted: boolean;

  setCheckStarted: (value: boolean) => void;
  resetCheckStarted: () => void;
  addFiles: (files: File[]) => void;
  removeFile: (index: number) => void;
  setFileContent: (content: string) => void;
  selectFile: (index: number) => void;
  clearFiles: () => void;
  setStatus: (status: string) => void;
  setReport: (index: number, report: VerificationReport | null) => void; 
  getReport: (index: number) => VerificationReport | null;
  clearReport: (index: number) => void;
}

export const useFilesStore = create<FileStore>((set, get) => ({
  files: [],
  selectedFileIndex: null,
  fileContent: '',
  status: '',
  reports: {},

  addFiles: (newFiles) => {
    set({ files: [...get().files, ...newFiles] });
    if (get().selectedFileIndex === null && newFiles.length > 0) {
      get().selectFile(0);
    }
  },

  removeFile: (index) => {
    const { files, selectedFileIndex, selectFile, reports } = get();
    const newFiles = files.filter((_, id) => id !== index);
    const newReports = { ...reports };
    delete newReports[index];

    set({ files: newFiles, reports: newReports });

    if (selectedFileIndex === index) {
      if (newFiles.length > 0) {
        const nextIndex = index >= newFiles.length ? newFiles.length - 1 : index;
        selectFile(nextIndex);
      } else {
        set({ selectedFileIndex: null, fileContent: '' });
      }
    } else if (selectedFileIndex !== null && index < selectedFileIndex) {
      set({ selectedFileIndex: selectedFileIndex - 1 });
    }
  },

  setFileContent: (content) => set({ fileContent: content }),

  selectFile: (index) => {
    const { files } = get();
    const file = files[index];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      get().setFileContent(reader.result as string);
    };
    reader.onerror = () => {
      get().setFileContent('Error reading file');
    };
    reader.readAsText(file, 'UTF-8');

    set({ selectedFileIndex: index });
  },

  clearFiles: () =>
    set({ files: [], selectedFileIndex: null, fileContent: '', reports: {} }),

  setStatus: (status) => set({ status }),

  setReport: (index, report) =>
    set((state) => ({
      reports: {
        ...state.reports,
        [index]: report,
      },
    })),

  getReport: (index) => get().reports[index] || null,

  clearReport: (index) =>
    set((state) => {
      const newReports = { ...state.reports };
      delete newReports[index];
      return { reports: newReports };
    }),
  isCheckStarted: false,

  setCheckStarted: (value) => set({ isCheckStarted: value }),
  resetCheckStarted: () => set({ isCheckStarted: false }),
}));