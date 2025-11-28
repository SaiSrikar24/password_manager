import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, RefreshCw, Check, Wand2 } from 'lucide-react';
import { toast } from 'sonner';

interface PasswordGeneratorProps {
  onSelect?: (password: string) => void;
}

export function PasswordGenerator({ onSelect }: PasswordGeneratorProps) {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState([16]);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = useCallback(() => {
    let chars = '';
    if (includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) chars += '0123456789';
    if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) {
      toast.error('Please select at least one character type');
      return;
    }

    let result = '';
    const array = new Uint32Array(length[0]);
    crypto.getRandomValues(array);
    
    for (let i = 0; i < length[0]; i++) {
      result += chars[array[i] % chars.length];
    }
    
    setPassword(result);
    setCopied(false);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  const copyToClipboard = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    toast.success('Password copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const getPasswordStrength = () => {
    if (!password) return { label: '', color: '', width: '0%' };
    let score = 0;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) return { label: 'Weak', color: 'bg-destructive', width: '33%' };
    if (score <= 4) return { label: 'Medium', color: 'bg-warning', width: '66%' };
    return { label: 'Strong', color: 'bg-success', width: '100%' };
  };

  const strength = getPasswordStrength();

  return (
    <Card className="card-elevated border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Wand2 className="w-5 h-5 text-primary" />
          Password Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Generated Password Display */}
        <div className="relative">
          <div className="flex items-center gap-2 p-4 rounded-lg bg-secondary/50 border border-border font-mono text-sm break-all min-h-[56px]">
            <span className="flex-1">{password || 'Click generate to create a password'}</span>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={copyToClipboard}
                disabled={!password}
                className="shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={generatePassword}
                className="shrink-0"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
          {/* Strength Indicator */}
          {password && (
            <div className="mt-2 space-y-1">
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div 
                  className={`h-full ${strength.color} transition-all duration-300`}
                  style={{ width: strength.width }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{strength.label}</p>
            </div>
          )}
        </div>

        {/* Length Slider */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Length</span>
            <span className="font-mono text-primary">{length[0]}</span>
          </div>
          <Slider
            value={length}
            onValueChange={setLength}
            min={8}
            max={32}
            step={1}
            className="w-full"
          />
        </div>

        {/* Options */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Uppercase (A-Z)</span>
            <Switch checked={includeUppercase} onCheckedChange={setIncludeUppercase} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Lowercase (a-z)</span>
            <Switch checked={includeLowercase} onCheckedChange={setIncludeLowercase} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Numbers (0-9)</span>
            <Switch checked={includeNumbers} onCheckedChange={setIncludeNumbers} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Symbols (!@#$%)</span>
            <Switch checked={includeSymbols} onCheckedChange={setIncludeSymbols} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button onClick={generatePassword} variant="glow" className="flex-1">
            <RefreshCw className="w-4 h-4" />
            Generate
          </Button>
          {onSelect && password && (
            <Button onClick={() => onSelect(password)} variant="outline" className="flex-1">
              Use Password
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
