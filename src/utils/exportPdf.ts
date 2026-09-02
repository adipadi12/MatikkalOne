import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatDate } from './formatters';

interface ExportPdfOptions {
  title: string;
  subtitle?: string;
  filename?: string;
  headers: string[];
  data: (string | number)[][];
  summary?: { label: string; value: string }[];
}

export const exportToPdf = ({
  title,
  subtitle,
  filename = 'Matikkal-Report.pdf',
  headers,
  data,
  summary
}: ExportPdfOptions) => {
  const doc = new jsPDF();

  // Matikkal Brand Colors
  const primaryColor: [number, number, number] = [15, 81, 50]; // #0F5132
  const goldColor: [number, number, number] = [212, 175, 55]; // #D4AF37

  // Top Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 28, 'F');

  // Title Text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('MATIKKAL AYURVEDA - MATIKKAL ONE', 14, 13);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(243, 198, 35);
  doc.text('Enterprise Sales Force Automation & Healthcare Management System', 14, 21);

  // Sub-header details
  doc.setTextColor(51, 65, 85);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(title, 14, 38);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  if (subtitle) {
    doc.text(subtitle, 14, 44);
  }
  doc.text(`Generated On: ${formatDate(new Date().toISOString())}`, 140, 38);
  doc.text(`Status: Official Report`, 140, 44);

  // Summary Cards (if provided)
  let startY = subtitle ? 50 : 46;
  if (summary && summary.length > 0) {
    const cardWidth = (182 - (summary.length - 1) * 4) / summary.length;
    summary.forEach((item, index) => {
      const x = 14 + index * (cardWidth + 4);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(x, startY, cardWidth, 14, 2, 2, 'FD');

      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(item.label.toUpperCase(), x + 3, startY + 5);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...primaryColor);
      doc.text(item.value, x + 3, startY + 11);
    });
    startY += 18;
  }

  // AutoTable Data
  autoTable(doc, {
    startY: startY + 2,
    head: [headers],
    body: data,
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
      halign: 'left'
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [30, 41, 59]
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    },
    styles: {
      cellPadding: 3,
      overflow: 'linebreak'
    },
    margin: { left: 14, right: 14 }
  });

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      'Matikkal Ayurveda Pvt Ltd • Confidential Internal Document • www.matikkalayurveda.com',
      14,
      290
    );
    doc.text(`Page ${i} of ${pageCount}`, 180, 290);
  }

  // Save PDF
  doc.save(filename);
};
