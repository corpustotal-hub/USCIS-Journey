"use client";

import * as React from 'react';

// ==============================================================================
// 1. THEME PROVIDER & THEME CONTEXT
// ==============================================================================
export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
}

const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode; defaultTheme?: Theme }> = ({
  children,
  defaultTheme = 'system',
}) => {
  const [theme, setTheme] = React.useState<Theme>(defaultTheme);
  const [resolvedTheme, setResolvedTheme] = React.useState<'light' | 'dark'>('light');

  React.useEffect(() => {
    const root = window.document.documentElement;
    
    const applyTheme = (t: 'light' | 'dark') => {
      root.classList.remove('light', 'dark');
      root.classList.add(t);
      setResolvedTheme(t);
    };

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      applyTheme(systemTheme);
      
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = (e: MediaQueryListEvent) => {
        applyTheme(e.matches ? 'dark' : 'light');
      };
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    } else {
      applyTheme(theme);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// ==============================================================================
// 2. LAYOUT COMPONENTS
// ==============================================================================
export const Container: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = '', ...props }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const PageHeader: React.FC<{ title: string; subtitle?: string; className?: string }> = ({
  title,
  subtitle,
  className = '',
}) => {
  return (
    <div className={`text-center space-y-3 max-w-3xl mx-auto ${className}`}>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

// ==============================================================================
// 3. BUTTON COMPONENT (Accessible & Keyboard Focusable)
// ==============================================================================
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md',
  children, 
  className = '', 
  ...props 
}) => {
  const base = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 text-white focus:ring-indigo-500 border border-transparent dark:bg-indigo-500 dark:hover:bg-indigo-600',
    secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800 focus:ring-slate-400 border border-transparent dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200',
    danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500 border border-transparent',
    outline: 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800 focus:ring-slate-400',
    ghost: 'text-slate-650 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-300 focus:ring-slate-400',
  }[variant];

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  }[size];

  return (
    <button className={`${base} ${variants} ${sizes} ${className}`} {...props}>
      {children}
    </button>
  );
};

// ==============================================================================
// 4. ACCESSIBLE INPUTS & FORMS
// ==============================================================================
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    const generatedId = React.useId();
    const activeId = id || generatedId;
    const errorId = `${activeId}-error`;
    const helperId = `${activeId}-helper`;

    return (
      <div className="flex flex-col space-y-1.5 w-full">
        <label htmlFor={activeId} className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </label>
        <input
          id={activeId}
          ref={ref}
          aria-invalid={!!error}
          aria-describedby={`${error ? errorId : ''} ${helperText ? helperId : ''}`.trim() || undefined}
          className={`px-3.5 py-2.5 bg-white dark:bg-slate-900 border rounded-lg text-sm transition-all text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
          } ${className}`}
          {...props}
        />
        {helperText && !error && <p id={helperId} className="text-xs text-slate-400">{helperText}</p>}
        {error && <p id={errorId} role="alert" className="text-xs text-red-500 font-medium">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { label: string; value: string }[];
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className = '', id, ...props }, ref) => {
    const generatedId = React.useId();
    const activeId = id || generatedId;
    const errorId = `${activeId}-error`;

    return (
      <div className="flex flex-col space-y-1.5 w-full">
        <label htmlFor={activeId} className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </label>
        <select
          id={activeId}
          ref={ref}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`px-3.5 py-2.5 bg-white dark:bg-slate-900 border rounded-lg text-sm transition-all text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p id={errorId} role="alert" className="text-xs text-red-500 font-medium">{error}</p>}
      </div>
    );
  }
);
Select.displayName = 'Select';

// ==============================================================================
// 5. CARD COMPONENT
// ==============================================================================
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement> & { hoverEffect?: boolean }> = ({ 
  hoverEffect = false, 
  children, 
  className = '', 
  ...props 
}) => {
  return (
    <div 
      className={`bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-xl p-6 shadow-sm ${
        hoverEffect ? 'hover:shadow-md hover:border-slate-200 dark:hover:border-slate-800 transition-all duration-200' : ''
      } ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};

// ==============================================================================
// 6. ACCESSIBLE NAVIGATION SYSTEM
// ==============================================================================
export interface NavigationProps {
  links: { label: string; href: string }[];
  logo: React.ReactNode;
  onCtaClick?: () => void;
  ctaText?: string;
}

export const Navigation: React.FC<NavigationProps> = ({ links, logo, onCtaClick, ctaText = 'Get Started' }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const menuId = React.useId();

  return (
    <header className="bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 sticky top-0 z-50">
      <nav aria-label="Main Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center space-x-2 focus:ring-2 focus:ring-indigo-500 rounded-lg p-1" aria-label="USCIS Journey Home">
          {logo}
        </a>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors focus:ring-2 focus:ring-indigo-500 rounded-md p-1"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggler />
          <Button onClick={onCtaClick} variant="primary">{ctaText}</Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center space-x-3 md:hidden">
          <ThemeToggler />
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            aria-expanded={isOpen}
            aria-controls={menuId}
            aria-label="Toggle navigation menu"
            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1.5"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div id={menuId} className="md:hidden border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
          {links.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              className="block text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white py-1"
            >
              {link.label}
            </a>
          ))}
          <Button onClick={onCtaClick} className="w-full" variant="primary">{ctaText}</Button>
        </div>
      )}
    </header>
  );
};

