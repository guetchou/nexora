import React from 'react';
import Layout from '../components/Layout';

export default function Technologies() {
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Technologies</h1>
          <p className="section-subtitle">
            La technologie est un moyen, pas une finalité
          </p>

          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>ERPNext / Frappe</h2>
            <p>
              ERPNext est une solution ERP open source complète et flexible, basée sur 
              le framework Frappe. Elle offre tous les modules nécessaires (comptabilité, 
              vente, achat, stock, production, RH) avec une grande capacité de 
              personnalisation.
            </p>
            <p style={{ marginTop: '1rem' }}>
              <strong>Avantages :</strong> Open source, évolutif, adaptatif, communauté 
              active, pas de licence propriétaire.
            </p>
          </div>

          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Outils open source</h2>
            <p>
              Nous privilégions les solutions open source pour garantir l'indépendance 
              technologique, la transparence, la sécurité et la maîtrise des coûts. 
              Ces outils sont éprouvés, maintenus par des communautés actives et 
              adaptables à vos besoins spécifiques.
            </p>
          </div>

          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Hébergement maîtrisé</h2>
            <p>
              Nous proposons des solutions d'hébergement adaptées à vos besoins : 
              cloud, serveurs dédiés, ou hébergement local. La souveraineté de vos 
              données est une priorité, avec des options d'hébergement en Afrique 
              lorsque possible.
            </p>
          </div>

          <div className="card" style={{ marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Sécurité & souveraineté des données</h2>
            <p>
              Protection des données sensibles, conformité réglementaire, sauvegardes 
              régulières, contrôle d'accès, audit de sécurité. Vos données restent 
              sous votre contrôle, avec une transparence totale sur leur localisation 
              et leur utilisation.
            </p>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Interopérabilité</h2>
            <p>
              Nos solutions s'intègrent facilement avec vos outils existants grâce à 
              des APIs standardisées. Import/export de données, synchronisation avec 
              d'autres systèmes, intégration avec des services tiers (paiement, 
              transport, etc.).
            </p>
          </div>

          <div className="card" style={{ marginTop: '3rem', backgroundColor: '#f5f5f5', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Notre philosophie</h2>
            <p style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>
              "La technologie est un moyen, pas une finalité. Nous choisissons les 
              outils qui servent vos objectifs business, pas l'inverse."
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

