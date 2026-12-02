import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

/**
 * Top bar audio reading controls:
 * - Web Speech API "Listen to Page" with Pause / Resume / Stop
 */
export function AccessibilityToolbar() {
  const {
    language,
    speechSupported,
    isSpeaking,
    isPaused,
    speakMainContent,
    pauseOrResumeSpeech,
    stopSpeech,
  } = useAccessibility();

  if (!speechSupported) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={language === 'hi' ? 'पेज सुनने की सुविधा' : 'Audio reading tools'}
      className="flex flex-wrap items-center gap-2 sm:gap-2.5"
    >

      {/* Listen to this page (Web Speech API) */}
      {speechSupported && (
        <div className="inline-flex items-center gap-2">
          {!isSpeaking ? (
            <button
              type="button"
              onClick={speakMainContent}
              className="senior-transition inline-flex items-center gap-2 min-h-[42px] sm:min-h-[48px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border-2 border-[var(--color-primary)] bg-[var(--bg-surface)] text-[var(--color-primary)] hover:bg-[var(--bg-mint)] font-bold text-[15px] sm:text-[18px] cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
              <span>{language === 'hi' ? 'पेज सुनें' : 'Listen to Page'}</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={pauseOrResumeSpeech}
                className="senior-transition inline-flex items-center gap-2 min-h-[42px] sm:min-h-[48px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-[var(--color-primary)] text-[var(--text-on-primary)] font-bold text-[15px] sm:text-[18px] cursor-pointer whitespace-nowrap"
              >
                {isPaused ? (
                  <>
                    <Play className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                    <span>{language === 'hi' ? 'जारी रखें' : 'Resume'}</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                    <span>{language === 'hi' ? 'रोकें' : 'Pause'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={stopSpeech}
                className="senior-transition inline-flex items-center gap-2 min-h-[42px] sm:min-h-[48px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border-2 border-[var(--color-accent)] bg-[var(--bg-surface)] text-[var(--color-accent)] font-bold text-[15px] sm:text-[18px] cursor-pointer whitespace-nowrap"
              >
                <Square className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                <span>{language === 'hi' ? 'बंद करें' : 'Stop'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
