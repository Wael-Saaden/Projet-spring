import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { coursService, formateurService, Formateur } from '@/services/api';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const CoursForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formateurs, setFormateurs] = useState<Formateur[]>([]);
  
  const [formData, setFormData] = useState({
    code: '',
    titre: '',
    description: '',
    formateur: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadData = async () => {
      try {
        const formateursList = await formateurService.getAll();
        setFormateurs(formateursList);

        if (isEditing && id) {
          const cours = await coursService.getById(parseInt(id));
          setFormData({
            code: cours.code || '',
            titre: cours.titre || '',
            description: cours.description || '',
            formateur: cours.formateur || '',
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id, isEditing]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.code.trim()) newErrors.code = 'Le code est requis';
    if (!formData.titre.trim()) newErrors.titre = 'Le titre est requis';
    if (!formData.description.trim()) newErrors.description = 'La description est requise';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
        await coursService.update(parseInt(id), formData);
      } else {
        await coursService.create(formData);
      }
      navigate('/cours');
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
        <Link to="/cours" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour à la liste
        </Link>
        <h1 className="text-2xl font-bold text-foreground">
          {isEditing ? 'Modifier le cours' : 'Créer un cours'}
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
              <label htmlFor="code" className="form-label">
                Code <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="code"
                name="code"
                value={formData.code}
                onChange={handleChange}
                className={`form-input ${errors.code ? 'border-destructive' : ''}`}
                placeholder="Ex: JAVA101"
              />
              {errors.code && <p className="text-sm text-destructive">{errors.code}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="titre" className="form-label">
                Titre <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                id="titre"
                name="titre"
                value={formData.titre}
                onChange={handleChange}
                className={`form-input ${errors.titre ? 'border-destructive' : ''}`}
                placeholder="Titre du cours"
              />
              {errors.titre && <p className="text-sm text-destructive">{errors.titre}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="description" className="form-label">
                Description <span className="text-destructive">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className={`form-input resize-none ${errors.description ? 'border-destructive' : ''}`}
                placeholder="Description du cours"
              />
              {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="formateur" className="form-label">
                Formateur
              </label>
              <select
                id="formateur"
                name="formateur"
                value={formData.formateur}
                onChange={handleChange}
                className="form-input"
              >
                <option value="">-- Sélectionner un formateur --</option>
                {formateurs.map((f) => (
                  <option key={f.id} value={f.nom}>
                    {f.nom} ({f.specialite})
                  </option>
                ))}
              </select>
              <p className="text-sm text-muted-foreground">
                Associez un formateur à ce cours (optionnel)
              </p>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? 'Enregistrer' : 'Créer'}
            </button>
            <button type="button" onClick={() => navigate('/cours')} className="btn btn-outline">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CoursForm;
