import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Password, PasswordFormData } from '@/types/password';
import { toast } from 'sonner';

export function usePasswords() {
  const [passwords, setPasswords] = useState<Password[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchPasswords = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('passwords')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPasswords(data || []);
    } catch (error: any) {
      console.error('Error fetching passwords:', error);
      toast.error('Failed to load passwords');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPasswords();
  }, [user]);

  const addPassword = async (data: PasswordFormData) => {
    if (!user) return;

    try {
      const { error } = await supabase.from('passwords').insert({
        ...data,
        user_id: user.id,
      });

      if (error) throw error;
      toast.success('Password saved securely');
      fetchPasswords();
    } catch (error: any) {
      console.error('Error adding password:', error);
      toast.error('Failed to save password');
    }
  };

  const updatePassword = async (id: string, data: Partial<PasswordFormData>) => {
    try {
      const { error } = await supabase
        .from('passwords')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      toast.success('Password updated');
      fetchPasswords();
    } catch (error: any) {
      console.error('Error updating password:', error);
      toast.error('Failed to update password');
    }
  };

  const deletePassword = async (id: string) => {
    try {
      const { error } = await supabase.from('passwords').delete().eq('id', id);

      if (error) throw error;
      toast.success('Password deleted');
      fetchPasswords();
    } catch (error: any) {
      console.error('Error deleting password:', error);
      toast.error('Failed to delete password');
    }
  };

  return {
    passwords,
    loading,
    addPassword,
    updatePassword,
    deletePassword,
    refetch: fetchPasswords,
  };
}
