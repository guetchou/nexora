import React from 'react';
import Layout from '../components/Layout';

export default function CeQueNousFaisons() {
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Ce que nous faisons</h1>
          <p className="section-subtitle">
            Trois axes clairs pour transformer vos activités en systèmes opérationnels
          </p>

          <div className="card" style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>1. Structuration des activités</h2>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Problème</h3>
              <p>
                Activités non structurées, processus flous, absence de traçabilité et 
                de mesure des performances.
              </p>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Action NEXORA</h3>
              <p>
                Analyse de vos processus, identification des points critiques, 
                structuration progressive sans rupture, définition d'indicateurs clés.
              </p>
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Résultat concret</h3>
              <p>
                Processus clairs, traçabilité complète, indicateurs de performance 
                mesurables, base solide pour la digitalisation.
              </p>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>2. Mise en place de systèmes (ERP, outils)</h2>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Problème</h3>
              <p>
                Besoin d'outils adaptés, solutions génériques inadaptées, coûts 
                d'intégration élevés, manque de flexibilité.
              </p>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Action NEXORA</h3>
              <p>
                Déploiement d'ERPNext et d'outils open source adaptés à vos besoins, 
                configuration sur mesure, formation des équipes, migration progressive.
              </p>
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Résultat concret</h3>
              <p>
                Système ERP opérationnel, outils adaptés à vos processus, équipes 
                formées, données centralisées et accessibles.
              </p>
            </div>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>3. Exploitation et accompagnement</h2>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Problème</h3>
              <p>
                Systèmes déployés mais non exploités, manque de maintenance, 
                évolution des besoins non prise en compte, perte de compétences.
              </p>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Action NEXORA</h3>
              <p>
                Accompagnement continu, maintenance préventive, évolution du système, 
                formation continue, support technique réactif.
              </p>
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Résultat concret</h3>
              <p>
                Système pérenne et évolutif, équipes autonomes, amélioration continue, 
                ROI mesurable et durable.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

