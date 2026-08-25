/**
 * HANRORO (한로로) ARCHIVE - MAIN APPLICATION SCRIPT
 */

// Initial Curated Dataset for Han Roro Videos
// ✅ All YouTube IDs verified via oEmbed API (2026-08-25)
const INITIAL_VIDEOS = [
  // ── MV (공식 뮤직비디오) ──────────────────────────────────────────────────
  {
    id: "Tos8R9Tcem8",
    ytId: "Tos8R9Tcem8",
    title: "[MV] 한로로 (HANRORO) - 너와 나(You and I)",
    category: "mv",
    tags: ["너와나", "MV", "공식", "2026"],
    date: "2026-05-01",
    views: "",
    desc: "한로로의 최신 공식 뮤직비디오 '너와 나(You and I)'. 서울재즈페스티벌에서도 선보인 따뜻한 듀엣 감성의 신곡입니다.",
    songKey: "너와나"
  },
  {
    id: "qrzKsS-4lZo",
    ytId: "qrzKsS-4lZo",
    title: "[MV] 한로로 (HANRORO) - 게임 오버 ? (GAME OVER ?)",
    category: "mv",
    tags: ["게임오버", "MV", "공식"],
    date: "2025-09-01",
    views: "",
    desc: "한로로의 공식 뮤직비디오 '게임 오버 ?'. 강렬한 사운드와 감각적인 영상미가 어우러진 MV입니다.",
    songKey: "게임오버"
  },
  {
    id: "Gofn_ULNd5Q",
    ytId: "Gofn_ULNd5Q",
    title: "[MV] 한로로 (HANRORO) - 1111",
    category: "mv",
    tags: ["1111", "MV", "공식"],
    date: "2025-03-01",
    views: "",
    desc: "한로로의 공식 뮤직비디오 '1111'. 특별한 날을 기억하는 섬세한 감정선이 담긴 뮤직비디오입니다.",
    songKey: "1111"
  },

  // ── LIVE (라이브 & 페스티벌) ─────────────────────────────────────────────
  {
    id: "1sUZ2nvTv3w",
    ytId: "1sUZ2nvTv3w",
    title: "[LIVE] 한로로 (HANRORO) - 입춘 (GREENCAMP FESTIVAL 2026)",
    category: "live",
    tags: ["입춘", "그린캠프", "페스티벌", "라이브", "2026"],
    date: "2026-06-01",
    views: "",
    desc: "그린캠프 페스티벌 2026에서 펼쳐진 한로로의 데뷔 대표곡 '입춘' 라이브 무대. 야외 관객들과 함께한 뭉클한 공연입니다.",
    songKey: "입춘"
  },
  {
    id: "o2AerjfAwj4",
    ytId: "o2AerjfAwj4",
    title: "[LIVE] 한로로 (HANRORO) - 게임 오버 ? + 1111 (GREENCAMP FESTIVAL 2026)",
    category: "live",
    tags: ["게임오버", "1111", "그린캠프", "페스티벌", "라이브", "2026"],
    date: "2026-06-01",
    views: "",
    desc: "그린캠프 페스티벌 2026에서 선보인 '게임 오버 ?'와 '1111' 연속 라이브 무대.",
    songKey: "게임오버"
  },
  {
    id: "MoxCleGRKDU",
    ytId: "MoxCleGRKDU",
    title: "[LIVE] 한로로 (HANRORO) - 너와 나 (The 18th Seoul Jazz Festival 2026)",
    category: "live",
    tags: ["너와나", "서울재즈페스티벌", "라이브", "2026"],
    date: "2026-05-24",
    views: "",
    desc: "제18회 서울재즈페스티벌에서 선보인 '너와 나' 라이브. 재즈페스티벌 분위기와 한로로 특유의 감성이 어우러진 특별한 무대입니다.",
    songKey: "너와나"
  },
  {
    id: "Xen71iW5fFE",
    ytId: "Xen71iW5fFE",
    title: "[LIVE] 한로로 (HANRORO) - 정류장 (The 18th Seoul Jazz Festival 2026)",
    category: "live",
    tags: ["정류장", "서울재즈페스티벌", "라이브", "2026"],
    date: "2026-05-24",
    views: "",
    desc: "제18회 서울재즈페스티벌에서 선보인 '정류장' 라이브. 잔잔하고 감성적인 무대로 관객들의 마음을 사로잡았습니다.",
    songKey: "정류장"
  },
  {
    id: "E40oOvprPfw",
    ytId: "E40oOvprPfw",
    title: "[LIVE] 한로로 (HANRORO) - 하루살이, 귀가, 집 [더 글로우 2026]",
    category: "live",
    tags: ["하루살이", "귀가", "집", "더글로우", "페스티벌", "2026"],
    date: "2026-04-01",
    views: "",
    desc: "더 글로우 2026에서 선보인 '하루살이', '귀가', '집' 연속 라이브 무대. 한로로의 대표 트랙들을 한자리에서 감상할 수 있는 풀세션입니다.",
    songKey: "집"
  },

  // ── INTERVIEW / BEHIND (비하인드 & 인터뷰) ──────────────────────────────
  {
    id: "HIfuOsiHLLY",
    ytId: "HIfuOsiHLLY",
    title: "[BEHIND] 한로로 (HANRORO) - 서울재즈페스티벌 (The 18th Seoul Jazz Festival 2026)",
    category: "interview",
    tags: ["비하인드", "서울재즈페스티벌", "2026"],
    date: "2026-05-26",
    views: "",
    desc: "제18회 서울재즈페스티벌 백스테이지 비하인드. 공연 준비부터 무대 뒤 한로로의 모습을 담은 영상입니다.",
    songKey: null
  },
  {
    id: "OTV0MC2FimI",
    ytId: "OTV0MC2FimI",
    title: "[BEHIND] 한로로 (HANRORO) - 더 글로우 2026 (THE GLOW 2026)",
    category: "interview",
    tags: ["비하인드", "더글로우", "2026"],
    date: "2026-04-05",
    views: "",
    desc: "더 글로우 2026 비하인드 영상. 페스티벌 무대 준비 과정과 한로로의 무대 전 루틴을 담았습니다.",
    songKey: null
  },
  {
    id: "SCOSC_xTkqE",
    ytId: "SCOSC_xTkqE",
    title: "[BEHIND] 한로로 (HANRORO) - 게임 오버 ? (GAME OVER ?) MV",
    category: "interview",
    tags: ["비하인드", "게임오버", "MV촬영"],
    date: "2025-09-05",
    views: "",
    desc: "'게임 오버 ?' 뮤직비디오 촬영 비하인드. 콘셉트 기획부터 촬영 현장까지 세세하게 담아낸 메이킹 필름입니다.",
    songKey: "게임오버"
  },
  {
    id: "cMG9Ld7eo20",
    ytId: "cMG9Ld7eo20",
    title: "[BEHIND] 2% 와 사랑하게 될 거야",
    category: "interview",
    tags: ["비하인드", "사랑하게될거야", "인터뷰"],
    date: "2024-07-01",
    views: "",
    desc: "'사랑하게 될 거야' 관련 비하인드 스토리. 2%의 감성을 채워주는 한로로의 이야기를 담았습니다.",
    songKey: "사랑하게될거야"
  },
  {
    id: "kUpz3M2d0fU",
    ytId: "kUpz3M2d0fU",
    title: "[DEEP TALK] 한로로 New Single '애증'",
    category: "interview",
    tags: ["딥토크", "애증", "인터뷰"],
    date: "2025-01-01",
    views: "",
    desc: "신곡 '애증'에 대한 한로로의 깊은 이야기. 작사·작곡 과정과 곡에 담긴 감정을 진솔하게 털어놓는 딥토크 영상입니다.",
    songKey: "애증"
  },
  {
    id: "yNC6h7HDl6s",
    ytId: "yNC6h7HDl6s",
    title: "[ROROLOG.14] 스물일곱의 봄은 역시나 따사롭다",
    category: "interview",
    tags: ["로로그", "ROROLOG", "브이로그"],
    date: "2026-03-20",
    views: "",
    desc: "한로로의 스물일곱 번째 봄을 기록한 로로그 14번째 에피소드. 따스한 일상을 담담하게 담아냈습니다.",
    songKey: null
  },
  {
    id: "iEDlMQPr5e4",
    ytId: "iEDlMQPr5e4",
    title: "[당밤나밤2] EP.06 고선경 시인님과 타로카드로 사랑을 점치며 지새우는 밤",
    category: "interview",
    tags: ["당밤나밤", "토크", "인터뷰"],
    date: "2026-07-01",
    views: "",
    desc: "당밤나밤 시즌2 6화. 고선경 시인과 타로카드로 사랑을 점치며 함께 밤을 지새우는 감성 토크쇼입니다.",
    songKey: null
  },
  {
    id: "b0pixQzqXsE",
    ytId: "b0pixQzqXsE",
    title: "[당밤나밤2] EP.05 찰스엔터 찬미 님과 차 한잔 마시며 지새우는 밤",
    category: "interview",
    tags: ["당밤나밤", "토크"],
    date: "2026-06-15",
    views: "",
    desc: "당밤나밤 시즌2 5화. 찰스엔터 찬미 님과 따뜻한 차 한 잔을 나누며 이야기를 나눕니다.",
    songKey: null
  },
  {
    id: "9s4sggkb78g",
    ytId: "9s4sggkb78g",
    title: "[당밤나밤2] EP.04 레드벨벳 슬기 님과 실링왁스 만들며 지새우는 밤",
    category: "interview",
    tags: ["당밤나밤", "토크", "레드벨벳"],
    date: "2026-06-01",
    views: "",
    desc: "당밤나밤 시즌2 4화. 레드벨벳 슬기와 함께 실링왁스를 만들며 밤을 지새우는 특별한 콜라보 토크쇼입니다.",
    songKey: null
  },
  {
    id: "hnh9HYLN2_o",
    ytId: "hnh9HYLN2_o",
    title: "[당밤나밤2] EP.03 배현성 님과 청기 백기 대결로 지새우는 밤",
    category: "interview",
    tags: ["당밤나밤", "토크", "배현성"],
    date: "2026-05-15",
    views: "",
    desc: "당밤나밤 시즌2 3화. 배현성 님과 청기 백기 게임으로 유쾌하게 지새우는 밤의 이야기입니다.",
    songKey: null
  },
  {
    id: "OSbkZXiwexs",
    ytId: "OSbkZXiwexs",
    title: "[당밤나밤2] EP.02 최유리 님과 야광별 접으며 지새우는 밤",
    category: "interview",
    tags: ["당밤나밤", "토크", "최유리"],
    date: "2026-05-01",
    views: "",
    desc: "당밤나밤 시즌2 2화. 최유리 님과 야광별을 함께 접으며 이야기를 나누는 따뜻한 밤의 기록입니다.",
    songKey: null
  },
  {
    id: "AkE2SAzyCVA",
    ytId: "AkE2SAzyCVA",
    title: "[당밤나밤2] EP.01 아일릿 민주, 모카 님과 방 꾸미기 스티커로 지새우는 밤",
    category: "interview",
    tags: ["당밤나밤", "토크", "아일릿"],
    date: "2026-04-15",
    views: "",
    desc: "당밤나밤 시즌2 첫 번째 에피소드. 아일릿의 민주, 모카 님과 방 꾸미기 스티커를 붙이며 지새우는 밤입니다.",
    songKey: null
  },
  {
    id: "YytAUwpxRks",
    ytId: "YytAUwpxRks",
    title: "[로로의 생존법] 제5조 노래",
    category: "interview",
    tags: ["로로의생존법", "브이로그", "일상"],
    date: "2026-08-01",
    views: "",
    desc: "한로로의 생존법 시리즈 다섯 번째 이야기 - 노래. 음악이 삶의 버팀목이 되는 이유를 솔직하게 풀어냅니다.",
    songKey: null
  },
  {
    id: "yWAJ9X8sUzM",
    ytId: "yWAJ9X8sUzM",
    title: "[로로의 생존법] 제4조 산책",
    category: "interview",
    tags: ["로로의생존법", "브이로그", "일상"],
    date: "2026-07-20",
    views: "",
    desc: "한로로의 생존법 시리즈 네 번째 이야기 - 산책. 걷는 것이 주는 위로와 생각의 흐름을 담담하게 기록합니다.",
    songKey: null
  },
  {
    id: "w5rrdebwsQo",
    ytId: "w5rrdebwsQo",
    title: "[로로의 생존법] 제3조 커피",
    category: "interview",
    tags: ["로로의생존법", "브이로그", "일상"],
    date: "2026-07-10",
    views: "",
    desc: "한로로의 생존법 시리즈 세 번째 이야기 - 커피. 커피 한 잔으로 버티는 하루의 이야기를 감성적으로 담았습니다.",
    songKey: null
  },
  {
    id: "ywGXWnKxaMk",
    ytId: "ywGXWnKxaMk",
    title: "[로로의 생존법] 제2조 빙수",
    category: "interview",
    tags: ["로로의생존법", "브이로그", "일상"],
    date: "2026-07-01",
    views: "",
    desc: "한로로의 생존법 시리즈 두 번째 이야기 - 빙수. 더운 여름을 나는 달달한 방법에 대한 이야기입니다.",
    songKey: null
  },
  {
    id: "_q-0t--U6WI",
    ytId: "_q-0t--U6WI",
    title: "[로로의 생존법] 제1조 여행",
    category: "interview",
    tags: ["로로의생존법", "브이로그", "여행"],
    date: "2026-06-20",
    views: "",
    desc: "한로로의 생존법 시리즈 첫 번째 이야기 - 여행. 떠남이 주는 자유와 낯선 곳에서 찾는 나를 담은 브이로그입니다.",
    songKey: null
  },
  {
    id: "MbzGAo0xgZM",
    ytId: "MbzGAo0xgZM",
    title: "[로로의 생존법] 프롤로그",
    category: "interview",
    tags: ["로로의생존법", "브이로그"],
    date: "2026-06-15",
    views: "",
    desc: "한로로의 새 시리즈 '로로의 생존법' 프롤로그. 한로로만의 삶의 방식을 솔직하게 풀어나가는 시리즈의 시작입니다.",
    songKey: null
  },
  {
    id: "adHjtMW-980",
    ytId: "adHjtMW-980",
    title: "[Teaser] 한로로 (HANRORO) - 너와 나(You and I)",
    category: "interview",
    tags: ["너와나", "티저", "예고"],
    date: "2026-04-28",
    views: "",
    desc: "한로로 신곡 '너와 나(You and I)' 공식 티저 영상.",
    songKey: "너와나"
  },
  {
    id: "YJ6SMndw-yU",
    ytId: "YJ6SMndw-yU",
    title: "[Teaser] 한로로 (HANRORO) - 게임 오버 ? (GAME OVER ?)",
    category: "interview",
    tags: ["게임오버", "티저", "예고"],
    date: "2025-08-28",
    views: "",
    desc: "한로로 '게임 오버 ?' 공식 티저 영상.",
    songKey: "게임오버"
  },
  {
    id: "9QBkOZHJaiE",
    ytId: "9QBkOZHJaiE",
    title: "[Teaser] 한로로 (HANRORO) - 1111",
    category: "interview",
    tags: ["1111", "티저", "예고"],
    date: "2025-02-28",
    views: "",
    desc: "한로로 '1111' 공식 티저 영상.",
    songKey: "1111"
  },
  {
    id: "eE-xkT1Gm64",
    ytId: "eE-xkT1Gm64",
    title: "[ASMR] 대만 편의점 털이를 해봤습니대만",
    category: "interview",
    tags: ["ASMR", "브이로그", "대만", "여행"],
    date: "2024-10-01",
    views: "",
    desc: "한로로의 대만 여행 ASMR 영상. 대만 편의점 탐방을 통해 소소한 일상의 즐거움을 담아냈습니다.",
    songKey: null
  }
];

