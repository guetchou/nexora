import React from 'react';
import Layout from '../components/Layout';

export default function Secteurs() {
  const secteurs = [
    {
      titre: 'Commerce & Distribution',
      description: 'Gestion de points de vente, chaînes de distribution, e-commerce, gestion des stocks multi-sites, suivi des ventes et marges.'
    },
    {
      titre: 'Services',
      description: 'Gestion de prestations, suivi de projets, facturation récurrente, gestion de la relation client, optimisation des ressources.'
    },
    {
      titre: 'Transport & Logistique',
      description: 'Gestion de flotte, suivi des livraisons, optimisation des trajets, maintenance préventive, facturation transport.'
    },
    {
      titre: 'Agriculture & Coopératives',
      description: 'Gestion des récoltes, suivi des membres, traçabilité des produits, gestion des stocks agricoles, reporting coopératif.'
    },
    {
      titre: 'Projets publics',
      description: 'Gestion de projets d\'infrastructure, suivi des budgets, reporting aux autorités, gestion des sous-traitants, traçabilité complète.'
    }
  ];

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Secteurs d'activité</h1>
          <p className="section-subtitle">
            Des solutions adaptées à différents secteurs d'activité
          </p>

          <div className="grid">
            {secteurs.map((secteur, index) => (
              <div key={index} className="card">
                <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>{secteur.titre}</h2>
                <p>{secteur.description}</p>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: '3rem', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Votre secteur n'est pas listé ?</h2>
            <p>
              NEXORA adapte ses solutions à tous les secteurs d'activité. 
              Contactez-nous pour discuter de vos besoins spécifiques.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

