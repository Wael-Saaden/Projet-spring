import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { etudiantService, Etudiant } from '@/services/api';
import { ArrowLeft, Loader2, AlertCircle, Pencil, Trash2, User, Mail, Calendar, Hash } from 'lucide-react';

const EtudiantDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [etudiant, setEtudiant] = useState<Etudiant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    etudiantService.getById(parseInt(id))
      .then(setEtudiant)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!id || !confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) return;
    setDeleting(true);
    try {
      await etudiantService.delete(parseInt(id));
      navigate('/etudiants');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
      setDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !etudiant) {
    return (
      <div className="space-y-4">
        <Link to="/etudiants" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-1 h-4 w-4" />
          Retour
        </Link>
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <span>{error || 'Étudiant non trouvé'}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link to="/etudiants" className="mb-4 inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Retour à la liste
          </Link>
          <h1 className="text-2xl font-bold text-foreground">
            {etudiant.prenom} {etudiant.nom}
          </h1>
          <p className="text-muted-foreground">Matricule : {etudiant.matricule}</p>
        </div>
        <div className="flex gap-2">
          <Link to={`/etudiants/${id}/modifier`} className="btn btn-outline">
            <Pencil className="mr-2 h-4 w-4" />
            Modifier
          </Link>
          <button onClick={handleDelete} disabled={deleting} className="btn btn-destructive">
            {deleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Trash2 className="mr-2 h-4 w-4" />}
            Supprimer
          </button>
        </div>
      </div>

      <div className="rounded-lg border bg-card shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold">Informations de l'étudiant</h2>
        </div>
        <div className="divide-y">
          <div className="flex items-center gap-4 px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Hash className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Matricule</p>
              <p className="font-mono font-medium">{etudiant.matricule}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nom complet</p>
              <p className="font-medium">{etudiant.prenom} {etudiant.nom}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <a href={`mailto:${etudiant.email}`} className="font-medium text-primary hover:underline">
                {etudiant.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 px-6 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date d'inscription</p>
              <p className="font-medium">{formatDate(etudiant.dateInscription)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EtudiantDetails;
