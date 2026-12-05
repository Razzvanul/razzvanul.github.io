import { useCallback, useEffect, useState } from 'react';
import { CvModal } from './components/CvModal';
import { QaInspectBar } from './components/QaInspectBar';
import { WelcomeGateway } from './components/WelcomeGateway';
import { RoleId, getRoleLens } from './data/portfolio';
import { TwoColumnTrack } from './designs/TwoColumnTrack';

interface UrlState {
  roleId: RoleId | null;
  projectId: string | null;
  cvOpen: boolean;
}

function parseUrlState(): UrlState {
  const params = new URLSearchParams(window.location.search);
  const role = getRoleLens(params.get('role'));
  return {
    roleId: role ? role.id : null,
    projectId: params.get('project'),
    cvOpen: params.get('cv') === '1',
  };
}

function buildSearchString(state: UrlState): string {
  const params = new URLSearchParams();
  if (state.roleId) params.set('role', state.roleId);
  if (state.projectId) params.set('project', state.projectId);
  if (state.cvOpen) params.set('cv', '1');
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function App() {
  const [urlState, setUrlState] = useState<UrlState>(() => parseUrlState());
  const [qaInspectOpen, setQaInspectOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setUrlState(parseUrlState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateUrl = useCallback((next: UrlState, replace = false) => {
    setUrlState(next);
    const nextUrl = `${window.location.pathname}${buildSearchString(next)}${window.location.hash}`;
    if (replace) {
      window.history.replaceState(null, '', nextUrl);
    } else {
      window.history.pushState(null, '', nextUrl);
    }
  }, []);

  const activeLens = getRoleLens(urlState.roleId);

  const handleEnterRole = (roleId: RoleId) => {
    navigateUrl({ roleId, projectId: null, cvOpen: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackToRoles = () => {
    navigateUrl({ roleId: null, projectId: null, cvOpen: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleChangeProject = (projectId: string | null) => {
    navigateUrl({ ...urlState, projectId }, false);
  };

  const handleToggleCv = (cvOpen: boolean) => {
    navigateUrl({ ...urlState, cvOpen }, false);
  };

  return (
    <>
      {activeLens ? (
        <TwoColumnTrack
          activeLens={activeLens}
          onBackToRoles={handleBackToRoles}
          onSelectRole={handleEnterRole}
          drawerProjectId={urlState.projectId}
          onChangeDrawerProject={handleChangeProject}
          onOpenCv={() => handleToggleCv(true)}
          qaInspectOpen={qaInspectOpen}
          onToggleQaInspect={() => setQaInspectOpen((v) => !v)}
        />
      ) : (
        <WelcomeGateway
          onEnterRole={handleEnterRole}
          onOpenCv={() => handleToggleCv(true)}
          qaInspectOpen={qaInspectOpen}
          onToggleQaInspect={() => setQaInspectOpen((v) => !v)}
        />
      )}

      <CvModal
        open={urlState.cvOpen}
        onClose={() => handleToggleCv(false)}
        activeLens={activeLens}
      />

      <QaInspectBar enabled={qaInspectOpen} onClose={() => setQaInspectOpen(false)} />
    </>
  );
}

export default App;