// Han Roro Lyrics Database
const LYRICS_DATABASE = {
  "입춘": {
    title: "입춘 (Let Me Love My Youth)",
    album: "데뷔 싱글 [입춘]",
    lyrics: `봄이 온대도 날 찾아오지 않아
시린 겨울 속에 나를 가둬두었나
차가운 바람이 불어와도
작은 온기를 찾아 헤매이네

나에게도 봄을 주오
나의 청춘에 꽃이 피어나게
주저앉은 날을 일으켜 줘
다시 사랑할 수 있게 해줘

매일 밤 기도했던 소원들
바람에 날려 사라지지 않게
나의 계절이 오면 말해줄게
견뎌내어 고맙다고`
  },
  "집": {
    title: "집 (Home)",
    album: "2nd EP [집]",
    lyrics: `긴 하루를 끝내고 돌아와
문 열면 맞이하는 작은 온기
지친 하루의 먼지를 털어내고
편히 쉴 수 있는 나의 공간

여기가 나의 집이구나
아픔도 슬픔도 잠시 내어놓는 곳
따뜻한 불빛 아래서
내일을 살아갈 힘을 얻는다`
  },
  "너와나": {
    title: "너와 나 (You and I)",
    album: "싱글 [너와 나]",
    lyrics: `너와 내가 함께하는 이 순간이
세상 그 어떤 것보다 소중해
말하지 않아도 알 수 있어
네 눈빛 하나로 충분하니까

너와 나, 우리가 만든 세상
작지만 따뜻한 우리만의 공간
오래도록 이 순간을 기억해
서로의 손을 꼭 잡고서`
  },
  "게임오버": {
    title: "게임 오버 ? (GAME OVER ?)",
    album: "싱글 [게임 오버 ?]",
    lyrics: `이미 끝난 게임 앞에서
다시 한 번 손을 뻗어봐
실패해도 괜찮아, 포기하지 마
네 인생은 네가 써내려가는 거야

게임 오버? 아니, 아직 아냐
리셋 버튼을 눌러 다시 시작해
두려움을 던져버리고
네 방식대로 살아가면 돼`
  },
  "1111": {
    title: "1111",
    album: "싱글 [1111]",
    lyrics: `1시 11분, 네가 생각나
소원을 빌어봐도 넌 오지 않아
11월 11일, 이상하게도
매년 이 날엔 네가 더 그리워

1111, 숫자들이 나란히 서서
우리 함께하던 날을 말해주는 것 같아
지금도 어딘가에서 네가
나를 기억해줬으면 해`
  },
  "정류장": {
    title: "정류장",
    album: "싱글 [정류장]",
    lyrics: `차가운 벤치에 앉아 기다려
언제 올지 모를 버스를 바라보며
지나가는 사람들 틈에서
나는 아직도 여기 서 있어

정류장에서 시작된 우리
같은 방향을 향해 달려가다
서로 다른 정류장에서 내리게 됐지
그래도 괜찮아, 잘 가

다음 버스는 또 올 테니까`
  },
  "사랑하게될거야": {
    title: "사랑하게 될 거야",
    album: "디지털 싱글",
    lyrics: `언젠간 나도 사랑하게 될 거야
진심을 다해 누군가를 안아줄 수 있게
지금은 아직 서툴지만
천천히 배워가고 있어

두려워하지 마, 마음을 열어봐
세상은 생각보다 따뜻하니까
언젠간 나도 사랑하게 될 거야
그 날을 기다리며 오늘을 살아가`
  },
  "애증": {
    title: "애증",
    album: "싱글 [애증]",
    lyrics: `사랑과 증오 사이 어딘가에
나는 여전히 서성이고 있어
떠나고 싶으면서도 떠나지 못하는
이 감정의 이름이 뭔지

애증, 그게 나와 너의 이름
밀어내면서도 끌어당기는
이상한 우리만의 언어
그래도 난 네가 필요해`
  }
};


