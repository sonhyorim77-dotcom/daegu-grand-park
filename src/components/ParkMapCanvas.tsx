import React, { useState } from 'react';
import {
  FilterCategory,
  PARK_MAP_IMG_URL,
  ZoneId,
  ZONES,
} from '../data/parkData';

interface ParkMapCanvasProps {
  mode: 'preview' | 'interactive';
  selectedZone?: ZoneId;
  activeFilter?: FilterCategory;
  isGuiding?: boolean;
  onSelectZone?: (zone: ZoneId) => void;
  onSkipToMap?: () => void;
  onOpenStampTour?: () => void;
}

const ZONE_ROUTE_PATHS: Record<ZoneId, string> = {
  green: 'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146',
  blue: 'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112',
  red: 'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112 C164 112, 146 124, 128 118 C116 112, 108 106, 98 100',
  hurest: 'M195 402 L195 326 C242 324, 272 296, 288 248',
  kingdom: 'M195 402 L195 326 C150 324, 122 288, 102 224',
  pet: 'M195 402 L195 344 C156 340, 128 334, 100 326',
  welcome: 'M195 402 L195 346',
};

export const ParkMapCanvas: React.FC<ParkMapCanvasProps> = ({
  mode,
  selectedZone = 'green',
  activeFilter = 'all',
  isGuiding = false,
  onSelectZone,
  onSkipToMap,
  onOpenStampTour,
}) => {
  const [imgError, setImgError] = useState(false);

  const isDimmed = (cat: FilterCategory) =>
    mode === 'interactive' && activeFilter !== 'all' && cat !== activeFilter;

  const pinClass = (zone: ZoneId, cat: FilterCategory, extraPos: string) => {
    const active = mode === 'interactive' && selectedZone === zone;
    const dimmed = isDimmed(cat) ? 'opacity-40' : '';
    const borderBg = active
      ? 'bg-light-primary-container border-2 border-light-primary'
      : 'bg-light-surface-container-low border border-light-outline-variant';
    const interactiveStyle =
      mode === 'interactive'
        ? 'transition-all duration-state-change ease-state-change hover:scale-105 cursor-pointer'
        : '';
    return `absolute ${extraPos} px-gutter-sm py-gutter-xs rounded-md ${borderBg} shadow-sm ${interactiveStyle} ${dimmed}`;
  };

  const titleClass = (zone: ZoneId) =>
    mode === 'interactive' && selectedZone === zone
      ? 'font-title text-body-sm font-bold text-light-on-primary-container'
      : 'font-title text-body-sm font-bold text-light-on-surface';

  return (
    <section
      className="relative w-full h-[460px] overflow-hidden bg-park-green-soft shrink-0"
      aria-label={mode === 'preview' ? '대구대공원 일러스트 안내 지도' : '대구대공원 실시간 안내 지도'}
    >
      {!imgError ? (
        <img
          src={PARK_MAP_IMG_URL}
          alt="대구대공원 일러스트 안내 지도"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover block select-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-sky-blue-soft via-park-green-soft to-light-surface flex items-center justify-center">
          <div className="w-40 h-28 rounded-full bg-sky-blue/35 border border-light-primary/20" />
        </div>
      )}

      {/* Dotted Orange Recommended Route SVG */}
      <svg
        viewBox="0 0 390 460"
        className="absolute inset-0 w-full h-full pointer-events-none"
        role="img"
        aria-label="입구에서 웰컴센터, 그린밸리, 블루밸리, 레드밸리로 이어지는 주황색 점선 산책 코스"
      >
        <path
          d="M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112 C164 112, 146 124, 128 118 C116 112, 108 106, 98 100"
          fill="none"
          stroke="#ED8739"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="0 11"
          opacity={mode === 'interactive' && isGuiding ? 0.35 : 1}
        />
        {mode === 'interactive' && isGuiding && (
          <path
            d={ZONE_ROUTE_PATHS[selectedZone]}
            fill="none"
            stroke="#1D71AC"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="6 8"
          />
        )}
      </svg>

      {/* Preview Mode Top-right Skip Pill */}
      {mode === 'preview' && onSkipToMap && (
        <button
          type="button"
          onClick={onSkipToMap}
          className="absolute top-gutter-md right-gutter-md z-10 inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm shadow-sm border border-light-outline-variant hover:bg-light-surface-container cursor-pointer"
        >
          <span>건너뛰기</span>
        </button>
      )}

      {/* 1. 레드밸리 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('red')}
          className={pinClass('red', ZONES.red.category, 'top-gutter-md left-gutter-md text-center')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className={titleClass('red')}>레드밸리</span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">맹수류</span>
        </button>
      ) : (
        <div className={pinClass('red', ZONES.red.category, 'top-gutter-md left-gutter-md text-center')}>
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className={titleClass('red')}>레드밸리</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">맹수류</span>
        </div>
      )}

      {/* 2. 블루밸리 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('blue')}
          className={pinClass('blue', ZONES.blue.category, 'top-gutter-sm left-36 text-center')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className={titleClass('blue')}>블루밸리</span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">조류·습지</span>
        </button>
      ) : (
        <div className={pinClass('blue', ZONES.blue.category, 'top-gutter-sm left-36 text-center')}>
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className={titleClass('blue')}>블루밸리</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">조류·습지</span>
        </div>
      )}

      {/* 3. 그린밸리 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('green')}
          className={pinClass('green', ZONES.green.category, 'top-20 right-gutter-md text-center')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span className={titleClass('green')}>그린밸리</span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">초식동물</span>
        </button>
      ) : (
        <div className={pinClass('green', ZONES.green.category, 'top-20 right-gutter-md text-center')}>
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span className={titleClass('green')}>그린밸리</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">초식동물</span>
        </div>
      )}

      {/* 4. 중앙 호수 */}
      <div className="absolute top-44 left-40 pointer-events-none">
        <span className="font-title text-body-sm font-bold text-light-on-primary-container">
          중앙 호수
        </span>
      </div>

      {/* 5. 동물의 왕국 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('kingdom')}
          className={pinClass('kingdom', ZONES.kingdom.category, 'top-44 left-gutter-sm text-left')}
        >
          <span className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className={titleClass('kingdom')}>동물의 왕국</span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            어린이 놀이터
          </span>
        </button>
      ) : (
        <div className={pinClass('kingdom', ZONES.kingdom.category, 'top-44 left-gutter-sm text-left')}>
          <div className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className={titleClass('kingdom')}>동물의 왕국</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            어린이 놀이터
          </span>
        </div>
      )}

      {/* 6. 휴레스트존 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('hurest')}
          className={pinClass('hurest', ZONES.hurest.category, 'top-48 right-gutter-sm text-center')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span className={titleClass('hurest')}>휴레스트존</span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">숲속 휴식</span>
        </button>
      ) : (
        <div className={pinClass('hurest', ZONES.hurest.category, 'top-48 right-gutter-sm text-center')}>
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span className={titleClass('hurest')}>휴레스트존</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">숲속 휴식</span>
        </div>
      )}

      {/* 7. 반려동물 테마파크 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('pet')}
          className={pinClass('pet', ZONES.pet.category, 'top-72 left-gutter-sm text-left')}
        >
          <span className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className={titleClass('pet')}>반려동물 테마파크</span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            반려동물 전용
          </span>
        </button>
      ) : (
        <div className={pinClass('pet', ZONES.pet.category, 'top-72 left-gutter-sm text-left')}>
          <div className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className={titleClass('pet')}>반려동물 테마파크</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            반려동물 전용
          </span>
        </div>
      )}

      {/* 8. 웰컴센터 */}
      {mode === 'interactive' ? (
        <button
          type="button"
          onClick={() => onSelectZone?.('welcome')}
          className={`absolute top-80 left-36 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:scale-105 cursor-pointer ${
            selectedZone === 'welcome' ? 'ring-2 ring-accent ring-offset-1' : ''
          } ${isDimmed('rest') ? 'opacity-40' : ''}`}
        >
          <span className="font-title text-body-sm font-bold">웰컴센터</span>
        </button>
      ) : (
        <div className="absolute top-80 left-36 px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary shadow-sm">
          <span className="font-title text-body-sm font-bold">웰컴센터</span>
        </div>
      )}

      {/* 9. 입구 */}
      <div className="absolute top-96 left-44 w-9 h-9 rounded-full bg-accent text-on-accent flex items-center justify-center shadow-sm pointer-events-none">
        <span className="font-title text-body-sm font-bold">입구</span>
      </div>

      {/* Bottom Pills */}
      {mode === 'preview' ? (
        <div className="absolute bottom-gutter-sm left-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            조성계획도 참고 · 수업용 가상 안내도
          </span>
        </div>
      ) : (
        <>
          <div className="absolute bottom-gutter-sm left-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className="font-label text-label-sm text-light-on-surface-variant">
              현재 위치 · 웰컴센터 부근
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenStampTour}
            className="absolute bottom-gutter-sm right-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-accent text-on-accent shadow-sm flex items-center gap-gutter-xs transition-transform duration-state-change ease-state-change hover:scale-105 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              qr_code_2
            </span>
            <span className="font-label text-label-sm">스탬프 투어</span>
          </button>
        </>
      )}
    </section>
  );
};
