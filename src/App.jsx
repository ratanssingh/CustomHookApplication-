import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';


import { useLocalStorage } from './hooks/useLocalStorage';
import { useWindowSize } from './hooks/useWindowSize';


import Navbar from './components/Navbar';
import PostsPage from './pages/PostsPage';
import UsersPage from './pages/UsersPage';
import FormsPage from './pages/FormsPage';
import './App.css';

function App() {
  
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  const { width } = useWindowSize();

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="App">
      <Navbar />
      <header>
        <h1>Custom Hooks Demo</h1>
        <div className="controls">
          <button onClick={toggleTheme}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
          <p className="window-size">
            {width < 768 ? 'Mobile View' : 'Desktop View'} ({width}px)
          </p>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/forms" element={<FormsPage />} />
          <Route path="/" element={<PostsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;