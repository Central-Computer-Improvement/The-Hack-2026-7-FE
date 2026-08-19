interface StepIndicatorProps {
    currentStep: 1 | 2 | 3;
}

const STEP_COUNT = 3;

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
    return (
        <div className="mx-auto flex max-w-lg items-center justify-center py-10">
            {Array.from({ length: STEP_COUNT }, (_, i) => i + 1).map((step, idx) => {
                const isCompleted = step < currentStep;
                const isActive = step === currentStep;

                return (
                    <div key={step} className="flex flex-1 items-center last:flex-none">
                        <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300
                ${isCompleted
                                    ? "bg-[#0A66C2] text-white shadow-md"
                                    : isActive
                                        ? "border-2 border-[#0A66C2] text-[#0A66C2] shadow-sm"
                                        : "border-2 border-[#e5e7eb] bg-[#f9fafb] text-[#9ca3af]"
                                }`}
                        >
                            {isCompleted ? (
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                            ) : (
                                step
                            )}
                        </div>
                        {idx < STEP_COUNT - 1 && (
                            <div
                                className={`mx-3 h-0.5 flex-1 transition-all duration-300 ${isCompleted ? "bg-[#0A66C2]" : "bg-[#e5e7eb]"
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}