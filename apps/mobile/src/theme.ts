export const theme = {
    colors: {
        background: '#f4f6f9',
        surface: '#ffffff',
        surfaceMuted: '#eef2f6',
        border: '#d7dee8',
        text: '#16202a',
        textMuted: '#5c6b7a',
        accent: '#2563eb',
        accentSoft: '#eff6ff',

        statuses: {
            todo: {
                soft: '#f5f3ff',
                header: '#ddd6fe',
                border: '#8b5cf6',
                selected: '#5b21b6',
                text: '#3b0764',
            },

            in_progress: {
                soft: '#eff6ff',
                header: '#bfdbfe',
                border: '#2563eb',
                selected: '#1d4ed8',
                text: '#172554',
            },

            done: {
                soft: '#f0fdf4',
                header: '#bbf7d0',
                border: '#16a34a',
                selected: '#166534',
                text: '#052e16',
            }
        },

        priorities: {
            low:{
                soft: '#fef9c3',
                border: '#fde047',
                text: '#713f12',
            },

            medium:{
                soft: '#ffedd5',
                border: '#fb923c',
                text: '#7c2d12',
            },

            high:{
                soft: '#fee2e2',
                border: '#ef4444',
                text: '#7f1d1d',
            }
        },

        overdue: {
            background: '#fff5f5',
            border: '#fca5a5',
            borderAccent: '#dc2626',
            text: '#1f2937',
            alert: '#b91c1c',
            badgeBackground: '#991b1b',
            badgeText: '#ffffff'
        } 
    },

    radius: {
        sm: 8,
        md: 10,
    },
} as const;