import { AppErrorBoundary } from './components/AppErrorBoundary';
import { PlatformShell } from './components/PlatformShell';
import { LanguageProvider } from './context/LanguageContext';
import {
  extractApplySlug,
  extractSchemeSlug,
  useAppRouter,
} from './hooks/useRouter';
import { ApplicationsCentrePage } from './pages/ApplicationsCentrePage';
import { AssistantPage } from './pages/AssistantPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { EligibilityPage } from './pages/EligibilityPage';
import { HelpPage } from './pages/HelpPage';
import { ApplicationWorkflowPage } from './pages/HomePage';
import { LandingPage } from './pages/LandingPage';
import { SchemeDetailPage } from './pages/SchemeDetailPage';
import { SchemesPage } from './pages/SchemesPage';

function AppRoutes() {
  const { route, navigate, initialApplyMode } = useAppRouter();
  const schemeSlug = extractSchemeSlug(route);
  const applySlug = extractApplySlug(route);

  return (
    <PlatformShell currentRoute={route} onNavigate={navigate}>
      {route === '/' && <LandingPage onNavigate={navigate} />}
      {route === '/schemes' && <SchemesPage onNavigate={navigate} />}
      {schemeSlug && (
        <SchemeDetailPage slug={schemeSlug} onNavigate={navigate} />
      )}
      {route === '/eligibility' && <EligibilityPage onNavigate={navigate} />}
      {route === '/documents' && <DocumentsPage onNavigate={navigate} />}
      {route === '/assistant' && <AssistantPage onNavigate={navigate} />}
      {route === '/help' && <HelpPage onNavigate={navigate} />}
      {route === '/apply' && (
        <ApplicationsCentrePage
          onNavigate={navigate}
          defaultMode={initialApplyMode}
        />
      )}
      {applySlug && (
        <ApplicationWorkflowPage
          formSlug={applySlug}
          initialMode={initialApplyMode}
        />
      )}
    </PlatformShell>
  );
}

export function App() {
  return (
    <AppErrorBoundary>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </AppErrorBoundary>
  );
}

export default App;
