import React from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';

export default function Solutions() {
  return (
    <Layout>
      {/* HERO */}
      <section className="hero">
        <h1>Des solutions numériques adaptées à chaque réalité métier</h1>
        <p>
          NEXORA conçoit, déploie et maintient des solutions digitales basées sur Frappe & ERPNext,
          adaptées aux entreprises, artisans, institutions et porteurs de projets en Afrique.
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="section">
        <h2>Une même plateforme, plusieurs usages</h2>
        <p className="section-text">
          Chez NEXORA, nous partons d'un principe simple : les outils numériques doivent s'adapter
          aux utilisateurs, pas l'inverse. Grâce à l'écosystème Frappe / ERPNext, nous construisons
          des solutions modulaires, évolutives et accessibles, utilisables aussi bien par une petite
          structure que par une institution.
        </p>
      </section>

      {/* PME & ENTREPRISES */}
      <section className="section bg-soft">
        <h2>PME & Entreprises</h2>
        
        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Problématique courante</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Gestion manuelle ou sur Excel</li>
            <li>Manque de visibilité financière</li>
            <li>Difficulté à structurer les équipes et les processus</li>
          </ul>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Solution NEXORA</h3>
          <p>Un ERP centralisé pour piloter l'entreprise en temps réel.</p>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Modules clés</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Comptabilité & finances</li>
            <li>Ventes, achats, facturation</li>
            <li>Gestion des stocks</li>
            <li>RH & paie</li>
            <li>CRM & service client</li>
            <li>Tableaux de bord décisionnels</li>
          </ul>
        </div>

        <div className="pillar">
          <h3>Bénéfices</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Données centralisées</li>
            <li>Réduction des erreurs</li>
            <li>Meilleure prise de décision</li>
            <li>Conformité et traçabilité</li>
          </ul>
        </div>
      </section>

      {/* ARTISANS & COMMERÇANTS */}
      <section className="section">
        <h2>Artisans & Commerçants</h2>
        
        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Problématique courante</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Suivi des clients informel</li>
            <li>Difficulté à gérer stocks et paiements</li>
            <li>Peu ou pas de digitalisation</li>
          </ul>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Solution NEXORA</h3>
          <p>Des outils simples, accessibles, même sans expertise informatique.</p>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Fonctionnalités</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Facturation simple</li>
            <li>Suivi clients</li>
            <li>Gestion de commandes</li>
            <li>Stock de base</li>
            <li>Accès mobile / tablette</li>
          </ul>
        </div>

        <div className="pillar">
          <h3>Bénéfices</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Gain de temps</li>
            <li>Image professionnelle</li>
            <li>Meilleure gestion quotidienne</li>
            <li>Solution abordable et évolutive</li>
          </ul>
        </div>
      </section>

      {/* INSTITUTIONS & ONG */}
      <section className="section bg-soft">
        <h2>Institutions & ONG</h2>
        
        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Problématique courante</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Multiplicité de projets</li>
            <li>Exigence de reporting</li>
            <li>Gestion des ressources et des subventions</li>
          </ul>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Solution NEXORA</h3>
          <p>Des systèmes robustes, transparents et auditables.</p>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Fonctionnalités</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Gestion de projets et programmes</li>
            <li>Suivi budgétaire</li>
            <li>Gestion RH</li>
            <li>Reporting & indicateurs</li>
            <li>Gestion documentaire</li>
          </ul>
        </div>

        <div className="pillar">
          <h3>Bénéfices</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Transparence</li>
            <li>Traçabilité des fonds</li>
            <li>Pilotage par indicateurs</li>
            <li>Conformité aux bailleurs</li>
          </ul>
        </div>
      </section>

      {/* STARTUPS & PROJETS NUMÉRIQUES */}
      <section className="section">
        <h2>Startups & Projets numériques</h2>
        
        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Problématique courante</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Besoin de MVP rapide</li>
            <li>Budget limité</li>
            <li>Évolutivité incertaine</li>
          </ul>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Solution NEXORA</h3>
          <p>Une base technologique solide pour lancer et scaler rapidement.</p>
        </div>

        <div className="pillar" style={{ marginBottom: '24px' }}>
          <h3>Services</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Développement SaaS avec Frappe</li>
            <li>API & intégrations</li>
            <li>Backoffice personnalisé</li>
            <li>Automatisation des processus</li>
            <li>Hébergement & DevOps</li>
          </ul>
        </div>

        <div className="pillar">
          <h3>Bénéfices</h3>
          <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
            <li>Time-to-market réduit</li>
            <li>Coûts maîtrisés</li>
            <li>Scalabilité native</li>
            <li>Support technique local</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Vous ne savez pas quelle solution est adaptée à votre besoin ?</h2>
        <p>
          Demandez un diagnostic gratuit ou contactez-nous pour échanger sur votre contexte spécifique.
        </p>
        <Link href="/contact">Nous contacter</Link>
      </section>
    </Layout>
  );
}
