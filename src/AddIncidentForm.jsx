import React, { useState } from 'react';
import styles from './AddIncidentForm.module.css';

function AddIncidentForm({ onAddIncident }) {
  const initialFormState = {
    title: '',
    status: 'Open',
    priority: 'Medium',
    incident_id: `INC-${Date.now()}`
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;
    onAddIncident(formData);
    setFormData({
      ...initialFormState,
      incident_id: `INC-${Date.now()}`
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.incidentForm}>
      <h3>Add New Incident</h3>
      <input
        type="text"
        name="title"
        placeholder="Incident Title"
        value={formData.title}
        onChange={handleChange}
        className={styles.formInput}
      />
      <select 
        name="priority" 
        value={formData.priority} 
        onChange={handleChange}
        className={styles.formInput}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
        <option value="Critical">Critical</option>
      </select>
      <button type="submit" className={styles.submitButton}>Add Incident</button>
    </form>
  );
}

export default AddIncidentForm;