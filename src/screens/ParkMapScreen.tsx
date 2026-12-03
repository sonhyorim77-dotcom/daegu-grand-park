import React, { useState } from 'react';
import { ParkMapCanvas } from '../components/ParkMapCanvas';
import {
  CompanionType,
  DAEGU_EMBLEM_URL,
  DurationType,
  FilterCategory,
  getRecommendedCourse,
  ZoneId,
  ZONES,
} from '../data/parkData';

interface ParkMapScreenProps {
  companion: CompanionType;
  duration: DurationType;
  selectedZone: ZoneId;
  isGuiding: boolean;
  onSelectZone: (zone: ZoneId) => void;
  onToggleGuiding: () => void;
  onOpenZoneDetail: (zone: ZoneId) => void;
  onOpenRules: () => void;
  onChangeCourse: () => void;
  onOpenStampTour: () => void;
}

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'zoo', label: '동물원' },
  { id: 'rest', label: '휴식·놀이' },
  { id: 'pet', label: '반려동물' },
];

export const ParkMapScreen: React.FC<ParkMapScreenProps> = ({
  companion,
  duration,
  selectedZone,
  isGuiding,
  onSelectZone,
  onToggleGuiding,
  onOpenZoneDetail,
  onOpenRules,
  onChangeCourse,
  onOpenStampTour,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [emblemError, setEmblemError] = useState(false);

  const currentZone = ZONES[selectedZone] || ZONES.green;
  const course = getRecommendedCourse(companion, duration);
  const routeOrder = course.routeOrder;

  const handleNextStop = () => {
    const idx = routeOrder.indexOf(selectedZone);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % routeOrder.length;
    onSelectZone(routeOrder[nextIdx]);
  };

  return (
    <div className="min-h-screen md:min-h-[844px] w-full flex flex-col bg-light-surface">
      {/* Top Compact App Header + Category Filter Pills */}
      <header className="sticky top-0 z-30 w-full px-gutter-md pt-gutter-md pb-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            {!emblemError ? (
              <img
                src={DAEGU_EMBLEM_URL}
                alt="대구대공원 로고"
                referrerPolicy="no-referrer"
                onError={() => setEmblemError(true)}
                className="w-8 h-8 object-contain block shrink-0"
              />
            ) : (
              <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  park
                </span>
              </span>
            )}
            <h1 className="font-title text-title-md text-light-primary truncate">
              대구대공원 안내
            </h1>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={onOpenRules}
              aria-label="운영 시간 및 관람 예절"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container text-light-on-surface-variant hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                info
              </span>
            </button>
            <button
              type="button"
              onClick={onChangeCourse}
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                tune
              </span>
              <span>코스 변경</span>
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <nav className="flex items-center gap-gutter-sm" aria-label="구역 필터">
          {FILTER_OPTIONS.map((chip) => {
            const active = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveFilter(chip.id)}
                className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-primary-container'
                }`}
              >
                <span>{chip.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Interactive Illustrated Park Map */}
      <ParkMapCanvas
        mode="interactive"
        selectedZone={selectedZone}
        activeFilter={activeFilter}
        isGuiding={isGuiding}
        courseRoutePath={course.svgPath}
        onSelectZone={onSelectZone}
        onOpenStampTour={onOpenStampTour}
      />

      {/* Bottom Active Zone Sheet */}
      <section className="w-full px-page-margin py-gutter-md flex-1 flex flex-col justify-between gap-gutter-md bg-light-surface-container-low rounded-t-lg border-t border-light-outline-variant">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span
              className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${currentZone.badgeBgClass}`}
            >
              {currentZone.badge}
            </span>
            <button
              type="button"
              onClick={() => onOpenZoneDetail(currentZone.id)}
              className="font-label text-label-sm text-light-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              상세 정보 보기 →
            </button>
          </div>
          <h2 className="font-headline text-headline-md text-light-primary">
            {currentZone.title}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {isGuiding ? currentZone.voicePrompt : currentZone.desc}
          </p>
        </div>

        <div className="w-full flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleNextStop}
            className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
          >
            <span>다음 구역</span>
          </button>

          <button
            type="button"
            onClick={onToggleGuiding}
            className={`flex-[1.4] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer whitespace-nowrap ${
              isGuiding
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-accent text-on-accent'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isGuiding ? 'volume_up' : 'navigation'}
            </span>
            <span>{isGuiding ? '음성 안내 중' : '길 안내 시작'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
