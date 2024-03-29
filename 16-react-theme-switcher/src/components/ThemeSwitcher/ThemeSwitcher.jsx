import { useEffect, useMemo, useState } from 'react';
import './ThemeSwitcher.css';

const ThemeSwitcher = (/* complete me */) => {
  // Check the user's preferred color scheme
  const prefersDarkMode = useMemo(() => {
    /* complete me */
    return false; // FIXME: look into the `prefers-color-scheme: dark` media query
  }, []);

  // State to hold the selected theme
  const [isDarkMode, setIsDarkMode] = useState(prefersDarkMode);

  // Apply the selected theme (dark or light) when the component mounts
  useEffect(() => {
    /* complete me */
  });

  // Toggle between dark and light mode
  const toggleTheme = () => {
    /* complete me */
  };

  // Apply the selected theme by adding/removing a class to the body element
  const applyTheme = () => {
    /* complete me */
  };

  return (
    <div>
      <button data-testid="themeSwitcherButton">{/* complete me */}</button>
    </div>
  );
};

ThemeSwitcher.propTypes = {
  /* complete me */
};

ThemeSwitcher.defaultProps = {
  /* complete me */
};

export default ThemeSwitcher;
