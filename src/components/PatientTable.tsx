import {
    Table, TableHead, TableRow, TableCell,
    TableBody, TableSortLabel, TablePagination
  } from "@mui/material";
  import { Patient } from "../types/patient";
  
  interface Props {
    patients: Patient[];
    page: number;
    rowsPerPage: number;
    total: number;
    onPageChange: (page: number) => void;
    onSort: (field: string) => void;
  }
  
  const PatientTable = ({
    patients, page, rowsPerPage, total, onPageChange, onSort
  }: Props) => {
  
    return (
      <>
        <Table>
          <TableHead>
            <TableRow>
              {["Name", "DOB", "Gender", "Phone", "Email"].map((col) => (
                <TableCell key={col}>
                  <TableSortLabel onClick={() => onSort(col.toLowerCase())}>
                    {col}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
  
          <TableBody>
            {patients.map(p => (
              <TableRow key={p.id}>
                <TableCell>{p.firstname} {p.lastname}</TableCell>
                <TableCell>{p.dateOfBirth}</TableCell>
                <TableCell>{p.gender}</TableCell>
                <TableCell>{p.addresses?.[0]?.cellPhone ?? "-"}</TableCell>
                <TableCell>{p.primaryEmail}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
  
        <TablePagination
          component="div"
          count={total}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(_, newPage) => onPageChange(newPage)}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </>
    );
  };
  
  export default PatientTable;
  