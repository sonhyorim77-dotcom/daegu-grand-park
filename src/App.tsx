import { useCallback, useEffect, useState } from 'react';
import {
  CompanionType,
  DurationType,
  getRecommendedCourse,
  ScreenId,
  STAMP_ZONES,
  StampZone,
  ZoneId,
  ZONES,
} from './data/parkData';
import { CompanionScreen } from './screens/CompanionScreen';
import { DurationScreen } from './screens/DurationScreen';
import { ParkMapScreen } from './screens/ParkMapScreen';
import { ParkRulesScreen } from './screens/ParkRulesScreen';
import { RecommendedCourseScreen } from './screens/RecommendedCourseScreen';
import { SplashScreen } from './screens/SplashScreen';
import { StampTourScreen } from './screens/StampTourScreen';
import { ZoneDetailScreen } from './screens/ZoneDetailScreen';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    if (typeof fallback === 'string') return raw as unknown as T;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

interface RouteState {
  screen: ScreenId;
  detailZone: ZoneId;
}

function parseHashRoute(): RouteState {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash === 'companion') return { screen: 'companion', detailZone: 'green' };
  if (hash === 'duration') return { screen: 'duration', detailZone: 'green' };
  if (hash === 'recommended-course') return { screen: 'recommended-course', detailZone: 'green' };
  if (hash === 'park-map') return { screen: 'park-map', detailZone: 'green' };
  if (hash === 'park-rules') return { screen: 'park-rules', detailZone: 'green' };
  if (hash === 'stamp-tour') return { screen: 'stamp-tour', detailZone: 'green' };
  if (hash.startsWith('zone/')) {
    const candidate = hash.slice(5) as ZoneId;
    if (ZONES[candidate]?.detail) {
      return { screen: 'zone-detail', detailZone: candidate };
    }
  }
  return { screen: 'splash', detailZone: 'green' };
}

