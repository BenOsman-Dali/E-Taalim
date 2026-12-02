# E-taalim (إِ-تَعْلِيم) - Plateforme d'Apprentissage en Ligne & LMS Scalable

**E-taalim** est un système de gestion de l’apprentissage (Learning Management System - LMS) moderne, scalable et multi-dispositifs, développé avec **React.js**, **TypeScript**, **Tailwind CSS** et **jsPDF**.

---

## 🚀 Fonctionnalités Implémentées

### 1. 📚 Création et Diffusion de Cours
- **Organisation en Modules & Leçons** : Hiérarchie pédagogique structurée avec ordre des cours, durées estimées et fiches synthétiques.
- **Support Multi-Formats** :
  - Lecteur Vidéo interactif (intégrations directes YouTube / MP4).
  - Supports Documentaires & fiches de cours en Markdown / texte structuré.
  - Espace de téléchargement des ressources complémentaires (fichiers attachés, slides, archives).
- **Studio de Conception Formateur** : Interface complète pour ajouter/éditer des modules, des leçons vidéos, des documents et configurer des évaluations.

### 2. 📝 Quiz et Évaluations Automatiques
- **Questionnaires QCM interactifs** avec barème de points et seuil de réussite personnalisable (ex: 70%).
- **Scoring Instantané** : Calcul automatique de la note dès validation.
- **Feedback & Explications Pédagogiques** : Affichage des bonnes réponses et justification détaillée pour chaque question.
- **Système de Re-tentative** : Possibilité de repasser le quiz pour améliorer son score.

### 3. 📊 Suivi de Progression & Dashboards
- **Espace Apprenant** :
  - Barres de progression dynamiques (% d'avancement par cours).
  - Suivi des leçons terminées et des quiz réussis.
  - Statistiques clés : nombre de cours suivis, taux de complétion, moyenne aux évaluations.
- **Espace Formateur** :
  - Métriques d'audience : total d'inscrits, taux d'engagement, note de satisfaction.
  - Tableau de gestion des formations avec accès direct au Studio de cours.

### 4. 🎓 Certificats de Fin de Formation Personnalisés (PDF)
- **Déblocage Automatique** : Accessible dès validation à 100% des modules et réussite des évaluations requises.
- **Génération PDF Vectorielle Haute Définition** avec `jsPDF` :
  - Nom personnalisé de l'apprenant.
  - Intitulé officiel de la formation et volume horaire.
  - Score d'évaluation et mention académique.
  - Sceau officiel E-taalim avec bordures ornementales.
  - Identifiant unique de vérification (Code d'authenticité) et date de délivrance.
  - Téléchargement direct en un clic du fichier `.pdf`.

### 5. 🔄 Commutation Facile des Rôles
- Sélecteur rapide en haut à droite de la barre de navigation pour basculer instantanément entre la vue **Apprenant** et la vue **Formateur**.

---

## 🛠️ Stack Technique

- **Frontend** : React 18, TypeScript, Vite
- **Styling** : Tailwind CSS, Lucide Icons, Google Fonts (Plus Jakarta Sans)
- **Génération PDF** : jsPDF (moteur vectoriel A4 paysage officiel)
- **Animations** : Canvas Confetti pour les célébrations d'obtention de certificat
- **Persistance** : LocalStorage & State Context réactif

---

## 💻 Lancement du Projet

Pour démarrer le serveur de développement local :

```bash
npm run dev
```

Puis ouvrez l'adresse indiquée (ex: `http://localhost:5173`) dans votre navigateur.

Pour générer le build de production :

```bash
npm run build
```
