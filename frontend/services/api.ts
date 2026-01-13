const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8006';

export interface ContactRequest {
  name: string;
  email: string;
  organization?: string;
  message: string;
  request_type?: string;
}

export interface ContactResponse extends ContactRequest {
  id: number;
  created_at: string;
}

export async function sendContact(data: ContactRequest): Promise<ContactResponse> {
  const res = await fetch(`${API_URL}/api/v1/contact/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  
  if (!res.ok) {
    throw new Error('Erreur lors de l\'envoi du message');
  }
  
  return res.json();
}

