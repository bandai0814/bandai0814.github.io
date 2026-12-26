/* =====================================================================
   박정우 포트폴리오 사이트・내용 파일

   사이트에 보이는 글, 영상, 스틸컷은 전부 이 파일에서 고칩니다.
   여기를 고치면 사이트와 함께 이력서・경력기술서・포트폴리오 PDF도
   자동으로 같이 바뀝니다. index.html은 건드리지 않아도 됩니다.

   ── 항목별 의미 ─────────────────────────────────────────────
   title     작업 제목
   client    클라이언트 / 아티스트 (자체 제작은 "YeahFilms")
   format    장르 (M/V, Short-form 등)
   role      내 역할 → 썸네일 아래에 클라이언트와 함께 보임
   period    기간 (예: "2026.06 - 2026.07", 진행 중이면 "2026.10 - WIP")
             → 이력서・경력기술서에만 들어가고, 사이트에는 연도만 보임
   year      연도 (사이트에 표시. period에 WIP가 있으면 "2026 (WIP)"로 보임)
             Archive 항목은 진행 중이면 wip: true 를 붙이기
   yt        유튜브 영상 ID (youtu.be/ 뒤의 11자리)
   href      유튜브가 아닌 링크 (인스타그램 등)
   files     관련 자료 링크 → 상세 화면 My Part 아래 ‘Work Sample’ 줄에 보임
             [{ label: "담당 작업 폴더", url: "https://..." }] 처럼 적기
   focus     담당 업무 한 줄 요약 (예: "연출 설계 및 현장・후반 작업 지원") → My Part 맨 위에 굵게
   tasks     내가 맡은 일 → 사이트 상세 화면 맨 위 ‘My Part’, 경력기술서에 들어감
   credits   크레딧 → 사이트 상세 화면 Overview 아래 (접혀 있다가 ‘전체 크레딧’으로 펼침, PDF에는 안 들어감)
             `역할 | 이름, 이름` 한 줄씩, [구역 이름] 으로 묶음. 내 이름은 자동으로 굵게
   desc      작업 소개 (줄을 바꾸려면 \n) → 사이트 상세 화면에 들어감
   brief     포트폴리오 PDF에 들어가는 작업 소개 (문단을 나누려면 \n). 비워두면 desc의 첫 두 문장이 대신 들어감
   result    결과 / 성과 한 줄 → 경력기술서에 들어감
   stills    스틸컷 이미지 경로 → 사이트 상세 화면 ‘Stills’ (5장까지는 한 줄, 6~10장은 두 줄로 나눠짐)
             대표 이미지는 유튜브 썸네일이 그대로 쓰이고, 유튜브 영상이 없을 때만 첫 번째 사진이 대표가 됨
             images 폴더에 사진을 올리고 ["images/파일이름.jpg", ...] 처럼 적기
   behind    현장 비하인드 사진 3개 → ‘Behind the Scenes’ 줄
   process   내가 만든 작업 자료(콘티, 타임테이블, 기획안 캡처 등) 최대 3개 → ‘Process’ 줄
             설명을 붙이려면 { src: "images/haruki-conti.jpg", caption: "촬영 콘티" } 처럼 적기
             (stills, behind도 같은 방식으로 설명을 붙일 수 있음)
             사진은 넣은 줄만 사이트에 보이고, 누르면 크게 볼 수 있음
   thumb     목록에 보일 대표 이미지를 따로 지정하고 싶을 때 (예: "images/haruki-main.jpg")
             비워두면 유튜브 썸네일 → 스틸컷 첫 장 순서로 자동 선택
             인스타그램 영상은 썸네일을 자동으로 못 가져오므로 여기에 캡처 이미지를 넣어 주세요
   vertical  세로 영상이면 true → 상세 화면에서 잘리지 않고 세로로 보임
   episodes  여러 편으로 된 작업일 때 각 편의 목록 (상세 화면에서 편을 골라 볼 수 있음)
             포트폴리오 PDF에서는 편마다 스틸컷을 고르게 뽑아 한 장에 최대 8장, 각 편의 첫 장에 편 제목이 붙음
             세로 편(vertical: true)은 포트폴리오 PDF에서 세로 비율 그대로 들어감
             편에 pdfStills: [...] 를 적으면 포트폴리오 PDF에서만 stills 대신 그 사진을 씀
   pdfImages 포트폴리오 PDF에 넣을 사진과 순서를 직접 정할 때. "thumb"은 메인 썸네일 (예: ["images/a.jpg", "thumb", "images/b.jpg"])
   pdfRows   그때 첫 줄에 몇 장을 놓을지 (예: [3, 2] → 윗줄 3장, 아랫줄 2장)
   thumbZoom 유튜브 썸네일 위아래에 검은 여백이 있을 때 확대해서 여백을 없앰 (예: 1.125)

   ── 순서 바꾸기 ─────────────────────────────────────────────
   사이트의 Selected Work는 commercial과 original을 합쳐서
   진행 중(WIP) → 최근 끝난 작업 순으로 자동 정렬됩니다 (period 기준).
   이력서에서는 이 파일에 적힌 순서대로 나옵니다.
   경력기술서는 작업을 마친 날짜(period의 끝) 최신순, 진행 중(WIP)은 맨 위.
   career: false 를 붙이면 경력기술서에서 빠지고, Archive 작업에 career: true 를 붙이면 들어갑니다.

   ── 문법 주의 ───────────────────────────────────────────────
   글자는 항상 "큰따옴표" 안에, 항목 사이에는 쉼표(,)를 꼭 붙입니다.
   ===================================================================== */

