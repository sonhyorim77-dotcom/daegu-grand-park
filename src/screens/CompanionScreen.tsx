import React from 'react';
import { TopBrandBar } from '../components/TopBrandBar';
import { COMPANION_OPTIONS, CompanionType } from '../data/parkData';

interface CompanionScreenProps {
  selectedCompanion: CompanionType;
  onSelectCompanion: (companion: CompanionType) => void;
  onNext: () => void;
  onSkip: () => void;
  onGoSplash: () => void;
}

export const CompanionScreen: React.FC<CompanionScreenProps> = ({
  selectedCompanion,
  onSelectCompanion,
  onNext,
  onSkip,
  onGoSplash,
}) => {
  return (
    <div className="min-h-screen md:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between bg-light-surface">
      <TopBrandBar
        onLogoClick={onGoSplash}
        rightSlot={
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span>건너뛰기</span>
          </button>
        }
      />

      {/* Single Question + Option Cards */}
      <section className="w-full flex flex-col gap-gutter-lg my-auto py-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-light-primary text-balance">
            누구와 함께
            <br />
            오셨나요?
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            함께하는 분에 맞춰 걷기 좋은 구역을 골라드릴게요.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md" role="radiogroup" aria-label="동행자 선택">
          {COMPANION_OPTIONS.map((option) => {
            const isSelected = selectedCompanion === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectCompanion(option.id)}
                aria-pressed={isSelected}
                className={`w-full text-left flex items-center gap-gutter-md rounded-md p-gutter-md shadow-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                  isSelected
                    ? 'bg-light-primary-container border-2 border-light-primary'
                    : 'bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : option.iconBgClass
                  }`}
                >
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {option.icon}
                  </span>
                </span>
                <span className="flex-1 min-w-0">
                  <span
                    className={`block font-title text-title-md ${
                      isSelected ? 'text-light-on-primary-container' : 'text-light-on-surface'
                    }`}
                  >
                    {option.title}
                  </span>
                  <span className="block font-body text-body-sm text-light-on-surface-variant">
                    {option.subtitle}
                  </span>
                </span>
                <span
                  className={`material-symbols-outlined ${
                    isSelected
                      ? 'text-light-primary material-symbols-filled'
                      : 'text-light-outline'
                  }`}
                  aria-hidden="true"
                >
                  {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Page Indicator Dots & Next Button */}
      <footer className="w-full flex items-center justify-between pt-gutter-md">
        <div className="flex items-center gap-gutter-sm" aria-label="온보딩 3단계 중 1단계">
          <span className="w-6 h-2.5 rounded-full bg-light-primary" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
        >
          <span>다음</span>
        </button>
      </footer>
    </div>
  );
};
