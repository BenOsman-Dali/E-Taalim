import React from 'react';
import { useLMS } from '../../context/LMSContext';
import { CertificateData } from '../../types';
import { downloadCertificatePDF } from '../../utils/pdfGenerator';
import {
  X,
  Download,
  Printer,
  ShieldCheck,
  Award,
  Sparkles,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

export const CertificateModal: React.FC = () => {
  const { viewingCertificate, setViewingCertificate } = useLMS();

  if (!viewingCertificate) return null;

  const cert = viewingCertificate;

  const handleDownload = () => {
    downloadCertificatePDF(cert);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Control Bar */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm tracking-wide">
              Certificat Officiel d’Accomplissement • E-taalim
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition text-xs flex items-center space-x-1.5"
              title="Imprimer le certificat"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimer</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-amber-950/40 transition"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger le PDF</span>
            </button>

            <button
              onClick={() => setViewingCertificate(null)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Visual Canvas / Display */}
        <div className="p-4 sm:p-8 bg-slate-100 flex justify-center">
          <div
            id="certificate-print-area"
            className="w-full max-w-3xl bg-[#fdfcf8] border-[6px] border-[#1e1b4b] p-6 sm:p-10 rounded-2xl relative shadow-xl overflow-hidden font-sans"
            style={{
              backgroundImage: 'radial-gradient(#e0e7ff 0.75px, transparent 0.75px)',
              backgroundSize: '16px 16px'
            }}
          >
            {/* Inner Gold Frame */}
            <div className="border border-amber-600/60 p-6 sm:p-8 relative">
              {/* Corner decorative circles */}
              <div className="absolute -top-2 -left-2 w-3.5 h-3.5 rounded-full bg-amber-500 border border-amber-700"></div>
              <div className="absolute -top-2 -right-2 w-3.5 h-3.5 rounded-full bg-amber-500 border border-amber-700"></div>
              <div className="absolute -bottom-2 -left-2 w-3.5 h-3.5 rounded-full bg-amber-500 border border-amber-700"></div>
              <div className="absolute -bottom-2 -right-2 w-3.5 h-3.5 rounded-full bg-amber-500 border border-amber-700"></div>

              {/* Institution Header */}
              <div className="text-center mb-6">
                <div className="text-indigo-700 font-extrabold tracking-widest text-lg sm:text-2xl uppercase">
                  E - T A A L I M
                </div>
                <div className="text-[10px] sm:text-xs text-slate-500 tracking-wider uppercase mt-0.5">
                  Plateforme Nationale d’Apprentissage en Ligne & de Certification
                </div>
              </div>

              {/* Certificate Main Title */}
              <div className="text-center mb-6">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight">
                  CERTIFICAT D’ACCOMPLISSEMENT
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 italic mt-1">
                  Ce document officiel certifie avec distinction que
                </p>
              </div>

              {/* Recipient Name */}
              <div className="text-center mb-6">
                <div className="text-2xl sm:text-4xl font-serif italic font-bold text-indigo-700">
                  {cert.learnerName}
                </div>
                <div className="w-48 sm:w-64 h-0.5 bg-amber-500 mx-auto mt-2"></div>
              </div>

              {/* Description & Course Name */}
              <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  a complété avec succès l’ensemble des modules pédagogiques, travaux pratiques et évaluations continues du programme :
                </p>
                <div className="text-base sm:text-xl font-bold text-slate-900 bg-amber-50/50 py-2 px-4 rounded-xl border border-amber-100 inline-block">
                  {cert.courseTitle}
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  Volume horaire : <strong>{cert.hoursCompleted} heures</strong> • Score d'évaluation : <strong>{cert.gradePercentage}%</strong> • Mention : <strong>Très Honorable</strong>
                </p>
              </div>

              {/* Seal & Signatures Row */}
              <div className="grid grid-cols-3 items-end pt-4 border-t border-slate-200">
                {/* Left signature */}
                <div className="text-center">
                  <div className="font-serif italic text-sm text-slate-800 font-semibold mb-1">
                    {cert.instructorName}
                  </div>
                  <div className="w-28 sm:w-36 h-px bg-slate-300 mx-auto mb-1"></div>
                  <div className="text-[10px] text-slate-500">Formateur Référent</div>
                </div>

                {/* Center Official Gold Seal */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-300 p-1 shadow-md border-2 border-amber-600 flex items-center justify-center text-center">
                    <div className="w-full h-full rounded-full border border-amber-700/60 flex flex-col items-center justify-center text-amber-950 text-[8px] font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-amber-800 mb-0.5" />
                      <span>E-TAALIM</span>
                      <span className="text-[7px]">SCEAU OFFICIEL</span>
                    </div>
                  </div>
                </div>

                {/* Right signature */}
                <div className="text-center">
                  <div className="font-serif italic text-sm text-slate-800 font-semibold mb-1">
                    Direction Académique
                  </div>
                  <div className="w-28 sm:w-36 h-px bg-slate-300 mx-auto mb-1"></div>
                  <div className="text-[10px] text-slate-500">Commission E-taalim</div>
                </div>
              </div>

              {/* Verification Footer */}
              <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 gap-2">
                <span>Délivré le : <strong>{cert.issueDate}</strong></span>
                <span>ID Vérification : <strong className="font-mono text-indigo-700">{cert.verificationCode}</strong></span>
                <span className="flex items-center space-x-1 text-emerald-600 font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Certificat Valide & Authentifié</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Format vectoriel prêt pour l'impression ou l'intégration LinkedIn / CV.</span>
          </div>

          <button
            onClick={handleDownload}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow transition flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger le Fichier PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
