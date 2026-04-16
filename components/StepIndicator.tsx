'use client';

export type AppStep = 'idle' | 'analyzing' | 'analyzed' | 'generating' | 'done';

const STEPS = [
  { id: 1, label: 'Extract DNA', states: ['analyzing', 'analyzed', 'generating', 'done'] },
  { id: 2, label: 'Review Brand', states: ['analyzed', 'generating', 'done'] },
  { id: 3, label: 'Generate Site', states: ['generating', 'done'] },
  { id: 4, label: 'Download', states: ['done'] },
];

interface StepIndicatorProps {
  step: AppStep;
}

export default function StepIndicator({ step }: StepIndicatorProps) {
  if (step === 'idle') return null;

  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEPS.map((s, i) => {
        const isCompleted = s.states.includes(step) && step !== 'analyzing' ? i < activeIndex(step) : false;
        const isActive = isStepActive(step, s.id);
        const isUpcoming = !isCompleted && !isActive;

        return (
          <div key={s.id} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${isCompleted ? 'bg-green-500 text-white' : ''}
                  ${isActive ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white ring-4 ring-purple-500/30' : ''}
                  ${isUpcoming ? 'bg-white/5 text-gray-500 border border-white/10' : ''}
                `}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  s.id
                )}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap transition-colors duration-300
                  ${isCompleted ? 'text-green-400' : ''}
                  ${isActive ? 'text-white' : ''}
                  ${isUpcoming ? 'text-gray-600' : ''}
                `}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`w-12 h-px mb-5 transition-colors duration-500
                  ${isCompleted ? 'bg-green-500' : 'bg-white/10'}
                `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function activeIndex(step: AppStep): number {
  const map: Record<AppStep, number> = {
    idle: 0,
    analyzing: 1,
    analyzed: 2,
    generating: 3,
    done: 4,
  };
  return map[step];
}

function isStepActive(step: AppStep, stepId: number): boolean {
  const map: Record<AppStep, number> = {
    idle: 0,
    analyzing: 1,
    analyzed: 2,
    generating: 3,
    done: 4,
  };
  return map[step] === stepId;
}
