import { TextField, Grid } from "@mui/material";
import { useState, useEffect } from "react";

interface Props {
  onSearch: (filters: any) => void;
}

const PatientSearchForm = ({ onSearch }: Props) => {
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(filters);
    }, 600); 

    return () => clearTimeout(timer);
  }, [filters, onSearch]);

  return (
    <Grid container spacing={2}>
      <Grid item xs={3}>
        <TextField label="First Name" fullWidth
          onChange={(e) => setFilters(f => ({ ...f, firstname: e.target.value }))} />
      </Grid>
      <Grid item xs={3}>
        <TextField label="Last Name" fullWidth
          onChange={(e) => setFilters(f => ({ ...f, lastname: e.target.value }))} />
      </Grid>
      <Grid item xs={3}>
        <TextField label="Email" fullWidth
          onChange={(e) => setFilters(f => ({ ...f, email: e.target.value }))} />
      </Grid>
      <Grid item xs={3}>
        <TextField type="date" fullWidth
          onChange={(e) => setFilters(f => ({ ...f, dob: e.target.value }))} />
      </Grid>
    </Grid>
  );
};

export default PatientSearchForm;
