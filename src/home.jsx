import React, { useReducer } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import styles from './Home.module.css';
import IncidentList from './IncidentList.jsx';
import Welcome from './Welcome.jsx';
import data from './incidents.json';
import AddIncidentForm from './AddIncidentForm.jsx';
import { useTheme } from './ThemeContext';

function incidentsReducer(state, action) {
  switch (action.type) {
    case 'ADD_INCIDENT':
      return [action.payload, ...state];
    case 'DELETE_INCIDENT':
      return state.filter(
        (incident) => incident.incident_id !== action.payload
      );
    default:
      return state;
  }
}

function Home() {
  const { theme, toggleTheme } = useTheme();

  const user = {
    prefix: 'Harsha',
    lastName: 'Vardhan',
  };

  const dummyTimeValue = '5 hours';
  const [incidents, dispatch] = useReducer(incidentsReducer, data);

  const handleDeleteIncident = (incidentIdToDelete) => {
    dispatch({ type: 'DELETE_INCIDENT', payload: incidentIdToDelete });
  };

  const addIncident = (newIncident) => {
    dispatch({ type: 'ADD_INCIDENT', payload: newIncident });
  };

  return (
    <div>
      <header className={styles.headerContainer}>
        <nav className={styles.navLinks}>
          <Link to="/">Home</Link>
          <Link to="/incidents">Incidents</Link>
        </nav>
        <button onClick={toggleTheme} className={styles.submitButton}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </header>
      <main className={styles.mainContent}>
        <Routes>
          <Route
            path="/"
            element={<Welcome user={user} time={dummyTimeValue} />}
          />
          <Route
            path="/incidents"
            element={
              <>
                <AddIncidentForm onAddIncident={addIncident} />
                <IncidentList
                  incidents={incidents}
                  onDelete={handleDeleteIncident}
                />
              </>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default Home;