export interface Password {
  id: string;
  user_id: string;
  title: string;
  username: string;
  password: string;
  url?: string;
  category: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type PasswordFormData = Omit<Password, 'id' | 'user_id' | 'created_at' | 'updated_at'>;

export const CATEGORIES = [
  { value: 'social', label: 'Social Media', icon: '👥' },
  { value: 'email', label: 'Email', icon: '📧' },
  { value: 'finance', label: 'Finance', icon: '💳' },
  { value: 'work', label: 'Work', icon: '💼' },
  { value: 'shopping', label: 'Shopping', icon: '🛒' },
  { value: 'entertainment', label: 'Entertainment', icon: '🎮' },
  { value: 'other', label: 'Other', icon: '📁' },
] as const;
