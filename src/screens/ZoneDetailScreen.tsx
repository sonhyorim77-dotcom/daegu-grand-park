import React from 'react';
import { TopBrandBar } from '../components/TopBrandBar';
import { ZoneId, ZONES } from '../data/parkData';

interface ZoneDetailScreenProps {
  zoneId: ZoneId;
  onBackToMap: () => void;
  onGuideToZone: (zone: ZoneId) => void;
}

export const ZoneDetailScreen: React.FC<ZoneDetailScreenProps> = ({
  zoneId,
  onBackToMap,
  onGuideToZone,
}) => {
  const zone = ZONES[zoneId]?.detail ? ZONES[zoneId] : ZONES.green;
  const detail = zone.detail!;

  return (
    <div className="min-h-screen md:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg bg-light-surface">
      <TopBrandBar
        onLogoClick={onBackToMap}
        onBackClick={onBackToMap}
        backLabel="지도로 돌아가기"
        rightSlot={
          <span
            className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${detail.headerBadgeClass}`}
          >
            {detail.headerBadge}
          </span>
        }
      />

      {/* Zone Hero Summary */}
      <section className="w-full flex flex-col gap-gutter-md">
        <div
          className={`w-full rounded-lg ${detail.heroBgClass} p-gutter-lg border border-light-outline-variant flex items-center justify-between gap-gutter-md`}
        >
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-primary">{zone.title}</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {detail.subtitle}
            </p>
          </div>
          <div
            className={`w-14 h-14 rounded-full bg-light-surface-container-low ${detail.heroIconColorClass} flex items-center justify-center shrink-0 shadow-sm`}
          >
            <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
              {detail.heroIcon}
            </span>
          </div>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {detail.description}
        </p>
      </section>

      {/* Highlights / Schedule */}
      <section className="w-full flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">{detail.sectionTitle}</h2>
        <div className="grid grid-cols-1 gap-gutter-sm">
          {detail.highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.location}
                </span>
              </div>
              <span
                className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm shrink-0 ${
                  item.tabular ? 'tabular-nums' : ''
                } ${item.badgeClass}`}
              >
                {item.badgeText}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Nearby Facilities */}
      <section className="w-full flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">주변 편의시설</h2>
        <div className="grid grid-cols-3 gap-gutter-sm">
          {detail.facilities.map((facility) => (
            <div
              key={facility.label}
              className="rounded-md bg-light-surface-container-low p-gutter-sm border border-light-outline-variant flex flex-col items-center gap-gutter-xs text-center"
            >
              <span
                className={`material-symbols-outlined text-headline-md ${facility.iconColorClass}`}
                aria-hidden="true"
              >
                {facility.icon}
              </span>
              <span className="font-label text-label-sm text-light-on-surface">
                {facility.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Primary Action */}
      <footer className="w-full pt-gutter-sm">
        <button
          type="button"
          onClick={() => onGuideToZone(zone.id)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            navigation
          </span>
          <span>이 구역으로 길 안내</span>
        </button>
      </footer>
    </div>
  );
};
