# Design System Package: `@uscis-journey/ui`

This package is the single source of truth for the **USCIS-Journey** user interface. It contains theme configurations, CSS tokens, and highly reusable React components mirroring Google Stitch design guidelines.

---

## 🎨 Design Tokens

Our typography, layout scale, and colors are defined in `tailwind.config.js`. Dark mode operates via a React context provider (`ThemeProvider`), which applies the `.dark` class to the HTML document tag.

| CSS / Tailwind Token | Value | Rationale |
| :--- | :--- | :--- |
| `brand-primary` | `#0F172A` | Slate-900 baseline for headings and branding elements. |
| `brand-secondary` | `#475569` | Slate-600 baseline for body and secondary metadata details. |
| `brand-accent` | `#0284C7` | Sky-600 baseline for active buttons, selected tabs, and links. |
| `brand-success` | `#16A34A` | Green-600 indicator for approved steps, valid files, and completed actions. |
| `brand-warning` | `#CA8A04` | Yellow-600 indicator for action requirements and pending details. |
| `brand-danger` | `#DC2626` | Red-600 indicator for critical errors, system failures, and delayed steps. |

---

## 🧩 Component Catalog

### 1. `ThemeProvider` & `useTheme()`
Controls light/dark/system theme selection.
```tsx
import { ThemeProvider, useTheme } from '@uscis-journey/ui';

const App = () => (
  <ThemeProvider defaultTheme="system">
    <MainContent />
  </ThemeProvider>
);

const ThemeSelector = () => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return <button onClick={() => setTheme('dark')}>Dark Mode</button>;
};
```

### 2. `Button`
Renders a semantic, keyboard-focusable button element.
```tsx
import { Button } from '@uscis-journey/ui';

<Button variant="primary" size="md" onClick={handleClick}>Start Journey</Button>
<Button variant="outline" size="sm">Cancel</Button>
```

### 3. `Input`
An accessible text input field that associates label descriptors and screen-reader alerts (`role="alert"` for error message blocks) natively.
```tsx
import { Input } from '@uscis-journey/ui';

<Input 
  label="Receipt Number" 
  placeholder="MSC-1234567890" 
  error={formError}
  helperText="Your 13-digit USCIS receipt identifier"
/>
```

### 4. `Dialog`
An overlay modal with keyboard accessibility (auto-focusing the close element, capturing escape key triggers, and restoring focus to the initiator when unmounted).
```tsx
import { Dialog, Button } from '@uscis-journey/ui';

<Dialog isOpen={isOpen} onClose={() => setIsOpen(false)} title="Upload Confirmation">
  <p>Your document has been verified against malicious vectors.</p>
  <Button onClick={confirm}>Proceed</Button>
</Dialog>
```

### 5. `Timeline`
Visual step nodes mapping the applicant's historical and upcoming milestones.
```tsx
import { Timeline } from '@uscis-journey/ui';

const steps = [
  { title: 'Filing Received', description: 'Form packet parsed.', status: 'completed' },
  { title: 'Biometrics ASC', description: 'Fingerprints taken.', status: 'current' },
];

<Timeline steps={steps} />
```

### 6. `ProgressChart`
An SVG-based circular donut showing the percentage completion of an active process.
```tsx
import { ProgressChart } from '@uscis-journey/ui';

<ProgressChart percent={72} label="Document Extraction" />
```

### 7. `AIChat`
Fully interactive chat panels with user vs. assistant dialog bubbles and a loading spinner indicator.
```tsx
import { AIChat } from '@uscis-journey/ui';

<AIChat 
  messages={messages} 
  onSubmitMessage={sendMessage} 
  isLoading={isLoading} 
/>
```

---

## ♿ Accessibility (A11y) Blueprint
All components conform to WAI-ARIA and Google Stitch standards:
1. **Contrast Ratio**: Meets WCAG AAA thresholds under both light and dark mode colors.
2. **ARIA Descriptors**: Form fields utilize `aria-invalid={true}` and link to validation message blocks via `aria-describedby`.
3. **Esc Key & Focus**: Modal dialogs capture focus loops, catch the escape keystroke, and restore window focus once closed.
