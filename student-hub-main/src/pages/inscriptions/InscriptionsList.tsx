import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { inscriptionService, Inscription } from '@/services/api';
import { Trash2, Loader2, AlertCircle, Plus, ClipboardList } from 'lucide-react';

const InscriptionsList = () => {
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await inscriptionService.getAll();
      setInscriptions(data);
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
    if (!confirm('Êtes-vous sûr de vouloir annuler cette inscription ?')) return;

    setDeletingId(id);
    try {
      await inscriptionService.delete(id);
      setInscriptions(prev => prev.filter(i => i.id !== id));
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
          <h1 className="text-2xl font-bold text-foreground">Inscriptions</h1>
          <p className="text-muted-foreground">Gestion des inscriptions aux cours</p>
        </div>
        <Link to="/inscriptions/nouvelle" className="btn btn-primary">
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle inscription
        </Link>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
          <button onClick={fetchData} className="ml-auto text-sm underline">Réessayer</button>
        </div>
      )}

      {!error && inscriptions.length === 0 && (
        <div className="rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <ClipboardList className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Aucune inscription</h3>
          <p className="mt-2 text-muted-foreground">Inscrivez un étudiant à un cours.</p>
          <Link to="/inscriptions/nouvelle" className="btn btn-primary mt-4">
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle inscription
          </Link>
        </div>
      )}

      {inscriptions.length > 0 && (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Étudiant</th>
                <th>Cours</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inscriptions.map((inscription) => (
                <tr key={inscription.id}>
                  <td className="text-muted-foreground">{formatDate(inscription.date)}</td>
                  <td className="font-medium">{inscription.etudiant}</td>
                  <td>
                    <span className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                      {inscription.cours}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center justify-end">
                      <button
                        onClick={() => inscription.id && handleDelete(inscription.id)}
                        disabled={deletingId === inscription.id}
                        className="btn btn-outline text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        title="Annuler l'inscription"
                      >
                        {deletingId === inscription.id ? (
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="mr-2 h-4 w-4" />
                        )}
                        Annuler
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {inscriptions.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {inscriptions.length} inscription{inscriptions.length > 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
};

export default InscriptionsList;
