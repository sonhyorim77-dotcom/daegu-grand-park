export const DAEGU_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD64V9idMEs4bu-Ndchnlei9aNLP_COHBfmAKBN6iUXiPUwxRrx7ypYZZunviL92FHMzvAzwpLgpgwQAnTcye17KDJB6WsWqvIChaxzCDGofUhXOsqUHsHHlGh5WiWYWY8qQ4c957EP8hCfYOCIWhFW4MjIWosIVe8yQIx5iYLGnQr6LIYSIOPlT9f3bCI1iv1YFhMbYiABeOSg5HfujT3_iftp9dNRcjs8M5op4w42k9Y_bNU';

export const DAEGU_EMBLEM_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCwa-qB239N1418mHXZi84ctAXncRFWgLZxy3Yc2I6wL7hiCUMwRaORlItjV0aiJ5jgr8UxBIrOdszNlu8HMy0HxyBB-Uj9e9UPGGdAlwQ3FLJyrJF7Vb-JAC3-AOlpmCaKQdV2azUqwx5I4tqdLCVb0aJzPfZd618nLOvc3ByRghSQbkvoNJb_oFdLQBIgb_izdZM8cvuq_UvaAHGCU-TEzwQN3cNr2yj0CXXMdT9jou9GayxENg';

export const PARK_MAP_IMG_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDdyQo7nGMXfElmCQScbPlKU9ISdAEZZln1w9r7qe43S--7tYHahGkoaa3FBcQAAL8l9X2_2Piy5eAtxqge4ah4HnPdHFWLmP4yfjsnTByJxiBfIGnEjSlWqwp4Am26wTxAuuK4f2nQ1wSaXqfkkhmaCuDOk8Iq5rYRYLBfc8-iZIwpNjkvQBVsMHhrJt0aR0E9UmGMwzU8hrGuDBkNsx21nVGefH2TOmoXTYv5ol5w5ro4bvIX_6y3VoHJCmspauI';

export type ScreenId =
  | 'splash'
  | 'companion'
  | 'duration'
  | 'recommended-course'
  | 'park-map'
  | 'zone-detail'
  | 'park-rules'
  | 'stamp-tour';

export type CompanionType = 'family' | 'friends' | 'pet' | 'alone';
export type DurationType = '30m' | '1h' | '2h';
export type ZoneId = 'green' | 'blue' | 'red' | 'hurest' | 'kingdom' | 'pet' | 'welcome';
export type FilterCategory = 'all' | 'zoo' | 'rest' | 'pet';

export interface CompanionOption {
  id: CompanionType;
  title: string;
  subtitle: string;
  icon: string;
  iconBgClass: string;
}

export const COMPANION_OPTIONS: CompanionOption[] = [
  {
    id: 'family',
    title: '아이와 함께 가족',
    subtitle: '동물의 왕국과 완만한 산책로 중심',
    icon: 'family_restroom',
    iconBgClass: 'bg-light-primary-container text-light-primary',
  },
  {
    id: 'friends',
    title: '친구 또는 연인',
    subtitle: '중앙 호수와 동물 밸리 포토 스팟',
    icon: 'group',
    iconBgClass: 'bg-light-primary-container text-light-primary',
  },
  {
    id: 'pet',
    title: '반려동물과 함께',
    subtitle: '반려동물 테마파크와 숲길 코스',
    icon: 'pets',
    iconBgClass: 'bg-accent-soft text-on-accent',
  },
  {
    id: 'alone',
    title: '혼자서 여유롭게',
    subtitle: '휴레스트존과 호수 주변 힐링 산책',
    icon: 'directions_walk',
    iconBgClass: 'bg-park-green-soft text-light-on-surface',
  },
];

export interface DurationOption {
  id: DurationType;
  title: string;
  subtitle: string;
  icon: string;
  iconBgClass: string;
}

export const DURATION_OPTIONS: DurationOption[] = [
  {
    id: '30m',
    title: '가볍게 30분',
    subtitle: '웰컴센터 · 중앙 호수 · 휴레스트존',
    icon: 'schedule',
    iconBgClass: 'bg-sky-blue-soft text-light-primary',
  },
  {
    id: '1h',
    title: '알차게 1시간',
    subtitle: '그린밸리 · 블루밸리 · 레드밸리 대표 코스',
    icon: 'timer',
    iconBgClass: 'bg-sky-blue-soft text-light-primary',
  },
  {
    id: '2h',
    title: '여유롭게 2시간 이상',
    subtitle: '전 구역 여유롭게 둘러보는 풀코스',
    icon: 'park',
    iconBgClass: 'bg-park-green-soft text-light-on-surface',
  },
];

