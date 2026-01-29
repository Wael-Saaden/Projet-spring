import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { etudiantService, Etudiant } from '@/services/api';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const EtudiantForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    matricule: '',
    nom: '',
    prenom: '',
    email: '',
    dateInscription: new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEditing && id) {
      etudiantService.getById(parseInt(id))
        .then(data => {
          setFormData({
            matricule: data.matricule || '',
            nom: data.nom || '',
            prenom: data.prenom || '',
            email: data.email || '',
            dateInscription: data.dateInscription || '',
          });
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.matricule.trim()) newErrors.matricule = 'Le matricule est requis';
    if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!formData.prenom.trim()) newErrors.prenom = 'Le prénom est requis';
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    if (!formData.dateInscription) newErrors.dateInscription = 'La date est requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setError(null);

    try {
      if (isEditing && id) {
        await etudiantService.update(parseInt(id), formData);
      } else {
        await etudiantService.create(formData);
      }
      navigate('/etudiants');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link to="/etudiants" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour à la liste
        </Link>
        <h1 className="text-2xl font-bold text-foreground">
          {isEditing ? 'Modifier étudiant' : 'Ajouter un étudiant'}
        </h1>
      </div>

      <div className="rounded-lg border bg-card p-6 shadow-sm">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="matricule" className="form-label">
                Matricule <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="matricule"
                name="matricule"
                value={formData.matricule}
                onChange={handleChange}
                className={`form-input ${errors.matricule ? 'border-destructive' : ''}`}
                placeholder="Ex: ETU2024001"
              />
              {errors.matricule && <p className="text-sm text-destructive">{errors.matricule}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="dateInscription" className="form-label">
                Date d'inscription <span className="text-destructive">*</span>
              </label>
              <input
                type="date"
                id="dateInscription"
                name="dateInscription"
                value={formData.dateInscription}
                onChange={handleChange}
                className={`form-input ${errors.dateInscription ? 'border-destructive' : ''}`}
              />
              {errors.dateInscription && <p className="text-sm text-destructive">{errors.dateInscription}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="nom" className="form-label">
                Nom <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                className={`form-input ${errors.nom ? 'border-destructive' : ''}`}
                placeholder="Nom de famille"
              />
              {errors.nom && <p className="text-sm text-destructive">{errors.nom}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="prenom" className="form-label">
                Prénom <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                className={`form-input ${errors.prenom ? 'border-destructive' : ''}`}
                placeholder="Prénom"
              />
              {errors.prenom && <p className="text-sm text-destructive">{errors.prenom}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="email" className="form-label">
                Email <span className="text-destructive">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-input ${errors.email ? 'border-destructive' : ''}`}
                placeholder="email@exemple.com"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? 'Enregistrer' : 'Ajouter'}
            </button>
            <button type="button" onClick={() => navigate('/etudiants')} className="btn btn-outline">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EtudiantForm;