// Global App State
let state = {
  videos: [],
  favorites: new Set(),
  activeCategory: 'all',
  activeTag: 'all',
  searchTerm: '',
  sortOrder: 'newest',
  viewMode: 'grid', // 'grid' or 'list'
  currentPlayingId: null
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadLocalStorageData();
  initEventListeners();
  renderVideos();
  updateStats();
});

// Load saved data from localStorage
function loadLocalStorageData() {
  // Load Favorites
  const savedFavs = localStorage.getItem('hanroro_favs');
  if (savedFavs) {
    try {
      state.favorites = new Set(JSON.parse(savedFavs));
    } catch (e) {
      state.favorites = new Set();
    }
  }

  // Load Custom Videos
  let customVideos = [];
  const savedCustom = localStorage.getItem('hanroro_custom_videos');
  if (savedCustom) {
    try {
      customVideos = JSON.parse(savedCustom);
    } catch (e) {
      customVideos = [];
    }
  }

  // Combine initial dataset with custom videos
  state.videos = [...INITIAL_VIDEOS, ...customVideos];
  updateFavCountBadge();
}

// Save Favorites to LocalStorage
function saveFavorites() {
  localStorage.setItem('hanroro_favs', JSON.stringify([...state.favorites]));
  updateFavCountBadge();
}

