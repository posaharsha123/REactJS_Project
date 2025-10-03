import React, { useState, useReducer } from 'react';
import styles from './Home.module.css';
import IncidentList from './IncidentList.jsx';
import Welcome from './Welcome.jsx';
import data from './incidents.json';
import AddIncidentForm from './AddIncidentForm.jsx';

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
  const user = {
    prefix: 'Harsha',
    lastName: 'Vardhan',
  };

  const dummyTimeValue = '5 hours';

  const [activeView, setActiveView] = useState('welcome');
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
          <a href="#" onClick={() => setActiveView('welcome')}>
            Home
          </a>
          <a href="#" onClick={() => setActiveView('incidents')}>
            Incidents
          </a>
        </nav>
      </header>
      <main className={styles.mainContent}>
        {activeView === 'incidents' ? (
          <>
            <Welcome user={user} time={dummyTimeValue} />
            <AddIncidentForm onAddIncident={addIncident} />
            <IncidentList
              incidents={incidents.slice(0, 5)}
              onDelete={handleDeleteIncident}
            />
          </>
        ) : (
          <Welcome user={user} time={dummyTimeValue} />
        )}
      </main>
    </div>
  );
}

export default Home;