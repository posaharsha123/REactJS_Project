import styles from './Incident.module.css'; 
import Button from '@mui/material/Button'; 
import DeleteIcon from '@mui/icons-material/Delete';

function Incident({ incident, onDelete }) {
  return (
    <div className={styles.incidentCard}> 
      <h3>{incident.title}</h3> 
      <p><strong>ID:</strong> {incident.incident_id}</p> 
      <p><strong>Status:</strong> {incident.status}</p> 
      <p><strong>Priority:</strong> {incident.priority}</p>
      <Button 
        variant="contained" 
        color="error"
        startIcon={<DeleteIcon />}
        onClick={() => onDelete(incident.incident_id)}
      >
        Delete
      </Button>
    </div>
  );
}

export default Incident;