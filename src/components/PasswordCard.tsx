import { useState } from 'react';
import { Password, CATEGORIES } from '@/types/password';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Copy, Edit, Trash2, ExternalLink, Check } from 'lucide-react';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';

interface PasswordCardProps {
  password: Password;
  onEdit: (password: Password) => void;
  onDelete: (id: string) => void;
}

export function PasswordCard({ password, onEdit, onDelete }: PasswordCardProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<'username' | 'password' | null>(null);

  const category = CATEGORIES.find(c => c.value === password.category) || CATEGORIES[6];

  const copyToClipboard = async (text: string, field: 'username' | 'password') => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success(`${field === 'username' ? 'Username' : 'Password'} copied`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <Card className="card-elevated border-border/50 hover:border-primary/30 transition-all duration-300 group animate-fade-in">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-lg shrink-0">
              {category.icon}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-foreground truncate">{password.title}</h3>
              <p className="text-sm text-muted-foreground truncate">{password.username}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {password.url && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => window.open(password.url, '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onEdit(password)}
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={() => onDelete(password.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {/* Username Row */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground w-20 shrink-0">Username</span>
            <code className="flex-1 font-mono text-foreground truncate bg-secondary/50 px-2 py-1 rounded">
              {password.username}
            </code>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 shrink-0"
              onClick={() => copyToClipboard(password.username, 'username')}
            >
              {copiedField === 'username' ? (
                <Check className="w-3.5 h-3.5 text-success" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </Button>
          </div>

          {/* Password Row */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground w-20 shrink-0">Password</span>
            <code className="flex-1 font-mono text-foreground truncate bg-secondary/50 px-2 py-1 rounded">
              {showPassword ? password.password : '••••••••••••'}
            </code>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 shrink-0"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 shrink-0"
              onClick={() => copyToClipboard(password.password, 'password')}
            >
              {copiedField === 'password' ? (
                <Check className="w-3.5 h-3.5 text-success" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </Button>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span className="px-2 py-0.5 rounded-full bg-secondary">{category.label}</span>
          <span>Updated {formatDistanceToNow(new Date(password.updated_at), { addSuffix: true })}</span>
        </div>
      </CardContent>
    </Card>
  );
}
