import React, { useState } from 'react';
import Layout from '../components/Layout';
import { sendContact, ContactRequest } from '../services/api';

export default function Contact() {
  const [formData, setFormData] = useState<ContactRequest>({
    name: '',
    email: '',
    organization: '',
    message: '',
    request_type: 'entreprise'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await sendContact(formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        organization: '',
        message: '',
        request_type: 'entreprise'
      });
    } catch (err) {
      setError('Erreur lors de l\'envoi du message. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 className="section-title">Contactez NEXORA</h1>
          <p className="section-subtitle">
            Discutons de votre projet et de vos besoins
          </p>

          {success && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#4caf50',
              color: 'white',
              borderRadius: '4px',
              marginBottom: '2rem'
            }}>
              Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.
            </div>
          )}

          {error && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#f44336',
              color: 'white',
              borderRadius: '4px',
              marginBottom: '2rem'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="card">
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Nom *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Email *
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="organization" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Organisation
              </label>
              <input
                type="text"
                id="organization"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="request_type" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Type de demande
              </label>
              <select
                id="request_type"
                value={formData.request_type}
                onChange={(e) => setFormData({ ...formData, request_type: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              >
                <option value="entreprise">Entreprise</option>
                <option value="institution">Institution / ONG</option>
                <option value="partenariat">Partenariat</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Message *
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn"
              style={{ width: '100%' }}
            >
              {loading ? 'Envoi en cours...' : 'Envoyer'}
            </button>
          </form>

          <div className="card" style={{ marginTop: '3rem', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '1rem', color: '#667eea' }}>Coordonnées</h2>
            <p>
              Pour toute demande urgente ou complément d'information, n'hésitez pas 
              à nous contacter directement.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

