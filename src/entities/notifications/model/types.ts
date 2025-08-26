export interface Notification {
  id: number;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
  relatedDocument: string;
}

export interface NotificationResponse {
  notifications: Notification[];
}
