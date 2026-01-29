import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

// Pages
import Accueil from "./pages/Accueil";
import NotFound from "./pages/NotFound";

// Étudiants
import EtudiantsList from "./pages/etudiants/EtudiantsList";
import EtudiantForm from "./pages/etudiants/EtudiantForm";
import EtudiantDetails from "./pages/etudiants/EtudiantDetails";

// Formateurs
import FormateursList from "./pages/formateurs/FormateursList";
import FormateurForm from "./pages/formateurs/FormateurForm";

// Cours
import CoursList from "./pages/cours/CoursList";
import CoursForm from "./pages/cours/CoursForm";

// Inscriptions
import InscriptionsList from "./pages/inscriptions/InscriptionsList";
import InscriptionForm from "./pages/inscriptions/InscriptionForm";

// Notes
import NotesList from "./pages/notes/NotesList";
import NoteForm from "./pages/notes/NoteForm";

// Planning
import PlanningPage from "./pages/planning/PlanningPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Accueil */}
            <Route path="/" element={<Accueil />} />

            {/* Étudiants */}
            <Route path="/etudiants" element={<EtudiantsList />} />
            <Route path="/etudiants/nouveau" element={<EtudiantForm />} />
            <Route path="/etudiants/:id" element={<EtudiantDetails />} />
            <Route path="/etudiants/:id/modifier" element={<EtudiantForm />} />

            {/* Formateurs */}
            <Route path="/formateurs" element={<FormateursList />} />
            <Route path="/formateurs/nouveau" element={<FormateurForm />} />
            <Route path="/formateurs/:id/modifier" element={<FormateurForm />} />

            {/* Cours */}
            <Route path="/cours" element={<CoursList />} />
            <Route path="/cours/nouveau" element={<CoursForm />} />
            <Route path="/cours/:id/modifier" element={<CoursForm />} />

            {/* Inscriptions */}
            <Route path="/inscriptions" element={<InscriptionsList />} />
            <Route path="/inscriptions/nouvelle" element={<InscriptionForm />} />

            {/* Notes */}
            <Route path="/notes" element={<NotesList />} />
            <Route path="/notes/saisie" element={<NoteForm />} />

            {/* Planning */}
            <Route path="/planning" element={<PlanningPage />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
