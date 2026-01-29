import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { noteService, Note } from '@/services/api';
import { Loader2, AlertCircle, Plus, FileSpreadsheet } from 'lucide-react';

const NotesList = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterEtudiant, setFilterEtudiant] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await noteService.getAll();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredNotes = notes.filter(note => 
    filterEtudiant === '' || note.etudiant.toLowerCase().includes(filterEtudiant.toLowerCase())
  );

  const getNoteBadgeClass = (valeur: number) => {
    if (valeur >= 16) return 'bg-green-100 text-green-700';
    if (valeur >= 12) return 'bg-blue-100 text-blue-700';
    if (valeur >= 10) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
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
          <h1 className="text-2xl font-bold text-foreground">Notes</h1>
          <p className="text-muted-foreground">Consultation et saisie des notes</p>
        </div>
        <Link to="/notes/saisie" className="btn btn-primary">
          <Plus className="mr-2 h-4 w-4" />
          Saisir une note
        </Link>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
          <button onClick={fetchData} className="ml-auto text-sm underline">Réessayer</button>
        </div>
      )}

      {!error && notes.length === 0 && (
        <div className="rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <FileSpreadsheet className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Aucune note</h3>
          <p className="mt-2 text-muted-foreground">Commencez par saisir une note.</p>
          <Link to="/notes/saisie" className="btn btn-primary mt-4">
            <Plus className="mr-2 h-4 w-4" />
            Saisir une note
          </Link>
        </div>
      )}

      {notes.length > 0 && (
        <>
          {/* Filtre par étudiant */}
          <div className="rounded-lg border bg-card p-4">
            <label htmlFor="filter" className="form-label mb-2 block">
              Filtrer par étudiant
            </label>
            <input
              type="text"
              id="filter"
              value={filterEtudiant}
              onChange={(e) => setFilterEtudiant(e.target.value)}
              className="form-input max-w-sm"
              placeholder="Rechercher un étudiant..."
            />
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Étudiant</th>
                  <th>Cours</th>
                  <th className="text-center">Note</th>
                </tr>
              </thead>
              <tbody>
                {filteredNotes.map((note) => (
                  <tr key={note.id}>
                    <td className="font-medium">{note.etudiant}</td>
                    <td>
                      <span className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        {note.cours}
                      </span>
                    </td>
                    <td className="text-center">
                      <span className={`inline-flex rounded-full px-3 py-1 text-sm font-bold ${getNoteBadgeClass(note.valeur)}`}>
                        {note.valeur}/20
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredNotes.length === 0 && (
            <p className="text-center text-muted-foreground">Aucune note trouvée pour cet étudiant.</p>
          )}

          <p className="text-sm text-muted-foreground">
            {filteredNotes.length} note{filteredNotes.length > 1 ? 's' : ''} 
            {filterEtudiant && ` (filtrées sur ${notes.length} au total)`}
          </p>
        </>
      )}
    </div>
  );
};

export default NotesList;
