// Types pour tous les modules

export interface Etudiant {
  id?: number;
  matricule: string;
  nom: string;
  prenom: string;
  email: string;
  dateInscription: string;
}

export interface Formateur {
  id?: number;
  nom: string;
  specialite: string;
  email: string;
}

export interface Cours {
  id?: number;
  code: string;
  titre: string;
  description: string;
  formateur: string;
}

export interface Inscription {
  id?: number;
  date: string;
  etudiant: string;
  cours: string;
}

export interface Note {
  id?: number;
  valeur: number;
  etudiant: string;
  cours: string;
}

export interface Planning {
  id?: number;
  jour: string;
  heureDebut: string;
  heureFin: string;
  cours: string;
  salle: string;
}

const API_BASE = 'http://localhost:8080/api';

// Service générique pour les appels API
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });
  
  if (!response.ok) {
    throw new Error(`Erreur ${response.status}: ${response.statusText}`);
  }
  
  // Pour DELETE, pas de body retourné
  if (options?.method === 'DELETE') {
    return undefined as T;
  }
  
  return response.json();
}

// Service Étudiants
export const etudiantService = {
  getAll: () => fetchApi<Etudiant[]>('/etudiants'),
  getById: (id: number) => fetchApi<Etudiant>(`/etudiants/${id}`),
  create: (data: Omit<Etudiant, 'id'>) => fetchApi<Etudiant>('/etudiants', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: Omit<Etudiant, 'id'>) => fetchApi<Etudiant>(`/etudiants/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => fetchApi<void>(`/etudiants/${id}`, { method: 'DELETE' }),
};

// Service Formateurs
export const formateurService = {
  getAll: () => fetchApi<Formateur[]>('/formateurs'),
  getById: (id: number) => fetchApi<Formateur>(`/formateurs/${id}`),
  create: (data: Omit<Formateur, 'id'>) => fetchApi<Formateur>('/formateurs', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: Omit<Formateur, 'id'>) => fetchApi<Formateur>(`/formateurs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => fetchApi<void>(`/formateurs/${id}`, { method: 'DELETE' }),
};

// Service Cours
export const coursService = {
  getAll: () => fetchApi<Cours[]>('/cours'),
  getById: (id: number) => fetchApi<Cours>(`/cours/${id}`),
  create: (data: Omit<Cours, 'id'>) => fetchApi<Cours>('/cours', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id: number, data: Omit<Cours, 'id'>) => fetchApi<Cours>(`/cours/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => fetchApi<void>(`/cours/${id}`, { method: 'DELETE' }),
};

// Service Inscriptions
export const inscriptionService = {
  getAll: () => fetchApi<Inscription[]>('/inscriptions'),
  create: (data: Omit<Inscription, 'id'>) => fetchApi<Inscription>('/inscriptions', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => fetchApi<void>(`/inscriptions/${id}`, { method: 'DELETE' }),
};

// Service Notes
export const noteService = {
  getAll: () => fetchApi<Note[]>('/notes'),
  create: (data: Omit<Note, 'id'>) => fetchApi<Note>('/notes', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Service Planning
export const planningService = {
  getAll: () => fetchApi<Planning[]>('/planning'),
};
