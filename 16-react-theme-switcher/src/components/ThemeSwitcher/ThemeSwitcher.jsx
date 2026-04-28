import { useEffect, useMemo, useState } from 'react';
import './ThemeSwitcher.css';
import PropTypes from 'prop-types';

const ThemeSwitcher = ({ darkClassName }) => {
  // Check the user's preferred color scheme
  const prefersDarkMode = useMemo(() => {
    // Use window.matchMedia to check if the user prefers dark mode
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }, []);

  // State to hold the selected theme
  const [isDarkMode, setIsDarkMode] = useState(prefersDarkMode);

  // Apply the selected theme by adding/removing a class to the body element
  const applyTheme = () => {
    document.body.classList.toggle(darkClassName, isDarkMode);
  };

  // Apply the selected theme (dark or light) when the component mounts
  useEffect(() => {
    applyTheme();
  }, [isDarkMode]);

  // Toggle between dark and light mode
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode); // Toggle the isDarkMode state
    applyTheme(); // Call the applyTheme function to apply the theme
  };

  //Render the ThemeSwitcher Component
  return (
    <div>
      <button data-testid="themeSwitcherButton" onClick={toggleTheme}>
        {isDarkMode ? 'To Light Mode' : 'To Dark Mode'}
        {/* Display different text based on the current theme */}
      </button>
    </div>
  );
};

ThemeSwitcher.propTypes = {
  darkClassName: PropTypes.string,
};

ThemeSwitcher.defaultProps = {
  darkClassName: 'dark',
};

export default ThemeSwitcher;
