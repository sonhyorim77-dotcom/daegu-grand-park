import React, { useState } from 'react';
import { DAEGU_EMBLEM_URL } from '../data/parkData';

interface TopBrandBarProps {
  title?: string;
  onLogoClick: () => void;
  onBackClick?: () => void;
  backLabel?: string;
  rightSlot?: React.ReactNode;
  fullBleedNegativeMargins?: boolean;
}

export const TopBrandBar: React.FC<TopBrandBarProps> = ({
  title = '대구대공원',
  onLogoClick,
  onBackClick,
  backLabel = '이전 화면',
  rightSlot,
  fullBleedNegativeMargins = true,
}) => {
  const [emblemError, setEmblemError] = useState(false);

  return (
    <header
      className={`sticky top-0 z-30 ${
        fullBleedNegativeMargins ? '-mx-page-margin -mt-gutter-lg' : 'w-full'
      } px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm`}
    >
      <div className="flex items-center gap-gutter-sm min-w-0">
        {onBackClick && (
          <button
            type="button"
            onClick={onBackClick}
            aria-label={backLabel}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer shrink-0"
        >
          {!emblemError ? (
            <img
              src={DAEGU_EMBLEM_URL}
              alt="대구대공원 로고"
              referrerPolicy="no-referrer"
              onError={() => setEmblemError(true)}
              className="w-7 h-7 object-contain block shrink-0"
            />
          ) : (
            <span className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                park
              </span>
            </span>
          )}
          <span className="font-title text-title-md text-light-primary whitespace-nowrap">
            {title}
          </span>
        </button>
      </div>
      {rightSlot && <div className="flex items-center shrink-0">{rightSlot}</div>}
    </header>
  );
};
