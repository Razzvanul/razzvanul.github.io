import { useCallback, useEffect, useState } from 'react';
import { CvModal } from './components/CvModal';
import { QaInspectBar } from './components/QaInspectBar';
import { QuizazoDemoModal } from './components/QuizazoDemoModal';
import { TargetBuilderModal } from './components/TargetBuilderModal';
import { WelcomeGateway } from './components/WelcomeGateway';
import {
  ContractModeId,
  resolveContractMode,
  resolveEmployerTarget,
} from './data/employerTargets';
import { RoleId, getRoleLens } from './data/portfolio';
import { TwoColumnTrack } from './designs/TwoColumnTrack';

interface UrlState {
  roleId: RoleId | null;
  projectId: string | null;
  cvOpen: boolean;
  targetParam: string | null;
  contractMode: ContractModeId;
  builderOpen: boolean;
}

function isLocalHost(): boolean {
  return (
    import.meta.env.DEV ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'
  );
}

function parseUrlState(): UrlState {
  const params = new URLSearchParams(window.location.search);
  const role = getRoleLens(params.get('role'));
  const rawTarget = params.get('for') ?? params.get('target');
  return {
    roleId: role ? role.id : null,
    projectId: params.get('project'),
    cvOpen: params.get('cv') === '1',
    targetParam: rawTarget && rawTarget.trim() ? rawTarget.trim() : null,
    contractMode: resolveContractMode(params.get('mode')),
    builderOpen: isLocalHost() && params.get('share') === '1',
  };
}

function buildSearchString(state: UrlState): string {
  const params = new URLSearchParams();
  if (state.targetParam) params.set('for', state.targetParam);
  if (state.contractMode !== 'remote') params.set('mode', state.contractMode);
  if (state.roleId) params.set('role', state.roleId);
  if (state.projectId) params.set('project', state.projectId);
  if (state.cvOpen) params.set('cv', '1');
  if (state.builderOpen) params.set('share', '1');
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

function App() {
  const [urlState, setUrlState] = useState<UrlState>(() => parseUrlState());
  const [qaInspectOpen, setQaInspectOpen] = useState(false);
  const [quizazoDemoOpen, setQuizazoDemoOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState<'projects' | 'gate' | null>(() => {
    const hash = window.location.hash.replace('#', '');
    return hash === 'projects' || hash === 'gate' ? hash : null;
  });

  useEffect(() => {
    const onPopState = () => {
      setUrlState(parseUrlState());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateUrl = useCallback((next: UrlState) => {
    setUrlState(next);
    const nextUrl = `${window.location.pathname}${buildSearchString(next)}${window.location.hash}`;
    window.history.pushState(null, '', nextUrl);
  }, []);

  const activeLens = getRoleLens(urlState.roleId);
  const activeTarget = resolveEmployerTarget(urlState.targetParam, urlState.roleId);

  const handleEnterRole = (roleId: RoleId) => {
    setPendingSection(null);
    navigateUrl({ ...urlState, roleId, projectId: null, cvOpen: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleEnterProject = (projectId: string, roleId?: RoleId) => {
    const chosenRole = roleId ?? activeTarget?.recommendedRoleId ?? 'sdet';
    setPendingSection('projects');
    navigateUrl({ ...urlState, roleId: chosenRole, projectId, cvOpen: false });
  };

  const handleBrowseSection = (section: 'projects' | 'gate', roleId?: RoleId) => {
    const chosenRole = roleId ?? activeTarget?.recommendedRoleId ?? 'sdet';
    setPendingSection(section);
    navigateUrl({ ...urlState, roleId: chosenRole, projectId: null, cvOpen: false });
  };

  const handleBackToRoles = () => {
    setPendingSection(null);
    navigateUrl({ ...urlState, roleId: null, projectId: null, cvOpen: false });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleClearTarget = () => {
    navigateUrl({ ...urlState, targetParam: null, contractMode: 'remote' });
  };

  const handlePreviewTarget = (targetSlug: string, roleId: RoleId, mode: ContractModeId) => {
    navigateUrl({
      roleId,
      projectId: null,
      cvOpen: false,
      targetParam: targetSlug,
      contractMode: mode,
      builderOpen: false,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleChangeProject = (projectId: string | null) => {
    navigateUrl({ ...urlState, projectId });
  };

  const handleToggleCv = (cvOpen: boolean) => {
    navigateUrl({ ...urlState, cvOpen });
  };

  const handleCloseBuilder = () => {
    navigateUrl({ ...urlState, builderOpen: false });
  };

  return (
    <>
      {activeLens ? (
        <TwoColumnTrack
          activeLens={activeLens}
          activeTarget={activeTarget}
          contractMode={urlState.contractMode}
          onClearTarget={handleClearTarget}
          onBackToRoles={handleBackToRoles}
          onSelectRole={handleEnterRole}
          drawerProjectId={urlState.projectId}
          onChangeDrawerProject={handleChangeProject}
          initialSection={pendingSection}
          onConsumedInitialSection={() => setPendingSection(null)}
          onOpenCv={() => handleToggleCv(true)}
          onOpenQuizazoDemo={() => setQuizazoDemoOpen(true)}
          qaInspectOpen={qaInspectOpen}
          onToggleQaInspect={() => setQaInspectOpen((v) => !v)}
        />
      ) : (
        <WelcomeGateway
          activeTarget={activeTarget}
          contractMode={urlState.contractMode}
          onClearTarget={handleClearTarget}
          onEnterRole={handleEnterRole}
          onOpenProject={handleEnterProject}
          onBrowseSection={handleBrowseSection}
          onOpenCv={() => handleToggleCv(true)}
          onOpenQuizazoDemo={() => setQuizazoDemoOpen(true)}
          qaInspectOpen={qaInspectOpen}
          onToggleQaInspect={() => setQaInspectOpen((v) => !v)}
        />
      )}

      <QuizazoDemoModal
        open={quizazoDemoOpen}
        onClose={() => setQuizazoDemoOpen(false)}
      />

      <CvModal
        open={urlState.cvOpen}
        onClose={() => handleToggleCv(false)}
        activeLens={activeLens}
        targetName={activeTarget?.name ?? null}
      />

      <TargetBuilderModal
        open={urlState.builderOpen}
        onClose={handleCloseBuilder}
        onPreviewTarget={handlePreviewTarget}
      />

      <QaInspectBar
        enabled={qaInspectOpen}
        onClose={() => setQaInspectOpen(false)}
        onOpenTargetBuilder={() => navigateUrl({ ...urlState, builderOpen: true })}
      />
    </>
  );
}

export default App;
