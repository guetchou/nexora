import React from 'react';
import Layout from '../components/Layout';

export default function Methodologie() {
  const etapes = [
    {
      numero: 1,
      titre: 'Diagnostic',
      description: 'Analyse approfondie de vos activités, processus, besoins et contraintes. Identification des points critiques et des opportunités d\'amélioration.'
    },
    {
      numero: 2,
      titre: 'Structuration',
      description: 'Définition des processus optimisés, structuration des données, identification des indicateurs clés de performance. Préparation du terrain pour la digitalisation.'
    },
    {
      numero: 3,
      titre: 'Déploiement',
      description: 'Mise en place progressive des outils, configuration sur mesure, migration des données, formation des équipes. Approche sans rupture brutale.'
    },
    {
      numero: 4,
      titre: 'Exploitation',
      description: 'Accompagnement dans l\'utilisation quotidienne, optimisation continue, résolution des problèmes, évolution selon les besoins.'
    },
    {
      numero: 5,
      titre: 'Amélioration continue',
      description: 'Analyse des performances, identification des axes d\'amélioration, évolution du système, adaptation aux changements organisationnels.'
    }
  ];

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Méthodologie NEXORA</h1>
          <p className="section-subtitle">
            Une approche progressive, réaliste et sans rupture brutale
          </p>

          {etapes.map((etape) => (
            <div key={etape.numero} className="card" style={{ marginBottom: '2rem', position: 'relative', paddingLeft: '4rem' }}>
              <div style={{
                position: 'absolute',
                left: '1rem',
                top: '2rem',
                width: '3rem',
                height: '3rem',
                borderRadius: '50%',
                backgroundColor: '#667eea',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                {etape.numero}
              </div>
              <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>{etape.titre}</h2>
              <p>{etape.description}</p>
            </div>
          ))}

          <div className="card" style={{ marginTop: '3rem', backgroundColor: '#f5f5f5' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Notre engagement</h2>
            <p>
              Chaque étape est menée avec rigueur et transparence. Nous privilégions 
              une approche progressive qui respecte vos contraintes opérationnelles 
              et garantit l'adoption par vos équipes. Pas de révolution brutale, mais 
              une transformation durable et maîtrisée.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

