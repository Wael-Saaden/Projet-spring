import { useState, useEffect } from 'react';
import { planningService, Planning } from '@/services/api';
import { Loader2, AlertCircle, Calendar, Clock, MapPin, BookOpen } from 'lucide-react';

const PlanningPage = () => {
  const [planning, setPlanning] = useState<Planning[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await planningService.getAll();
      setPlanning(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getDayColor = (jour: string) => {
    const colors: Record<string, string> = {
      'Lundi': 'bg-blue-100 text-blue-700 border-blue-200',
      'Mardi': 'bg-green-100 text-green-700 border-green-200',
      'Mercredi': 'bg-purple-100 text-purple-700 border-purple-200',
      'Jeudi': 'bg-orange-100 text-orange-700 border-orange-200',
      'Vendredi': 'bg-pink-100 text-pink-700 border-pink-200',
      'Samedi': 'bg-teal-100 text-teal-700 border-teal-200',
    };
    return colors[jour] || 'bg-gray-100 text-gray-700 border-gray-200';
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
      <div>
        <h1 className="text-2xl font-bold text-foreground">Emploi du temps</h1>
        <p className="text-muted-foreground">Planning des cours et séances de formation</p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 p-4 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
          <button onClick={fetchData} className="ml-auto text-sm underline">Réessayer</button>
        </div>
      )}

      {!error && planning.length === 0 && (
        <div className="rounded-lg border-2 border-dashed bg-card p-12 text-center">
          <Calendar className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-medium">Aucune séance planifiée</h3>
          <p className="mt-2 text-muted-foreground">
            Le planning sera affiché ici lorsque des séances seront programmées.
          </p>
        </div>
      )}

      {planning.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {planning.map((seance) => (
            <div
              key={seance.id}
              className={`rounded-lg border p-4 ${getDayColor(seance.jour)}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <Calendar className="h-5 w-5" />
                <span className="font-bold">{seance.jour}</span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 opacity-70" />
                  <span>{seance.heureDebut} - {seance.heureFin}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 opacity-70" />
                  <span className="font-medium">{seance.cours}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 opacity-70" />
                  <span>Salle {seance.salle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {planning.length > 0 && (
        <p className="text-sm text-muted-foreground">
          {planning.length} séance{planning.length > 1 ? 's' : ''} planifiée{planning.length > 1 ? 's' : ''}
        </p>
      )}

      {/* Légende */}
      {planning.length > 0 && (
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-semibold mb-3">Légende des jours</h3>
          <div className="flex flex-wrap gap-2">
            {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map((jour) => (
              <span
                key={jour}
                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getDayColor(jour)}`}
              >
                {jour}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanningPage;