export const DURATION_LABELS: Record<DurationType, string> = {
  '30m': '가볍게 30분',
  '1h': '알차게 1시간',
  '2h': '여유롭게 2시간 이상',
};

export const COMPANION_COURSE_COPY: Record<
  CompanionType,
  {
    titleLines: [string, string];
    desc: string;
    routeOrder: ZoneId[];
    initialZone: ZoneId;
  }
> = {
  family: {
    titleLines: ['아이와 함께 즐기는', '동물원 추천 코스'],
    desc: '입구와 웰컴센터에서 출발해 그린밸리, 블루밸리, 레드밸리와 동물의 왕국을 둘러보세요.',
    routeOrder: ['green', 'blue', 'red', 'kingdom'],
    initialZone: 'green',
  },
  friends: {
    titleLines: ['함께 사진 찍기 좋은', '호수·밸리 산책 코스'],
    desc: '중앙 호수 풍경을 지나 그린밸리, 블루밸리, 레드밸리까지 이어지는 대표 산책로예요.',
    routeOrder: ['green', 'blue', 'red'],
    initialZone: 'green',
  },
  pet: {
    titleLines: ['반려동물과 걷기 좋은', '테마파크 힐링 코스'],
    desc: '반려동물 테마파크에서 출발해 웰컴센터와 중앙 호수 주변 숲길을 편안하게 걸어보세요.',
    routeOrder: ['pet', 'hurest', 'welcome'],
    initialZone: 'pet',
  },
  alone: {
    titleLines: ['혼자서 여유롭게 걷는', '숲속 휴레스트 코스'],
    desc: '웰컴센터를 지나 휴레스트존과 그린밸리, 블루밸리를 천천히 산책하는 힐링 코스예요.',
    routeOrder: ['hurest', 'green', 'blue'],
    initialZone: 'hurest',
  },
};

export interface ZoneScheduleItem {
  title: string;
  location: string;
  badgeText: string;
  badgeClass: string;
  tabular?: boolean;
}

export interface ZoneFacilityItem {
  icon: string;
  iconColorClass: string;
  label: string;
}

export interface ZoneSummary {
  id: ZoneId;
  category: Exclude<FilterCategory, 'all'>;
  title: string;
  pinSublabel: string;
  pinDotClass: string;
  badge: string;
  badgeBgClass: string;
  desc: string;
  voicePrompt: string;
  detailScreen: 'zone-detail' | 'park-rules';
  detail?: {
    headerBadge: string;
    headerBadgeClass: string;
    heroBgClass: string;
    heroIcon: string;
    heroIconColorClass: string;
    subtitle: string;
    description: string;
    sectionTitle: string;
    highlights: ZoneScheduleItem[];
    facilities: ZoneFacilityItem[];
  };
}

