import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { formateurService } from '@/services/api';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const FormateurForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    nom: '',
    specialite: '',
    email: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEditing && id) {
      formateurService.getById(parseInt(id))
        .then(data => {
          setFormData({
            nom: data.nom || '',
            specialite: data.specialite || '',
            email: data.email || '',
          });
        })
        .catch(err => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!formData.specialite.trim()) newErrors.specialite = 'La spécialité est requise';
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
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
        await formateurService.update(parseInt(id), formData);
      } else {
        await formateurService.create(formData);
      }
      navigate('/formateurs');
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
        <Link to="/formateurs" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour à la liste
        </Link>
        <h1 className="text-2xl font-bold text-foreground">
          {isEditing ? 'Modifier formateur' : 'Ajouter un formateur'}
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
                placeholder="Nom du formateur"
              />
              {errors.nom && <p className="text-sm text-destructive">{errors.nom}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="specialite" className="form-label">
                Spécialité <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="specialite"
                name="specialite"
                value={formData.specialite}
                onChange={handleChange}
                className={`form-input ${errors.specialite ? 'border-destructive' : ''}`}
                placeholder="Ex: Java, Python, Web"
              />
              {errors.specialite && <p className="text-sm text-destructive">{errors.specialite}</p>}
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
            <button type="button" onClick={() => navigate('/formateurs')} className="btn btn-outline">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormateurForm;
