'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material'
import { Open_Sans } from 'next/font/google';


// create a type for your props
type ThemeContextProps = {
    darkMode: boolean,
    setDarkMode: (value: boolean) => void
}

const openSans = Open_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap',
});


// create a context variable
const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

// create a context provider
export function ThemeContextProvider(props: { children: ReactNode }) {
    const [darkMode, setDarkMode] = useState<boolean>(true)

    const theme = createTheme({
        typography: {
            fontFamily: openSans.style.fontFamily,
        },
        palette: {
            mode: darkMode ? "dark" : "light",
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
                default: darkMode ? '#404e3b' : '#e6e6e6',
                paper: darkMode ? '#303b2d' : '#ffffff',
            },
        }
    });

    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {props.children}
            </ThemeProvider>
        </ThemeContext.Provider>
    )
}

// create a function to use the context
export function useThemeContext() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error('useThemeContext must be used within a ThemeContextProvider')
    }
    return context
}