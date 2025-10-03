import React from 'react';
import Incident from './Incident';     
import styles from './Incident.module.css';

function IncidentList({ incidents, onDelete }) {
  return (
    <div>
      <h1>Service Incidents</h1>
      <div className={styles.incidentListContainer}>
        {incidents.map(incidentItem => (
          <Incident 
            key={incidentItem.incident_id} 
            incident={incidentItem}
            onDelete={onDelete} 
          />
        ))}
      </div>
    </div>
  );
}

export default IncidentList;