// Save Custom Video
function saveCustomVideo(videoObj) {
  let customVideos = [];
  const savedCustom = localStorage.getItem('hanroro_custom_videos');
  if (savedCustom) {
    try { customVideos = JSON.parse(savedCustom); } catch(e){}
  }
  customVideos.unshift(videoObj);
  localStorage.setItem('hanroro_custom_videos', JSON.stringify(customVideos));
  
  state.videos.unshift(videoObj);
  renderVideos();
  updateStats();
  showToast('새로운 한로로 영상이 추가되었습니다!');
}

// Update Fav Count Badge in Nav
function updateFavCountBadge() {
  const badge = document.getElementById('favCount');
  if (badge) {
    badge.textContent = state.favorites.size;
  }
}

// Update Total Videos Count in Hero Stats
function updateStats() {
  const el = document.getElementById('totalVideosCount');
  if (el) {
    el.textContent = state.videos.length;
  }
}

// Extract YouTube Video ID from URL or Raw String
function parseYouTubeId(input) {
  if (!input) return '';
  input = input.trim();
  
  // Standard full URL: https://www.youtube.com/watch?v=VIDEO_ID
  const watchMatch = input.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/);
  if (watchMatch && watchMatch[1]) {
    return watchMatch[1];
  }
  
  // If it's already an 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return input;
  }
  
  return input; // fallback
}

