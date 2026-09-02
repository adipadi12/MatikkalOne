import * as XLSX from 'xlsx';

interface ExportExcelOptions {
  filename?: string;
  sheetName?: string;
  data: Record<string, any>[];
}

export const exportToExcel = ({
  filename = 'Matikkal-Data-Export.xlsx',
  sheetName = 'Sheet1',
  data
}: ExportExcelOptions) => {
  // Convert JSON to Worksheet
  const worksheet = XLSX.utils.json_to_sheet(data);

  // Auto-fit column widths
  const colWidths = Object.keys(data[0] || {}).map((key) => {
    const maxLen = Math.max(
      key.length,
      ...data.map((row) => (row[key] !== undefined && row[key] !== null ? String(row[key]).length : 0))
    );
    return { wch: Math.min(Math.max(maxLen + 2, 10), 40) };
  });

  worksheet['!cols'] = colWidths;

  // Create Workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

  // Write and download
  XLSX.writeFile(workbook, filename);
};
