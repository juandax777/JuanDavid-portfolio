import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme';

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-md focus:outline-none transition-colors duration-300"
            aria-label="Toggle theme"
        >
            {theme === 'dark' ? (
                <FiSun aria-hidden="true" />
            ) : (
                <FiMoon aria-hidden="true" />
            )}
        </button>
    );
};

export default ThemeToggle;