// Event Listeners Setup
function initEventListeners() {
  // Navigation Category Buttons
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeCategory = btn.dataset.category;
      renderVideos();
    });
  });

  // Search Input Listener
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchTerm = e.target.value.trim().toLowerCase();
      if (clearBtn) {
        clearBtn.style.display = state.searchTerm ? 'block' : 'none';
      }
      renderVideos();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      state.searchTerm = '';
      clearBtn.style.display = 'none';
      renderVideos();
    });
  }

  // Tag Pill Filters
  const tagPills = document.querySelectorAll('.tag-pill');
  tagPills.forEach(pill => {
    pill.addEventListener('click', () => {
      tagPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeTag = pill.dataset.tag;
      renderVideos();
    });
  });

  // Sort Select dropdown
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sortOrder = e.target.value;
      renderVideos();
    });
  }

  // View Mode Toggle (Grid / List)
  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');
  const videoGrid = document.getElementById('videoGrid');

  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      state.viewMode = 'grid';
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
      videoGrid.classList.remove('list-view');
    });

    listViewBtn.addEventListener('click', () => {
      state.viewMode = 'list';
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
      videoGrid.classList.add('list-view');
    });
  }

  // Hero Section Buttons
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  if (heroPlayBtn) {
    heroPlayBtn.addEventListener('click', () => {
      openPlayerModal('1sUZ2nvTv3w'); // 입춘 - GREENCAMP FESTIVAL 2026
    });
  }

  const heroLyricsBtn = document.getElementById('heroLyricsBtn');
  if (heroLyricsBtn) {
    heroLyricsBtn.addEventListener('click', () => {
      openLyricsModal('게임오버');
    });
  }

  // Modals Close Event Listeners
  document.getElementById('closePlayerModalBtn')?.addEventListener('click', closePlayerModal);
  document.getElementById('closeLyricsModalBtn')?.addEventListener('click', closeLyricsModal);
  document.getElementById('closeAddModalBtn')?.addEventListener('click', closeAddModal);
  document.getElementById('cancelAddBtn')?.addEventListener('click', closeAddModal);

  // Close modals when clicking backdrop
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal');
      if (modal) {
        modal.classList.remove('show');
        if (modal.id === 'playerModal') {
          document.getElementById('youtubeIframe').src = '';
        }
      }
    });
  });

  // Add Video Modal Trigger
  document.getElementById('openAddModalBtn')?.addEventListener('click', openAddModal);
  document.getElementById('emptyAddBtn')?.addEventListener('click', openAddModal);

  // Add Video Form Submit
  const addForm = document.getElementById('addVideoForm');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawUrl = document.getElementById('addYtUrl').value;
      const title = document.getElementById('addTitle').value;
      const category = document.getElementById('addCategory').value;
      const desc = document.getElementById('addDesc').value;

      const ytId = parseYouTubeId(rawUrl);
      if (!ytId) {
        alert('올바른 유튜브 영상 URL이나 Video ID를 입력해주세요.');
        return;
      }

      const newVideo = {
        id: 'custom_' + Date.now(),
        ytId: ytId,
        title: title,
        category: category,
        tags: ["커스텀", category],
        date: new Date().toISOString().split('T')[0],
        views: "NEW",
        desc: desc || "사용자가 직접 추가한 한로로 영상입니다.",
        songKey: null
      };

      saveCustomVideo(newVideo);
      addForm.reset();
      closeAddModal();
    });
  }

  // Lyrics Modal Button inside Player Modal
  document.getElementById('modalLyricsBtn')?.addEventListener('click', () => {
    const video = state.videos.find(v => v.id === state.currentPlayingId);
    if (video && video.songKey) {
      openLyricsModal(video.songKey);
    }
  });

  // Fav Toggle inside Player Modal
  document.getElementById('modalFavBtn')?.addEventListener('click', () => {
    if (!state.currentPlayingId) return;
    toggleFavorite(state.currentPlayingId);
    updatePlayerFavBtnState(state.currentPlayingId);
  });
}

