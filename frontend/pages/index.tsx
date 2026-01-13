import React, { useEffect, useRef } from 'react';
import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home() {
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      revealRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <Layout>
      {/* HERO avec effet moderne */}
      <section className="hero">
        <div className="hero-content">
          <h1>Opérateur de structuration et d'exécution</h1>
          <p>
            NEXORA conçoit, met en œuvre et opère des systèmes économiques,
            opérationnels et digitaux, adaptés aux réalités locales.
          </p>
        </div>
      </section>

      {/* PROBLÈME avec image */}
      <section className="section reveal" ref={(el) => (revealRefs.current[0] = el)}>
        <div className="section-split">
          <div className="section-content">
            <h2>Un constat simple</h2>
            <p className="section-text">
              De nombreuses activités fonctionnent sans structure claire,
              dépendent excessivement des personnes et peinent à se développer
              durablement. Les outils existent, mais sont souvent mal adaptés,
              mal exploités ou trop complexes.
            </p>
          </div>
          <div>
            <div style={{
              width: '100%',
              height: '400px',
              background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#64748b',
              fontSize: '18px'
            }}>
              [Image: Équipe travaillant sur structuration]
            </div>
          </div>
        </div>
      </section>

      {/* PILIERS avec icônes et effets */}
      <section className="pillars reveal" ref={(el) => (revealRefs.current[1] = el)}>
        <div className="pillar">
          <div className="pillar-icon">📊</div>
          <h3>Structuration</h3>
          <p>
            Nous aidons à formaliser les activités, clarifier les rôles,
            organiser les flux et poser des bases solides sans rupture
            brutale avec les pratiques existantes.
          </p>
        </div>

        <div className="pillar">
          <div className="pillar-icon">⚙️</div>
          <h3>Systèmes</h3>
          <p>
            Nous mettons en place des outils fiables et sobres
            (ERP, CRM, gestion opérationnelle), conçus pour être réellement
            utilisés sur le terrain.
          </p>
        </div>

        <div className="pillar">
          <div className="pillar-icon">🚀</div>
          <h3>Exécution</h3>
          <p>
            Nous accompagnons l'exploitation quotidienne des systèmes,
            avec un suivi, un support et une amélioration continue.
          </p>
        </div>
      </section>

      {/* POUR QUI avec images circulaires */}
      <section className="section bg-soft reveal" ref={(el) => (revealRefs.current[2] = el)}>
        <h2>À qui s'adresse NEXORA</h2>
        
        <div className="circle-images">
          <div className="circle-image" style={{ background: 'linear-gradient(135deg, #2563eb, #1e40af)' }}></div>
          <div className="circle-image" style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}></div>
          <div className="circle-image" style={{ background: 'linear-gradient(135deg, #64748b, #475569)' }}></div>
          <div className="circle-image" style={{ background: 'linear-gradient(135deg, #2563eb, #1e40af)' }}></div>
        </div>

        <ul className="targets">
          <li>
            <strong>Artisans et micro-entrepreneurs</strong> souhaitant
            structurer progressivement leur activité.
          </li>
          <li>
            <strong>PME et entreprises locales</strong> en phase de croissance
            ou de réorganisation.
          </li>
          <li>
            <strong>Organisations, coopératives et associations</strong>
            recherchant transparence et gouvernance.
          </li>
          <li>
            <strong>Institutions, ONG et projets publics</strong>
            nécessitant des outils de pilotage et de reporting fiables.
          </li>
        </ul>
      </section>

      {/* COMMENT avec bandeau */}
      <section className="banner reveal" ref={(el) => (revealRefs.current[3] = el)}>
        <div className="banner-content container">
          <h2 style={{ color: 'white', marginBottom: '24px' }}>Notre approche</h2>
          <ol className="steps" style={{ color: 'white' }}>
            <li>
              <strong>Diagnostic</strong> des pratiques, contraintes et objectifs
              réels.
            </li>
            <li>
              <strong>Structuration</strong> progressive et adaptée au contexte.
            </li>
            <li>
              <strong>Déploiement</strong> de systèmes simples et exploitables.
            </li>
            <li>
              <strong>Exploitation</strong> accompagnée et sécurisée.
            </li>
            <li>
              <strong>Amélioration continue</strong> basée sur des données réelles.
            </li>
          </ol>
        </div>
      </section>

      {/* TECHNOLOGIES avec glassmorphism */}
      <section className="section bg-soft reveal" ref={(el) => (revealRefs.current[4] = el)}>
        <h2>Technologies utilisées</h2>
        <p className="section-text">
          Nous privilégions des technologies ouvertes, robustes et maîtrisées
          localement. La technologie reste un moyen, jamais une fin.
        </p>

        <div className="glass" style={{ marginTop: '40px' }}>
          <ul className="tech-list">
            <li>ERPNext / Frappe</li>
            <li>Outils open source éprouvés</li>
            <li>Hébergement maîtrisé et sécurisé</li>
            <li>Interopérabilité avec les systèmes existants</li>
          </ul>
        </div>
      </section>

      {/* DIFFÉRENCIATION */}
      <section className="section reveal" ref={(el) => (revealRefs.current[5] = el)}>
        <h2>Pourquoi NEXORA</h2>

        <ul className="diff">
          <li>Compréhension fine des réalités terrain</li>
          <li>Approche pragmatique orientée exécution</li>
          <li>Indépendance vis-à-vis des éditeurs</li>
          <li>Capacité à opérer et pas seulement à livrer</li>
        </ul>
      </section>

      {/* CTA amélioré */}
      <section className="cta reveal" ref={(el) => (revealRefs.current[6] = el)}>
        <div className="cta-content">
          <h2>Échangeons sur votre contexte</h2>
          <p>
            Entreprises, institutions, partenaires : discutons de la manière
            la plus pertinente de structurer et sécuriser votre activité.
          </p>
          <Link href="/contact" className="cta-button">
            Nous contacter
          </Link>
        </div>
      </section>
    </Layout>
  );
}
