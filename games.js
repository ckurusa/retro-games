// 게임 목록. 새 게임은 games/<id>/ 폴더를 만들고 여기에 한 항목만 추가하면 허브에 카드가 생긴다.
// locked: true 이면 허브에서 잠금(준비 중) 카드로 맨 아래에 보인다.
// hiKey: 허브 카드에 보여 줄 하이스코어의 localStorage 키 (없으면 생략), hiLabel: 표시 문구
window.GAMES = [
  {
    id: 'comet-pinball',
    title: '별똥 핀볼',
    desc: '공으로 별을 톡톡! 별자리 16개를 완성하는 3D 우주 핀볼. 공 잡기 플리퍼, 블랙홀, 완성하면 팡파르와 공 3개 파티',
    path: 'games/comet-pinball/comet-pinball.html',
    icon: '🌠',
    colors: ['#38e8ff', '#ff4fd8'],
    tags: ['아케이드', '핀볼', '별자리'],
    isNew: true,
    hiKey: 'retro_comet-pinball_hi',
    hiLabel: (v) => `최고 ${Number(v).toLocaleString()}점`
  },
  {
    id: 'yum-sacheon',
    title: '냠냠 사천성',
    desc: '같은 간식 두 개를 선으로 이어 햄찌에게 냠! 모양 판 60단계 별 모으기, 쉬움·보통·어려움, 특별한 패와 망치, 오늘의 도전, 둘이서 대결, 햄찌 꾸미기까지',
    path: 'games/yum-sacheon/yum-sacheon.html',
    icon: '🐹',
    colors: ['#ffb347', '#ff6f91'],
    tags: ['퍼즐', '사천성', '콤보'],
    isNew: true,
    hiKey: 'retro_yum-sacheon_hi',
    hiLabel: (v) => {
      // 모드·난이도별 기록(예: classic, slide_easy) 중 가장 높은 점수. 예전 형식 {score, stage}도 읽는다
      const best = v ? [v, ...Object.values(v)].filter((r) => r && r.score).sort((a, b) => b.score - a.score)[0] : null;
      return best ? `최고 ${Number(best.score).toLocaleString()}점 · ${best.stage}단계` : '';
    }
  },
  {
    id: 'maze-quest',
    title: '미로 탈출 대모험',
    desc: '안개 낀 미로에서 출구를 찾아라! 손전등·지도·망치·번개 신발을 모으고 열쇠 문·불길·유령을 피해 깊이 내려가는 도트 미로찾기. 클래식·모험·도전 3가지 모드',
    path: 'games/maze-quest/maze-quest.html',
    icon: '🧭',
    colors: ['#ffd23f', '#7a5af8'],
    tags: ['퍼즐', '미로', '모험'],
    isNew: true,
    hiKey: 'retro_maze-quest_hi',
    hiLabel: (v) => (v ? `도전 최고 ${Number(v)}층` : '')
  },
  {
    id: 'slide-picture',
    title: '조각조각 그림 마을',
    desc: '유명한 명화 40점을 밀어서 맞추는 슬라이딩 퍼즐! 3×3부터 6×6까지, 완성하면 명화가 살아나고 도감에 모여요',
    path: 'games/slide-picture/slide-picture.html',
    icon: '🧩',
    colors: ['#ffb347', '#ff7aa8'],
    tags: ['퍼즐', '슬라이딩', '명화'],
    isNew: true,
    hiKey: 'retro_slide-picture_hi',
    hiLabel: (v) => (v ? `모은 별 ⭐${Number(v)}개` : '')
  },
  {
    id: 'todak-zoo',
    title: '토닥토닥 숲 동물원',
    desc: '문 닫은 숲 동물원을 동물 친구들과 되살려요! 3D 마을을 걸으며 친구를 쓰다듬고, 숲길을 탐험해 새 친구를 사귀고, 우리를 하나씩 열어 보세요. 실패 없이 느긋하게',
    path: 'games/todak-zoo/todak-zoo.html',
    icon: '🦔',
    colors: ['#7fdc6a', '#3fae8a'],
    tags: ['3D', '동물 키우기', '탐험'],
    isNew: false,
    locked: true, // 미완성: 허브에서 잠금 표시(누를 수 없고 목록 맨 아래로 내려감)
    hiKey: 'retro_todak-zoo_hi',
    hiLabel: (v) => (v ? `열린 구역 ${Number(v)}/6` : '')
  },
  {
    id: 'sky2026',
    title: 'SKY2026',
    desc: '적의 탄막을 아슬아슬하게 스치고, 게이지가 차면 한 번에 되받아쳐 황금 유도탄으로! 앞뒤좌우로 날아다니는 하늘 슈팅. 스테이지가 오를수록 어려워져요',
    path: 'games/sky2026/sky2026.html',
    icon: '🛩️',
    colors: ['#37e6ff', '#6f8bff'],
    tags: ['아케이드', '슈팅', '탄막'],
    isNew: true,
    hiKey: 'retro_sky2026_hi',
    hiLabel: (v) => (v ? `최고 ${Number(v).toLocaleString()}점` : '')
  },
  {
    id: 'heart-sudoku',
    title: '하트 스도쿠',
    desc: '초등 저학년용 4×4부터 어른용 9×9까지 5단계. 하트 3개와 콤보로 점수를 겨루는 스도쿠',
    path: 'games/heart-sudoku/heart-sudoku.html',
    icon: '💗',
    colors: ['#ff5a8a', '#ffb62b'],
    tags: ['퍼즐', '두뇌', '스도쿠'],
    isNew: true,
    hiKey: 'retro_heart-sudoku_hi',
    hiLabel: (v) => (v && v.top ? `최고 ${Number(v.top).toLocaleString()}점` : '')
  },
  {
    id: 'ppojjak-arcade',
    title: '뽀짝 오락실',
    desc: '5라운드 테마가 바뀌는 3D 인형뽑기(둘이서 VS 가능), 와르르 코인 푸시푸시, 망치로 때리는 두더지 잡기, 펀치 머신까지! 레트로 음악과 함께 티켓을 모으는 오락실 4종',
    path: 'games/ppojjak-arcade/ppojjak-arcade.html',
    icon: '🧸',
    colors: ['#ff4fd8', '#3df5ff'],
    tags: ['아케이드', '3D', '미니게임 4종'],
    isNew: true,
    hiKey: 'retro_ppojjak-arcade_hi',
    hiLabel: (v) => (v ? `한 판 최고 ${v}티켓` : '')
  },
  {
    id: 'jaenmal-hanpan',
    title: '잰말놀이 한판',
    desc: '회전판을 돌려 규칙을 정하고, 카드를 뽑아 잰말을 소리 내어 말하는 온 가족 보드게임',
    path: 'games/jaenmal-hanpan/jaenmal-hanpan.html',
    icon: '🎡',
    colors: ['#FFC933', '#FF7EB6'],
    tags: ['가족', '파티', '잰말'],
    isNew: true,
    hiKey: 'retro_jaenmal-hanpan_hi',
    hiLabel: (v) => (v && v.best ? `한 판 최고 ${v.best}점` : '')
  },
  {
    id: 'tadak-dungeon',
    title: '타닥타닥 던전',
    desc: '몬스터를 물리치며 키우는 한글 타자 실력. 낱말 배틀, 책 읽기, 스피드런까지',
    path: 'games/tadak-dungeon/tadak-dungeon.html',
    icon: '⌨️',
    colors: ['#7c5cff', '#22d3ee'],
    tags: ['타자', '액션', '교육'],
    isNew: true,
    hiKey: 'retro_tadak-dungeon_hi',
    hiLabel: (v) => `낱말 배틀 최고 ${Number(v).toLocaleString()}점`
  },
  {
    id: 'mine-search',
    title: '마인서치',
    desc: '클래식·러시·콤보 3가지 모드로 즐기는 네온 지뢰찾기. 연속으로 안전하게 열수록 점수 ×8',
    path: 'games/mine-search/mine-search.html',
    icon: '💣',
    colors: ['#22e6ff', '#ff3df2'],
    tags: ['퍼즐', '지뢰찾기', '콤보'],
    isNew: true,
    hiKey: 'retro_mine-search_hi',
    hiLabel: (v) => (v && v.combo ? `콤보 최고 ${Number(v.combo).toLocaleString()}점` : v && v.rush ? `러시 최고 ${Number(v.rush).toLocaleString()}점` : v && v.classic ? `클래식 최고 ${v.classic}초` : '')
  },
  {
    id: 'neon-smash',
    title: '네온 스매시',
    desc: '벽돌을 이어서 깰수록 점수 배율이 ×8까지! 콤보를 노리는 네온 벽돌깨기',
    path: 'games/neon-smash/neon-smash.html',
    icon: '🧱',
    colors: ['#ff3df2', '#22e6ff'],
    tags: ['아케이드', '벽돌깨기', '콤보'],
    isNew: true,
    hiKey: 'retro_neon-smash_hi',
    hiLabel: (v) => `최고 ${Number(v).toLocaleString()}점`
  },
  {
    id: 'family-speed-quiz',
    title: '가족 스피드 퀴즈',
    desc: '태블릿 한 대로 가족 두 팀이 겨루는 몸으로 말해요! 공주풍 팀 VS 로봇풍 팀, 60초·90초·무제한',
    path: 'games/family-speed-quiz/family-speed-quiz.html',
    icon: '🎤',
    colors: ['#ff7ac1', '#4aa3ff'],
    tags: ['파티', '가족', '퀴즈'],
    isNew: true,
    hiKey: 'retro_family-speed-quiz_hi',
    hiLabel: (v) => (v && v['90'] ? `90초 최고 ${v['90']}개` : v && v['60'] ? `60초 최고 ${v['60']}개` : v && v.free ? `무제한 최고 ${v.free}초` : '')
  },
  {
    id: 'careful-carry',
    title: '기우뚱 놀이터',
    desc: '폰·태블릿을 기울여 노는 4가지 놀이! 조심조심 나르기(12가지) · 구슬 나르기(30레벨) · 그림 발굴 · 다트 놀이. 가족이 함께해요.',
    path: 'games/careful-carry/careful-carry.html',
    icon: '🥄',
    colors: ['#ffd35c', '#ff7ab0'],
    tags: ['센서', '가족', '기울이기'],
    isNew: true,
    hiKey: 'retro_careful-carry_hi',
    hiLabel: (v) => { if (!v) return ''; const d = v.done ? Object.keys(v.done).length : 0; let st = 0; if (v.marble && v.marble.stars) for (const k in v.marble.stars) st += v.marble.stars[k]; const dg = v.dig && v.dig.stars ? Object.keys(v.dig.stars).filter((k) => v.dig.stars[k] > 0).length : 0; let am = 0; if (v.aim && v.aim.stars) for (const k in v.aim.stars) am += v.aim.stars[k]; return (d || st || dg || am) ? `나르기 ${d}/12 · 구슬 ⭐${st}/90 · 그림 ${dg}/8 · 다트 ⭐${am}/15` : ''; }
  },
  {
    id: 'home-explorer',
    title: '우리집 동물 탐험대',
    desc: '동물일까, 물건일까? 바닥에 붙인 스티커를 카메라로 비추면 수상한 3D 친구가 나타나요. 친해져서 도감에 모으는 시험판이에요.',
    path: 'games/home-explorer/home-explorer-test.html',
    icon: '🐧',
    colors: ['#2d6d58', '#ffd66b'],
    tags: ['카메라', '가족', '탐험'],
    isTest: true
  }
];
