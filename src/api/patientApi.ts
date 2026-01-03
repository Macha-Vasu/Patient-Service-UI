import axios from "axios";
import { Patient, PatientSearchFilters } from "../types/patient"; 

const API_BASE_URL = "http://localhost:9000/api/patients";

export const searchPatients = async (
  filters: PatientSearchFilters
): Promise<Patient[]> => {
  const response = await axios.get(`${API_BASE_URL}/search`, {
    params: filters,
    headers: {
      Authorization: "Bearer YOUR_JWT_TOKEN",
      "X-Access-Reason": "TREATMENT"
    }
  });

  console.log("response", response.data);

  return response.data.content ?? response.data;
};
