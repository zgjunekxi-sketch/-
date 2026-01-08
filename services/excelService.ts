
import * as XLSX from "xlsx";
import { ExtractedData } from "../types";

export const downloadAsExcel = (data: ExtractedData, fileName: string = "extracted_data.xlsx") => {
  const worksheet = XLSX.utils.json_to_sheet(data.rows, { header: data.headers });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Extracted Data");
  
  // Write and trigger download
  XLSX.writeFile(workbook, fileName);
};
