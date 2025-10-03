import styles from './Incident.module.css'; 

function Incident({ incident, onDelete }) {
  return (
    <div className={styles.incidentCard}> 
      <h3>{incident.title}</h3> 
      <p><strong>ID:</strong> {incident.incident_id}</p> 
      <p><strong>Status:</strong> {incident.status}</p> 
      <p><strong>Priority:</strong> {incident.priority}</p>
      <button onClick={() => onDelete(incident.incident_id)}>
        Delete
      </button>
    </div>
  );
}

export default Incident;