window.SITE = {
  name: "박 정 우",
  nameEn: "PARK JEONG WOO",
  role: "PD・AD",
  intro: "장르가 달라도 현장을 움직이는 근육은 같습니다",

  /* ── 사이트 메인 왼쪽 ──
        roleSite   이름 아래 한 줄
        introSite  소개글 (문단마다 "큰따옴표" 하나)
        mainGrid   오른쪽 작업 배치: [왼쪽 열, 오른쪽 열]. 작업 제목의 앞부분만 적어도 됨 (Archive 작업도 넣을 수 있음)
        작업마다 cover = 메인 이미지(원본 비율 그대로), ratio = 상세 화면 큰 이미지 칸 비율(기본 16/9)
        parts = My Part [단계, 내용], summary = Overview 한두 줄, insight = Insight ── */
  roleSite: "Producer・Assistant Director",
  // 소개글(심볼 설명) 위에 굵게 들어가는 한 줄
  headline: "Plan・Journey・Work",   // P・J・W 이니셜
  introSite: [
    // PJW 돛단배 심볼 설명 (이력서 symbolNote와 같은 글, 사이트 폭에 맞춰 줄바꿈)
    "이름의 머리글자를 조합한 돛단배입니다.\n제게 목적지는 콘텐츠가 전해야 할 이야기이며,\n바람과 물길은 예산과 일정, 사람과 현장입니다.\n선장으로, 때로는 선원으로\n배가 그 이야기에 닿을 수 있도록 함께 노를 젓겠습니다."
  ],
  // profile 화면 왼쪽: 소개글 대신 들어가는 사진과 그 아래 한 줄
  profilePhoto: "images/profile-me-1.jpg",
  profileCaptionTitle: "머리는 뜨겁게, 가슴은 차갑게",   // 굵게
  profileCaption: [
    "사소한 것에도 계획을 세우며 시뮬레이션하는 머릿속은 늘 복잡하다.",
    "그런데 막상 일이 터지면 마음은 여유롭다. 이것조차 예상 안이다.",
    "한 번 산 물건은 잘 안 잃어버린다. 수시로 확인한다.",
    "손해 보는 것을 싫어하고 계산적이지만,",
    "누군가 손해를 봐야 한다면 내가 희생하겠다."
  ],
  // 메인 작업 번호 순서 (중요도순, 001부터)
  mainNumbers: ["죽은 연인에게로", "YeahFilms Originals", "HS접근성 프로젝트", "親不孝通り", "BOOGIENOVA", "BOLD MOVE"],
  mainGrid: [
    ["죽은 연인에게로", "HS접근성 프로젝트", "BOOGIENOVA"],
    ["YeahFilms Originals", "親不孝通り", "BOLD MOVE"]
  ],

  // 내가 실제로 하는 일 → 소개 문장 아래 한 줄로 보임 (안 쓰려면 [] 로 비우기)
  skills: ["Production・Communication・Planning"],

  /* ── 포트폴리오 PDF 전용 ──
        roleLong       표지 이름 아래 한 줄 (skills는 표지 왼쪽 아래 연도 위에 작게 들어감)
        coverImages    표지 오른쪽 이미지 (화면 높이에 맞춰 나란히, 자르지 않음)
        aboutImages    2쪽 사진 3장: [왼쪽 아래, 가운데 위, 가운데 아래] (원본 화면비 그대로)
        portfolioAbout 2쪽 오른쪽 글, 문단마다 "큰따옴표" 하나. 줄은 자동으로 안 바뀌니 바꿀 자리에 \n 을 넣기 ── */
  roleLong: "Producer・Assistant Director",
  coverImages: [],   // 표지 오른쪽 이미지: 정할 때까지 비워 둠 (예전: "images/cover-conti.jpg")
  // 포트폴리오 PDF 마지막 장 Thank you 아래 한 줄
  closing: "장르는 달라도 현장에 필요한 근육은 같습니다.",
  // 포트폴리오 PDF 목차와 작업 페이지 순서: 묶음 이름 + 작업 제목 앞부분
  // 포트폴리오 PDF 작업 페이지 글 (사이트에는 영향 없음). 키: 작품 제목 앞부분, 유형별 페이지는 '제목 / 유형'
  //   focus: My Part 한 줄・share: [Pre, Production, Post] 내 비중(%)・about: Overview 본문(줄바꿈 \n = 문단)
  // 포트폴리오 PDF 표지 왼쪽 아래 큰 글자 (비우면 연도 표시)
  pdfCoverLine: "Think Hot, Act Cool.",
  // 표지 이름 흐림: 비우면 선명 (시안: "a" "b" "c" "m" "u", index.html coverName 참고)
  pdfCoverFocus: "",
  // 표지 왼쪽 이름과 아래 글 사이 사진 (비우면 없음)
  pdfCoverPhoto: "images/profile-me-1.jpg",
  // 사진 모양: "csoft" = 컬러 그대로 초점만 살짝 나감, "soft" = 흑백+흐림, "gray" = 흑백, 비우면 원본
  pdfCoverPhotoStyle: "",   // 2026-12-20 정우: 흐림 없이 원본
  // 표지 큰 글자 위 한 줄 (비우면 skills)・2쪽 아래 가운데 줄・마지막 장 역할 표기
  pdfCoverTagline: "좋은 작품은 누군가의 지나친 고민에서 시작됩니다.",
  pdfIntroFoot: "Production・Communication・Planning",
  pdfEndRole: "PD・AD",
  // 2026-12-26 v2 시안: true면 표지・소개・Profile・Index 대신 첫 페이지 한 장(사진・한 줄 소개・자격・선별 작업)
  pdfOnePager: true,
  pdfIdPhoto: "images/profile-id.jpg",   // 증명사진 (비우면 pdfCoverPhoto)
  pdfOneLine: "생각 많은 프로듀서, 박정우입니다.",
  pdfOneSay: [
    "콘서트 라이브, 뮤직비디오, 다큐멘터리 등 다양한 비주얼 필름 작업에 서포터이자 기획자로 참여해왔습니다.",
    "이 컷을 왜 찍어야 하는지를 먼저 따지고 그 이유에 따라 우선순위를 정합니다. 제작 중 변수가 생겨도 장면의 의미를 기준으로 판단하고 현장을 운영합니다."
  ],
  // 첫 페이지 선별 작업: 이 순서대로 01부터 (작업 제목 앞부분), 비우면 PDF 작업 전체. thumb = 줄 왼쪽 작은 이미지
  pdfOneWorks: ["죽은 연인에게로", "HS접근성 프로젝트", "親不孝通り", "레드 아카데미", "YeahFilms Originals"],
  pdfOneThumbs: { "HS접근성 프로젝트": "images/lg-washer.jpg" },
  // 첫 페이지 Other Works: [굵은 줄, 작은 줄, 역할]
  pdfOneOthers: [
    ["데이먼스 이어", "콘서트 필름 〈제2 미해결문제〉", "AD"],
    ["유희 Yoohee", "뮤직비디오 〈BOOGIENOVA〉", "AD・PD"],
    ["LG전자", "아카이빙 다큐 〈BOLD MOVE〉 2기", "AD・PD"],
    ["ILLIT", "‘BREAK EVEN’ Intro Design", "기획・연출 보조"]
  ],

  pdfWorks: {
    "죽은 연인에게로": { headline: "장충체육관 단독 콘서트, 곡마다 담을 순간을 설계한 콘서트 필름 6편", lead: ["데이먼스 이어", "콘서트 필름 〈죽은 연인에게로〉"], focus: "곡별 시각 연출 구상 및 촬영 시나리오 설계", share: [80, 70, 20], about: "데이먼스 이어의 단독 콘서트 〈죽은 연인에게로〉를 담은 콘서트 필름 6편입니다. 하이라이트, 곡별 라이브, 풀 아카이빙 영상으로 구성되며, 1st AD로 참여해 연출 기획부터 촬영 설계와 현장 운영을 맡았습니다.\n장충체육관의 압도적인 무대와 그 안에서 홀로 노래하는 데이먼스 이어. 이 두 가지가 주는 묘한 대비를 영상에도 담아내고 싶었습니다. 무대 전체를 채우는 빛부터 건반 위를 움직이는 손까지, 곡마다 어떤 순간을 포인트로 담아낼지 고민했습니다. 여기에 캠코더의 질감과 광학 필터의 빛번짐을 더해 데이먼스 이어만의 몽환적인 정서가 묻어나도록 했습니다." },
    "제2 미해결문제": { lead: ["데이먼스 이어", "콘서트 필름 〈제2 미해결문제〉"], views: "30.4만 회", headline: "매일 달라지는 무대에 맞춰 6일간 카메라 배치를 다시 설계한 콘서트 필름",
      aboutShort: "서소문성지 역사박물관에서 6일간 열린 데이먼스 이어의 단독 콘서트를 담은 라이브 필름입니다. 감독 1명과 조연출 2명의 소규모 촬영팀으로, 한정된 인력과 장비로 원하는 장면을 담기 위해 리허설부터 본공연까지 거의 매일 공연장을 찾았습니다.\n같은 공연을 거듭해서 보다 보니 아티스트의 작은 습관부터 무대 곳곳에 숨은 디테일까지, 처음에는 미처 눈에 들어오지 않았던 것들이 보이기 시작했습니다. 그렇게 무대를 알아갈수록 담고 싶은 장면도, 그 장면을 표현하는 방식도 다양해졌습니다.",
      focus: "연출 설계 및 현장 스크립팅", share: [80, 70, 30], about: "서소문성지 역사박물관에서 6일간 열린 데이먼스 이어의 단독 콘서트를 담은 라이브 필름. 감독 1명과 조연출 2명으로 구성된 소규모 촬영팀으로, 매일 조금씩 달라지는 무대 상황에 맞춰 카메라 배치와 구도를 재설계하며 촬영했습니다.\n처음 도전하는 콘서트 필름이었던 만큼 시행착오도 많았습니다. 한정된 인력과 장비로 원하는 장면들을 담기 위해 리허설부터 본공연까지 거의 매일 공연장을 찾았습니다. 그런데 같은 공연을 거듭해서 보다 보니 처음에는 미처 눈에 들어오지 않았던 것들이 보이기 시작했습니다. 아티스트의 작은 습관부터 무대 곳곳에 숨은 디테일까지. 그렇게 무대를 알아갈수록 담고 싶은 장면도, 그 장면을 표현하는 방식도 다양해졌습니다." },
    "BOOGIENOVA": { headline: "줄콘티부터 후반 아트워크까지 함께한 유희의 뮤직비디오", lead: ["유희 Yoohee", "뮤직비디오 〈BOOGIENOVA〉"], views: "3.1만 회", focus: "기획・연출 및 현장 운영과 후반 작업", share: [80, 80, 40], about: "자신만의 보금자리를 찾아 기묘한 경연에 참가한 소녀의 이야기, 아티스트 유희의 뮤직비디오입니다. 조연출과 프로듀서로 참여해 줄콘티와 스토리보드 제작부터 촬영 현장 스크립팅, 후반 아트워크 제작까지 함께했습니다.\n거북이 한 마리를 건네받으며 시작되는 이야기에서 저마다 개성이 강한 참가자들의 경쟁과 난데없는 훌라 댄스, 연이어 벌어지는 엉뚱한 상황들이 등장합니다. 타인의 시기와 질투 속에서도 밝음을 잃지 않는 소녀를 통해, 보사노바 리듬에 담긴 희망과 사랑을 유쾌하면서도 낯선 이미지로 풀어내고자 했습니다." },
    "親不孝通り": { headline: "예산 70만 엔, 촬영 하루. 후쿠오카 현지 뮤직비디오를 처음부터 끝까지 함께 제작", lead: ["일본 아티스트 하마노 하루키", "후쿠오카 현지 뮤직비디오 〈親不孝通りノンフィクション〉"], views: "3.9만 회", focus: "한・일 프로덕션 조율 및 연출・미술", share: [90, 80, 30], about: "후쿠오카의 오야후코도리(親不孝通り)를 배경으로 한 현지 아티스트 하마노 하루키의 뮤직비디오입니다. 사랑에 상처받았지만 자유로운 주인공의 느낌을 어두운 배경 속에서도 밝은 분위기로 연출했습니다.\n예산 70만 엔, 스태프 여섯 명, 촬영은 단 하루. 콘티에는 며칠은 찍어야 할 장면들이 빼곡했습니다. 기획과 연출은 물론 현지 매니지먼트와의 소통부터 예산 관리, 현장 통역과 제작 전반에 참여하며 한 편의 뮤직비디오가 만들어지는 과정을 처음부터 끝까지 함께했습니다." },
    "HS접근성 프로젝트": { headline: "LG전자 컴포트 키트・정수기 숏폼 4편, 기획부터 현장 운영까지", lead: ["LG전자", "광고 〈HS접근성 프로젝트〉 숏폼 4편"], focus: "기획・연출 및 제작 관리와 현장 운영", share: [80, 80, 20], about: "일상 속 작은 불편을 덜어 주는 컴포트 키트 ‘오늘부터 이지하게’ 시리즈 3편과 퓨리케어 AI 냉동얼음정수기편으로 구성됩니다. 조연출과 프로듀서로 참여해 기획과 연출부터 스토리보드・타임테이블 제작, 현장 운영, 후반 편집 보조까지 함께했습니다.\n클라이언트가 요청한 제품의 소구 포인트를 분명히 전하면서도, 시네마틱한 장면 안에서 기업의 신뢰감 있는 이미지가 떠오르도록 연출하고자 했습니다. 컴포트 키트는 출연자의 취미가 제품 사용으로 이어지도록 구성했고, 정수기편은 할머니와 손녀가 함께 보내는 여름방학을 배경으로 음성인식과 레시피 출수 기능을 담았습니다." },
    "BOLD MOVE": { headline: "LG전자 접근성 커뮤니티 2기의 활동을 ‘잔물결’ 컨셉으로 담은 아카이빙 필름", lead: ["LG전자", "아카이빙 다큐 〈BOLD MOVE〉 2기"], focus: "기획・연출, 인터뷰 구성 및 현장 운영", share: [90, 80, 60], about: "LG전자가 운영하는 접근성 커뮤니티 ‘BOLD MOVE’ 2기의 활동을 담은 아카이빙 필름 3편입니다. 스케치 다큐와 매거진 티저, 커뮤니티 하이라이트 영상으로 구성되며, 조연출과 프로듀서로 참여해 촬영 시트와 스토리라인 기획, 인터뷰 진행, 푸티지 파일링, 편집 보조까지 함께했습니다.\n장애 당사자와 청년, 시니어가 한 팀이 되어 가구와 가전을 더 편하게 쓰는 방법을 함께 고민하는 커뮤니티였습니다. 누군가의 불편 해소를 위한 아이디어가 결국 모두에게 도움이 된다는 이 모임의 의미를, 조용한 호수에 떨어진 작은 돌 하나가 물결이 되어 멀리 퍼져 나가는 ‘잔물결’이라는 컨셉에 담았습니다. 흔한 스케치 영상에 머물지 않도록 익스트림 클로즈업 같은 시네마틱한 구도를 더하고, 커뮤니티의 다정하고 따뜻한 분위기를 부드러운 무드로 풀어내고자 했습니다." },
    "레드 아카데미": { headline: "실화에서 출발한 시나리오를 AI로 영상화한 3분 드라마 트레일러", lead: ["AI 드라마", "〈레드 아카데미〉 시나리오부터 영상 생성까지"], focus: "시나리오・연출 및 AI 영상 생성과 후반 작업", share: [90, 90, 100], about: "태평양의 외딴 섬에 자리한 엘리트 기숙학교가 사실은 미지의 존재를 인간에게 이식하는 육성 시설이었다는 반전 스토리의 AI 드라마입니다. 전체 시나리오 중 핵심 장면을 골라 3분 분량으로 영상화했으며, 팀 프로젝트로 진행해 세계관과 시나리오, 콘티, 캐릭터 디자인과 대사부터 AI 영상 생성과 편집까지 맡았습니다.\n세상을 살다 보면 불의를 보고도 못 본 척 넘기는 순간이 있습니다. 대개는 자신이 피해를 입지 않기 위해서입니다. 가난에서 벗어나기 위해 엘리트 교육기관 레드 아카데미에 몰래 입학한 주인공은, 그곳이 상위 계층의 지배 구조를 유지하기 위한 세뇌 시설임을 알게 됩니다. 살아남으려면 외면해야만 하는 현실에서 그는 진실을 폭로할지, 침묵하고 성공의 길을 걸을지 갈등합니다. 불평등한 사회와 개인의 도덕적 딜레마를 통해, 이런 순간이 온다면 우리는 어떤 선택을 할 것인지 묻고자 했습니다." },
    "YeahFilms Originals / Visual Film": { headline: "카메라 한 대로 떠나 촬영지와 연출을 현장에서 정한 비주얼 필름", lead: ["YeahFilms 오리지널", "비주얼 필름・다큐멘터리 7편"], focus: "현장 즉흥 기획・연출 및 촬영", share: [70, 90, 30], about: "도쿄와 오사카, 우즈베키스탄 등 낯선 장소에서 얻은 영감을 각자의 시선으로 풀어낸 예필름의 오리지널 콘텐츠입니다. 대학 동기와 영상을 만들기 시작하며 그의 채널에 업로드되는 여러 영상 작업에 참여했습니다. 여행에서 출발한 비주얼 필름부터 친구들의 재회를 다룬 이야기, 도시를 바라보며 자신을 돌아보는 영상 에세이까지 작품마다 다양한 형식을 시도했습니다.\n여행 중 우연히 마주한 풍경과 순간적 창작에 대한 열정, 함께하는 사람들과의 유대, 자신의 취향을 찾아가는 생각을 담고자 했습니다. 카메라 한 대만 들고 떠나 촬영지와 소품, 연출을 모두 현장에서 정했고, 장소의 분위기와 그곳에서 느낀 감정을 영상으로 옮기며 우리가 그 시간을 어떻게 보고 경험했는지 표현하고자 했습니다." },
    "YeahFilms Originals / Documentary": { headline: "단둘이 기획부터 촬영, 출연까지 맡아 만든 다큐멘터리 2편", focus: "기획・연출, 촬영 및 프로덕션 전반", share: [90, 90, 50], about: "일과 도전을 대하는 사람들의 태도를 통해, 무엇을 믿고 어떤 선택을 하며 살아갈지 질문하는 다큐멘터리 2편입니다. 단둘이서 기획부터 촬영, 후반 작업까지 역할을 나누며, 연출과 B캠・드론 촬영, 조명과 오디오, 스토리보드와 동화책 제작, 직접 출연과 내레이션까지 맡았습니다.\n‘미지의 세계를 포용하며’는 도전에 대해 상반된 생각을 가진 두 사람의 여정을 따라, 익숙한 방식에서 벗어나 낯선 가능성을 받아들이는 과정을 서정적으로 담았습니다. ‘눈 감고 일하기’는 효율과 성과가 일의 기준이 된 시대에 희미해지는 소명 의식에 주목해, 그 가치가 다음 세대로 이어지기를 바라며 기획했습니다. 서로 다른 소재와 형식을 통해 당연하게 여겨온 삶의 기준을 돌아보고, 각자가 지키거나 새롭게 발견하고 싶은 가치를 생각해보고자 했습니다." }
  },
  // 포트폴리오 PDF 챕터: 챕터마다 표지 한 장 → 묶음별 작업 페이지 (작업 + 프로세스)
  pdfChapters: [
    { name: "Commission", sub: "아티스트 및 브랜드 작업", sections: [
      { label: "Concert Film", works: ["죽은 연인에게로", "제2 미해결문제"] },
      { label: "Music Video", works: ["BOOGIENOVA", "親不孝通り"] },
      { label: "Commercial", works: ["HS접근성 프로젝트"] },
      { label: "Documentary", works: ["BOLD MOVE"] }
    ] },
    { name: "Original", sub: "개인적인 재미와 흥미에서 시작된 작업", sections: [
      { label: "AI Drama", works: ["레드 아카데미"] },
      { label: "Visual Film・Documentary", works: ["YeahFilms Originals"] }
    ] }
  ],
  // 포트폴리오 PDF Archive 장 위쪽 썸네일
  pdfArchiveImages: ["images/archive-illit.jpg", "images/archive-baekayeon.jpg", "images/archive-narrativeroom.jpg", "images/archive-shaun.jpg"],
  aboutImages: ["images/about-1.jpg", "images/about-2.jpg", "images/about-3.jpg"],
  portfolioAbout: [
    "안녕하세요, 생각 많은 프로듀서 박정우입니다.",
    "저는 콘서트 라이브, 뮤직비디오, 다큐멘터리 등\n다양한 비주얼 필름 작업에 서포터이자 기획자로 참여해왔습니다.",
    "평소 주변을 주의 깊게 보고 생각을 많이 하는 성격으로, 디렉터가 원하는 바를\n구현하기 위해 가능한 모든 경우의 수를 상상하며 현장을 설계합니다. 인문학적 사유와\n인간 심리에 대한 관심을 바탕으로, 보는 사람으로 하여금 영상에서\n감각적인 연출과 서사의 흐름을 느낄 수 있도록 고민합니다.",
    "저는 예쁜 그림만을 추구하지 않습니다. 이 컷을 왜 찍어야 하는지를 먼저 따지고\n그 이유에 따라 우선순위를 정합니다. 이에 제작 중 변수가 생겨도 장면의\n의미를 기준으로 판단하고 현장을 운영할 수 있습니다. 좋은 푸티지를 얻는 현장은\n‘책임감’이 뒷받침한다고 생각합니다. 자신의 영역 너머까지 관심을 갖고 신경 쓰는 일은\n자칫 참견으로 보일 수 있지만, 저는 그것이 작품에 대한 진심이라고 생각합니다.\n프로듀서에게는 이 책임감이 특히 중요합니다. 감독이 미처 보지 못하는 부분까지 신경 쓰며\n현장을 구성하는 역할인 만큼, 제작 과정 전체를 책임진다는 마음으로 임합니다.",
    "제가 즐기는 것은 반전입니다. 익숙한 문법을 쓰더라도\n끝에는 반전을 하나 남기고 싶습니다. 그 반전을 위해\n새로운 기술과 창작 도구를 거리낌 없이 경험하며, 제가 지닌 직감을 확장하고 있습니다."
  ],




  // 연락처: email은 사이트와 문서 모두, phone은 PDF 문서에만 들어갑니다
  email: "bandai0814@gmail.com",
  instagram: "p_wjddn",          // @ 없이 아이디만 (사이트 상단과 이력서에 표시)
  phone: "010-2234-8889",
  phoneIntl: "+82 10-2234-8889",   // 포트폴리오 PDF 마지막 장에 들어가는 번호
  siteUrl: "parkjeongwoo.com",
  // 포트폴리오 PDF 표지의 'Work Samples ↗' 링크 (직접 작업한 문서・콘티 모음 폴더)
  workSamples: "",

  /* ── 자기소개: 이력서 PDF 맨 아래에 들어갑니다 (사이트에는 안 보임)
        문단마다 { title: "소제목", text: "본문" } 형식, 소제목 없이 "본문"만 써도 됩니다 ── */
  // 이력서 맨 위 PJW 돛단배 심볼 옆 설명 (\n = 줄바꿈, 비우면 심볼만)
  symbolNote: "이름의 머리글자를 조합한 돛단배입니다.\n제게 목적지는 콘텐츠가 전해야 할 이야기이며, 바람과 물길은 예산과 일정, 사람과 현장입니다.\n선장으로, 때로는 선원으로 배가 그 이야기에 닿을 수 있도록 함께 노를 젓겠습니다.",

  aboutMe: [
    "안녕하세요, 생각 많은 프로듀서 박정우입니다. 저는 콘서트 라이브, 뮤직비디오, 다큐멘터리 등 다양한 비주얼 필름 작업에 서포터이자 기획자로 참여해왔습니다.",
    "평소 주변을 주의 깊게 보고 생각을 많이 하는 성격으로, 디렉터가 원하는 바를 구현하기 위해 가능한 모든 경우의 수를 상상하며 현장을 설계합니다. 인문학적 사유와 인간 심리에 대한 관심을 바탕으로, 보는 사람으로 하여금 영상에서 감각적인 연출과 서사의 흐름을 느낄 수 있도록 고민합니다.",
    "저는 예쁜 그림만을 추구하지 않습니다. 이 컷을 왜 찍어야 하는지를 먼저 따지고 그 이유에 따라 우선순위를 정합니다. 이에 제작 중 변수가 생겨도 장면의 의미를 기준으로 판단하고 현장을 운영할 수 있습니다. 좋은 푸티지를 얻는 현장은 ‘책임감’이 뒷받침한다고 생각합니다. 자신의 영역 너머까지 관심을 갖고 신경 쓰는 일은 자칫 참견으로 보일 수 있지만, 저는 그것이 작품에 대한 진심이라고 생각합니다. 프로듀서에게는 이 책임감이 특히 중요합니다. 감독이 미처 보지 못하는 부분까지 신경 쓰며 현장을 구성하는 역할인 만큼, 제작 과정 전체를 책임진다는 마음으로 임합니다.",
    "제가 즐기는 것은 반전입니다. 익숙한 문법을 쓰더라도 끝에는 반전을 하나 남기고 싶습니다. 그 반전을 위해 새로운 기술과 창작 도구를 거리낌 없이 경험하며, 제가 지닌 직감을 확장하고 있습니다."
  ],

  /* ── Selected Work ①: 클라이언트 작업 (경력기술서에서 '상업 작업'으로 묶임) ── */
  commercial: [
    {
      title: "죽은 연인에게로",
      client: "데이먼스 이어", format: "Concert Film", role: "AD・Camera Op.",
      period: "2026.10 - 2026.12", year: "2026", yt: "i1u8Vcy-J6E", note: "공개 예정",
      files: [],
      focus: "곡별 시각 연출 구상 및 촬영 시나리오 설계",
      cover: "images/damons-lover-main.jpg",
      parts: [["Pre-production", "셋리스트 순서로 짠 카메라 운용표와 장비 이동 큐, 곡마다 어울리는 구도・무빙・컷 전환 구상"], ["Production", "리허설과 본공연으로 나눈 소스 촬영, 정면 풀샷 카메라 운용, 캠코더와 빛 번짐 필터 컷 구성"], ["Post-production", "인트로 타이틀과 편집 효과 아이디어 제안"]],
      summary: "데이먼스 이어의 단독 콘서트 〈죽은 연인에게로〉를 담은 콘서트 필름 6편입니다. 하이라이트, 곡별 라이브, 풀 아카이빙 영상으로 구성되며, 1st AD로 참여해 연출 기획부터 촬영 설계와 현장 운영을 맡았습니다.\n장충체육관의 압도적인 무대와 그 안에서 홀로 노래하는 데이먼스 이어. 이 두 가지가 주는 묘한 대비를 영상에도 담아내고 싶었습니다. 무대 전체를 채우는 빛부터 건반 위를 움직이는 손까지, 곡마다 어떤 순간을 포인트로 담아낼지 고민했습니다. 여기에 캠코더의 질감과 광학 필터의 빛번짐을 더해 데이먼스 이어만의 몽환적인 정서가 묻어나도록 했습니다.",
      insight: "모든 일을 직접 챙기는 것만큼, 역할을 명확히 나누고 소통하는 것 역시 책임을 다하는 방식임을 다시금 깨달았습니다.\n짧은 준비 기간 안에 무대 상황부터 카메라와 촬영 인력의 운용까지, 혼자서 모든 걸 완벽히 통제해야 한다는 생각에 스스로를 옭아매던 순간이 있었습니다. 그때 먼저 손내밀어 준 동료 조연출들과 역할을 나누고 각자가 놓치지 말아야 할 지점을 구체적으로 공유하면서, 비로소 현장 전체를 더 넓게 살필 수 있었습니다.",
      pdfImages: ["images/lover-highlight-4.jpg", "images/lover-highlight-1.jpg", "images/lover-highlight-2.jpg", "thumb", "images/lover-highlight-3.jpg"], pdfRows: [3, 2],
      // 포트폴리오 PDF 프로세스 장: images = 작업 흐름 순서대로 보여줄 문서 이미지, items = [번호 옆 소제목, 설명]
      pdfProcess: {
        images: ["images/process/lover-p2.jpg", "images/process/lover-p3.jpg", "images/process/lover-p4.jpg"],
        items: [
          ["visual direction", "셋리스트 분석 및 연출 기획", "본 아티스트의 음악은 잔잔하고 어두운 듯하면서도 그 안에 묘한 리듬감이 있습니다. 빠른 컷 전환보다는 이런 곡의 분위기를 살리고 싶어, 조명 변화에 맞춰 캠코더와 여러 광학 필터를 활용하는 방식을 구상했습니다."],
          ["camera layout", "현장 답사 및 촬영 설계", "막상 공연장에서 보니 카메라와 무대 사이의 거리가 상당했습니다. 자칫 뻔하고 유사한 풀샷만 남을 것 같아, 얼굴 클로즈업이나 악기를 연주하는 손처럼 가까이서 담아야 할 장면은 리허설 때 미리 촬영하기로 했습니다."],
          ["operation plan", "카메라 운용표 및 타임테이블 제작", "카메라를 들여다보고 있으면 정작 곡이 넘어가는 순간을 놓치기 쉽습니다. 촬영자 입장에서 어떤 정보가 필요할지 생각하며 곡 전환 신호부터 이동 시점, 눈여겨봐야 할 아티스트의 몸짓까지 운용표에 기록했습니다."],
          ["on-set", "현장 운영 및 촬영 보조", "감독이 장면에 집중하도록 저는 그 옆에서 화면 밖을 살폈습니다. 자유롭게 렌즈와 필터를 바꿔가며 촬영할 수 있도록 보조하되, 중요한 장면을 앞두고는 팀에 촬영 큐를 전달하고 컷을 안정적으로 확보하도록 현장을 조율했습니다."]
        ],
        insight: "모든 일을 직접 챙기는 것만큼, 역할을 명확히 나누고 소통하는 것 역시 책임을 다하는 것이다.\n짧은 준비 기간 안에 무대 상황부터 카메라와 촬영 인력의 운용까지, 혼자서 모든 걸 완벽히 통제해야 한다는 생각에 스스로를 옭아매던 순간이 있었습니다. 그때 먼저 손내밀어 준 동료 조연출들과 역할을 나누고 각자가 놓치지 말아야 할 지점을 구체적으로 공유하면서, 비로소 현장 전체를 더 넓게 살필 수 있었습니다." },
      brief: "데이먼스 이어의 단독 콘서트 ‘죽은 연인에게로’를 담은 라이브 필름. 공연의 주요 순간을 압축한 하이라이트와 곡별 라이브 영상, 공연 전체를 감상할 수 있는 풀 아카이빙 영상으로 구성된다. 각 곡의 정서에 맞춰 캠코더의 거친 질감과 빛이 번지는 필터 효과 등을 활용해, 무대에서 느껴지는 기억과 그리움, 고독을 화면에도 담아내고자 했다. 본공연의 현장감을 유지하면서도 아티스트의 표정과 연주를 가까이 담기 위해 리허설 촬영을 함께 고려했다.",
      tasks: [
        "곡의 정서와 무대 연출에 맞춘 구도・카메라 무빙・컷 전환 아이데이션",
        "리허설・본공연 촬영 소스 구분 및 촬영 계획 수립",
        "셋리스트 기반 카메라 운용표 및 장비 세팅・이동 큐 설계",
        "특수효과 필터・캠코더 활용 구성, 정면 풀샷 카메라 운용"
      ],
      credits: `[ARTIST]
DAMONS YEAR
[LIVE PERFORMERS]
Band Master & Guitar | Yu Hyunjin
Guitar | Choi Joonha
Bass | Park Chanyoung
Drum | Chang Jaemin
Violin I | Kim Sangeun, Chung Yoonjung
Violin II | Kim Yeonsong, Baik Nayoung
Viola | Park Narae, Shin Dahae
Cello | Melis Elgin
[PRODUCTION]
Label | Akashic Records
Artist Management | MOONPICK
Presenter | MOONPICK, Akashic Records, NOL UNIVERSE
Organizer | MOONPICK, NOL UNIVERSE
Concert Production Company | NOL UNIVERSE
Concert Director | 206 Production
[LIVE FILMING]
Director | Jeong Yejoon (Yeahfilms)
Assistant Directors | Park Jeongwoo, Ahn Jeongbin, Lee Yewon
Camera Operators | Jeong Yejoon, Ahn Jeongbin, Park Jeongwoo, Lee Yewon, An Dan, Ko Byeonghak, Bang Sanghyun, Choi Jihwan`, desc: "데이먼스 이어의 단독 콘서트 ‘죽은 연인에게로’를 담은 라이브 필름. 공연의 주요 순간을 압축한 하이라이트와 곡별 라이브 영상, 공연 전체를 감상할 수 있는 풀 아카이빙 영상으로 구성된다. 각 곡의 정서에 맞춰 캠코더의 거친 질감과 빛이 번지는 필터 효과 등을 활용해, 무대에서 느껴지는 기억과 그리움, 고독을 화면에도 담아내고자 했다. 본공연의 현장감을 유지하면서도 아티스트의 표정과 연주를 가까이 담기 위해 리허설 촬영을 함께 고려했다. 공연 전체의 흐름과 개별 곡의 감정이 각 영상의 목적에 맞게 살아나도록 작업 중에 있다.", result: "", stills: [],
      // picker: true = 상세 화면 위쪽에 편 목록을 놓고, 누른 편이 메인 영상으로 나옴
      // 공개되면 각 편의 yt에 영상 ID를 넣기 (비어 있으면 '공개 예정'으로 보임)
      careerComposition: "하이라이트 필름, 라이브 필름 4편, 풀 라이브 아카이빙",   // 경력기술서 ‘구성’ 줄에만 쓰임
      picker: true,
      episodes: [
        { title: "LIVE HIGHLIGHTS", feature: true, yt: "i1u8Vcy-J6E", desc: "",
          stills: ["images/lover-highlight-1.jpg", "images/lover-highlight-2.jpg", "images/lover-highlight-3.jpg", "images/lover-highlight-4.jpg"] },
        { title: "GERTHA LOEW + AUBURN + TELEPATHY LIVE", yt: "5giJya1BncE", desc: "", stills: [] },
        { title: "EREBIA LIVE", yt: "A7cQNOTlseA", desc: "", stills: [] },
        { title: "BLANCHE LIVE", yt: "4go_0lbSZxE", desc: "", stills: [] },
        { title: "에게로 LIVE", yt: "28j5loVKKUU", desc: "", stills: [] },
        { title: "풀 라이브 아카이빙", yt: "", desc: "", stills: [] }
      ]
    },
    {
      title: "HS접근성 프로젝트",
      client: "LG전자", format: "Commercial・Short-form", role: "AD・PD",
      // 포트폴리오 PDF 프로세스 장(작품마다 한 장): 단계 이름, 왼쪽 메모, [이미지, 단계, 제목, 설명]
      // 4단계로 줄이며 뺀 5단계: ["On-set", "PD 노트", "스토리보드 옆에 실제 촬영 레퍼런스를 붙여 컷 체크"] (images/process/lg-pdnote1.jpg)
      pdfProcess: {
        images: ["images/process/hs-proc1.jpg", "images/process/hs-proc2.jpg", "images/process/hs-proc3.jpg", "images/process/hs-proc4.jpg"],
        items: [
          ["PLANNING", "제품 경험 중심의 콘텐츠 기획", "LG전자가 처음 제안한 방향은 제품이 해결하는 불편을 먼저 보여 주는 방식이었습니다. 미팅에서 장애 당사자인 출연자에게 불편한 장면을 강요하지 말자는 의견이 나왔고, 인물의 취미에서 제품 사용으로 넘어가는 구성으로 기획했습니다."],
          ["PRE-PRODUCTION", "스토리보드 제작 및 관계자 컨택", "촬영 전 클라이언트와 장면을 미리 맞춰 볼 수 있도록 스토리보드 이미지를 모두 AI로 제작하여 빠른 시간 내에 구체적인 그림을 확인할 수 있게 했습니다. 로케이션 답사와 출연자・스튜디오 섭외, 작곡가 음원 의뢰, 촬영 동의서 등을 관리했습니다."],
          ["TIME TABLE", "촬영 구성 및 일정 관리", "컴포트 키트 3편은 남양주의 한 주택에서 하루 만에 촬영해야 했습니다. 가전 설치 시간, 일출일몰에 따른 촬영 장소에 따라 컷 순서를 분류하고, 장비 세팅과 출연자별 내레이션 녹음, 인서트 확보 시간까지 고려하며 가장 효율적인 타임테이블을 작성했습니다."],
          ["ON-SET", "현장 운영 및 후반 작업 지원", "정수기는 촬영 당일 설치해 얼음이 충분히 차기까지 시간이 걸렸습니다. 얼음이 필요한 컷을 오후로 미뤘지만 그럼에도 부족하여, 얼음이 차 있는 것처럼 구도를 다시 잡고 앞서 찍어 둔 컷을 활용해 장면을 채웠습니다. 후반 작업에서 타이트하게 찍힌 소스를 AI로 생성해 와이드 컷으로 보완했습니다."]
        ],
        insight: "직접 말할 때보다 장면 안에서 자연스럽게 느껴질 때 소구점은 더 잘 전해진다.\n누가 봐도 광고인 영상은 보는 사람에게 오히려 거리감을 준다고 생각했습니다. 제품의 장점을 알리고 구매로 이어지게 하는 것도 필요하지만, 이를 직접 설명하기보다 일상의 영화 같은 장면으로, 그 안에서 제품이 왜 좋은지까지 사람들이 스스로 느낄 수 있도록 하는 것을 목표로 했습니다." },
      period: "2026.07 - 2026.09", year: "2026", href: "https://www.youtube.com/watch?v=GuMLcztFD-E",
      files: [],
      focus: "기획・연출 및 제작 관리와 현장 운영",
      parts: [["Pre-production", "접근성 커뮤니티 참여자 중 모델 선정, 제품별 톤앤매너와 메인 카피・내레이션, AI 스토리보드, 로케・스튜디오・작곡가 섭외"], ["Production", "하루 3편 촬영 타임테이블 운영, 현장 구도 점검과 스크립터"], ["Post-production", "작곡가 음원 의뢰, 편집점 검토"]],
      summary: "일상 속 작은 불편을 덜어 주는 컴포트 키트 ‘오늘부터 이지하게’ 시리즈 3편과 퓨리케어 AI 냉동얼음정수기편으로 구성됩니다. 조연출과 프로듀서로 참여해 기획과 연출부터 스토리보드・타임테이블 제작, 현장 운영, 후반 편집 보조까지 함께했습니다.\n클라이언트가 요청한 제품의 소구 포인트를 분명히 전하면서도, 시네마틱한 장면 안에서 기업의 신뢰감 있는 이미지가 떠오르도록 연출하고자 했습니다. 컴포트 키트는 출연자의 취미가 제품 사용으로 이어지도록 구성했고, 정수기편은 할머니와 손녀가 함께 보내는 여름방학을 배경으로 음성인식과 레시피 출수 기능을 담았습니다.",
      insight: "직접 말할 때보다 장면 안에서 자연스럽게 느껴질 때 소구점은 더 잘 전해집니다.\n누가 봐도 광고인 영상은 보는 사람에게 오히려 거리감을 준다고 생각했습니다. 제품의 장점을 알리고 구매로 이어지게 하는 것도 필요하지만, 이를 직접 설명하기보다 일상의 영화 같은 장면으로, 그 안에서 제품이 왜 좋은지까지 사람들이 스스로 느낄 수 있도록 하는 것을 목표로 했습니다.",
      brief: "일상 속 작은 불편을 덜어주는 LG전자 제품의 쓰임을 담은 숏폼 프로젝트. 컴포트 키트 ‘오늘부터 이지하게’ 시리즈 3편과 퓨리케어 AI 냉동얼음정수기편을 제작했다. 다양한 세대와 생활 방식 속에서 제품이 어떻게 편안함을 더하는지 보여주고자 했다. 컴포트 키트는 배드민턴・요리・그림 등 출연자의 취미가 자연스럽게 제품 사용으로 이어지도록 구성했다. 정수기편은 할머니와 손녀가 함께 보내는 여름방학을 배경으로, 음성인식과 레시피 출수 기능을 활용하는 모습을 따뜻하고 청량한 분위기로 담았다.",
      tasks: [
        "접근성 커뮤니티 참여자 중 모델 선정 및 제품별 영상 톤앤매너 구성",
        "메인 카피・내레이션 작성 및 AI 활용 스토리보드 제작",
        "로케이션 헌팅, 모델・스튜디오・작곡가 섭외 및 촬영 타임테이블 작성",
        "현장 구도 점검, 스크립터 및 촬영 일정 관리"
      ],
      credits: `[퓨리케어 AI 냉동얼음정수기편]
Starring | Yoohee Jo, Seunghee Kim
Director | Yejoon Jeong
Assistant Director | Jeongwoo Park
Producer | Jeongwoo Park
Line Producer | Juyeon Lee
Director of Photography | Yejoon Jeong
Lighting Director | Byeonghak Go
Art Director | Yumin Choi
Art Crew | Minseon Kim
Production Sound Mixer | Yewon Lee
Sound Mixing | Byeonghak Go
Music by | Hyeonju Na
Edit / DI / Graphic Design | Yejoon Jeong
[컴포트 키트 ‘오늘부터 이지하게’ 시리즈]
Director | Yejoon Jeong
Assistant Director | Jeongwoo Park
Producer | Jeongwoo Park
Director of Photography | Yejoon Jeong
Assistant Camera | Jeongho Lee
Lighting Director | Seokhyeon Kim
Lighting Crew | Eunsang Yu
Art Director | Jeongbin Ahn
Art Crew | Yewon Lee`, desc: "일상 속 작은 불편을 덜어주는 LG전자 제품의 쓰임을 담은 숏폼 프로젝트. 컴포트 키트 ‘오늘부터 이지하게’ 시리즈 3편과 퓨리케어 AI 냉동얼음정수기편을 제작했다. 다양한 세대와 생활 방식 속에서 제품이 어떻게 편안함을 더하는지 보여주고자 했다. 컴포트 키트는 배드민턴・요리・그림 등 출연자의 취미가 자연스럽게 제품 사용으로 이어지도록 구성했다. 정수기편은 할머니와 손녀가 함께 보내는 여름방학을 배경으로, 음성인식과 레시피 출수 기능을 활용하는 모습을 따뜻하고 청량한 분위기로 담았다.\n컴포트 키트는 무더위 속 모델들의 컨디션과 촬영 진행 상황을 살피며 하루에 3편을 촬영해야 했으며, 정수기편에서는 당일 설치한 제품에서 얼음이 충분히 나오지 않는 변수가 있었다. 확보된 소량의 얼음으로도 깨끗하고 시원한 인상을 보여줄 수 있도록 현장에서 구도와 연출을 조정했다.", result: "",
      episodes: [
        { title: "퓨리케어 AI 냉동얼음정수기편", yt: "GuMLcztFD-E", platform: "YouTube", vertical: false, thumb: "", desc: "", stills: [] },
        { title: "전자레인지 이지트레이편", href: "https://www.instagram.com/reel/DczlrTuTg1z/", platform: "Instagram", vertical: true, thumb: "images/lg-microwave.jpg", desc: "", stills: [] },
        { title: "냉장고 회전선반편", href: "https://www.instagram.com/reel/DczlQjWzJxV/", platform: "Instagram", vertical: true, thumb: "images/lg-fridge.jpg", desc: "", stills: [] },
        { title: "세탁기&건조기 이지핸들편", href: "https://www.instagram.com/reel/DczldVDTwHm/", platform: "Instagram", vertical: true, thumb: "images/lg-washer.jpg", desc: "", stills: [] }
      ]
    },
    {
      title: "BOOGIENOVA", pdfRows: [2, 3],
      client: "Yoohee(유희)", format: "M/V", role: "AD・PD",
      pdf: { pdfFormat: "Music Video" },   // 포트폴리오 PDF에서만
      // 포트폴리오 PDF 프로세스 장(작품마다 한 장): 단계 이름, 왼쪽 메모, [이미지, 단계, 제목, 설명]
      pdfProcess: {
        maxh: 56, images: ["images/process/boogie-p1.jpg", "images/process/boogie-p2.jpg", "images/process/boogie-p4.jpg", "images/process/boogie-p5.jpg"],
        items: [
          ["PRODUCTION PLAN", "연출 구체화 및 스토리보드 제작", "구상한 컨셉에서 미술팀과 아티스트의 아이디어가 더해지며 세계관은 점차 풍성해졌습니다. 각 인물의 개성과 독특한 미술 요소들을 장면 안에서 어떻게 활용할지 고민하며 줄콘티와 스토리보드로 구체화했습니다."],
          ["Location", "로케이션 헌팅 및 촬영 일정 설계", "인트로를 위한 스튜디오 촬영만으로도 뮤직비디오 한 편이 나올 만큼 촬영 분량이 많았습니다. 이에 더불어 장소별 이동과 미술 세팅 전환에 소요되는 시간 등을 모두 고려해 회차별 타임테이블을 작성했습니다."],
          ["ON-SET", "촬영 우선순위 및 현장 조율", "한여름 무더위 속에서 촬영 시간만큼이나 신경 써야 했던 건 출연진의 컨디션이었습니다. 예정된 장면을 모두 소화하기 어려울 때는 이미 촬영한 컷들을 어떻게 이어 붙일지 먼저 고민하고, 생략할 컷과 집중할 컷을 구분했습니다."],
          ["MIXED MEDIA", "믹스드 미디어 아트워크", "이마의 포스트잇이 접혀 비행기로 날아가거나, 종이가 찢어진 틈 사이로 다음 컷이 드러나는 전환을 만들었습니다. 마지막 해변 씬에서는 출력한 촬영본 위에 칫솔로 물감을 흩뿌려 폭죽이 터지는 듯한 축제 분위기를 더했습니다."]
        ],
        insight: "기획에서부터 각 장면의 우선순위를 따져보는 습관이 변수를 통제한다.\n공들여 구상한 장면들인 만큼 어느 하나 쉽게 포기하기 어려웠지만, 막상 편집본을 보니 어렵게 촬영하고도 쓰이지 않은 컷들이 적지 않았습니다. 그때부터는 한 컷을 구상할 때도 앞뒤 장면과의 연결을 떠올리며, 이 장면이 빠졌을 때 이야기에 어떤 차이가 생길지를 함께 고민합니다." },
      period: "2026.07 - 2026.08", year: "2026", yt: "oEJuHemNzgI",
      files: [],
      focus: "기획・연출 및 현장 운영과 후반 작업",
      cover: "images/boogienova-main.jpg",
      parts: [["Pre-production", "음원에서 출발한 컨셉・시놉시스, 줄콘티와 스토리보드, 로케 헌팅과 전체 타임테이블, 미술 소품에 들어갈 한자 서예"], ["Production", "현장 스크립터, 필수 컷・인서트 체크와 촬영 시간 조율"], ["Post-production", "믹스드 미디어 아트워크 공동 제작"]],
      summary: "자신만의 보금자리를 찾아 기묘한 경연에 참가한 소녀의 이야기, 아티스트 유희의 뮤직비디오입니다. 조연출과 프로듀서로 참여해 줄콘티와 스토리보드 제작부터 촬영 현장 스크립팅, 후반 아트워크 제작까지 함께했습니다.\n거북이 한 마리를 건네받으며 시작되는 이야기에서 저마다 개성이 강한 참가자들의 경쟁과 난데없는 훌라 댄스, 연이어 벌어지는 엉뚱한 상황들이 등장합니다. 타인의 시기와 질투 속에서도 밝음을 잃지 않는 소녀를 통해, 보사노바 리듬에 담긴 희망과 사랑을 유쾌하면서도 낯선 이미지로 풀어내고자 했습니다.",
      insight: "한정된 시간 안에서 컷의 우선순위를 조율하며, 기획 단계부터 각 장면의 필요성을 따져보는 습관을 갖게 되었습니다.\n공들여 구상한 장면들인 만큼 어느 하나 쉽게 포기하기 어려웠지만, 막상 편집본을 보니 어렵게 촬영하고도 쓰이지 않은 컷들이 적지 않았습니다. 그때부터는 한 컷을 구상할 때도 앞뒤 장면과의 연결을 떠올리며, 이 장면이 빠졌을 때 이야기에 어떤 차이가 생길지를 함께 고민합니다.",
      brief: "자신만의 보금자리를 찾아 기묘한 경연에 참가한 소녀의 이야기를 담은 아티스트 유희의 뮤직비디오. 거북이를 건네받으며 시작되는 영화적 서사에 개성 강한 인물들의 경쟁과 훌라 댄스, 엉뚱한 상황이 연출된다. 타인의 시기와 질투 속에서도 밝음을 잃지 않는 소녀의 모습을 통해, 보사노바 장르의 곡에 담긴 희망과 사랑을 유쾌하면서도 낯선 이미지로 풀어내고자 했다.",
      tasks: [
        "음원을 바탕으로 한 뮤직비디오 컨셉・시놉시스 아이데이션",
        "줄콘티 및 스토리보드 제작",
        "로케이션 헌팅, 전체 타임테이블 구성",
        "현장 스크립터 및 필수 컷・인서트 체크, 촬영 시간 조율",
        "후반 작업 중 믹스드 미디어 아트워크 공동 제작"
      ],
      credits: `Artist | Yoohee Jo
Olapa | Yoohee Jo
Oddball Grandmother | Minkyung Kwon
Taekwondo Oddball | Minjun Kang
Oddball Chef | Daon Woo
Oddball Laborer | Maeum Jang
Oddball Police Officer | Seungwon Choi
Oddball Dental Hygienist | Sinyoung Han
Director | Yejoon Jeong
Assistant Directors | Jeongwoo Park, Jeongho Lee
Producer | Jeongwoo Park
Director of Photography | Yejoon Jeong
Assistant Camera | Jeongho Lee
[INTRO FILM CREW]
Art Director | Jeongbin Ahn
Art Crew | Minseon Kim, Yewon Lee
Lighting Director | Byeonghak Ko
Lighting Crew | Myeongjun Choi
Sound | Jungkee Hong
[MUSIC VIDEO CREW]
Art Director | Minseon Kim
Art Crew | Yumin Choi, Euntaek Kim, Jeongbin Ahn, Yewon Lee
Lighting Director | Jiwoong Choo
B Camera | Jeongho Lee
VFX | Euntaek Kim
Editing / Color Grading / Graphic Design | Yejoon Jeong
Mixed Media Artwork | Yejoon Jeong, Jeongwoo Park
Behind-the-Scenes Film | Mokha Kim`, desc: "자신만의 보금자리를 찾아 기묘한 경연에 참가한 소녀의 이야기를 담은 아티스트 유희의 뮤직비디오. 거북이를 건네받으며 시작되는 영화적 서사에 개성 강한 인물들의 경쟁과 훌라 댄스, 엉뚱한 상황이 연출된다. 타인의 시기와 질투 속에서도 밝음을 잃지 않는 소녀의 모습을 통해, 보사노바 장르의 곡에 담긴 희망과 사랑을 유쾌하면서도 낯선 이미지로 풀어내고자 했다.\n스튜디오에서의 인트로 촬영부터 대부도의 펜션과 야외 로케까지, 서로 다른 촬영 환경에서 다채로운 장면을 담아냈다. 많은 컷과 세팅 전환을 소화하기 위해 촬영을 뒷받침하는 자료들을 더블 체크하며, 필수 컷과 인서트를 놓치지 않도록 현장을 관리했다. 이렇게 확보한 소스에 아트워크를 더해, 기획 단계에서 상상한 따뜻하면서도 기묘한 세계를 곡의 템포에 어우러지는 영상으로 완성했다.", result: "",
      
      stills: ["images/boogienova-1.jpg", "images/boogienova-2.jpg", "images/boogienova-3.jpg", "images/boogienova-4.jpg"]
    },
    {
      title: "親不孝通りノンフィクション",
      client: "Hamano Haruki", format: "M/V", role: "AD・PD",
      pdf: { pdfFormat: "Music Video" },   // 포트폴리오 PDF에서만
      period: "2026.06 - 2026.07", year: "2026", yt: "adbLZR_J7jg",
      files: [],
      focus: "한・일 프로덕션 조율 및 연출・미술",
      cover: "images/haruki-main.jpg",
      parts: [["Pre-production", "일본 매니지먼트 컨택, 가사 해석에서 출발한 컨셉・무드보드・스토리보드, 로케 헌팅과 프로덕션 디자인, 예산 관리"], ["Production", "현장의 유일한 일본어 사용자로서 한・일 스태프 통역, 폭풍우에 맞춘 콘티・촬영 순서 재조정, 감독 리테이크 요청 조율"], ["Post-production", "편집 보조"]],
      summary: "후쿠오카의 오야후코도리(親不孝通り)를 배경으로 한 현지 아티스트 하마노 하루키의 뮤직비디오입니다. 사랑에 상처받았지만 자유로운 주인공의 느낌을 어두운 배경 속에서도 밝은 분위기로 연출했습니다.\n예산 70만 엔, 스태프 여섯 명, 촬영은 단 하루. 콘티에는 며칠은 찍어야 할 장면들이 빼곡했습니다. 기획과 연출은 물론 현지 매니지먼트와의 소통부터 예산 관리, 현장 통역과 제작 전반에 참여하며 한 편의 뮤직비디오가 만들어지는 과정을 처음부터 끝까지 함께했습니다.",
      insight: "끝까지 한다는 건, 처음 세운 계획을 끝까지 고집하는 일이 아니었습니다.\n한 테이크만 더 찍고 싶은 감독의 마음도, 오랜 대기와 촬영에 지쳐가는 아티스트의 마음도 이해됐습니다. 그 사이에서 누구에게는 조금 더 기다려 달라고, 누구에게는 아쉽지만 다음 장면으로 넘어가자고 이야기하며 촬영을 이어갔습니다. 처음 그려둔 콘티와는 조금 달라졌지만, 정해진 예산과 일정 안에서 무사히 작품을 완성해낼 수 있었습니다.",
      pdfImages: ["images/haruki-4.jpg", "images/haruki-1.jpg", "images/haruki-2.jpg", "thumb", "images/haruki-3.jpg"], pdfRows: [2, 3],
      // 포트폴리오 PDF 프로세스 장(작품마다 한 장): 단계 이름, 왼쪽 메모, [이미지, 단계, 제목, 설명]
      pdfProcess: {
        images: ["images/process/haruki-proc1.jpg", "images/process/haruki-proc2.jpg", "images/process/haruki-proc3.jpg", "images/process/haruki-proc4.jpg"],
        items: [
          ["VISUAL DEVELOPMENT", "가사 해석 및 연출 구체화", "가사에 담긴 의미와 정서를 해석하고 영상의 방향성을 구상했습니다. 곡에서 떠올린 이미지들을 무드보드로 정리하고, 각 장면의 구도와 미술 요소를 구체화하며 스토리보드를 제작했습니다."],
          ["PRODUCTION MANAGEMENT", "현지 매니지먼트 소통 및 제작 관리", "일본 매니지먼트와 컨택하며 제작에 필요한 사항들을 조율했습니다. 한정된 예산 안에서 기획한 장면들을 구현할 수 있도록 로케이션 헌팅과 프로덕션 디자인, 예산 관리까지 함께 맡았습니다."],
          ["ON-SET COORDINATION", "기상 악화에 따른 촬영 계획 재조정", "촬영 당일에는 예상치 못한 폭우가 쏟아졌고, 밤거리의 인파로 짐벌과 조명조차 꺼내기 어려웠습니다. 촬영이 지연될 때마다 남은 시간을 컷별로 다시 배분하고, 이미 확보한 장면들을 바탕으로 콘티와 촬영 순서를 수정했습니다."],
          ["COMMUNICATION", "한・일 현장 통역 및 분위기 조율", "하필 말을 가장 많이 해야 하는 날, 목이 부어 목소리가 제대로 나오지 않았습니다. 그래도 장비 세팅이 길어지고 촬영이 딜레이 될 때면 아티스트에게 먼저 농담을 건네고, 지친 스태프들 사이에서 현장 분위기가 가라앉지 않도록 활력을 더하고자 텐션을 높였습니다."]
        ],
        insight: "끝까지 한다는 건 처음 세운 계획을 끝까지 고집하는 일이 아니다.\n한 테이크만 더 찍고 싶은 감독의 마음도, 오랜 대기와 촬영에 지쳐가는 아티스트의 마음도 이해됐습니다. 그 사이에서 누구에게는 조금 더 기다려 달라고, 누구에게는 아쉽지만 다음 장면으로 넘어가자고 이야기하며 촬영을 이어갔습니다. 처음 그려둔 콘티와는 조금 달라졌지만, 정해진 예산과 일정 안에서 무사히 작품을 완성해낼 수 있었습니다." },
      brief: "후쿠오카의 오야후코도리(親不孝通り)를 배경으로 한 현지 아티스트 하마노 하루키의 뮤직비디오. 사랑에 상처받았지만 자유로운 주인공의 느낌을 어두운 배경 속에서도 밝은 분위기로 연출했다. 당일 촬영에 예상치 못한 폭풍우와 야간 거리의 인파로 장비 운용과 촬영에 제약이 생겼지만, 남은 시간과 작품의 완성도에 필요한 필수 컷을 즉각 고려해 콘티와 촬영 순서를 재조정했다. 한・일 스태프 간 소통과 감독의 리테이크 요청을 조율하며 당일 촬영을 마무리했고, 정해진 예산과 일정 안에 작품을 완성해냈다.",
      tasks: [
        "현지 매니지먼트와의 비즈니스 컨택 및 한・일 스태프 간 현장 통역",
        "가사 의미 해석에 따른 영상 컨셉과 무드보드, 스토리보드 제작",
        "프로덕션 디자인, 로케 헌팅, 예산 관리 및 현장 인력 보조"
      ],
      credits: `Starring | Haruki Hamano
Director | Yejoon Jeong
Assistant Director | Jeongwoo Park, Jungho Lee
Director of Photography | Jihwan Choi
Assistant Camera | Jungho Lee
Lighting Director | Seokhyeon Kim
Styling | Haruki Hamano
Hair & Make-up | Rei Takamatsu
Edit / DI / Title Design | Yejoon Jeong
Producer | Natsumi Ushijima, Jeongwoo Park
Production | YeahFilms
Special Thanks | MUSIC BAR SIDE:K`, desc: "후쿠오카 오야후코도리(親不孝通り)를 배경으로 한 일본 아티스트 하마노 하루키의 뮤직비디오. 일본 매니지먼트의 의뢰를 받아 소규모 스태프와 함께 단 하루 동안 촬영했다. 예상치 못한 폭풍우와 야간 거리의 인파로 장비 운용과 촬영에 제약이 생겼지만, 남은 시간과 작품의 완성도에 필요한 필수 컷을 즉각 고려해 콘티와 촬영 순서를 재조정했다. 한・일 스태프 간 소통과 감독의 리테이크 요청을 조율하며 당일 촬영을 마무리했고, 정해진 예산과 일정 안에 작품을 완성해냈다.",
      result: "아티스트 공식 뮤직비디오로 공개",
      stills: ["images/haruki-1.jpg", "images/haruki-2.jpg", "images/haruki-3.jpg", "images/haruki-4.jpg"],
      behind: [],
      process: []
    },
    {
      title: "제2 미해결문제 第 2 未解決問題 : //",
      archiveTitle: "[DMY]  제2 미해결문제 第 2 未解決問題 : //",   // Archive 목록에서만 이렇게 보임
      career: false,   // 경력기술서에서 뺌
      client: "데이먼스 이어", format: "Concert Film", role: "AD",
      // 포트폴리오 PDF 프로세스 장: 007(죽은 연인에게로)과 같은 4단계. images = 자료 3장, items = [영어 라벨, 한글 소제목, 본문]
      pdfProcess: {
        images: ["images/process/unsolved-notes.jpg", "images/process/unsolved-p1.jpg", "images/process/unsolved-p3.jpg"],
        items: [
          ["VISUAL DIRECTION", "무대 분석 및 연출 기획", "아티스트의 의견과 무대 구성을 바탕으로 곡별 연출 가이드를 작성했습니다. 특히 박물관이라는 공간 자체가 주는 인상이 강했던 만큼, 조명에 따라 달라지는 인물의 실루엣과 고보의 패턴을 구도에 적극 반영하고자 했습니다."],
          ["SHOOTING PLAN", "리허설과 본공연의 촬영 분리", "카메라를 옮기는 작은 소리조차 관객에게 들릴 만큼 조용한 공연장이었습니다. 공연 중 이동을 최소화할 수 있도록 동선을 정리하고, 무대에 가까이 접근해야 하는 장면은 리허설을 활용했습니다."],
          ["CAMERA LAYOUT", "회차별 카메라 배치 및 구도 설계", "팀에서 적어도 한 명은 공연의 흐름을 살펴야 했기에 운용할 수 있는 카메라는 단 두 대였습니다. 매일 공연장에 방문하고 촬영본을 확인하며 부족한 구도를 파악했습니다."],
          ["ON-SET", "현장 스크립팅", "아티스트가 건반으로 자리를 옮기는 순간부터 스트링의 등장, 조명의 색 전환 시점까지, 큐시트와 실제 무대를 대조하며 촬영자가 미처 놓칠 수 있는 연출 포인트를 짚어 전달했습니다."]
        ],
        insight: "직접 장면을 담지 않고도 영상의 완성도에 기여하는 서포터의 중요성.\n카메라 한 대라도 더 촬영에 투입하고 싶은 상황이었지만, 정작 모두가 카메라를 들여다보고 있으면 공연 전체의 흐름을 살필 수 없었습니다. 따라서 저는 그 외의 모든 특이사항을 재빨리 포착하고 팀에 전달하며 현장이 완성되는 것을 체감했습니다." },
      period: "2026.04 - 2026.06", year: "2026", yt: "chXvY65Dh_g",
      files: [],
      focus: "연출 설계 및 현장 스크립팅",
      parts: [["Pre-production", "아티스트 의견과 무대 연출, 곡의 톤을 반영한 연출 가이드라인"], ["Production", "매일 달라지는 무대에 맞춘 곡별 카메라 배치 재설계, 스크립터와 동선 정리, 촬영 보조"], ["Post-production", ""]],
      summary: "서소문성지 역사박물관에서 6일간 열린 데이먼스 이어의 단독 콘서트를 담은 라이브 필름. 감독 1명과 조연출 2명으로 구성된 소규모 촬영팀으로, 매일 조금씩 달라지는 무대 상황에 맞춰 카메라 배치와 구도를 재설계하며 촬영했습니다.\n처음 도전하는 콘서트 필름이었던 만큼 시행착오도 많았습니다. 한정된 인력과 장비로 원하는 장면들을 담기 위해 리허설부터 본공연까지 거의 매일 공연장을 찾았습니다. 그런데 같은 공연을 거듭해서 보다 보니 처음에는 미처 눈에 들어오지 않았던 것들이 보이기 시작했습니다. 아티스트의 작은 습관부터 무대 곳곳에 숨은 디테일까지. 그렇게 무대를 알아갈수록 담고 싶은 장면도, 그 장면을 표현하는 방식도 다양해졌습니다.",
      insight: "아티스트의 동선부터 조명 변화, 다음 곡의 연출까지 미리 짚어주는 역할을 맡으며, 직접 장면을 담지 않고도 영상의 완성도에 기여하는 서포터의 중요성을 체감했습니다.\n카메라 한 대라도 더 촬영에 투입하고 싶은 상황이었지만, 정작 모두가 카메라를 들여다보고 있으면 공연 전체의 흐름을 살필 사람이 없었습니다. 그 덕분에 오히려 좋은 경험을 얻었습니다.",
      pdfImages: ["images/damons-unsolved2-5.jpg", "images/damons-unsolved2-1.jpg", "images/damons-unsolved2-2.jpg", "thumb", "images/damons-unsolved2-4.jpg"], pdfRows: [3, 2],
      brief: "서소문성지 역사박물관에서 6일간 열린 데이먼스 이어의 단독 콘서트를 담은 라이브 필름. 감독 1명과 조연출 2명으로 구성된 소규모 촬영팀으로, 매일 조금씩 달라지는 무대 상황에 맞춰 카메라 배치와 구도를 재설계하며 촬영했다. 공연 중에는 아티스트에게 가까이 접근하기 어렵고 카메라 이동 시 발생하는 소음도 고려해야 했다. 이에 클로즈업샷은 리허설에서, 와이드샷은 본공연에서 나누어 촬영하며 제한된 여건 속에서도 다양한 구도와 특수효과 컷을 확보했다.",
      tasks: [
        "아티스트 의견, 무대 연출, 음악적 톤앤매너를 고려한 영상 컨셉 및 연출 가이드라인 제작",
        "리허설/본공연 무대 연출 변경에 따른 곡별 카메라 구도・배치 설계",
        "촬영 소스 확보를 위한 현장 스크립터 및 동선 정리"
      ], credits: `[ARTIST]
VOCAL | DAMONS YEAR
KEYBOARD | DAMONS YEAR
[BAND]
BAND MASTER | YU HYUNJIN
A. GUITAR & E. GUITAR | YU HYUNJIN
E. GUITAR | CHOI JOONHA
BASS | PARK CHANYOUNG
DRUMS | CHANG JAEMIN
VIOLIN | KIM SANGEUN, KIM YEONSONG
VIOLA | CHOI CHANGWON
CELLO | MELIS ELGIN
[CONCERT PRODUCTION]
ORGANIZER | MOONPICK, AKASHIC RECORDS
PRESENTER | MOONPICK
MANAGEMENT DIRECTOR | HONG DALNIM
STAFF | LEE EDEN, WON HYERIM, LEE KYUSEON, LEE YEJI
[SHOW PRODUCTION]
SHOW DIRECTOR | KIM JAEWOONG (206 PRODUCTION)
SHOW AD | JE SEUNGHEE (206 PRODUCTION)
FOH ENGINEER | KIM HYOJIN, CHOI JINHUN (RED COMPANY)
SOUND AD | JANG HEENA (RED COMPANY)
LIGHTING DIRECTOR | KIM HANSUNG (LIGHT HOUSE)
LIGHTING AD | LEE DONG HWAN (DO LITE)
BACKLINE | SONG HYUNMIN, KIM WONCHUL, CHOI EUNIL (MUSE COMPANY)
OPERATIONS | KIM DONGHYUN, AN MINJI, YOON JAEEUN, SHIN GAYUN (HIGHTABLE)
[VISUALS]
POSTER DESIGN | KIM HYUNGJUN, PARK SORIM, CHOI HAJUNE (W(N)K)
MERCHANDISE DIRECTOR | KIM HYUNGJUN, PARK SORIM, CHOI HAJUNE (W(N)K)
PROMOTIONAL DESIGN | KIM HYUNGJUN, PARK SORIM, CHOI HAJUNE (W(N)K)
GOBO DESIGN | KIM HYUNGJUN, PARK SORIM, CHOI HAJUNE (W(N)K)
PHOTO | LEE JONGSU
[LIVE VIDEO]
DIRECTOR | JEONG YEJUN (YEAHFILMS)
AD | PARK JEONGWOO, LEE JUNGHO
DOP | JEONG YEJUN
AC | PARK JEONGWOO, LEE JUNGHO
AUDIO MIXING | YU HYUNJIN`, desc: "서소문성지 역사박물관에서 6일간 열린 데이먼스 이어의 단독 콘서트를 담은 라이브 필름. 감독 1명과 조연출 2명으로 구성된 소규모 팀으로, 매일 조금씩 달라지는 무대 상황에 맞춰 카메라 배치와 구도를 재설계하며 촬영했다. 공연 중에는 아티스트에게 가까이 접근하기 어렵고 카메라 이동 시 발생하는 소음도 고려해야 했다. 이에 클로즈업샷은 리허설에서, 와이드샷은 본공연에서 나누어 촬영하며 제한된 여건 속에서도 다양한 구도와 특수효과 컷을 확보했다.", result: "", stills: ["images/damons-unsolved2-1.jpg", "images/damons-unsolved2-2.jpg", "images/damons-unsolved2-3.jpg", "images/damons-unsolved2-4.jpg"]
    }
  ],

  /* ── Selected Work ②: YeahFilms 작업 모음 (경력기술서에서 '자체 제작'으로 묶임) ── */
  original: [
    {
      title: "YeahFilms Originals",
      client: "YeahFilms", format: "Visual Film・Documentary", role: "Co-Producer・AD",
      // 포트폴리오 PDF: 클라이언트 작업이 아니므로 'Client' 칸 대신 이 이름과 내용으로 보임
      metaLabel: "Project", metaValue: "YeahFilms",
      cover: "images/yeahfilms-main.jpg",
      period: "2024.09 - 2026.06", year: "2024 - 2026", href: "https://www.youtube.com/@yeahfilm",
      files: [],
      tasks: [], credits: "", desc: "", result: "",
      // 유형별 공통 내용: 상세 화면에서 그 유형의 작품을 고르면 Role・My Part・Work Sample・Overview이 이 내용으로 바뀜
      // (비워 둔 칸은 위의 작업 전체 내용이 대신 보임)
      groups: {
        "Visual Film": {
          pdfProcess: {
            maxh: 56, images: ["images/process/yfv-road.jpg", "images/process/yfv-lake.jpg", "images/process/yfv-snow.jpg", "images/process/yfv-street.jpg", "images/process/yfv-ground.jpg", "images/process/yfv-night.jpg", "images/process/yfv-night2.jpg"],
            items: [
              ["LOCATION", "현장 로케이션 탐색 및 컨셉 설정", "카메라 한 대만 들고 떠난 여행이었기에 촬영지와 소품, 연출을 모두 현장에서 정해야 했습니다. 마음에 드는 장소를 발견하면 그 자리에서 컨셉을 잡고, 필요한 소품은 근처 쓰레기 수거장에서 찾거나 먹던 음식을 활용하며, 상황에 맞춰 즉흥적으로 대처하는 감각을 길렀습니다"],
              ["MUSIC & TEMPO", "음악 기반 연출 및 구도 설계", "곡을 정해 간 날에는 음악의 무드가 연출의 기준이 되었습니다. 음악을 계속 틀어 두고 그 템포에 맞춰 움직이며, 평소 이렇게 찍어 보고 싶었던 레퍼런스를 떠올려 구도를 이리저리 대보며 실험적으로 촬영했습니다"],
              ["ON-SET", "연기와 촬영", "정해진 촬영감독 없이 모두가 카메라를 잡는 현장이었습니다. 각자 발견한 장면을 바로 담을 수 있도록 서로 구도를 봐주고, 돌아가며 카메라와 짐벌을 운용했습니다. 그리고 이 촬영의 대상은 각자의 모습이었습니다."],
              ["POST-PRODUCTION", "내레이션 및 편집 보조", "내레이션이 필요한 영상은 컨셉과 스토리에 맞춰 원고를 쓰고, 영어나 일본어로 번역해 직접 녹음했습니다. 후반 작업에서는 편집자 옆에서 A컷을 선별하고 영상 구성을 제안하며, 컷전환과 색보정에서 어색한 점을 피드백했습니다."]
            ],
            insight: "즉흥으로 만든 영상도 충분한 완성도를 지닐 수 있다.\n보통의 작업은 아이데이션부터 잘 짜여진 각본, 비싼 장비까지 준비할 것이 많습니다. 여러 사람의 생계와 중요한 계약이 걸려 있어 실패하지 않으려면 그만큼의 계획이 필요하기 때문입니다. 반면 이 콘텐츠는 현장에서 마주한 상황에 맞춰 즉흥으로 만든 영상이었지만, 그렇다고 부족하거나 완성도가 떨어지지 않았습니다. 철저히 계획한 작업과 즉흥적인 작업을 오가며, 어느 현장에서든 유연하게 대응하는 감각을 기를 수 있었습니다." },
          credits: `Directed by | Yejoon Jeong
Assistant Director | Jeongwoo Park, Jungho Lee`,
          role: "Co-Producer・AD",
          focus: "현장 즉흥 기획・연출 및 촬영",
      parts: [["Pre-production", "곡과 레퍼런스로 무드만 정하고 출발 (사전 콘티 없음)"], ["Production", "현장 로케 탐색과 컨셉 결정, 틀어 둔 음악의 템포에 맞춘 구도 설계, 돌아가며 촬영"], ["Post-production", "편집본 검토와 피드백"]],
      summary: "도쿄와 오사카, 우즈베키스탄 등 낯선 장소에서 얻은 영감을 각자의 시선으로 풀어낸 예필름의 오리지널 콘텐츠입니다. 대학 동기와 영상을 만들기 시작하며 그의 채널에 업로드되는 여러 영상 작업에 참여했습니다. 여행에서 출발한 비주얼 필름부터 친구들의 재회를 다룬 이야기, 도시를 바라보며 자신을 돌아보는 영상 에세이까지 작품마다 다양한 형식을 시도했습니다.\n여행 중 우연히 마주한 풍경과 순간적 창작에 대한 열정, 함께하는 사람들과의 유대, 자신의 취향을 찾아가는 생각을 담고자 했습니다. 카메라 한 대만 들고 떠나 촬영지와 소품, 연출을 모두 현장에서 정했고, 장소의 분위기와 그곳에서 느낀 감정을 영상으로 옮기며 우리가 그 시간을 어떻게 보고 경험했는지 표현하고자 했습니다.",
      insight: "계획부터 세우는 편인 내가 콘티 없이 찍은 다섯 편이다. 곡을 틀어 두고 그 템포대로 움직이며 찍었는데, 즉흥으로 만든 영상도 완성도가 충분히 나왔다. 그 뒤로는 계획한 현장에서 계획 밖의 일이 생겨도 덜 흔들린다.",
          brief: "도쿄와 오사카, 우즈베키스탄 등 낯선 장소에서 얻은 영감을 각자의 시선으로 풀어낸 예필름의 오리지널 콘텐츠. 여행 중 우연히 마주한 풍경과 창작에 대한 열정, 함께하는 사람들과의 유대, 자신의 취향을 찾아가는 생각을 담았다. 카메라 한 대만 들고 떠나 촬영지와 소품, 연출을 모두 현장에서 정했다. 철저한 계획 아래 진행하는 작업과 달리, 상황을 즐기며 즉흥으로 만든 영상도 충분한 완성도를 가질 수 있다는 것을 경험했고, 두 방식을 오가며 현장에 유연하게 대응하는 감각을 길렀다.",
          tasks: [
            "사전 콘티 없이 현장에서 로케이션 탐색, 컨셉 설정 및 연출 아이디어 제안",
            "음악의 무드와 템포, 레퍼런스를 바탕으로 한 카메라 구도 설계"
          ],
          files: [],
          desc: "도쿄와 오사카, 우즈베키스탄 등 낯선 장소에서 얻은 영감을 각자의 시선으로 풀어낸 예필름의 오리지널 콘텐츠. 여행 중 우연히 마주한 풍경과 창작에 대한 열정, 함께하는 사람들과의 유대, 자신의 취향을 찾아가는 생각을 담았다. 음악에서 출발한 비주얼 필름부터 친구들의 재회를 다룬 이야기, 도시를 바라보며 자신을 돌아보는 영상 에세이까지 작품마다 다른 형식을 시도했다.\n카메라 한 대만 들고 떠나 촬영지와 소품, 연출을 모두 현장에서 정했다. 곡을 정해 간 날에는 음악을 계속 틀어 두고 그 템포에 맞춰 움직이며 찍었다. 철저한 계획 아래 진행하는 작업과 달리, 상황을 즐기며 즉흥으로 만든 영상도 충분한 완성도를 가질 수 있다는 것을 경험했고, 두 방식을 오가며 현장에 유연하게 대응하는 감각을 길렀다."
        },
        "Documentary": {
          role: "Co-Producer",
          // 포트폴리오 PDF 프로세스 장(작품마다 한 장): 단계 이름, 왼쪽 메모, [이미지, 단계, 제목, 설명]
          pdfProcess: {
            // sets: 01・02 = 미지의 세계를 포용하며, 01・02 = 눈 감고 일하기 (묶음마다 번호를 다시 매기고, 묶음 끝 칸은 화살촉 없음)
            sets: [2, 2],
            maxh: 56, images: ["images/process/doc-p2.jpg", "images/process/doc-fire.jpg", "images/process/doc-p3.jpg", "images/process/doc-p4.jpg", "images/process/doc-p5.jpg"],
            items: [
              ["VISUAL", "장면 구현 모색 및 일러스트 작화", "짐벌도 드론도 처음이었지만, 만들고 싶은 장면을 위해 촬영 직전 교육을 이수하고 운용법을 익혔습니다. 지도를 불태우는 컷은 불을 피울 장소도, 허가를 받기도 마땅치 않아, 한 컷씩 직접 그린 애니메이션으로 대체했습니다."],
              ["ON-SET", "출연 및 분장・미술", "직접 출연을 하며 화면 속 인물로서 의도한 모습을 만들어 내야 했습니다. 얼굴에 흑채를 뿌리고, 비흡연자임에도 블루아워의 빛을 놓치지 않으려 한 갑을 다 태워 가며 촬영했고, 그 과정에서 출연자에게 필요한 준비와 배려를 몸소 알게 되었습니다."],
              ["PLANNING", "기획 구체화 및 동화책 제작", "약사이신 이모님과 이야기를 나누다가, 말씀하신 소명 의식이 인상에 남아 이를 주제로 다큐 기획을 구체화했습니다. 그 가치가 다음 세대로 이어지는 모습까지 담고자 학생들의 참여 실험과 직접 그린 동화책을 어린에게 전하는 이벤트를 기획했습니다."],
              ["PRODUCTION", "촬영 동의 및 인터뷰 진행", "군포의 약국부터 수원의 대학교, 사천의 어린이집까지 현장마다 전문 출연자가 아닌 일반인이 대부분이었습니다. 촬영 동의를 빠짐없이 받고, 인터뷰에서는 편집할 때 문제가 없도록 답변 앞뒤로 여유를 두며, 인터뷰이의 답변에 맞춰 추가 질문을 이어갔습니다."]
            ],
            insight: "‘처음’이라는 미지의 세계를 포용해낸다.\n‘미지의 세계를 포용하며’는 첫 영상 작업이었던 만큼 제대로 된 기획도, 촬영 장비들도 처음 다뤄 보는 것들이었고, 동료와의 의견 차이로 콘티가 계속 수정되며 재촬영이 반복되는 상황이 막막하기도 했습니다. 그럼에도 원하는 장면을 어떻게든 구현하려 울며 겨자 먹기로 장비를 익히고 계획을 다시 세우다 보니, 세 달이 채 안 되는 시간 동안 해낸 것들이 적지 않았습니다. 다큐에서 전하고자 했던 메세지처럼, 이제는 처음 해 보는 일 앞에서 상황을 되레 즐길 수 있게 되었습니다." },
          focus: "기획・연출, 촬영 및 프로덕션 전반",
      parts: [["Pre-production", "출연자 섭외와 제주・군포・수원・사천 로케 탐방, 실험 참여자 모집, 스토리보드"], ["Production", "B캠・짐벌・드론 촬영, 조명과 오디오, 헤어・메이크업과 미술"], ["Post-production", "내레이션 작성・녹음, 일러스트와 동화책 제작, 편집본 검토와 추가 촬영"]],
      summary: "일과 도전을 대하는 사람들의 태도를 통해, 무엇을 믿고 어떤 선택을 하며 살아갈지 질문하는 다큐멘터리 2편입니다. 단둘이서 기획부터 촬영, 후반 작업까지 역할을 나누며, 연출과 B캠・드론 촬영, 조명과 오디오, 스토리보드와 동화책 제작, 직접 출연과 내레이션까지 맡았습니다.\n‘미지의 세계를 포용하며’는 도전에 대해 상반된 생각을 가진 두 사람의 여정을 따라, 익숙한 방식에서 벗어나 낯선 가능성을 받아들이는 과정을 서정적으로 담았습니다. ‘눈 감고 일하기’는 효율과 성과가 일의 기준이 된 시대에 희미해지는 소명 의식에 주목해, 그 가치가 다음 세대로 이어지기를 바라며 기획했습니다. 서로 다른 소재와 형식을 통해 당연하게 여겨온 삶의 기준을 돌아보고, 각자가 지키거나 새롭게 발견하고 싶은 가치를 생각해보고자 했습니다.",
      insight: "첫 영상 작업 ‘미지의 세계를 포용하며’는 낯선 도전을 받아들이는 이야기였다. 정작 나도 촬영 직전에 짐벌과 드론을 처음 익혀야 했고, 제주에서는 날씨와 로케가 어긋나 계획을 통째로 다시 짰다. 작품의 주제를 만드는 쪽이 먼저 겪은 셈이다.",
          brief: "일과 도전을 대하는 사람들의 태도를 통해, 무엇을 믿고 어떤 선택을 하며 살아갈지 질문하는 다큐멘터리 2편. 감독과 둘이서 기획부터 촬영, 후반 작업까지 역할을 나누며 제작했다.\n첫 영상 작업이었던 ‘미지의 세계를 포용하며’는 도전에 대한 생각이 다른 두 사람의 여정을 서정적으로 담았다. 2박 3일의 촬영 중 예상과 다른 로케이션과 궂은 날씨, 연출 방향의 변경이 겹치면서 촬영 계획을 다시 세워야 했다. 현장에서 발견한 풍경과 장면을 바탕으로 이야기의 흐름을 재구성했고, 원하는 장면을 위해 짐벌과 드론을 익히며 구현해냈다.\n‘눈 감고 일하기’는 효율과 성과가 우선되는 시대에 일의 의미를 돌아보고, 그 가치가 다음 세대로 이어지기를 바라며 만들었다. 이를 위해 약국 인터뷰뿐 아니라 학생들이 참여하는 실험과 어린이들에게 이야기를 전하는 장면으로 구성을 확장했다. 실험 참여자를 직접 모집하고, 다큐멘터리의 메시지를 어린이의 눈높이에 맞춘 동화책으로 제작했다.",
          tasks: [
            "B캠・짐벌・드론 촬영・조명・오디오・헤메코・미술 등 제작 실무 전반 수행",
            "스토리보드, 일러스트, 동화책 제작",
            "제주도・용산・군포・수원・사천 등 다수 로케이션 탐방과 출연자 섭외",
            "내레이션 작성・녹음"
          ],
          files: [],
          desc: "일과 도전을 대하는 사람들의 태도를 통해, 무엇을 믿고 어떤 선택을 하며 살아갈지 질문하는 다큐멘터리 2편. 감독과 둘이서 기획부터 촬영, 후반 작업까지 역할을 나누며 제작했다.\n\n첫 영상 작업이었던 ‘미지의 세계를 포용하며’는 도전에 대한 생각이 다른 두 사람의 여정을 서정적으로 담았다. 2박 3일의 촬영 중 예상과 다른 로케이션과 궂은 날씨, 연출 방향의 변경이 겹치면서 촬영 계획을 다시 세워야 했다. 현장에서 발견한 풍경과 장면을 바탕으로 이야기의 흐름을 재구성했고, 필요한 표현을 구현하기 위해 짐벌・드론 운용도 새롭게 익혔다. 이후 편집 과정에서 부족한 장면을 확인하고 제주와 유사한 배경의 장소를 찾아 추가 촬영했다. 다양한 구도와 시각적 표현을 시도하며, 낯선 도전을 받아들이는 작품의 주제를 제작 과정에서도 직접 경험했다.\n\n‘눈 감고 일하기’는 약사와의 사전 인터뷰에서 들은 ‘소명 의식’에 주목해 기획을 제안하며 시작했다. 효율과 성과가 우선되는 시대에 일의 의미를 돌아보고, 그 가치가 다음 세대로 이어지기를 바랐다. 이를 위해 약국 인터뷰뿐 아니라 학생들이 참여하는 실험과 어린이들에게 이야기를 전하는 장면으로 구성을 확장했다. 실험 참여자를 직접 모집하고, 다큐멘터리의 메시지를 어린이의 눈높이에 맞춘 동화책으로 제작했다. 군포의 약국부터 수원의 강당・스튜디오, 사천의 어린이집까지 여러 현장을 오가며, 추상적인 질문을 사람들의 말과 행동으로 보여줄 수 있도록 구체화했다."
        }
      },
      // 순서 = 상세 화면 위쪽 목록 순서 (유형별로 묶고, 각 유형 안에서 최신 연도가 왼쪽)
      // feature: true = 포트폴리오 PDF에서 위쪽 큰 칸
      episodes: [
        { title: "파란 열정, 구스토!", feature: true, group: "Visual Film", format: "Visual Film", year: "2026", yt: "o-jsTZ3KFBQ", desc: "",
          stills: ["images/gusto-1.jpg", "images/gusto-2.jpg", "images/gusto-3.jpg", "images/gusto-4.jpg"], pdfStills: ["images/gusto-5.jpg"] },
        { title: "THIS WAS NEVER THE PLAN", feature: true, group: "Visual Film", format: "Cinematic Film", year: "2026", yt: "Ghw7gJlzpe8", desc: "",
          stills: ["images/neverplan-1.jpg", "images/neverplan-2.jpg", "images/neverplan-3.jpg", "images/neverplan-4.jpg"], pdfStills: ["images/neverplan-5.jpg"] },
        { title: "올빼미 연맹", group: "Visual Film", format: "Concept Short Film", year: "2026", yt: "MTVKRzYjjp4", desc: "",
          stills: ["images/owls-1.jpg", "images/owls-2.jpg", "images/owls-3.jpg", "images/owls-4.jpg"] },
        { title: "글리코상은 어디에", group: "Visual Film", format: "Cinematic Video Essay", year: "2024", yt: "XlHidpVW4KQ", desc: "",
          stills: ["images/glico-1.jpg", "images/glico-2.jpg", "images/glico-3.jpg", "images/glico-4.jpg"] },
        { title: "Big Hill (Balming Tiger ‘big butt’)", group: "Visual Film", format: "Visual Film", year: "2024", yt: "cGbtNHgaYJs", desc: "",
          stills: ["images/bighill-1.jpg", "images/bighill-2.jpg", "images/bighill-3.jpg", "images/bighill-4.jpg", "images/bighill-5.jpg"] },
        { title: "눈 감고 일하기", credits: `[CAST]
선약국 약사 | 유선미
선약국 손님 | 배진영
까막눈게임 참여자 | 강다연, 고은진, 권예준, 김재민, 김태욱, 김호중, 김우수, 배하은, 박태현, 신회원, 양채연, 양윤서, 오상혁, 이도연, 이소윤, 이연우, 이정호, 이주연, 이찬영, 임주현, 전재인, 정문혁, 정재인, 조유정, 주민찬, 최현서, 황서영, 황정빈
라온어린이집 교사 | 이수연
라온어린이집 원생 | 원생 14명
아나운서 내레이션 | 이승민
[PRODUCTION]
연출 | 정예준
조연출 | 박정우
PD | 박정우
카메라 | 정예준
B CAM | 박정우
촬영 보조 | 이정호
조명 | 박정우, 정예준
오디오 | 박정우, 정예준
미술 | 정예준
편집 | 정예준
색감 보정 | 정예준
스토리보드 | 박정우
동화책 제작 | 박정우, 정예준
타이틀 디자인 | 정예준
[SUPPORT]
지도 교수 | 김한상
TA | 정재영
감사한 분들 | 김근경, 신명희, 이영민, 이하원, 정미정, 정윤지, 조연주, 최민성
제작 지원 | 아주대학교 RISE사업단, 경상남도거제교육지원청
장비 제공 | WECREATE
장소 제공 | 경기도 군포시 선약국, 경기도 수원시 아주대학교 체육관, 경상남도 사천시 라온어린이집`, feature: true, group: "Documentary", format: "Documentary", year: "2025", yt: "jYrDcXYjAgI", desc: "",
          stills: ["images/eyesclosed-1.jpg", "images/eyesclosed-2.jpg", "images/eyesclosed-3.jpg", "images/eyesclosed-4.jpg", "images/eyesclosed-5.jpg"] },
        { title: "미지의 세계를 포용하며", credits: `기획 | 예필름
제작 | 박정우, 정예준
촬영 | 정예준
드론 | 박정우
장소 지원 | 제주도, 수원시
번역 | 박수영
내레이션 | 박정우, 정예준
편집 | 정예준`, feature: true, group: "Documentary", format: "Poetic Documentary", year: "2024", yt: "vuvPIMzL4xg", desc: "",
          stills: ["images/embrace-1.jpg", "images/embrace-2.jpg", "images/embrace-3.jpg", "images/embrace-4.jpg", "images/embrace-5.jpg", "images/embrace-6.jpg", "images/embrace-7.jpg", "images/embrace-8.jpg"], pdfStills: ["images/embrace-1.jpg", "images/embrace-2.jpg", "images/embrace-9.jpg"] }
      ]
    }
  ],

  /* ── Archive: 그 밖의 참여 작업 ──
     보통은 목록으로만 보이고 Watch로 영상 링크가 열림.
     desc・tasks・episodes를 적은 항목은 Selected Work처럼 마우스를 올리면 썸네일, 누르면 상세 화면 */
  archive: [
    { work: "제2 미해결문제" },   // Selected Work 쪽 내용을 Archive 맨 위에 보여줌 (상세 화면 있음)
    {
      year: "2026", title: "BOLD MOVE 아카이빙 필름", client: "LG전자", format: "Documentary・Short-form", role: "AD・PD", href: "https://youtu.be/Aq3qv4ufMdI",
      // 포트폴리오 PDF 프로세스 장: images = 자료 3장, items = [영어 제목, 한글 소제목, 본문], insight = 강조 문장 \n 본문
      pdfProcess: {
        images: ["images/process/boldmove-proc1.jpg", "images/process/boldmove-proc2.jpg", "images/process/boldmove-proc3.jpg", "images/process/boldmove-proc4.jpg"], maxh: 60,
        items: [
          ["PLANNING", "회차별 촬영 시트 작성", "커뮤니티가 4회차로 진행되어, 다큐에 필요한 소스를 그 안에서 모두 확보해야 했습니다. 회차마다 커뮤니티가 진행되는 모습은 스케치처럼 담고, 자투리 시간을 활용해 참여자와 멘토, 관계자 인터뷰를 진행할 수 있도록 촬영 시트를 짰습니다."],
          ["STORYLINE", "코어 멤버 선정 및 인터뷰 구성", "다큐의 중심이 될 인물은 첫 촬영 이후에 정해야 했습니다. 참여자들의 자기소개를 기록하며 장애 당사자와 청년, 시니어를 각각 대표할 사람과 인터뷰에서 이야기를 잘 풀어낼 사람을 추렸고, 코어 멤버를 정한 뒤 컨셉에 맞춰 스토리라인과 내레이션, 인터뷰를 구성했습니다."],
          ["ON-SET", "현장 컷 점검 및 촬영 디렉션", "참여자들의 움직임은 연출할 수 없었기에, 정해진 상황 안에서 최대한 좋은 장면을 담아야 했습니다. 클로즈업에 치우치거나 빠진 컷은 없는지 지속 점검하며 촬영팀이 놓친 부분을 전달했고, 보기 좋은 그림뿐 아니라 커뮤니티가 지닌 의미가 화면에 드러나도록 컷을 구성했습니다."],
          ["SHORT-FORM", "숏폼 기획 및 추가 촬영", "10분 분량의 롱폼은 사람들이 쉽게 끝까지 보기 어려울 것이라 생각했습니다. 커뮤니티 하이라이트는 롱폼 소스를 압축해 만들고, 매거진 티저는 감리 현장과 스튜디오에서 디테일컷을 추가로 촬영해 감각적인 영상미로 콘텐츠에 흥미를 갖도록 기획했습니다."]
        ],
        insight: "프로처럼 보이기 위한 노력이 원동력이 되었다.\n처음으로 대기업과 함께한 프로젝트였던 만큼 작은 실수도 하지 않으려 했습니다. 촬영 날이면 새벽부터 장비를 챙겨 누구보다 먼저 현장에 도착해 테스트샷을 마쳤고, 참여자들의 움직임을 연출할 수 없는 대신 사전에 통제할 수 있는 것에서 놓친 건 없는지 계속해서 확인했습니다. 이렇게 한 박자 더 움직이던 것들이 쌓여, 프로젝트를 마칠 즈음에는 처음과 비교할 수 없을 정도로 성장해 있었습니다." },
      period: "2026.04 - 2026.12",
      career: true,    // Archive 쪽 작업이지만 경력기술서에 넣음
      focus: "기획・연출, 인터뷰 구성 및 현장 운영",
      cover: "images/boldmove-long.jpg",
      parts: [["Pre-production", "4회차 촬영 시트, 첫 촬영의 자기소개를 바탕으로 한 세대별 코어 멤버 선정과 스토리라인, ‘잔물결’ 컨셉의 내레이션과 인터뷰 질문"], ["Production", "현장 인터뷰 진행, 컷 체크와 촬영팀 디렉션, 매거진 감리 현장・스튜디오 추가 촬영"], ["Post-production", "롱폼 다큐・숏폼 편집본 검토와 피드백, LG전자・운영사와의 일정 조율"]],
      summary: "LG전자가 운영하는 접근성 커뮤니티 ‘BOLD MOVE’ 2기의 활동을 담은 아카이빙 필름 3편입니다. 스케치 다큐와 매거진 티저, 커뮤니티 하이라이트 영상으로 구성되며, 조연출과 프로듀서로 참여해 촬영 시트와 스토리라인 기획, 인터뷰 진행, 푸티지 파일링, 편집 보조까지 함께했습니다.\n장애 당사자와 청년, 시니어가 한 팀이 되어 가구와 가전을 더 편하게 쓰는 방법을 함께 고민하는 커뮤니티였습니다. 누군가의 불편 해소를 위한 아이디어가 결국 모두에게 도움이 된다는 이 모임의 의미를, 조용한 호수에 떨어진 작은 돌 하나가 물결이 되어 멀리 퍼져 나가는 ‘잔물결’이라는 컨셉에 담았습니다. 흔한 스케치 영상에 머물지 않도록 익스트림 클로즈업 같은 시네마틱한 구도를 더하고, 커뮤니티의 다정하고 따뜻한 분위기를 부드러운 무드로 풀어내고자 했습니다.",
      insight: "참여자의 움직임은 연출할 수 없었지만 질문은 설계할 수 있었다. 첫 촬영의 자기소개를 다시 보며 세대마다 이야기를 이끌 사람을 골랐고, 인터뷰에서는 답을 들으며 다음 질문을 바꿨다. 작은 모임의 고민이 물결처럼 번진다는 ‘잔물결’은 그렇게 모은 말로 완성됐다.",
      tasks: [
        "4회차 커뮤니티 촬영 시트 작성, 코어 멤버 선정 및 스토리라인 구성",
        "다큐 컨셉 ‘잔물결’에 맞춘 내레이션 작성, 인터뷰 질문 구성 및 현장 인터뷰 진행",
        "시네마틱 구도 설계, 현장 컷 체크 및 촬영팀 디렉션",
        "매거진 감리 현장・스튜디오 추가 촬영 기획, LG전자・운영사와의 일정 조율"
      ],
      desc: "LG전자가 운영하는 접근성 커뮤니티 ‘BOLD MOVE’ 2기의 활동을 담은 아카이빙 필름 3편입니다. 스케치 다큐와 매거진 티저, 커뮤니티 하이라이트 영상으로 구성되며, 조연출과 프로듀서로 참여해 촬영 시트와 스토리라인 기획, 인터뷰 진행, 푸티지 파일링, 편집 보조까지 함께했습니다.\n장애 당사자와 청년, 시니어가 한 팀이 되어 가구와 가전을 더 편하게 쓰는 방법을 함께 고민하는 커뮤니티였습니다. 누군가의 불편 해소를 위한 아이디어가 결국 모두에게 도움이 된다는 이 모임의 의미를, 조용한 호수에 떨어진 작은 돌 하나가 물결이 되어 멀리 퍼져 나가는 ‘잔물결’이라는 컨셉에 담았습니다. 흔한 스케치 영상에 머물지 않도록 익스트림 클로즈업 같은 시네마틱한 구도를 더하고, 커뮤니티의 다정하고 따뜻한 분위기를 부드러운 무드로 풀어내고자 했습니다.",
      // 인스타그램 영상은 썸네일을 자동으로 못 가져오므로, images 폴더에 아래 이름으로 캡처를 올리면 보임
      episodes: [
        { title: "BOLD MOVE2 스케치 다큐", yt: "Aq3qv4ufMdI", platform: "YouTube", vertical: false, thumb: "images/boldmove-long.jpg", desc: "", stills: [] },
        { title: "매거진 티저", href: "https://www.instagram.com/reel/DgWN6TcBO1L/", platform: "Instagram", vertical: true, thumb: "images/boldmove-magazine.jpg", desc: "", stills: [] },
        { title: "커뮤니티 하이라이트", href: "https://www.instagram.com/reel/DgEXX54M130/", platform: "Instagram", vertical: true, thumb: "images/boldmove-community.jpg", desc: "", stills: [] }
      ]
    },
    { year: "2026", title: "레드 아카데미", client: "Team Project (5인)", format: "AI Drama Trailer", role: "Director", yt: "4peMRX9iVMI",
      // 사이트 Archive 상세 창 (Overview = PDF Overview과 같은 글, Insight는 넣지 않음)
      metaLabel: "Project", metaValue: "Team Project (5인)", period: "2026.03 - 2026.06",
      stills: ["images/redacademy-5.jpg", "images/redacademy-1.jpg", "images/redacademy-2.jpg", "images/redacademy-3.jpg", "images/redacademy-6.jpg", "images/redacademy-4.jpg"],
      summary: "태평양의 외딴 섬에 자리한 엘리트 기숙학교가 사실은 미지의 존재를 인간에게 이식하는 육성 시설이었다는 반전 스토리의 AI 드라마입니다. 전체 시나리오 중 핵심 장면을 골라 3분 분량으로 영상화했으며, 팀 프로젝트로 진행해 세계관과 시나리오, 콘티, 캐릭터 디자인과 대사부터 AI 영상 생성과 편집까지 맡았습니다.\n세상을 살다 보면 불의를 보고도 못 본 척 넘기는 순간이 있습니다. 대개는 자신이 피해를 입지 않기 위해서입니다. 가난에서 벗어나기 위해 엘리트 교육기관 레드 아카데미에 몰래 입학한 주인공은, 그곳이 상위 계층의 지배 구조를 유지하기 위한 세뇌 시설임을 알게 됩니다. 살아남으려면 외면해야만 하는 현실에서 그는 진실을 폭로할지, 침묵하고 성공의 길을 걸을지 갈등합니다. 불평등한 사회와 개인의 도덕적 딜레마를 통해, 이런 순간이 온다면 우리는 어떤 선택을 할 것인지 묻고자 했습니다.",
      desc: "태평양의 외딴 섬에 자리한 엘리트 기숙학교가 사실은 미지의 존재를 인간에게 이식하는 육성 시설이었다는 반전 스토리의 AI 드라마입니다. 전체 시나리오 중 핵심 장면을 골라 3분 분량으로 영상화했으며, 팀 프로젝트로 진행해 세계관과 시나리오, 콘티, 캐릭터 디자인과 대사부터 AI 영상 생성과 편집까지 맡았습니다.\n세상을 살다 보면 불의를 보고도 못 본 척 넘기는 순간이 있습니다. 대개는 자신이 피해를 입지 않기 위해서입니다. 가난에서 벗어나기 위해 엘리트 교육기관 레드 아카데미에 몰래 입학한 주인공은, 그곳이 상위 계층의 지배 구조를 유지하기 위한 세뇌 시설임을 알게 됩니다. 살아남으려면 외면해야만 하는 현실에서 그는 진실을 폭로할지, 침묵하고 성공의 길을 걸을지 갈등합니다. 불평등한 사회와 개인의 도덕적 딜레마를 통해, 이런 순간이 온다면 우리는 어떤 선택을 할 것인지 묻고자 했습니다.",
      // 포트폴리오 PDF에서만 쓰는 내용 (사이트 Archive 칸에는 영향 없음)
      pdf: {
        title: "레드 아카데미", format: "AI Drama Trailer", role: "Director",
        metaLabel: "Project", metaValue: "Team Project (5인)", period: "2026.03 - 2026.06",
        pdfImages: ["images/redacademy-5.jpg", "images/redacademy-1.jpg", "images/redacademy-2.jpg", "images/redacademy-3.jpg", "images/redacademy-6.jpg", "images/redacademy-4.jpg"], pdfRows: [2, 4], pdfMaxh: 88,
        parts: [["Pre-production", "실화 기반 세계관과 시나리오, 캐릭터 컨셉보드와 공간 무드보드, 줄콘티와 AI 스토리보드"], ["Production", "Kling 3.0・Seedance 2.0 영상 생성과 컷 선별"], ["Post-production", "편집, 효과음 및 음성 생성"]],
        summary: "외딴 섬의 엘리트 기숙학교가 미지의 존재를 인간에게 이식하는 육성 시설이었다는 스토리의 AI 드라마 트레일러. 어린 시절 기숙학교에서 겪은 경험을 바탕으로 시나리오부터 AI 영상 생성, 편집까지 직접 만들었다.",
        // 포트폴리오 PDF 프로세스 장(작품마다 한 장): 단계 이름, 왼쪽 메모, [이미지, 단계, 제목, 설명]
        pdfProcess: {
          maxh: 52, images: ["images/process/ra-board-plot.jpg", "images/process/ra-board-seojun.jpg", "images/process/ra-board-space.jpg", "images/process/ra-board-conti.jpg", "images/process/ra-board-storyboard.jpg"],
          items: [
            ["Story", "실화 기반 세계관 설정 및 시나리오 구성", "어린 시절 폐쇄적인 기숙학교에서 직접 겪은 경험을 바탕으로, 제 이야기를 드라마로 극화하고 실제 영상으로까지 구현해 볼 수 있는 작업이었습니다. 설정 하나하나에 개연성을 갖추면서도 극적인 반전을 살릴 수 있도록, 기승전결의 플롯을 촘촘히 짜며 내용을 개발했습니다."],
            ["Storyboard", "줄콘티 작성 및 AI 스토리보드 제작", "캐릭터 컨셉보드와 공간 디자인을 설정하고, 짧은 영상에서도 박진감이 있도록 휩 패닝과 매치컷, 붐업 같은 촬영 기법을 적극 활용해 줄콘티를 짰습니다. 이를 바탕으로 GPT Image 2로 각 컷의 시작과 끝 프레임 이미지를 생성해 스토리보드를 완성했습니다."],
            ["Generation", "모델 교차 활용 및 영상 생성", "Kling 3.0은 start-end 프레임에 맞춰 원하는 장면을 잘 구현했지만 그 사이의 움직임이 어색할 때가 있었고, Seedance 2.0은 머릿속 장면을 그대로 옮기긴 어려워도 시네마틱한 연출과 액션 장면의 완성도가 뛰어났습니다. 두 모델로 만든 영상에서 잘 나온 부분을 엮어서 이질감 없는 흐름을 만들었습니다."],
            ["Post", "오디오 및 편집", "생성형AI에서 사운드는 직접 삽입하는 편이 낫다고 판단해 BGM은 빼고 필요한 효과음만 지시했습니다. 당시에는 AI의 입모양과 연기가 어색했던 만큼, 음성은 ElevenLabs로 따로 생성해 인물이 직접 대사하는 장면 없이 자연스럽게 연출했습니다."]
          ],
          insight: "AI를 잘 쓴다는 건 완벽한 프롬프트를 쓰는 것만은 아니었다.\n꼭 구현해야 하는 연출이 있다면 이미지를 첨부하고 프롬프트를 세세히 적어서라도 끝까지 시도했지만, 힘을 빼도 되는 장면은 오히려 간단한 프롬프트에서 AI가 더 나은 연출을 보여 줄 때가 있었습니다. AI를 조연출처럼 활용해 맡길 장면과 직접 챙길 장면을 나누며, 시간과 크레딧 같은 비용을 따져 더 효율적으로 작품을 완성하는 법을 익힐 수 있었습니다." },
      } },
    { year: "2026", title: "[ILLIT]  ‘BREAK EVEN’ Intro Design", format: "Teasing Video", role: "기획・연출 보조", yt: "-YuHyTD3a3s" },
    { year: "2026", title: "[백아연]  ‘들어봐’", format: "M/V Jacket Photo", role: "조명팀", yt: "ClbQHNIa2PM" },
    { year: "2026", title: "[내러티브룸]  The spaghetti story", format: "Teasing Video", role: "카메라팀", href: "https://www.youtube.com/@Narrativeroom_cjy/featured" },
    { year: "2026", title: "[SHAUN]  ‘일기장’", format: "M/V", role: "카메라팀", yt: "O0diKBGKvMQ" },
    { year: "2025", title: "GATSBY 〈바람은 그를 비껴갔다〉", format: "Short-form", role: "기획・연출", href: "https://youtube.com/shorts/Hc3jACbADNg" },
    { year: "2024", title: "KBS 〈스캔들〉, 〈수지맞은 우리〉", format: "Drama", role: "촬영보조" }
  ],

  /* ── 학력・수상・자격・병역 ── */
  education: [
    {
      period: "2021.03 - 2027.02", school: "아주대학교", major: "문화콘텐츠학과",
      second: "문화산업과 커뮤니케이션 전공",   // 복수전공 (없으면 "")
      gpa: "4.37 / 4.5"                          // 학점 (안 보이게 하려면 "")
    }
  ],
  awards: [
    { year: "2025", name: "국회의원상", detail: "경기 라디오방송콘텐츠 창작대전\n수원 청춘 남녀의 전화연결 토크 〈맞숸〉 팀장" },
    { year: "2025", name: "동상", detail: "GATSBY 숏폼 영상 공모전\n〈바람은 그를 비껴갔다〉 기획・연출" },
    { year: "2024", name: "최우수상", detail: "아주대 문화콘텐츠학과 공모전\n영상에세이 〈글리코상은 어디에〉 공동 제작" },
    { year: "2024", name: "학장상", detail: "아주대 인문대학 기초과목 우수 소논문\n「이미지 생성형 AI에 대한 기호학적 분석」" }
  ],
  // onSite: false 인 항목은 사이트에는 안 보이고 이력서에만 들어갑니다
  // lang: true 인 항목은 이력서에서 '어학' 칸으로, 나머지는 '자격' 칸으로 나뉩니다 (각각 최신 연도순)
  certificates: [
    { name: "JLPT N2", detail: "비즈니스 회화", date: "2024.08", onSite: true, lang: true },
    { name: "TOEIC", detail: "일상 회화", date: "2026.05", onSite: true, lang: true },
    { name: "워드프로세서 1급", detail: "대한상공회의소", date: "2022.09", onSite: true },
    { name: "ITQ OA MASTER", detail: "한국생산성본부", date: "2022.10", onSite: true },
    { name: "ACA Premiere Pro", detail: "Adobe", date: "2022", onSite: true },
    { name: "무인동력비행장치 4종", detail: "DJI Mini 4 Pro 보유・운용", date: "2025.01", onSite: true },
    { name: "한국사능력검정 1급", detail: "국사편찬위원회", date: "2024.06", onSite: true },
    { name: "운전면허 2종 보통", detail: "장거리 운전 가능", date: "2021.02", onSite: true }
  ],
  // 교육 이수: 이력서에만 들어갑니다 (사이트에는 안 보임)
  training: [
    { year: "2026", issuer: "KTL 한국산업기술시험원", name: "공연자 안전교육 (스태프 및 작업자 과정) 수료" },
    { year: "2025", issuer: "경기평생기술학원", name: "건축도장기능사 자격증 취득 과정 수료" }
  ],
  military: { period: "2022.09 - 2024.06", detail: "공군 군사경찰 병장 만기전역" }
};
