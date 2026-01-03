export interface PatientAddress {
    cellPhone?: string;
  }
  
  export interface Patient {
    id: number;
    firstname: string;
    lastname: string;
    gender: string;
    dateOfBirth: string;
    primaryEmail: string;
    addresses?: PatientAddress[];
  }
  
  export interface PatientSearchFilters {
    firstname?: string;
    lastname?: string;
    email?: string;
    dob?: string;
  }
  