export const ZONES: Record<ZoneId, ZoneSummary> = {
  green: {
    id: 'green',
    category: 'zoo',
    title: '그린밸리',
    pinSublabel: '초식동물',
    pinDotClass: 'bg-park-green',
    badge: '초식동물 · 도보 약 8분',
    badgeBgClass: 'bg-park-green-soft text-light-on-surface',
    desc: '기린, 코끼리, 얼룩말 등 초식동물들이 넓은 초원을 거니는 대표 구역이에요.',
    voicePrompt: '웰컴센터에서 오른쪽 완만한 숲길을 따라 8분 이동하면 그린밸리 초식동물 구역에 도착합니다.',
    detailScreen: 'zone-detail',
    detail: {
      headerBadge: '초식동물 구역',
      headerBadgeClass: 'bg-park-green-soft text-light-on-surface',
      heroBgClass: 'bg-park-green-soft',
      heroIcon: 'forest',
      heroIconColorClass: 'text-park-green',
      subtitle: '웰컴센터에서 도보 약 8분 · 완만한 숲길',
      description:
        '기린, 코끼리, 얼룩말 등 초식동물들이 넓은 초원을 거니는 대구대공원의 대표 관람 구역이에요. 유모차와 휠체어도 편하게 이동할 수 있어요.',
      sectionTitle: '오늘의 동물 생태 설명회',
      highlights: [
        {
          title: '아시아 코끼리 먹이주기',
          location: '코끼리 방사장 앞 전망대',
          badgeText: '11:30',
          badgeClass: 'bg-accent-soft text-on-accent',
          tabular: true,
        },
        {
          title: '기린 생태 이야기',
          location: '초식동물 데크 쉼터',
          badgeText: '14:00',
          badgeClass: 'bg-light-primary-container text-light-on-primary-container',
          tabular: true,
        },
      ],
      facilities: [
        { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
        { icon: 'child_friendly', iconColorClass: 'text-light-primary', label: '수유실' },
        { icon: 'deck', iconColorClass: 'text-park-green', label: '그늘 쉼터' },
      ],
    },
  },
  blue: {
    id: 'blue',
    category: 'zoo',
    title: '블루밸리',
    pinSublabel: '조류·습지',
    pinDotClass: 'bg-light-primary',
    badge: '조류·습지 · 도보 약 14분',
    badgeBgClass: 'bg-sky-blue-soft text-light-on-primary-container',
    desc: '중앙 호수와 이어진 습지 생태관에서 다양한 물새와 조류를 가까이서 관찰해요.',
    voicePrompt: '중앙 호수 북쪽 수변 데크길을 따라 걸으면 블루밸리 조류 습지 구역이 나옵니다.',
    detailScreen: 'zone-detail',
    detail: {
      headerBadge: '조류·습지 구역',
      headerBadgeClass: 'bg-sky-blue-soft text-light-on-primary-container',
      heroBgClass: 'bg-sky-blue-soft',
      heroIcon: 'water',
      heroIconColorClass: 'text-light-primary',
      subtitle: '웰컴센터에서 도보 약 14분 · 수변 데크길',
      description:
        '중앙 호수와 이어진 습지 생태관에서 플라밍고, 두루미, 수달 등 물과 함께 사는 친구들을 가까이서 만나요.',
      sectionTitle: '오늘의 동물 생태 설명회',
      highlights: [
        {
          title: '수달 수영·먹이 시간',
          location: '블루밸리 수달 생태관',
          badgeText: '11:00',
          badgeClass: 'bg-accent-soft text-on-accent',
          tabular: true,
        },
        {
          title: '물새 비행 관찰 해설',
          location: '습지 나무 데크',
          badgeText: '14:30',
          badgeClass: 'bg-light-primary-container text-light-on-primary-container',
          tabular: true,
        },
      ],
      facilities: [
        { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
        { icon: 'photo_camera', iconColorClass: 'text-light-primary', label: '호수 포토존' },
        { icon: 'water_drop', iconColorClass: 'text-park-green', label: '음수대' },
      ],
    },
  },
  red: {
    id: 'red',
    category: 'zoo',
    title: '레드밸리',
    pinSublabel: '맹수류',
    pinDotClass: 'bg-accent',
    badge: '맹수류 · 도보 약 20분',
    badgeBgClass: 'bg-accent-soft text-on-accent',
    desc: '호랑이, 사자 등 대형 맹수들의 역동적인 모습을 만날 수 있는 인기 구역이에요.',
    voicePrompt: '블루밸리에서 왼쪽 언덕 전망대 길을 따라 6분 더 올라가면 레드밸리 맹수류 구역입니다.',
    detailScreen: 'zone-detail',
    detail: {
      headerBadge: '맹수류 구역',
      headerBadgeClass: 'bg-accent-soft text-on-accent',
      heroBgClass: 'bg-accent-soft',
      heroIcon: 'pets',
      heroIconColorClass: 'text-on-accent',
      subtitle: '웰컴센터에서 도보 약 20분 · 언덕 전망대',
      description:
        '호랑이, 사자, 퓨마 등 대형 맹수들의 역동적인 움직임을 입체 관람 데크에서 안전하게 만나는 구역이에요.',
      sectionTitle: '오늘의 동물 생태 설명회',
      highlights: [
        {
          title: '한국호랑이 행동풍부화',
          location: '레드밸리 유리 전망대',
          badgeText: '13:30',
          badgeClass: 'bg-accent-soft text-on-accent',
          tabular: true,
        },
        {
          title: '아프리카 사자 사육사 토크',
          location: '사자 바위 쉼터 앞',
          badgeText: '15:30',
          badgeClass: 'bg-light-primary-container text-light-on-primary-container',
          tabular: true,
        },
      ],
      facilities: [
        { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
        { icon: 'local_cafe', iconColorClass: 'text-light-primary', label: '음료 자판기' },
        { icon: 'deck', iconColorClass: 'text-park-green', label: '전망 쉼터' },
      ],
    },
  },
  hurest: {
    id: 'hurest',
    category: 'rest',
    title: '휴레스트존',
    pinSublabel: '숲속 휴식',
    pinDotClass: 'bg-park-green',
    badge: '숲속 휴식 · 도보 약 6분',
    badgeBgClass: 'bg-park-green-soft text-light-on-surface',
    desc: '울창한 나무 그늘 아래 벤치와 쉼터가 마련된 조용한 숲속 힐링 공간이에요.',
    voicePrompt: '웰컴센터 오른쪽 소나무 숲길을 따라 6분 걸으면 조용한 휴레스트존 쉼터가 나옵니다.',
    detailScreen: 'zone-detail',
    detail: {
      headerBadge: '숲속 휴식 구역',
      headerBadgeClass: 'bg-park-green-soft text-light-on-surface',
      heroBgClass: 'bg-park-green-soft',
      heroIcon: 'park',
      heroIconColorClass: 'text-park-green',
      subtitle: '웰컴센터에서 도보 약 6분 · 피톤치드 숲길',
      description:
        '울창한 소나무와 참나무 그늘 아래에서 바람 소리를 들으며 잠시 쉬어가는 조용한 숲속 힐링 공간이에요.',
      sectionTitle: '추천 체험 포인트',
      highlights: [
        {
          title: '맨발 황톳길 산책',
          location: '세족장 무료 이용 가능',
          badgeText: '상시 개방',
          badgeClass: 'bg-park-green-soft text-light-on-surface',
        },
        {
          title: '호수 전망 해먹 쉼터',
          location: '중앙 호수가 내려다보이는 데크',
          badgeText: '무료 휴식',
          badgeClass: 'bg-light-primary-container text-light-on-primary-container',
        },
      ],
      facilities: [
        { icon: 'deck', iconColorClass: 'text-park-green', label: '그늘 벤치' },
        { icon: 'water_drop', iconColorClass: 'text-light-primary', label: '음수대' },
        { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
      ],
    },
  },
  kingdom: {
    id: 'kingdom',
    category: 'rest',
    title: '동물의 왕국',
    pinSublabel: '어린이 놀이터',
    pinDotClass: 'bg-accent',
    badge: '어린이 놀이터 · 도보 약 10분',
    badgeBgClass: 'bg-accent-soft text-on-accent',
    desc: '아이들이 뛰어놀 수 있는 동물 테마 놀이터와 가족 휴게 공간이 있어요.',
    voicePrompt: '중앙 호수 왼쪽 평지 산책로를 따라 10분 이동하면 동물의 왕국 어린이 놀이터입니다.',
    detailScreen: 'zone-detail',
    detail: {
      headerBadge: '어린이 놀이터',
      headerBadgeClass: 'bg-accent-soft text-on-accent',
      heroBgClass: 'bg-accent-soft',
      heroIcon: 'toys',
      heroIconColorClass: 'text-on-accent',
      subtitle: '웰컴센터에서 도보 약 10분 · 유모차 평지',
      description:
        '동물 모양 미끄럼틀과 모래 놀이터, 가족 피크닉 테이블이 모여 있어 아이와 함께 방문한 가족에게 가장 인기 있는 공간이에요.',
      sectionTitle: '어린이 체험 시설',
      highlights: [
        {
          title: '코끼리 모험 놀이터',
          location: '만 3세~10세 안전 탄성 바닥',
          badgeText: '무료 이용',
          badgeClass: 'bg-park-green-soft text-light-on-surface',
        },
        {
          title: '가족 피크닉 잔디밭',
          location: '돗자리 쉼터 및 그늘막 구역',
          badgeText: '상시 개방',
          badgeClass: 'bg-light-primary-container text-light-on-primary-container',
        },
      ],
      facilities: [
        { icon: 'child_friendly', iconColorClass: 'text-light-primary', label: '수유실' },
        { icon: 'wc', iconColorClass: 'text-light-primary', label: '어린이 화장실' },
        { icon: 'restaurant', iconColorClass: 'text-park-green', label: '간식 매점' },
      ],
    },
  },
  pet: {
    id: 'pet',
    category: 'pet',
    title: '반려동물 테마파크',
    pinSublabel: '반려동물 전용',
    pinDotClass: 'bg-light-primary',
    badge: '반려동물 전용 · 도보 약 5분',
    badgeBgClass: 'bg-light-primary-container text-light-on-primary-container',
    desc: '반려견과 함께 목줄 없이 안전하게 뛰어놀 수 있는 전용 잔디 마당이에요.',
    voicePrompt: '웰컴센터 왼쪽 산책로에서 도보 5분 거리에 반려동물 테마파크가 있습니다.',
    detailScreen: 'zone-detail',
    detail: {
      headerBadge: '반려동물 전용',
      headerBadgeClass: 'bg-light-primary-container text-light-on-primary-container',
      heroBgClass: 'bg-light-primary-container',
      heroIcon: 'sound_detection_dog_barking',
      heroIconColorClass: 'text-light-primary',
      subtitle: '웰컴센터에서 도보 약 5분 · 전용 잔디 마당',
      description:
        '중·소형견과 대형견 운동장이 분리되어 있어 반려견이 안전하고 신나게 뛰어놀 수 있는 대구대공원 전용 공간이에요.',
      sectionTitle: '전용 운동장 안내',
      highlights: [
        {
          title: '중·소형견 잔디 놀이터',
          location: '체중 10kg 이하 · 이중 안전문',
          badgeText: '입장 무료',
          badgeClass: 'bg-park-green-soft text-light-on-surface',
        },
        {
          title: '대형견 어질리티 존',
          location: '체중 10kg 초과 · 장애물 코스',
          badgeText: '상시 개방',
          badgeClass: 'bg-light-primary-container text-light-on-primary-container',
        },
      ],
      facilities: [
        { icon: 'water_drop', iconColorClass: 'text-light-primary', label: '반려견 음수대' },
        { icon: 'shower', iconColorClass: 'text-light-primary', label: '발 씻는 곳' },
        { icon: 'delete', iconColorClass: 'text-park-green', label: '배변 봉투함' },
      ],
    },
  },
  welcome: {
    id: 'welcome',
    category: 'rest',
    title: '웰컴센터',
    pinSublabel: '안내·편의시설',
    pinDotClass: 'bg-light-primary',
    badge: '안내·편의시설 · 도보 1분',
    badgeBgClass: 'bg-light-primary-container text-light-on-primary-container',
    desc: '유모차·휠체어 대여, 수유실, 물품보관함과 공원 안내 데스크가 있어요.',
    voicePrompt: '정문 입구에서 바로 앞 웰컴센터에서 유모차 대여와 공원 안내를 받으실 수 있습니다.',
    detailScreen: 'park-rules',
  },
};

export interface StampZone {
  id: 'welcome' | 'green' | 'blue' | 'red';
  label: string;
  collectedBgClass: string;
  collectedBorderClass: string;
  collectedIconBgClass: string;
  collectedTextClass: string;
  collectedStatusClass: string;
  pendingIconBgClass: string;
}

export const STAMP_ZONES: StampZone[] = [
  {
    id: 'welcome',
    label: '웰컴센터',
    collectedBgClass: 'bg-light-primary-container',
    collectedBorderClass: 'border-2 border-light-primary',
    collectedIconBgClass: 'bg-light-primary text-light-on-primary',
    collectedTextClass: 'text-light-on-primary-container',
    collectedStatusClass: 'text-light-primary',
    pendingIconBgClass: 'bg-light-primary-container text-light-primary',
  },
  {
    id: 'green',
    label: '그린밸리',
    collectedBgClass: 'bg-park-green-soft',
    collectedBorderClass: 'border-2 border-park-green',
    collectedIconBgClass: 'bg-park-green text-light-on-primary',
    collectedTextClass: 'text-light-on-surface',
    collectedStatusClass: 'text-light-on-surface-variant',
    pendingIconBgClass: 'bg-park-green-soft text-park-green',
  },
  {
    id: 'blue',
    label: '블루밸리',
    collectedBgClass: 'bg-light-primary-container',
    collectedBorderClass: 'border-2 border-light-primary',
    collectedIconBgClass: 'bg-light-primary text-light-on-primary',
    collectedTextClass: 'text-light-on-primary-container',
    collectedStatusClass: 'text-light-primary',
    pendingIconBgClass: 'bg-sky-blue-soft text-light-primary',
  },
  {
    id: 'red',
    label: '레드밸리',
    collectedBgClass: 'bg-light-primary-container',
    collectedBorderClass: 'border-2 border-light-primary',
    collectedIconBgClass: 'bg-light-primary text-light-on-primary',
    collectedTextClass: 'text-light-on-primary-container',
    collectedStatusClass: 'text-light-primary',
    pendingIconBgClass: 'bg-accent-soft text-on-accent',
  },
];
