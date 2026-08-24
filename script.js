/**
 * HANRORO (한로로) ARCHIVE - MAIN APPLICATION SCRIPT
 */

// Initial Curated Dataset for Han Roro Videos
const INITIAL_VIDEOS = [
  {
    id: "AUZIYQGgS6R",
    ytId: "Q-e_N6zZ9-4", // YouTube Video ID fallback / standard embed
    title: "[LIVE CLIP] 한로로 (HANRORO) - 입춘 (Let Me Love My Youth)",
    category: "live",
    tags: ["입춘", "온스테이지", "라이브", "대표곡"],
    date: "2022-03-14",
    views: "3.2M",
    desc: "한로로의 데뷔 싱글이자 시그니처 트랙 '입춘'. 봄이 오길 바라는 간절함과 청춘의 찬란함을 노래한 감동적인 라이브 클립입니다.",
    songKey: "입춘"
  },
  {
    id: "r3c9Q1z1j_w",
    ytId: "r3c9Q1z1j_w",
    title: "[MV] 한로로 (HANRORO) - 자처 (Even if you leave,)",
    category: "mv",
    tags: ["자처", "MV", "공식"],
    date: "2023-04-18",
    views: "1.4M",
    desc: "한로로 특유의 짙은 음색과 애절한 감정이 폭발하는 공식 뮤직비디오.",
    songKey: "자처"
  },
  {
    id: "R9-t_4i-bZ0",
    ytId: "R9-t_4i-bZ0",
    title: "[MV] 한로로 (HANRORO) - 시간을 달리네 (Goodbye, My Summer)",
    category: "mv",
    tags: ["시간을달리네", "MV", "여름"],
    date: "2023-07-22",
    views: "980K",
    desc: "지나간 여름날의 추억과 아련한 청춘의 기억을 노래한 센티멘털 트랙.",
    songKey: "시간을달리네"
  },
  {
    id: "Q-e_N6zZ9-4_mirror",
    ytId: "Q-e_N6zZ9-4",
    title: "[MV] 한로로 (HANRORO) - 거울 (MIRROR)",
    category: "mv",
    tags: ["거울", "MV", "공식"],
    date: "2023-10-12",
    views: "1.8M",
    desc: "내면의 자신을 마주하는 깊은 서사와 폭발적인 밴드 사운드가 인상적인 거울 뮤직비디오.",
    songKey: "거울"
  },
  {
    id: "S-t1P8o_jZk",
    ytId: "S-t1P8o_jZk",
    title: "[MV] 한로로 (HANRORO) - 도망 (Can I Be Me?)",
    category: "mv",
    tags: ["도망", "MV", "집앨범"],
    date: "2024-05-28",
    views: "850K",
    desc: "2nd EP [집]의 주요 수록곡 '도망'. 솔직한 감정과 울림을 주는 가사가 돋보입니다.",
    songKey: "도망"
  },
  {
    id: "F1W0R_y9xWc",
    ytId: "F1W0R_y9xWc",
    title: "[MV] 한로로 (HANRORO) - 사랑하게 될 거야 (Landing in Love)",
    category: "mv",
    tags: ["사랑하게될거야", "MV"],
    date: "2024-02-14",
    views: "1.1M",
    desc: "따뜻하면서도 낭만적인 멜로디라인으로 많은 사랑을 받은 시그니처 러브송.",
    songKey: "사랑하게될거야"
  },
  {
    id: "playground_live",
    ytId: "S-t1P8o_jZk",
    title: "[LIVE] 한로로 - 놀이터 (Playground) Live Session",
    category: "live",
    tags: ["놀이터", "라이브", "집앨범"],
    date: "2024-06-05",
    views: "640K",
    desc: "어린 시절의 놀이터와 어른이 되어 느끼는 서정을 담아낸 감성 라이브 세션.",
    songKey: "놀이터"
  },
  {
    id: "ebs_space_ibchun",
    ytId: "Q-e_N6zZ9-4",
    title: "[EBS 스페이스 공감] 한로로 - 입춘 & 비틀비틀 풀세션",
    category: "live",
    tags: ["입춘", "비틀비틀", "스페이스공감", "풀세션"],
    date: "2022-11-03",
    views: "2.1M",
    desc: "EBS 스페이스 공감 단독 무대에서 펼쳐진 한로로의 밴드 풀 세션 라이브.",
    songKey: "입춘"
  },
  {
    id: "penta_2025",
    ytId: "R9-t_4i-bZ0",
    title: "[FESTIVAL] 한로로 - 펜타포트 락 페스티벌 (Pentaport Rock Fest)",
    category: "live",
    tags: ["펜타포트", "페스티벌", "라이브", "입춘"],
    date: "2025-08-04",
    views: "1.5M",
    desc: "수많은 관객과 떼창으로 함께 만든 펜타포트 락 페스티벌 벅찬 현장 무대.",
    songKey: "입춘"
  },
  {
    id: "rorolog_ep1",
    ytId: "F1W0R_y9xWc",
    title: "[ROROLOG] 한로로의 EP [집] 앨범 작업 비하인드 & 인터뷰",
    category: "interview",
    tags: ["비하인드", "인터뷰", "로로그", "집앨범"],
    date: "2024-05-30",
    views: "420K",
    desc: "곡 하나하나의 작곡 의도와 앨범 자켓 촬영 현장을 담은 셀프 브이로그 인터뷰.",
    songKey: "집"
  },
  {
    id: "stagger_live",
    ytId: "r3c9Q1z1j_w",
    title: "[LIVE] 한로로 - 비틀비틀 짝짜꿍 (Stagger) Acoustic Ver.",
    category: "live",
    tags: ["비틀비틀", "어쿠스틱", "라이브"],
    date: "2022-09-10",
    views: "1.2M",
    desc: "어쿠스틱 기타 하나와 한로로의 목소리만으로 가득 채운 비틀비틀 아쿠스틱 클립.",
    songKey: "비틀비틀"
  },
  {
    id: "greencamp_2026",
    ytId: "Q-e_N6zZ9-4",
    title: "[LIVE] 한로로 (HANRORO) - 그린캠프 페스티벌 무대",
    category: "live",
    tags: ["그린캠프", "페스티벌", "라이브"],
    date: "2026-05-18",
    views: "530K",
    desc: "초록빛 야외 페스티벌에서 팬들과 소통하며 부른 힐링 라이브 스테이지.",
    songKey: "입춘"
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
  "비틀비틀": {
    title: "비틀비틀 짝짜꿍 (Stagger)",
    album: "디지털 싱글 [비틀비틀 짝짜꿍]",
    lyrics: `비틀거리며 걸어가는 밤
오늘도 길을 잃은 아이처럼
세상은 너무나 거대하고
나는 여전히 작은 존재일 뿐

짝짜꿍 손뼉을 치며 웃어보지만
마음 한구석엔 여전한 그늘
그래도 계속 걸어갈 거야
어두운 밤길 끝에 빛이 있을 테니`
  },
  "놀이터": {
    title: "놀이터 (Playground)",
    album: "2nd EP [집]",
    lyrics: `해 질 녘 노을빛이 물들던
어린 날의 그 놀이터엔
이제 더 이상 아이들이 없어
조용해진 미끄럼틀 아래서

어른이라는 옷을 입고서
우린 무엇을 잃어버렸나
다시 돌아갈 수 없다 해도
그때의 순수함을 기억해`
  },
  "거울": {
    title: "거울 (MIRROR)",
    album: "디지털 싱글 [거울]",
    lyrics: `거울 속에 비친 낯선 모습
누군가에게 보여주기 위한 표정
진짜 나는 어디에 숨었는지
물어보아도 대답이 없어

부서진 조각을 다시 맞추듯
하나씩 나를 알아가볼게
더 이상 도망치지 않고
있는 그대로의 나를 안아줄게`
  },
  "도망": {
    title: "도망 (Can I Be Me?)",
    album: "2nd EP [집]",
    lyrics: `어디론가 멀리 도망치고 싶을 때
숨을 곳 하나 없는 이 도시에서
나를 조여오는 시선들을 뒤로하고
자유롭게 숨 쉬고 싶어

내가 나일 수 있는 곳
그곳으로 향하는 발걸음
조금 늦어도 괜찮아
나만의 속도로 걸어가면 돼`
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
  "자처": {
    title: "자처 (Even if you leave,)",
    album: "디지털 싱글 [자처]",
    lyrics: `스스로 원해서 선택한 길이라도
때로는 힘들고 외로울 때가 있어
네가 떠나간다 해도 나는
이 자리에 남아 노랫소리를 전할게

자처한 이 아픔마저도
나의 일부가 될 테니까`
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
      openPlayerModal('AUZIYQGgS6R');
    });
  }

  const heroLyricsBtn = document.getElementById('heroLyricsBtn');
  if (heroLyricsBtn) {
    heroLyricsBtn.addEventListener('click', () => {
      openLyricsModal('입춘');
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
