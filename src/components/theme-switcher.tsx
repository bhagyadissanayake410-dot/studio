'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/providers/theme-provider';
import { Button } from '@/components/ui/button';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  if (!mounted) {
    // To prevent hydration mismatch, we render a disabled button on the server.
    return (
       <Button
            variant="ghost"
            size="icon"
            className="w-12 h-12 bg-white/10 rounded-2xl border border-white/10"
            disabled
        >
          <Sun className="h-[1.2rem] w-[1.2rem] text-sky-300" />
        </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 active:scale-90 transition-transform"
    >
      {theme === 'dark' ? (
        <Sun className="h-[1.2rem] w-[1.2rem] text-sky-300" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem] text-sky-300" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
