import { useState, useCallback } from "react";
import PatientSearchForm from "./patientSearchForm";
import PatientTable from "./PatientTable";
import axiosInstance from "../api/axiosInstance";
import { PatientSearchFilters } from "../types/patient";
import { Alert, CircularProgress, Box } from "@mui/material";

const PatientPage = () => {
  const [patients, setPatients] = useState([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [sortBy, setSortBy] = useState("lastname");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPatients = useCallback(async (filters: PatientSearchFilters) => {
    // Filter out empty string values and undefined values
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value !== '' && value !== undefined && value !== null)
    );
    
    setLoading(true);
    setError(null);
    
    try {
      const res = await axiosInstance.get("/patients/search", {
        params: { ...cleanFilters, page, size: 10, sortBy }
      });
      console.log("patients", res.data);
      setPatients(res.data.content || []);
      setTotal(res.data.totalElements || 0);
    } catch (err: any) {
      console.error("Error fetching patients:", err);
      if (err.code === 'ERR_NETWORK' || err.message === 'Network Error') {
        setError("Cannot connect to the server. Please ensure the backend server is running on http://localhost:9000");
      } else if (err.response) {
        setError(`Server error: ${err.response.status} - ${err.response.data?.message || err.response.statusText}`);
      } else {
        setError(`Error: ${err.message || 'Unknown error occurred'}`);
      }
      setPatients([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [page, sortBy]);

  return (
    <>
      <PatientSearchForm onSearch={fetchPatients} />
      {error && (
        <Alert severity="error" sx={{ mt: 2, mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      {loading && (
        <Box display="flex" justifyContent="center" p={3}>
          <CircularProgress />
        </Box>
      )}
      <PatientTable
        patients={patients}
        page={page}
        rowsPerPage={10}
        total={total}
        onPageChange={setPage}
        onSort={setSortBy}
      />
    </>
  );
};

export default PatientPage;
