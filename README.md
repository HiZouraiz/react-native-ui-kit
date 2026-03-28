<p align="center">
  <h1 align="center">React Native UI Kit</h1>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
</p>

<p align="center">
  A collection of 20+ beautifully crafted, reusable React Native components. Built with TypeScript and accessibility in mind.
</p>

---

## Features

- **Full TypeScript** — Every component is fully typed with exported interfaces
- **Dark / Light Theme** — Built-in theme system with system preference detection
- **Accessible** — All components include proper accessibility props and roles
- **Zero Dependencies** — Only requires React Native as a peer dependency
- **20+ Components** — Everything you need to build production-ready mobile apps

## Components

| Component | Description |
|---|---|
| **Button** | Primary, secondary, outline, and ghost variants with loading state |
| **TextInput** | Label, error, helper text, icons, secure toggle, character count |
| **Card** | Default, elevated, and outlined variants with optional image |
| **Avatar** | Image with initials fallback, status indicator, five sizes |
| **Badge** | Count and dot variants, positioned absolutely for overlays |
| **Modal** | Center and bottom sheet positions with backdrop dismiss |
| **Toast** | Context-based toast notifications with auto-dismiss |
| **Skeleton** | Animated loading placeholders for text, cards, avatars, lists |
| **SearchBar** | Debounced input with clear button and loading indicator |
| **Chip** | Selectable chips with optional delete action |
| **Divider** | Horizontal and vertical with optional center label |
| **EmptyState** | Icon, title, subtitle, and action button for empty views |
| **Header** | Navigation header with back button and right actions |
| **ListItem** | Title, subtitle, icons, and right element with divider |
| **ProgressBar** | Determinate and indeterminate animated progress |
| **Checkbox** | Animated checkmark with label and indeterminate state |
| **RadioButton** | Radio group with animated selection dot |
| **OTPInput** | Auto-advancing OTP fields with paste support |
| **ActionSheet** | Bottom action sheet with destructive option styling |

## Usage

### Button

```tsx
import { Button } from './components';

<Button
  variant="primary"
  size="lg"
  loading={isLoading}
  onPress={() => console.log('Pressed!')}
>
  Get Started
</Button>
```

### Toast

```tsx
import { ToastProvider, useToast } from './components';

// Wrap your app
<ToastProvider>
  <App />
</ToastProvider>

// Inside any component
const { show } = useToast();
show('Profile saved successfully!', 'success');
show('Something went wrong.', 'error', 5000);
```

## Theming

Wrap your app with `ThemeProvider` to enable dark/light mode support across all components:

```tsx
import { ThemeProvider, useTheme } from './theme/ThemeContext';

// In your root
<ThemeProvider>
  <App />
</ThemeProvider>

// In any component
const { colors, isDark, setTheme } = useTheme();

// Set theme manually
setTheme('dark');   // Force dark
setTheme('light');  // Force light
setTheme('system'); // Follow system preference
```

All components automatically respond to theme changes when used inside a `ThemeProvider`.

## Installation

```bash
# Clone the repository
git clone https://github.com/hizouraiz/react-native-ui-kit.git
cd react-native-ui-kit

# Install dependencies
npm install

# Start the example app
npm start
```

To use components in your own project, copy the `components/` and `theme/` directories into your codebase and import directly:

```tsx
import { Button, Card, Avatar, Toast } from './components';
```

## Project Structure

```
react-native-ui-kit/
├── components/
│   ├── index.ts
│   ├── ActionSheet.tsx
│   ├── Avatar.tsx
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Checkbox.tsx
│   ├── Chip.tsx
│   ├── Divider.tsx
│   ├── EmptyState.tsx
│   ├── Header.tsx
│   ├── ListItem.tsx
│   ├── Modal.tsx
│   ├── OTPInput.tsx
│   ├── ProgressBar.tsx
│   ├── RadioButton.tsx
│   ├── SearchBar.tsx
│   ├── Skeleton.tsx
│   ├── TextInput.tsx
│   └── Toast.tsx
├── theme/
│   ├── colors.ts
│   └── ThemeContext.tsx
├── example/
│   └── App.tsx
├── package.json
├── tsconfig.json
├── LICENSE
└── README.md
```

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Author

**Zouraiz Khan**

- GitHub: [github.com/hizouraiz](https://github.com/hizouraiz)
- LinkedIn: [linkedin.com/in/zouraizkhan](https://linkedin.com/in/zouraizkhan)
