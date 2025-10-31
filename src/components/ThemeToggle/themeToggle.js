import React, {useState} from 'react';
import './themeToggle.css';

const ThemeToggle = ({isDark,toggleTheme}) => {
    return (
        <button className="theme-toggle" onClick={toggleTheme}>
            {isDark ? '🌖' : '🌒'}
        </button>
    );
};

export default ThemeToggle;