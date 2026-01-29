import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { inscriptionService, etudiantService, coursService, Etudiant, Cours } from '@/services/api';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const InscriptionForm = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [cours, setCours] = useState<Cours[]>([]);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    etudiant: '',
    cours: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const loadData = async () => {
      try {
        const [etudiantsList, coursList] = await Promise.all([
          etudiantService.getAll(),
          coursService.getAll(),
        ]);
        setEtudiants(etudiantsList);
        setCours(coursList);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.date) newErrors.date = 'La date est requise';
    if (!formData.etudiant) newErrors.etudiant = "L'étudiant est requis";
    if (!formData.cours) newErrors.cours = 'Le cours est requis';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
      await inscriptionService.create(formData);
      navigate('/inscriptions');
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
        <Link to="/inscriptions" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour à la liste
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Nouvelle inscription</h1>
        <p className="text-muted-foreground">Inscrire un étudiant à un cours</p>
      </div>

      <div className="rounded-lg border bg-card p-6 shadow-sm">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>
        )}

        {etudiants.length === 0 || cours.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">
              {etudiants.length === 0 && cours.length === 0 
                ? 'Vous devez d\'abord créer des étudiants et des cours.'
                : etudiants.length === 0 
                  ? 'Vous devez d\'abord créer des étudiants.'
                  : 'Vous devez d\'abord créer des cours.'}
            </p>
            <div className="flex gap-2 justify-center mt-4">
              {etudiants.length === 0 && (
                <Link to="/etudiants/nouveau" className="btn btn-outline">
                  Ajouter un étudiant
                </Link>
              )}
              {cours.length === 0 && (
                <Link to="/cours/nouveau" className="btn btn-outline">
                  Créer un cours
                </Link>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="date" className="form-label">
                  Date d'inscription <span className="text-destructive">*</span>
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={`form-input ${errors.date ? 'border-destructive' : ''}`}
                />
                {errors.date && <p className="text-sm text-destructive">{errors.date}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="etudiant" className="form-label">
                  Étudiant <span className="text-destructive">*</span>
                </label>
                <select
                  id="etudiant"
                  name="etudiant"
                  value={formData.etudiant}
                  onChange={handleChange}
                  className={`form-input ${errors.etudiant ? 'border-destructive' : ''}`}
                >
                  <option value="">-- Sélectionner un étudiant --</option>
                  {etudiants.map((e) => (
                    <option key={e.id} value={`${e.prenom} ${e.nom}`}>
                      {e.matricule} - {e.prenom} {e.nom}
                    </option>
                  ))}
                </select>
                {errors.etudiant && <p className="text-sm text-destructive">{errors.etudiant}</p>}
              </div>

              <div className="space-y-2 md:col-span-2">
                <label htmlFor="cours" className="form-label">
                  Cours <span className="text-destructive">*</span>
                </label>
                <select
                  id="cours"
                  name="cours"
                  value={formData.cours}
                  onChange={handleChange}
                  className={`form-input ${errors.cours ? 'border-destructive' : ''}`}
                >
                  <option value="">-- Sélectionner un cours --</option>
                  {cours.map((c) => (
                    <option key={c.id} value={c.titre}>
                      {c.code} - {c.titre}
                    </option>
                  ))}
                </select>
                {errors.cours && <p className="text-sm text-destructive">{errors.cours}</p>}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" disabled={submitting} className="btn btn-primary">
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Inscrire
              </button>
              <button type="button" onClick={() => navigate('/inscriptions')} className="btn btn-outline">
                Annuler
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default InscriptionForm;
