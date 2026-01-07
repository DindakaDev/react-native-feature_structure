export const palette = {
    primary: '#6200EE', // Vibrant Purple
    secondary: '#03DAC6', // Teal
    background: '#FFFFFF',
    surface: '#F5F5F5',
    error: '#B00020',
    text: '#000000',
    textSecondary: '#666666',
    border: '#E0E0E0',
    white: '#FFFFFF',
    danger: '#FF3B30', // iOS Red
    success: '#34C759',
    warning: '#FFCC00',
    info: '#007AFF', // iOS Blue
};

export const theme = {
    colors: {
        primary: palette.primary,
        secondary: palette.secondary,
        background: palette.background,
        card: palette.white,
        text: palette.text,
        textSecondary: palette.textSecondary,
        border: palette.border,
        notification: palette.danger,
        error: palette.error,
        danger: palette.danger,
        success: palette.success,
        warning: palette.warning,
        info: palette.info,
    },
    spacing: {
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
    },
    textVariants: {
        header: {
            fontSize: 24,
            fontWeight: 'bold',
            color: palette.text,
        },
        body: {
            fontSize: 16,
            color: palette.text,
        },
        label: {
            fontSize: 14,
            fontWeight: '600',
            color: palette.textSecondary,
        }
    }
};
