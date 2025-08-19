export interface HistoryFile {
  id: string;
  originalName: string;
  status:
    | 'Изменения не вносились'
    | 'Изменения внесены'
    | 'Некорректный файл'
    | 'В обработке';
  uploadedAt: Date;
}
