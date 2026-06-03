export type NotificationType = 'LEAVE_APPROVED' | 'LEAVE_REJECTED' | 'EXPENSE_APPROVED' | 'EXPENSE_REJECTED' | 'GENERAL';
export type NotificationStatus = 'UNREAD' | 'READ';

export interface Notification {
  id: string;
  recipientId: string;
  title: string;
  message: string;
  type: NotificationType;
  status: NotificationStatus;
  referenceId?: string;
  createdAt: string;
  readAt?: string;
}
