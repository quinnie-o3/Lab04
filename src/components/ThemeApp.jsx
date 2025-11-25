import { useState, useContext } from 'react';
import ThemeContext from '../contexts/ThemeContext';

function Button() {
  const theme = useContext(ThemeContext);
  return (
    <button className={`theme-button button-${theme}`}>
      Current theme: {theme}
    </button>
  );
}

function Toolbar() {
  return (
    <div className="toolbar">
      <Button />
    </div>
  );
}

export default function ThemeApp() {
  const [theme, setTheme] = useState('light');

  const toggle = () =>
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`theme-shell theme-${theme}`}>
        <div className="theme-header">
          <h2>Context theme demo</h2>
          <p>
            Theme value flows through the context. Click to
            switch and watch the button pick up the new style.
          </p>
        </div>

        <button
          className="toggle-button"
          onClick={toggle}
        >
          Switch to {theme === 'light' ? 'dark' : 'light'} mode
        </button>

        <Toolbar />
      </div>
    </ThemeContext.Provider>
  );
}
