import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { noteService, etudiantService, coursService, Etudiant, Cours } from '@/services/api';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const NoteForm = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [cours, setCours] = useState<Cours[]>([]);
  
  const [formData, setFormData] = useState({
    valeur: '',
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
    const valeurNum = parseFloat(formData.valeur);
    
    if (!formData.valeur) {
      newErrors.valeur = 'La note est requise';
    } else if (isNaN(valeurNum) || valeurNum < 0 || valeurNum > 20) {
      newErrors.valeur = 'La note doit être entre 0 et 20';
    }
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
      await noteService.create({
        valeur: parseFloat(formData.valeur),
        etudiant: formData.etudiant,
        cours: formData.cours,
      });
      navigate('/notes');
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
        <Link to="/notes" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour à la liste
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Saisie de note</h1>
        <p className="text-muted-foreground">Attribuer une note à un étudiant pour un cours</p>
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

              <div className="space-y-2">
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

              <div className="space-y-2 md:col-span-2">
                <label htmlFor="valeur" className="form-label">
                  Note (sur 20) <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  id="valeur"
                  name="valeur"
                  value={formData.valeur}
                  onChange={handleChange}
                  min="0"
                  max="20"
                  step="0.5"
                  className={`form-input max-w-xs ${errors.valeur ? 'border-destructive' : ''}`}
                  placeholder="Ex: 15.5"
                />
                {errors.valeur && <p className="text-sm text-destructive">{errors.valeur}</p>}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="submit" disabled={submitting} className="btn btn-primary">
                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Enregistrer
              </button>
              <button type="button" onClick={() => navigate('/notes')} className="btn btn-outline">
                Annuler
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default NoteForm;