// Internal Theme Toggle icon helper
const ThemeToggler = () => {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button 
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {resolvedTheme === 'dark' ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );
};

// ==============================================================================
// 7. FOOTER COMPONENT
// ==============================================================================
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  logo: React.ReactNode;
  brandText: string;
  categories: {
    title: string;
    links: FooterLink[];
  }[];
}

export const Footer: React.FC<FooterProps> = ({ logo, brandText, categories }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          {logo}
          <p className="text-xs leading-relaxed max-w-xs text-slate-400">{brandText}</p>
        </div>
        {categories.map((cat, idx) => (
          <div key={idx}>
            <h6 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">{cat.title}</h6>
            <ul className="space-y-2 text-sm">
              {cat.links.map((link, lIdx) => (
                <li key={lIdx}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h6 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Security & Compliance</h6>
          <p className="text-xs leading-relaxed text-slate-400">
            Bank-grade application-level encryption. Your sensitive immigration PII is isolated and encrypted using keys protected via hardware standard KMS.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-xs">
        <p>© 2026 USCIS-Journey Inc. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

// ==============================================================================
// 8. TABLE COMPONENT
// ==============================================================================
export interface TableProps {
  headers: string[];
  rows: string[][];
}

export const Table: React.FC<TableProps> = ({ headers, rows }) => {
  return (
    <div className="overflow-x-auto border border-slate-100 dark:border-slate-900 rounded-lg shadow-sm">
      <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-900 bg-white dark:bg-slate-950 text-left text-sm">
        <thead className="bg-slate-50 dark:bg-slate-900 font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-xs">
          <tr>
            {headers.map((h, idx) => (
              <th key={idx} className="px-6 py-3.5">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-900 text-slate-900 dark:text-slate-200">
          {rows.map((row, rowIdx) => (
            <tr key={rowIdx} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className="px-6 py-4 whitespace-nowrap">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ==============================================================================
// 9. ACCESSIBLE DIALOG COMPONENT (Keyboard Escape & Modal Focus)
// ==============================================================================
export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = ({ isOpen, onClose, title, children }) => {
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const titleId = React.useId();

  // Escape key handler and focus trap stub
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Store active element to return focus on close
    const previousActiveElement = document.activeElement as HTMLElement;

    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-slate-950/80 backdrop-blur-sm transition-all duration-300"
      role="presentation"
    >
      <div 
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 scale-100"
      >
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 id={titleId} className="font-semibold text-slate-900 dark:text-white text-base">
            {title}
          </h3>
          <button 
            ref={closeButtonRef}
            onClick={onClose} 
            aria-label="Close dialog"
            className="text-slate-400 hover:text-slate-650 dark:hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6 text-sm text-slate-650 dark:text-slate-350">{children}</div>
      </div>
    </div>
  );
};

// ==============================================================================
// 10. VISUAL TIMELINE COMPONENT
// ==============================================================================
export interface TimelineStep {
  title: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  date?: string;
}

export interface TimelineProps {
  steps: TimelineStep[];
}

export const Timeline: React.FC<TimelineProps> = ({ steps }) => {
  return (
    <div className="relative border-l-2 border-slate-150 dark:border-slate-800 ml-3 pl-8 space-y-8">
      {steps.map((step, idx) => {
        const statusConfig = {
          completed: {
            bulletBg: 'bg-green-600 dark:bg-green-500',
            ringColor: 'ring-green-100 dark:ring-green-950',
            icon: (
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )
          },
          current: {
            bulletBg: 'bg-indigo-600 dark:bg-indigo-500 animate-pulse',
            ringColor: 'ring-indigo-100 dark:ring-indigo-950',
            icon: <div className="w-2 h-2 rounded-full bg-white" />
          },
          upcoming: {
            bulletBg: 'bg-slate-300 dark:bg-slate-800',
            ringColor: 'ring-slate-100 dark:ring-slate-900',
            icon: null
          }
        }[step.status];

        return (
          <div key={idx} className="relative group">
            <div className={`absolute -left-12 top-0.5 w-7 h-7 rounded-full flex items-center justify-center ring-4 ${statusConfig.ringColor} ${statusConfig.bulletBg}`}>
              {statusConfig.icon}
            </div>
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{step.title}</h4>
                {step.date && <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">{step.date}</span>}
              </div>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{step.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ==============================================================================
// 11. DASHBOARD WIDGETS
// ==============================================================================
export interface WidgetProps {
  title: string;
  value: string | number;
  description: string;
  status?: 'success' | 'warning' | 'danger' | 'info';
}

export const DashboardWidget: React.FC<WidgetProps> = ({ title, value, description, status = 'info' }) => {
  const accentBorder = {
    info: 'border-l-indigo-500',
    success: 'border-l-green-500',
    warning: 'border-l-yellow-500',
    danger: 'border-l-red-500',
  }[status];

  return (
    <div className={`bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 border-l-4 ${accentBorder} rounded-xl p-5 shadow-sm`}>
      <h5 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">{title}</h5>
      <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
};

// ==============================================================================
// 12. CHARTS COMPONENT (SVG-based donut progress ring)
// ==============================================================================
export interface ProgressChartProps {
  percent: number;
  label: string;
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ percent, label }) => {
  const radius = 40;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-xl shadow-sm">
      <div className="relative w-28 h-28 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="56" cy="56" r={radius} className="text-slate-100 dark:text-slate-900" strokeWidth={strokeWidth} stroke="currentColor" fill="transparent" />
          <circle
            cx="56"
            cy="56"
            r={radius}
            className="text-indigo-600 dark:text-indigo-500 transition-all duration-500 ease-out"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
          />
        </svg>
        <div className="absolute text-center">
          <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{percent}%</span>
        </div>
      </div>
      <p className="mt-3 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-center">{label}</p>
    </div>
  );
};

// ==============================================================================
// 13. AI CHAT COMPONENT
// ==============================================================================
export interface ChatMessage {
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AIChatProps {
  messages: ChatMessage[];
  onSubmitMessage: (msg: string) => void;
  isLoading?: boolean;
}

export const AIChat: React.FC<AIChatProps> = ({ messages, onSubmitMessage, isLoading = false }) => {
  const [input, setInput] = React.useState('');
  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSubmitMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[480px] bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-xl shadow-inner overflow-hidden">
      {/* Header */}
      <div className="bg-slate-900 dark:bg-slate-950 px-5 py-3 flex items-center space-x-2.5">
        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="text-sm font-semibold text-white">USCIS-Journey AI Assistant</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg, idx) => {
          const isUser = msg.sender === 'user';
          return (
            <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                isUser 
                  ? 'bg-indigo-600 text-white rounded-br-none' 
                  : 'bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-200 border border-slate-100 dark:border-slate-900 rounded-bl-none'
              }`}>
                <p className="leading-relaxed">{msg.content}</p>
                <span className={`block text-[10px] mt-1 text-right ${isUser ? 'text-indigo-200' : 'text-slate-400 dark:text-slate-500'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 text-slate-900 dark:text-slate-200 px-4 py-2.5 rounded-2xl rounded-bl-none text-sm shadow-sm">
              <span className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 flex items-center space-x-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about forms, timelines, or requirements..."
          className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:bg-white dark:focus:bg-slate-950 transition-all"
        />
        <Button type="submit" variant="primary" className="py-2.5 px-5">Send</Button>
      </form>
    </div>
  );
};
