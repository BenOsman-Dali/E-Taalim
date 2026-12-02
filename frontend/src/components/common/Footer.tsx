import React from 'react';
import { GraduationCap, ShieldCheck, Laptop, Award, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                E-<span className="text-indigo-400">taalim</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Plateforme moderne de gestion de l’apprentissage (LMS) scalable. Conçue pour offrir aux formateurs des outils avancés de création de contenus pédagogiques et aux apprenants une expérience d’apprentissage interactive, rythmée par des quiz automatisés et certifiée par des diplômes personnalisés.
            </p>
            <div className="flex items-center space-x-4 mt-4 text-xs text-slate-300">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Certificats Vérifiables</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Laptop className="w-4 h-4 text-indigo-400" />
                <span>Multi-dispositifs</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Scoring Instantané</span>
              </span>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">
              Fonctionnalités Clés
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-white transition">Diffusion Vidéos & Supports PDF</li>
              <li className="hover:text-white transition">Générateur de Quiz & Évaluations</li>
              <li className="hover:text-white transition">Tableau de Bord & Analytics</li>
              <li className="hover:text-white transition">Génération de Certificats PDF</li>
              <li className="hover:text-white transition">Studio de Conception Formateur</li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-xs tracking-wider uppercase">
              Technologies & Standards
            </h4>
            <ul className="space-y-2 text-xs">
              <li>React 18 & TypeScript</li>
              <li>Tailwind CSS & Lucide Icons</li>
              <li>jsPDF Moteur Vectoriel</li>
              <li>LocalStorage & IndexedDB Sync</li>
              <li>Responsive Desktop & Mobile</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <p>© 2026 E-taalim LMS. Tous droits réservés.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Développé avec passion pour l’excellence pédagogique</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
};
