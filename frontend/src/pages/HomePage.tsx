import { ArrowLeft } from 'lucide-react';
import { CivicFooter } from '../components/CivicFooter';
import { CivicHeader } from '../components/CivicHeader';
import { CompletionScreen } from '../components/screens/CompletionScreen';
import { LanguageScreen } from '../components/screens/LanguageScreen';
import { ReviewScreen } from '../components/screens/ReviewScreen';
import { VoiceScreen } from '../components/screens/VoiceScreen';
import { WelcomeScreen } from '../components/screens/WelcomeScreen';
import {
  ConversationProvider,
  useConversation,
} from '../context/ConversationContext';
import { useLanguage } from '../context/LanguageContext';
import type { ConversationStatus } from '../engine/stateMachine';
import { useBackendHealth } from '../hooks/useBackendHealth';
import { getFormTemplateBySlug } from '../data/formsRegistry';
import type { AppScreen, InteractionMode } from '../types/flow';
import type { FormTemplate } from '../types/form';

const SCREEN_ORDER: Record<AppScreen, number> = {
  language: 1,
  welcome: 2,
  voice: 3,
  review: 4,
  completion: 5,
};

function mapStatusToScreen(status: ConversationStatus): AppScreen {
  switch (status) {
    case 'idle':
      return 'language';
    case 'welcome':
      return 'welcome';
    case 'summary':
      return 'review';
    case 'completed':
      return 'completion';
    default:
      return 'voice';
  }
}

function HomePageContent({ embedded = false }: { embedded?: boolean }) {
  const { t } = useLanguage();
  const backendStatus = useBackendHealth();
  const {
    template,
    state,
    voicePhase,
    reviewValidation,
    interactionMode,
    answerAttribution,
    citizenFinalConfirmed,
    hasHelperAssistedFields,
    isSpeaking,
    setInteractionMode,
    setCitizenFinalConfirmed,
    speakText,
    stopSpeaking,
    startWelcome,
    startQuestions,
    toggleMicrophone,
    jumpToField,
    goToSummary,
    completeApplication,
    cancelApplication,
    resetSession,
  } = useConversation();

  const screen = mapStatusToScreen(state.status);
  const stepText = t.stepOfLabel
    .replace('{current}', String(SCREEN_ORDER[screen]))
    .replace('{total}', '5');

  function handleBack() {
    if (screen === 'welcome') {
      resetSession();
    } else if (screen === 'voice') {
      if (state.returnToSummaryAfterEdit) {
        goToSummary();
      } else if (state.currentFieldIndex > 0) {
        jumpToField(state.currentFieldIndex - 1, false);
      } else {
        startWelcome();
      }
    } else if (screen === 'review') {
      startWelcome();
    } else if (screen === 'completion') {
      goToSummary();
    }
  }

  const workflowContent = (
    <>
      {screen === 'language' && (
        <LanguageScreen onContinue={startWelcome} />
      )}

      {screen === 'welcome' && (
        <WelcomeScreen
          template={template}
          interactionMode={interactionMode}
          onChangeMode={setInteractionMode}
          onStartSpeaking={startQuestions}
          onGoToReview={goToSummary}
          onChangeLanguage={resetSession}
        />
      )}

      {screen === 'voice' && <VoiceScreen />}

      {screen === 'review' && (
        <ReviewScreen
          template={template}
          values={state.confirmedAnswers}
          validation={reviewValidation}
          interactionMode={interactionMode}
          answerAttribution={answerAttribution}
          citizenFinalConfirmed={citizenFinalConfirmed}
          hasHelperAssistedFields={hasHelperAssistedFields}
          onChangeMode={setInteractionMode}
          onToggleCitizenFinalConfirmed={setCitizenFinalConfirmed}
          onReadSummaryAloud={speakText}
          onStopReadingAloud={stopSpeaking}
          isSpeakingSummary={isSpeaking}
          onEditField={(index) => jumpToField(index, true)}
          onConfirmApplication={completeApplication}
          onCancelApplication={cancelApplication}
          voicePhase={voicePhase}
          onToggleVoiceCommand={toggleMicrophone}
        />
      )}

      {screen === 'completion' && (
        <CompletionScreen
          template={template}
          values={state.confirmedAnswers}
          hadHelperAssistance={hasHelperAssistedFields}
          onStartAnother={resetSession}
          onCancelApplication={cancelApplication}
        />
      )}
    </>
  );

  if (embedded) {
    return (
      <div className="bg-[#F8FAFC] text-[#303846]">
        <div className="no-print border-b border-[#CBD5E1] bg-[#FFFFFF]">
          <div className="mx-auto flex max-w-[600px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
            {screen === 'language' ? (
              <span className="text-[18px] font-bold text-[#172B4D]">
                {t.appName}
              </span>
            ) : (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg px-2 py-1 text-[18px] font-semibold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              >
                <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.backLabel}</span>
              </button>
            )}

            <span className="rounded-full bg-[#172B4D]/10 px-3.5 py-1 text-[18px] font-semibold text-[#172B4D]">
              {stepText}
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[600px] px-4 py-6 sm:px-6 sm:py-8">
          {workflowContent}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#303846]">
      <CivicHeader
        backendStatus={backendStatus}
        currentScreen={screen}
        onBack={screen === 'language' ? undefined : handleBack}
      />

      <main className="mx-auto w-full max-w-[600px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {workflowContent}
      </main>

      <CivicFooter />
    </div>
  );
}

export function HomePage({
  embedded = false,
  template,
  initialMode = 'citizen',
}: {
  embedded?: boolean;
  template?: FormTemplate;
  initialMode?: InteractionMode;
}) {
  return (
    <ConversationProvider
      key={template?.id ?? 'old-age-pension'}
      template={template}
      initialMode={initialMode}
    >
      <HomePageContent embedded={embedded} />
    </ConversationProvider>
  );
}

export function ApplicationWorkflowPage({
  formSlug = 'pension',
  initialMode = 'citizen',
}: {
  formSlug?: string;
  initialMode?: InteractionMode;
}) {
  const template = getFormTemplateBySlug(formSlug);
  return <HomePage embedded template={template} initialMode={initialMode} />;
}

export function PensionApplicationPage() {
  return <ApplicationWorkflowPage formSlug="pension" />;
}