// Main Video Filtering and Rendering Logic
function getFilteredVideos() {
  return state.videos.filter(video => {
    // 1. Category Filter
    if (state.activeCategory === 'favorites') {
      if (!state.favorites.has(video.id)) return false;
    } else if (state.activeCategory !== 'all' && video.category !== state.activeCategory) {
      return false;
    }

    // 2. Tag Filter
    if (state.activeTag !== 'all') {
      const matchTag = video.tags.some(t => t.toLowerCase() === state.activeTag.toLowerCase());
      if (!matchTag && video.songKey !== state.activeTag) return false;
    }

    // 3. Search Term Filter
    if (state.searchTerm) {
      const searchTarget = `${video.title} ${video.desc} ${video.tags.join(' ')} ${video.songKey || ''}`.toLowerCase();
      if (!searchTarget.includes(state.searchTerm)) return false;
    }

    return true;
  }).sort((a, b) => {
    if (state.sortOrder === 'newest') {
      return new Date(b.date) - new Date(a.date);
    } else if (state.sortOrder === 'popular') {
      return b.views.localeCompare(a.views);
    } else if (state.sortOrder === 'title') {
      return a.title.localeCompare(b.title, 'ko');
    }
    return 0;
  });
}

// Render Videos Grid
function renderVideos() {
  const filtered = getFilteredVideos();
  const videoGrid = document.getElementById('videoGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');
  const sectionTitle = document.getElementById('sectionTitle');

  if (resultsCount) resultsCount.textContent = filtered.length;

  // Update Section Title
  let catTitle = "전체 영상";
  if (state.activeCategory === 'mv') catTitle = "공식 뮤직비디오";
  else if (state.activeCategory === 'live') catTitle = "라이브 & 페스티벌";
  else if (state.activeCategory === 'interview') catTitle = "비하인드 & 인터뷰";
  else if (state.activeCategory === 'favorites') catTitle = "즐겨찾기한 영상";

  if (sectionTitle) {
    sectionTitle.innerHTML = `<i class="fa-solid fa-list-ul highlight-icon"></i> ${catTitle} (<span id="resultsCount">${filtered.length}</span>)`;
  }

  if (filtered.length === 0) {
    videoGrid.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  videoGrid.style.display = 'grid';
  emptyState.style.display = 'none';

  videoGrid.innerHTML = filtered.map(video => {
    const isFav = state.favorites.has(video.id);
    const thumbUrl = `https://img.youtube.com/vi/${video.ytId}/hqdefault.jpg`;
    
    let categoryBadge = '<span class="badge badge-live">Live</span>';
    if (video.category === 'mv') categoryBadge = '<span class="badge badge-mv">M/V</span>';
    else if (video.category === 'interview') categoryBadge = '<span class="badge badge-interview">Interview</span>';

    return `
      <div class="video-card" onclick="openPlayerModal('${video.id}')">
        <div class="card-thumb-wrap">
          <img src="${thumbUrl}" alt="${video.title}" class="card-thumb" onerror="this.src='https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600'">
          <div class="card-badge">${categoryBadge}</div>
          <button class="card-fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite('${video.id}')" title="즐겨찾기">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <div class="play-overlay">
            <div class="play-icon-btn"><i class="fa-solid fa-play"></i></div>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(video.title)}</h3>
          <p class="card-desc">${escapeHtml(video.desc)}</p>
          <div class="card-footer">
            <div class="card-tags">
              ${video.tags.slice(0, 3).map(tag => `<span class="card-tag">#${escapeHtml(tag)}</span>`).join(' ')}
            </div>
            <div class="card-meta">
              <i class="fa-regular fa-calendar"></i> ${video.date}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Toggle Favorite Status
function toggleFavorite(videoId) {
  if (state.favorites.has(videoId)) {
    state.favorites.delete(videoId);
    showToast('즐겨찾기에서 해제되었습니다.');
  } else {
    state.favorites.add(videoId);
    showToast('즐겨찾기에 추가되었습니다!');
  }
  saveFavorites();
  renderVideos();
}

// Open Video Player Modal
function openPlayerModal(videoId) {
  const video = state.videos.find(v => v.id === videoId);
  if (!video) return;

  state.currentPlayingId = videoId;

  const modal = document.getElementById('playerModal');
  const iframe = document.getElementById('youtubeIframe');
  const titleEl = document.getElementById('modalVideoTitle');
  const descEl = document.getElementById('modalVideoDesc');
  const categoryEl = document.getElementById('modalVideoCategory');
  const dateEl = document.getElementById('modalVideoDate');
  const viewsEl = document.getElementById('modalVideoViews');
  const lyricsBtn = document.getElementById('modalLyricsBtn');
  const ytLink = document.getElementById('modalYtLink');

  // Embed YouTube Video with Autoplay
  iframe.src = `https://www.youtube.com/embed/${video.ytId}?autoplay=1&enablejsapi=1`;
  titleEl.textContent = video.title;
  descEl.textContent = video.desc;
  dateEl.innerHTML = `<i class="fa-regular fa-calendar"></i> ${video.date}`;
  viewsEl.innerHTML = `<i class="fa-regular fa-eye"></i> 조회수 ${video.views}`;

  if (video.category === 'mv') {
    categoryEl.className = 'badge badge-mv';
    categoryEl.textContent = 'M/V';
  } else if (video.category === 'live') {
    categoryEl.className = 'badge badge-live';
    categoryEl.textContent = 'Live Stage';
  } else {
    categoryEl.className = 'badge badge-interview';
    categoryEl.textContent = 'Interview';
  }

  // Check if Lyrics available
  if (video.songKey && LYRICS_DATABASE[video.songKey]) {
    lyricsBtn.style.display = 'inline-flex';
  } else {
    lyricsBtn.style.display = 'none';
  }

  ytLink.href = `https://www.youtube.com/watch?v=${video.ytId}`;

  updatePlayerFavBtnState(videoId);
  renderSidebarPlaylist(videoId);

  modal.classList.add('show');
}

// Update Fav Button in Player Modal
function updatePlayerFavBtnState(videoId) {
  const modalFavBtn = document.getElementById('modalFavBtn');
  if (modalFavBtn) {
    const isFav = state.favorites.has(videoId);
    modalFavBtn.className = `fav-toggle-btn ${isFav ? 'active' : ''}`;
    modalFavBtn.innerHTML = `<i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
  }
}

// Render Queue/Sidebar Playlist inside Modal
function renderSidebarPlaylist(currentId) {
  const container = document.getElementById('playlistItems');
  if (!container) return;

  const otherVideos = state.videos.filter(v => v.id !== currentId).slice(0, 8);

  container.innerHTML = otherVideos.map(video => {
    const thumbUrl = `https://img.youtube.com/vi/${video.ytId}/hqdefault.jpg`;
    return `
      <div class="playlist-item" onclick="openPlayerModal('${video.id}')">
        <img src="${thumbUrl}" class="p-item-thumb" alt="${escapeHtml(video.title)}">
        <div class="p-item-info">
          <div class="p-item-title">${escapeHtml(video.title)}</div>
        </div>
      </div>
    `;
  }).join('');
}

// Close Player Modal
function closePlayerModal() {
  const modal = document.getElementById('playerModal');
  const iframe = document.getElementById('youtubeIframe');
  if (modal) modal.classList.remove('show');
  if (iframe) iframe.src = '';
  state.currentPlayingId = null;
}

// Open Lyrics Modal
function openLyricsModal(songKey) {
  const songData = LYRICS_DATABASE[songKey];
  if (!songData) {
    showToast('해당 곡의 가사 정보가 없습니다.');
    return;
  }

  const modal = document.getElementById('lyricsModal');
  const titleEl = document.getElementById('lyricsSongTitle');
  const subEl = document.getElementById('lyricsSongSub');
  const contentEl = document.getElementById('lyricsContent');

  titleEl.innerHTML = `<i class="fa-solid fa-music"></i> ${songData.title}`;
  subEl.textContent = songData.album;
  contentEl.textContent = songData.lyrics;

  modal.classList.add('show');
}

// Close Lyrics Modal
function closeLyricsModal() {
  document.getElementById('lyricsModal')?.classList.remove('show');
}

// Open Add Video Modal
function openAddModal() {
  document.getElementById('addModal')?.classList.add('show');
}

// Close Add Video Modal
function closeAddModal() {
  document.getElementById('addModal')?.classList.remove('show');
}

// Toast Notification System
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-cyan"></i> <span>${escapeHtml(message)}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Utility: HTML Escaping
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, function(m) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m];
  });
}
