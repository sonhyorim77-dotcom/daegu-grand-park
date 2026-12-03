import React from 'react';
import { TopBrandBar } from '../components/TopBrandBar';
import { STAMP_ZONES, StampZone } from '../data/parkData';

interface StampTourScreenProps {
  collectedStamps: StampZone['id'][];
  onCollectStamp: (stampId: StampZone['id']) => void;
  onScanNextStamp: () => void;
  onBackToMap: () => void;
}

export const StampTourScreen: React.FC<StampTourScreenProps> = ({
  collectedStamps,
  onCollectStamp,
  onScanNextStamp,
  onBackToMap,
}) => {
  const count = collectedStamps.length;
  const allCollected = count === STAMP_ZONES.length;

  return (
    <div className="min-h-screen md:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg bg-light-surface">
      <TopBrandBar
        onLogoClick={onBackToMap}
        onBackClick={onBackToMap}
        backLabel="지도로 돌아가기"
        rightSlot={
          <span className="px-gutter-md py-gutter-xs rounded-full bg-accent-soft text-on-accent font-label text-label-sm tabular-nums">
            {count} / 4 완료
          </span>
        }
      />

      {/* Title & Progress Summary */}
      <section className="w-full flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-primary">밸리 스탬프 투어</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            각 구역 안내판의 QR을 스캔해 4개의 스탬프를 모두 모아보세요.
          </p>
        </div>

        {/* 2x2 Stamp Grid */}
        <div className="grid grid-cols-2 gap-gutter-md">
          {STAMP_ZONES.map((zone) => {
            const isCollected = collectedStamps.includes(zone.id);
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onCollectStamp(zone.id)}
                className={`rounded-lg p-gutter-md flex flex-col items-center gap-gutter-sm text-center transition-colors duration-state-change ease-state-change cursor-pointer ${
                  isCollected
                    ? `${zone.collectedBgClass} ${zone.collectedBorderClass}`
                    : 'bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <span
                  className={`w-14 h-14 rounded-full flex items-center justify-center ${
                    isCollected ? zone.collectedIconBgClass : zone.pendingIconBgClass
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      isCollected ? 'material-symbols-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {isCollected ? 'verified' : 'qr_code_scanner'}
                  </span>
                </span>
                <span
                  className={`font-title text-title-md ${
                    isCollected ? zone.collectedTextClass : 'text-light-on-surface'
                  }`}
                >
                  {zone.label}
                </span>
                <span
                  className={`font-label text-label-sm ${
                    isCollected ? zone.collectedStatusClass : 'text-light-on-surface-variant'
                  }`}
                >
                  {isCollected ? '획득 완료' : 'QR 스캔 대기'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reward Banner & Scan CTA */}
      <footer className="w-full flex flex-col gap-gutter-md pt-gutter-sm">
        <div className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-center gap-gutter-md">
          <span className="w-10 h-10 rounded-full bg-accent-soft text-on-accent flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              redeem
            </span>
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {allCollected
              ? '축하합니다! 웰컴센터에서 대구대공원 기념 뱃지를 받아가세요.'
              : '4개 모두 모으면 웰컴센터에서 대구대공원 기념 뱃지를 드려요.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onScanNextStamp}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {allCollected ? 'verified' : 'qr_code_2'}
          </span>
          <span>{allCollected ? '모든 스탬프 완료!' : 'QR 스탬프 찍기'}</span>
        </button>
      </footer>
    </div>
  );
};
