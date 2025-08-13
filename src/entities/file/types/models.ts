export interface HistoryFile {
  id: string;
  fileName: string;
  status:
    | "Изменения не вносились"
    | "Изменения внесены"
    | "Некорректный файл"
    | "В обработке";
  uploadTime: Date;
}
