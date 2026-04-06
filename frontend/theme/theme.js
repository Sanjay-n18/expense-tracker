const common = {
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  roundness: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 30,
    full: 9999,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: '800' },
    h2: { fontSize: 24, fontWeight: '700' },
    h3: { fontSize: 20, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    label: { fontSize: 14, fontWeight: '500' },
    caption: { fontSize: 12, fontWeight: '400' },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.2,
      shadowRadius: 20,
      elevation: 8,
    },
  }
};

export const lightTheme = {
  ...common,
  dark: false,
  colors: {
    primary: '#6366f1',
    secondary: '#94a3b8',
    success: '#10b981',
    danger: '#f43f5e',
    warning: '#f59e0b',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#1e293b',
    textLight: '#64748b',
    border: '#e2e8f0',
    white: '#ffffff',
    glass: 'rgba(255, 255, 255, 0.8)',
  }
};

export const darkTheme = {
  ...common,
  dark: true,
  colors: {
    primary: '#6366f1',
    secondary: '#94a3b8',
    success: '#10b981',
    danger: '#f43f5e',
    warning: '#f59e0b',
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f8fafc',
    textLight: '#94a3b8',
    border: '#334155',
    white: '#ffffff',
    glass: 'rgba(30, 41, 59, 0.8)',
  }
};

// Default theme (legacy support)
export const theme = darkTheme;
