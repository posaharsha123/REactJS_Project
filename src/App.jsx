import './App.css';
import Home from './home.jsx';
import { useTheme } from './ThemeContext'; // Import the useTheme hook

function App() {
  const { theme } = useTheme(); // Consume the theme value

  // Apply the current theme as a class to the main container
  return (
    <div className={theme}>
      <Home />
    </div>
  );
}

export default App;