function buildHash(screen: ScreenId, detailZone: ZoneId): string {
  if (screen === 'zone-detail') return `#zone/${detailZone}`;
  return `#${screen}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [companion, setCompanion] = useState<CompanionType>(() =>
    readStorage<CompanionType>('dgp_companion', 'family')
  );
  const [duration, setDuration] = useState<DurationType>(() =>
    readStorage<DurationType>('dgp_duration', '1h')
  );
  const [selectedZone, setSelectedZone] = useState<ZoneId>('green');
  const [isGuiding, setIsGuiding] = useState(false);
  const [collectedStamps, setCollectedStamps] = useState<StampZone['id'][]>(() =>
    readStorage<StampZone['id'][]>('dgp_stamps_v2', [])
  );

  const speakPrompt = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.98;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore speech synthesis restrictions
    }
  }, []);

  const stopSpeech = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }, []);

  const navigateTo = useCallback((screen: ScreenId, detailZone: ZoneId = 'green') => {
    const nextHash = buildHash(screen, detailZone);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setRoute({ screen, detailZone });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('popstate', onHashOrPop);
    window.addEventListener('hashchange', onHashOrPop);
    return () => {
      window.removeEventListener('popstate', onHashOrPop);
      window.removeEventListener('hashchange', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const handleSelectCompanion = (value: CompanionType) => {
    setCompanion(value);
    writeStorage('dgp_companion', value);
  };

  const handleSelectDuration = (value: DurationType) => {
    setDuration(value);
    writeStorage('dgp_duration', value);
  };

  const handleStartFromRecommendation = () => {
    const recommendedZone = getRecommendedCourse(companion, duration).initialZone;
    setSelectedZone(recommendedZone);
    setIsGuiding(false);
    stopSpeech();
    navigateTo('park-map');
  };

  const handleSelectZoneOnMap = (zone: ZoneId) => {
    setSelectedZone(zone);
    if (isGuiding) {
      speakPrompt(ZONES[zone].voicePrompt);
    }
  };

  const handleToggleGuiding = () => {
    const next = !isGuiding;
    setIsGuiding(next);
    if (next) {
      speakPrompt(ZONES[selectedZone].voicePrompt);
    } else {
      stopSpeech();
    }
  };

  const handleOpenZoneDetail = (zone: ZoneId) => {
    const target = ZONES[zone];
    if (!target) return;
    if (target.detailScreen === 'park-rules') {
      navigateTo('park-rules');
      return;
    }
    navigateTo('zone-detail', zone);
  };

  const handleGuideToZone = (zone: ZoneId) => {
    setSelectedZone(zone);
    setIsGuiding(true);
    speakPrompt(ZONES[zone].voicePrompt);
    navigateTo('park-map');
  };

  const handleCollectStamp = (stampId: StampZone['id']) => {
    setCollectedStamps((prev) => {
      const next = prev.includes(stampId)
        ? prev.filter((id) => id !== stampId)
        : [...prev, stampId];
      writeStorage('dgp_stamps_v2', next);
      return next;
    });
  };

  const handleScanNextStamp = () => {
    setCollectedStamps((prev) => {
      const nextZone = STAMP_ZONES.find((z) => !prev.includes(z.id));
      if (!nextZone) return prev;
      const next = [...prev, nextZone.id];
      writeStorage('dgp_stamps_v2', next);
      return next;
    });
  };

  return (
    <div className="min-h-screen w-full bg-light-surface-container flex flex-col items-center justify-center md:py-6">
      <main className="min-h-screen md:min-h-[844px] w-full max-w-[390px] mx-auto bg-light-surface md:rounded-[28px] md:shadow-lg md:border md:border-light-outline-variant overflow-x-clip">
        {route.screen === 'splash' && (
          <SplashScreen onStart={() => navigateTo('companion')} />
        )}

        {route.screen === 'companion' && (
          <CompanionScreen
            selectedCompanion={companion}
            onSelectCompanion={handleSelectCompanion}
            onNext={() => navigateTo('duration')}
            onSkip={() => navigateTo('recommended-course')}
            onGoSplash={() => navigateTo('splash')}
          />
        )}

        {route.screen === 'duration' && (
          <DurationScreen
            selectedDuration={duration}
            onSelectDuration={handleSelectDuration}
            onNext={() => navigateTo('recommended-course')}
            onBack={() => navigateTo('companion')}
            onSkip={() => navigateTo('recommended-course')}
            onGoSplash={() => navigateTo('splash')}
          />
        )}

        {route.screen === 'recommended-course' && (
          <RecommendedCourseScreen
            companion={companion}
            duration={duration}
            onStartTour={handleStartFromRecommendation}
            onGoSplash={() => navigateTo('splash')}
          />
        )}

        {route.screen === 'park-map' && (
          <ParkMapScreen
            companion={companion}
            duration={duration}
            selectedZone={selectedZone}
            isGuiding={isGuiding}
            onSelectZone={handleSelectZoneOnMap}
            onToggleGuiding={handleToggleGuiding}
            onOpenZoneDetail={handleOpenZoneDetail}
            onOpenRules={() => navigateTo('park-rules')}
            onChangeCourse={() => navigateTo('companion')}
            onOpenStampTour={() => navigateTo('stamp-tour')}
          />
        )}

        {route.screen === 'zone-detail' && (
          <ZoneDetailScreen
            zoneId={route.detailZone}
            onBackToMap={() => navigateTo('park-map')}
            onGuideToZone={handleGuideToZone}
          />
        )}

        {route.screen === 'park-rules' && (
          <ParkRulesScreen onBackToMap={() => navigateTo('park-map')} />
        )}

        {route.screen === 'stamp-tour' && (
          <StampTourScreen
            collectedStamps={collectedStamps}
            onCollectStamp={handleCollectStamp}
            onScanNextStamp={handleScanNextStamp}
            onBackToMap={() => navigateTo('park-map')}
          />
        )}
      </main>
    </div>
  );
}
