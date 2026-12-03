import React from 'react';
import { ParkMapCanvas } from '../components/ParkMapCanvas';
import { TopBrandBar } from '../components/TopBrandBar';
import {
  CompanionType,
  DURATION_LABELS,
  DurationType,
  getRecommendedCourse,
  ZONES,
} from '../data/parkData';

interface RecommendedCourseScreenProps {
  companion: CompanionType;
  duration: DurationType;
  onStartTour: () => void;
  onGoSplash: () => void;
}

export const RecommendedCourseScreen: React.FC<RecommendedCourseScreenProps> = ({
  companion,
  duration,
  onStartTour,
  onGoSplash,
}) => {
  const course = getRecommendedCourse(companion, duration);
  const durationLabel = DURATION_LABELS[duration] || DURATION_LABELS['1h'];
  const routeText = course.routeOrder.map((id) => ZONES[id]?.title).filter(Boolean).join(' → ');

  return (
    <div className="min-h-screen md:min-h-[844px] w-full flex flex-col justify-between bg-light-surface">
      <TopBrandBar
        onLogoClick={onGoSplash}
        fullBleedNegativeMargins={false}
        rightSlot={
          <span className="font-label text-label-sm text-light-on-surface-variant">
            추천 코스
          </span>
        }
      />

      {/* Top Illustrated Park Map */}
      <ParkMapCanvas
        mode="preview"
        courseRoutePath={course.svgPath}
        onSkipToMap={onStartTour}
      />

      {/* Bottom Personalized Recommendation & Orange Start CTA */}
      <section className="w-full px-page-margin py-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md bg-light-surface">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-accent-soft text-on-accent font-label text-label-sm">
              맞춤 추천 · {durationLabel}
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-primary text-balance">
            {course.titleLines[0]}
            <br />
            {course.titleLines[1]}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {course.desc}
          </p>
          <p className="font-label text-label-sm text-light-primary">
            추천 동선 · {routeText}
          </p>
        </div>

        {/* Page Indicator Dots & Orange "시작하기" Button */}
        <footer className="w-full flex items-center justify-between pt-gutter-sm">
          <div className="flex items-center gap-gutter-sm" aria-label="온보딩 3단계 중 3단계">
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
            <span className="w-6 h-2.5 rounded-full bg-light-primary" />
          </div>

          <button
            type="button"
            onClick={onStartTour}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>시작하기</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </section>
    </div>
  );
};
