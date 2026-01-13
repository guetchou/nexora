import React from 'react';
import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout>
      {/* INTRO */}
      <section className="hero">
        <h1>À propos de NEXORA</h1>
        <p>
          NEXORA est un opérateur de structuration et d'exécution.  
          Nous intervenons là où les activités existent, mais manquent de
          systèmes fiables pour se développer durablement.
        </p>
      </section>

      {/* VISION */}
      <section className="section">
        <h2>Notre vision</h2>
        <p className="section-text">
          Contribuer à l'émergence d'organisations africaines solides,
          autonomes et crédibles, capables de piloter leurs activités,
          sécuriser leurs opérations et dialoguer efficacement avec
          leurs partenaires économiques et institutionnels.
        </p>
      </section>

      {/* MISSION */}
      <section className="section bg-soft">
        <h2>Notre mission</h2>
        <p className="section-text">
          Concevoir, déployer et opérer des systèmes économiques,
          opérationnels et digitaux adaptés aux réalités locales,
          afin de transformer des activités fragmentées ou informelles
          en organisations structurées, traçables et pilotables.
        </p>

        <ul className="mission-list">
          <li>Structurer les activités sans les dénaturer</li>
          <li>Mettre en place des outils réellement exploitables</li>
          <li>Accompagner l'exécution quotidienne</li>
          <li>Renforcer la crédibilité des organisations</li>
        </ul>
      </section>

      {/* POSITIONNEMENT */}
      <section className="section">
        <h2>Notre positionnement</h2>
        <p className="section-text">
          NEXORA n'est ni un éditeur de logiciel, ni un simple intégrateur,
          ni un cabinet de conseil théorique.
        </p>

        <ul className="positioning">
          <li>
            <strong>Opérateur</strong> : nous assurons la mise en œuvre et
            l'exploitation des systèmes.
          </li>
          <li>
            <strong>Indépendant</strong> : nous choisissons les outils les
            plus pertinents, sans dépendance éditeur.
          </li>
          <li>
            <strong>Orienté terrain</strong> : nos solutions tiennent compte
            des contraintes réelles.
          </li>
          <li>
            <strong>Responsable</strong> : nous engageons notre crédibilité
            sur la fiabilité des dispositifs mis en place.
          </li>
        </ul>
      </section>

      {/* PRINCIPES */}
      <section className="section bg-soft">
        <h2>Nos principes d'action</h2>

        <ul className="principles">
          <li>Simplicité avant complexité</li>
          <li>Exécution avant discours</li>
          <li>Progressivité avant rupture</li>
          <li>Autonomie des équipes locales</li>
          <li>Traçabilité et responsabilité</li>
        </ul>
      </section>

      {/* RÔLE */}
      <section className="section">
        <h2>Le rôle de NEXORA</h2>
        <p className="section-text">
          NEXORA agit comme un système d'exploitation pour les organisations :
          nous mettons en place les fondations qui permettent aux activités
          de fonctionner de manière fluide, mesurable et durable, dans des
          environnements complexes.
        </p>
      </section>
    </Layout>
  );
}
