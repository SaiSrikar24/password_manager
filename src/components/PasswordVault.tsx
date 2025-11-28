import { useState, useMemo } from 'react';
import { usePasswords } from '@/hooks/usePasswords';
import { useAuth } from '@/contexts/AuthContext';
import { Password, CATEGORIES } from '@/types/password';
import { PasswordCard } from './PasswordCard';
import { PasswordForm } from './PasswordForm';
import { PasswordGenerator } from './PasswordGenerator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Plus, 
  Search, 
  LogOut, 
  Shield, 
  Key, 
  Lock,
  Loader2,
  FolderOpen
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export function PasswordVault() {
  const { passwords, loading, addPassword, updatePassword, deletePassword } = usePasswords();
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPassword, setEditingPassword] = useState<Password | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [showGenerator, setShowGenerator] = useState(false);

  const filteredPasswords = useMemo(() => {
    return passwords.filter((pwd) => {
      const matchesSearch = 
        pwd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pwd.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (pwd.url?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      const matchesCategory = !selectedCategory || pwd.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [passwords, searchQuery, selectedCategory]);

  const handleEdit = (password: Password) => {
    setEditingPassword(password);
    setIsFormOpen(true);
  };

  const handleDelete = async () => {
    if (deleteConfirm) {
      await deletePassword(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const handleSubmit = async (data: any) => {
    if (editingPassword) {
      await updatePassword(editingPassword.id, data);
    } else {
      await addPassword(data);
    }
    setEditingPassword(null);
  };

  const stats = useMemo(() => ({
    total: passwords.length,
    categories: new Set(passwords.map(p => p.category)).size,
  }), [passwords]);

  return (
    <div className="min-h-screen bg-background">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">SecureVault</h1>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="card-elevated border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Key className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Passwords</p>
              </div>
            </CardContent>
          </Card>
          <Card className="card-elevated border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.categories}</p>
                <p className="text-xs text-muted-foreground">Categories</p>
              </div>
            </CardContent>
          </Card>
          <Card 
            className="card-elevated border-border/50 cursor-pointer hover:border-primary/50 transition-colors md:col-span-1 col-span-2"
            onClick={() => setShowGenerator(!showGenerator)}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-sm font-semibold">Generator</p>
                <p className="text-xs text-muted-foreground">Create strong passwords</p>
              </div>
            </CardContent>
          </Card>
          <Button 
            variant="glow" 
            className="h-auto py-4 md:col-span-1 col-span-2"
            onClick={() => { setEditingPassword(null); setIsFormOpen(true); }}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Password
          </Button>
        </div>

        {/* Generator Panel */}
        {showGenerator && (
          <div className="mb-8 animate-fade-in">
            <PasswordGenerator />
          </div>
        )}

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search passwords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCategory === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Button>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat.value}
                variant={selectedCategory === cat.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat.value)}
              >
                {cat.icon} {cat.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Password List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredPasswords.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
              <Key className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">
              {searchQuery || selectedCategory ? 'No passwords found' : 'Your vault is empty'}
            </h3>
            <p className="text-muted-foreground mb-4">
              {searchQuery || selectedCategory 
                ? 'Try adjusting your search or filters' 
                : 'Add your first password to get started'}
            </p>
            {!searchQuery && !selectedCategory && (
              <Button variant="glow" onClick={() => setIsFormOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Password
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPasswords.map((password) => (
              <PasswordCard
                key={password.id}
                password={password}
                onEdit={handleEdit}
                onDelete={(id) => setDeleteConfirm(id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Password Form Modal */}
      <PasswordForm
        open={isFormOpen}
        onClose={() => { setIsFormOpen(false); setEditingPassword(null); }}
        onSubmit={handleSubmit}
        editingPassword={editingPassword}
      />

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Password?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this password from your vault.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
