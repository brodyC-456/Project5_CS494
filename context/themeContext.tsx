
'use client'

import { ReactNode } from 'react'
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material'
import { Open_Sans } from 'next/font/google';

const openSans = Open_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap',
});

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: '#7b9669',
            light: '#bac8b1',
            dark: '#404e3b',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#6c8484',
            light: '#bac8b1',
            dark: '#404e3b',
            contrastText: '#ffffff',
        },
        background: {
            default: '#e6e6e6',
            paper: '#ffffff',
        },
        text: {
            primary: '#404e3b',
            secondary: '#6c8484',
        },
    },
    typography: {
        fontFamily: openSans.style.fontFamily,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: '#e6e6e6',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                variant: "outlined",
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    backgroundColor: '#7b9669',
                    color: '#ffffff',
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#404e3b',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#404e3b',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#6c8484',
                    },
                },
                input: {
                    color: '#ffffff',
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: '#ffffff',
                    '&.Mui-focused': {
                        color: '#404e3b',
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                },
                contained: {
                    backgroundColor: '#404e3b',
                    color: '#ffffff',
                    '&:hover': {
                        backgroundColor: '#6c8484',
                    },
                },
                outlined: {
                    backgroundColor: '#7b9669',
                    color: '#ffffff',
                    borderColor: '#404e3b',
                    '&:hover': {
                        backgroundColor: '#6c8484',
                        borderColor: '#404e3b',
                    },
                },
            },
        },
    },
});

export function ThemeContextProvider(props: { children: ReactNode }) {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {props.children}
        </ThemeProvider>
    )
}
