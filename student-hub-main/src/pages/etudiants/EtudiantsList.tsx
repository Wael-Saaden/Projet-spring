import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { etudiantService, Etudiant } from '@/services/api';
import { Eye, Pencil, Trash2, Loader2, AlertCircle, UserPlus, Users } from 'lucide-react';

const EtudiantsList = () => {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await etudiantService.getAll();
      setEtudiants(data);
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
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) return;

    setDeletingId(id);
    try {
      await etudiantService.delete(id);
      setEtudiants(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('fr-FR');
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
          <h1 className="text-2xl font-bold text-foreground">Étudiants</h1>
          <p className="text-muted-foreground">Gestion des étudiants du centre</p>
        </div>
        <Link to="/etudiants/nouveau" className="btn btn-primary">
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

      {!error && etudiants.length === 0 && (
        <div className="rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Aucun étudiant</h3>
          <p className="mt-2 text-muted-foreground">Commencez par ajouter un étudiant.</p>
          <Link to="/etudiants/nouveau" className="btn btn-primary mt-4">
            <UserPlus className="mr-2 h-4 w-4" />
            Ajouter un étudiant
          </Link>
        </div>
      )}

      {etudiants.length > 0 && (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Matricule</th>
                <th>Nom</th>
                <th>Prénom</th>
                <th className="hidden md:table-cell">Email</th>
                <th className="hidden sm:table-cell">Date inscription</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map((etudiant) => (
                <tr key={etudiant.id}>
                  <td className="font-mono text-sm">{etudiant.matricule}</td>
                  <td className="font-medium">{etudiant.nom}</td>
                  <td>{etudiant.prenom}</td>
                  <td className="hidden md:table-cell text-muted-foreground">{etudiant.email}</td>
                  <td className="hidden sm:table-cell text-muted-foreground">
                    {formatDate(etudiant.dateInscription)}
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/etudiants/${etudiant.id}`}
                        className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        title="Consulter"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/etudiants/${etudiant.id}/modifier`}
                        className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        title="Modifier"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => etudiant.id && handleDelete(etudiant.id)}
                        disabled={deletingId === etudiant.id}
                        className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                        title="Supprimer"
                      >
                        {deletingId === etudiant.id ? (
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

      {etudiants.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {etudiants.length} étudiant{etudiants.length > 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
};

export default EtudiantsList;
