import { jsPDF } from 'jspdf';
import { CertificateData } from '../types';

/**
 * Generates an official, high-resolution PDF certificate for E-taalim
 */
export function generateCertificatePDF(data: CertificateData): jsPDF {
  // A4 Landscape format: 297mm x 210mm
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 297;
  const pageHeight = 210;

  // Background subtle cream/ivory tint
  doc.setFillColor(253, 252, 248);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Outer primary border (Deep Indigo/Navy)
  doc.setDrawColor(30, 27, 75); // brand-950
  doc.setLineWidth(3.5);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Inner decorative border (Warm Gold / Amber)
  doc.setDrawColor(217, 119, 6); // amber-600
  doc.setLineWidth(1);
  doc.rect(14, 14, pageWidth - 28, pageHeight - 28);

  // Corner decorative flourishes
  const corners = [
    { x: 14, y: 14 },
    { x: pageWidth - 14, y: 14 },
    { x: 14, y: pageHeight - 14 },
    { x: pageWidth - 14, y: pageHeight - 14 },
  ];
  doc.setDrawColor(217, 119, 6);
  doc.setFillColor(245, 158, 11);
  corners.forEach(c => {
    doc.circle(c.x, c.y, 2, 'FD');
  });

  // Top Badge / Institution Name
  doc.setTextColor(79, 70, 229); // Indigo 600
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('E - T A A L I M', pageWidth / 2, 32, { align: 'center' });

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text('PLATEFORME NATIONALE D’APPRENTISSAGE EN LIGNE ET DE CERTIFICATION', pageWidth / 2, 38, { align: 'center' });

  // Main Title
  doc.setFont('times', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text('CERTIFICAT D’ACCOMPLISSEMENT', pageWidth / 2, 54, { align: 'center' });

  // Subtitle
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(100, 116, 139);
  doc.text('Ce document officiel certifie avec distinction que', pageWidth / 2, 65, { align: 'center' });

  // Recipient Name
  doc.setFont('times', 'bolditalic');
  doc.setFontSize(28);
  doc.setTextColor(67, 56, 202); // indigo-700
  doc.text(data.learnerName, pageWidth / 2, 80, { align: 'center' });

  // Underline decorative line under name
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.8);
  doc.line(pageWidth / 2 - 50, 83, pageWidth / 2 + 50, 83);

  // Description text
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(51, 65, 85);
  doc.text('a complété avec succès l’ensemble des modules théoriques, travaux pratiques', pageWidth / 2, 94, { align: 'center' });
  doc.text('ainsi que les évaluations continues du programme de formation :', pageWidth / 2, 100, { align: 'center' });

  // Course Title Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text(data.courseTitle, pageWidth / 2, 115, { align: 'center' });

  // Training Details
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Volume horaire : ${data.hoursCompleted} heures  •  Score final d’évaluation : ${data.gradePercentage}%  •  Mention : Très Honorable`,
    pageWidth / 2,
    124,
    { align: 'center' }
  );

  // Decorative Seal (Center lower)
  const sealX = pageWidth / 2;
  const sealY = 152;
  doc.setFillColor(254, 243, 199); // amber-100
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(1.5);
  doc.circle(sealX, sealY, 15, 'FD');
  doc.circle(sealX, sealY, 13, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(180, 83, 9); // amber-700
  doc.text('E-TAALIM', sealX, sealY - 4, { align: 'center' });
  doc.setFontSize(6.5);
  doc.text('SCEAU OFFICIEL', sealX, sealY, { align: 'center' });
  doc.text('DE QUALITÉ', sealX, sealY + 4, { align: 'center' });
  doc.setFontSize(5.5);
  doc.text('★ ★ ★', sealX, sealY + 8, { align: 'center' });

  // Left Signature Block: Formateur
  const sigLeftX = 45;
  const sigY = 165;
  doc.setFont('times', 'italic');
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59);
  doc.text(data.instructorName, sigLeftX, sigY, { align: 'center' });
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.5);
  doc.line(sigLeftX - 25, sigY + 2, sigLeftX + 25, sigY + 2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Signature du Formateur Référent', sigLeftX, sigY + 7, { align: 'center' });

  // Right Signature Block: Direction E-taalim
  const sigRightX = pageWidth - 45;
  doc.setFont('times', 'italic');
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59);
  doc.text('Pr. Directeur Académique', sigRightX, sigY, { align: 'center' });
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.5);
  doc.line(sigRightX - 25, sigY + 2, sigRightX + 25, sigY + 2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Commission Pédagogique E-taalim', sigRightX, sigY + 7, { align: 'center' });

  // Bottom verification & date footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(`Délivré le : ${data.issueDate}`, 20, pageHeight - 16);
  doc.text(`Identifiant Unique de Vérification : ${data.verificationCode}`, pageWidth / 2, pageHeight - 16, { align: 'center' });
  doc.text('Vérifiable en ligne sur : https://e-taalim.ma/verify', pageWidth - 20, pageHeight - 16, { align: 'right' });

  return doc;
}

export function downloadCertificatePDF(data: CertificateData): void {
  const doc = generateCertificatePDF(data);
  const safeFilename = `Certificat_E-taalim_${data.learnerName.replace(/\s+/g, '_')}_${data.certificateId.slice(-6)}.pdf`;
  doc.save(safeFilename);
}
