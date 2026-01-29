import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formateurService, Formateur } from '@/services/api';
import { Pencil, Trash2, Loader2, AlertCircle, UserPlus, UserCog } from 'lucide-react';

const FormateursList = () => {
  const [formateurs, setFormateurs] = useState<Formateur[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await formateurService.getAll();
      setFormateurs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce formateur ?')) return;

    setDeletingId(id);
    try {
      await formateurService.delete(id);
      setFormateurs(prev => prev.filter(f => f.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Chargement...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Formateurs</h1>
          <p className="text-muted-foreground">Gestion des formateurs du centre</p>
        </div>
        <Link to="/formateurs/nouveau" className="btn btn-primary">
          <UserPlus className="mr-2 h-4 w-4" />
          Ajouter
        </Link>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
          <button onClick={fetchData} className="ml-auto text-sm underline">Réessayer</button>
        </div>
      )}

      {!error && formateurs.length === 0 && (
        <div className="rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <UserCog className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Aucun formateur</h3>
          <p className="mt-2 text-muted-foreground">Commencez par ajouter un formateur.</p>
          <Link to="/formateurs/nouveau" className="btn btn-primary mt-4">
            <UserPlus className="mr-2 h-4 w-4" />
            Ajouter un formateur
          </Link>
        </div>
      )}

      {formateurs.length > 0 && (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Spécialité</th>
                <th className="hidden md:table-cell">Email</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {formateurs.map((formateur) => (
                <tr key={formateur.id}>
                  <td className="font-medium">{formateur.nom}</td>
                  <td>
                    <span className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                      {formateur.specialite}
                    </span>
                  </td>
                  <td className="hidden md:table-cell text-muted-foreground">{formateur.email}</td>
                  <td>
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/formateurs/${formateur.id}/modifier`}
                        className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        title="Modifier"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => formateur.id && handleDelete(formateur.id)}
                        disabled={deletingId === formateur.id}
                        className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                        title="Supprimer"
                      >
                        {deletingId === formateur.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formateurs.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {formateurs.length} formateur{formateurs.length > 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
};

export default FormateursList;
