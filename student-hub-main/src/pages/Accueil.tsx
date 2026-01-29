import { Link } from 'react-router-dom';
import { 
  Users, 
  UserCog, 
  BookOpen, 
  ClipboardList, 
  FileSpreadsheet, 
  Calendar,
  ArrowRight
} from 'lucide-react';

const modules = [
  {
    path: '/etudiants',
    title: 'Étudiants',
    description: 'Gérer les inscriptions et les informations des étudiants',
    icon: Users,
    color: 'bg-blue-500',
  },
  {
    path: '/formateurs',
    title: 'Formateurs',
    description: 'Gérer les formateurs et leurs spécialités',
    icon: UserCog,
    color: 'bg-green-500',
  },
  {
    path: '/cours',
    title: 'Cours',
    description: 'Créer et gérer les cours de formation',
    icon: BookOpen,
    color: 'bg-purple-500',
  },
  {
    path: '/inscriptions',
    title: 'Inscriptions',
    description: 'Inscrire les étudiants aux cours',
    icon: ClipboardList,
    color: 'bg-orange-500',
  },
  {
    path: '/notes',
    title: 'Notes',
    description: 'Saisir et consulter les notes des étudiants',
    icon: FileSpreadsheet,
    color: 'bg-red-500',
  },
  {
    path: '/planning',
    title: 'Planning',
    description: "Consulter l'emploi du temps des cours",
    icon: Calendar,
    color: 'bg-teal-500',
  },
];

const Accueil = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="rounded-lg bg-gradient-to-r from-primary to-primary/80 p-8 text-primary-foreground">
        <h1 className="text-3xl font-bold">Bienvenue au Centre de Formation</h1>
        <p className="mt-2 text-lg opacity-90">
          Application de gestion - Projet Universitaire IIT
        </p>
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Modules</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <Link
              key={module.path}
              to={module.path}
              className="group rounded-lg border bg-card p-6 shadow-sm transition-all hover:border-primary hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className={`rounded-lg ${module.color} p-3 text-white`}>
                  <module.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary">
                    {module.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {module.description}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="rounded-lg border bg-muted/50 p-6">
        <h3 className="font-semibold text-foreground">À propos</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Cette application React consomme l'API REST du backend Spring Boot. 
          Elle permet la gestion complète d'un centre de formation : 
          étudiants, formateurs, cours, inscriptions, notes et planning.
        </p>
      </div>
    </div>
  );
};

export default Accueil;
