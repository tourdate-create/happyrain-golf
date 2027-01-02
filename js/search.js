/* 해피레인 투어 & 골프 — 페이지 내 상품 검색 + 메인 통합 검색
   (2026-12-14) australia.html · newzealand.html · index.html
   (2026-12-16) 시드니 토너먼트 명문·리조트 골프 항목 추가
   (2026-12-18) 캔버라·서던 하이랜드·블루마운틴 고원 골프 항목 추가
   (2026-12-19) 머레이 리버 강변 골프 & 리조트 항목 추가
   (2026-12-21) 브리즈번 여행(사우스뱅크·시티캣·론파인 코알라·시더크릭 반딧불이·트로피컬 프루트 월드) 항목 추가
   (2026-12-21) 호주 여행 도시 구분 — 시드니 여행(#sydney-travel) · 멜버른 일일 관광(#melbourne-travel) 항목 추가
   (2026-12-23) 케언즈 여행(그레이트 배리어 리프·그린 아일랜드·쿠란다·데인트리·포트더글라스·스노클링·반잠수정) 항목 추가
   (2026-12-25) 퍼스·서호주 명문 대회 코스(레이크 카리뉴프·더 바인스·2003 조니워커 클래식 어니 엘스) 항목 추가
   (2026-12-28) 애들레이드 여행(글레넬그 비치·캥거루 아일랜드·바로사 밸리 와이너리·한도르프) 항목 추가
   (2026-12-28) 뉴질랜드 남섬 여행(크라이스트처치 대성당·테카포 호수·선한 목자의 교회·양몰이 개 동상·트위젤·카와라우 번지점프·호머 터널·밀포드 사운드·스털링 폭포) 항목 추가
   (2026-12-28) 케언즈 현장 사진 갤러리(마이클마스 케이·반잠수함·선상 뷔페·아미덕 Army Duck) 키워드 보강
   (2026-12-29) 뉴질랜드 북섬 여행(오클랜드 스카이타워·로토루아 지열 간헐천·마오리 마라에·레드우드 숲·아그로돔 양 쇼·파라다이스 밸리 스프링스·헬기 투어·후카 폭포·타우포 호수·타우포 번지점프) 항목 추가
   (2027-01-01) 호주 원주민(애보리진) 문화 여행(드림타임·점묘화·부메랑·디저리두·웰컴 투 컨트리) · 골드코스트 여행(서퍼스파라다이스 해변·브로드비치 야경·다이닝 거리) 항목 추가
   (2027-01-02) 이벤트 허브(events.html) — 세계 골프 대회(골프)·마라톤·테니스·스포츠 이벤트 항목 추가
   (2027-01-02) 숙소·리조트 허브(stays.html) — 꼭 스테이 해봐야 할 곳·모튼섬 탕갈루마 리조트·뉴질랜드 숙소 항목 추가 */
(function () {
  'use strict';

  /* ---------- 통합 검색 인덱스 ---------- */
  var INDEX = [
    { p: '호주 골프', t: '시드니 명문 링크스 골프 5박 7일', href: 'australia.html#sydney',
      k: '시드니 sydney 세인트마이클스 더코스트 더 코스트 무어파크 링크스 5박7일 하버 본다이' },
    { p: '호주 골프', t: '시드니 토너먼트 명문 & 리조트 골프 (4박 6일 · 5박 7일)', href: 'australia.html#sydney-tournament',
      k: '시드니 토너먼트 뉴사우스웨일즈 뉴사우스웨일즈GC 라페루즈 더레이크스 더레이크스GC 이스트레이크스 더오스트레일리안 더 오스트레일리안 로즈베리 호주오픈 초청 라운딩 프라이빗 스톤커터스리지 트윈크릭스 트윈크릭스GCC 리버사이드오크스 캐타이 강거루 붕굴 36홀 롯지 리조트 4박6일 5박7일' },
    { p: '호주 골프', t: '퍼스 · 서호주 명문 대회 코스 (레이크 카리뉴프 · 더 바인스 · 2003 조니워커 클래식 어니 엘스)', href: 'australia.html#perth-golf',
      k: '퍼스 perth 서호주 westernaustralia 웨스턴오스트레일리아 레이크카리뉴프 레이크 카리뉴프 카리니업 lakekarrinyup 컨트리클럽 더바인스 더 바인스 thevines 리조트 조니워커 조니워커클래식 johnniewalkerclassic 어니엘스 어니 엘스 ernieels 2003 259 -29 와이어투와이어 호주오픈 호주 오픈 퍼스인터내셔널 하이네켄클래식 하이네켄 클래식 스완밸리 스완 밸리 레이크스 엘렌브룩 케빈스태들러 대니리 레티프구센' },
    { p: '호주 골프', t: '캔버라 · 서던 하이랜드 · 블루마운틴 고원 골프 (3박 5일 · 5박 7일)', href: 'australia.html#sydney-highlands',
      k: '캔버라 canberra 서던하이랜드 서던 하이랜드 보우랄 bowral 블루마운틴 bluemountains 고원 로열캔버라 로열 캔버라 페더럴 골드크릭 기브랄타 마운트브로턴 페퍼스크레이지번 르우라 블랙히스 카툼바 시드니근교 3박5일 5박7일' },
    { p: '호주 골프', t: '골드코스트 골프 9일', href: 'australia.html#goldcoast-9d',
      k: '골드코스트 goldcoast 9일 7박9일 90홀 18홀5회 리조트코스 생츄리코브 더파인스 브리즈번' },
    { p: '호주 골프', t: '골드코스트 인터컨티넨탈 리조트 골프 한달살기', href: 'australia.html#longstay',
      k: '골드코스트 한달살기 장기체류 리조트 인터컨티넨탈 생츄리코브 2주 3주 4주' },
    { p: '호주 골프', t: '멜버른 샌드벨트 명문 골프 4박 6일 · 5박 7일', href: 'australia.html#melbourne',
      k: '멜버른 melbourne 샌드벨트 로열멜버른 로열 멜버른 킹스턴히스 킹스턴 히스 빅토리아 메트로폴리탄 커먼웰스 야라야라 모닝턴 페닌슐라 문아 링크스 4박6일 5박7일' },
    { p: '호주 골프', t: '모닝턴 · 벨라린 페닌슐라 해안 골프 & 온천 (5박 7일 · 7박 9일)', href: 'australia.html#melbourne-peninsula',
      k: '모닝턴 벨라린 페닌슐라 해안 골프 온천 mornington bellarine peninsula 더컵스 더내셔널 더 내셔널 문아링크스 문아 링크스 세인트앤드루스비치 세인트앤드루스 비치 RACV 케이프섕크 케이프 섕크 바원헤즈 바원 헤즈 13th비치 13th 비치 론즈데일링크스 론즈데일 링크스 포트시 플린더스 시로드페리 시로드 페리 소렌토 퀸즈클리프 카페리 페닌슐라핫스프링스 핫스프링스 온천 와이너리 피노누아 샤르도네 5박7일 7박9일' },
    { p: '호주 골프', t: '머레이 리버 강변 골프 & 리조트 (4박 6일 · 7박 9일)', href: 'australia.html#melbourne-murray-river',
      k: '머레이 리버 머레이리버 murray river 리버사이드 강변 골프 야라웡가 멀왈라 블랙불 블랙 불 GC 블랙불GC 실버우즈 코부람 바루가 코부람바루가 올드 웨스트 리치리버 리치 리버 이스트 웨스트 머레이 다운스 머레이다운스 스완힐 루더글렌 와이너리 에추카 패들스티머 레이크멀왈라 레이크 멀왈라 4박6일 7박9일' },
    { p: '호주 골프', t: '케언즈 · 포트더글라스 · 해밀턴 아일랜드 열대 리조트 골프', href: 'australia.html#cairns',
      k: '케언즈 cairns 포트더글라스 해밀턴아일랜드 열대 리조트 아일랜드 하프문베이 팔머시리프 4박6일 6박8일 8박10일' },
    { p: '호주 골프', t: '태즈메이니아 세계 100대 링크스 골프 투어', href: 'australia.html#tasmania',
      k: '태즈메이니아 tasmania 반부글 반부글듄스 로스트팜 케이프위컴 오션듄스 킹아일랜드 론세스턴 링크스 100대 5박7일 6박8일 8박10일' },
    { p: '호주 골프', t: '애들레이드 남호주 샌드벨트 명문 골프 투어', href: 'australia.html#adelaide',
      k: '애들레이드 adelaide 남호주 샌드벨트 로열애들레이드 그렌지 쿠용가 글레넬그 바로사밸리 4박6일 5박7일 6박8일' },
    { p: '호주 골프', t: '브리즈번 · 선샤인코스트 명문 & 리조트 골프 투어', href: 'australia.html#brisbane-sunshine',
      k: '브리즈번 brisbane 선샤인코스트 로열퀸즐랜드 더브리즈번 인두루필리 브룩워터 누사 누사스프링스 트윈워터스 펠리칸워터스 4박6일 5박7일 6박8일' },
    { p: '호주 골프', t: '두 도시 연계 상품 (호주)', href: 'australia.html#combo',
      k: '연계 콤보 두도시 두 도시 시드니 골드코스트 포트스테판 멜버른 애들레이드 태즈메이니아 맞춤조합' },
    { p: '호주 골프', t: '포트스테판 · 시드니 골프 5박 7일', href: 'australia.html#portstephens',
      k: '포트스테판 portstephens port stephens 마젠타쇼어스 더빈티지 시드니 5박7일 72홀 18홀4회' },
    { p: '호주 골프', t: '골드코스트 · 시드니 골프 & 관광 7일', href: 'australia.html#goldcoast',
      k: '골드코스트 시드니 관광 6박7일 골프관광 연계' },
    { p: '호주 골프', t: '호주 골프 여행 준비 가이드 (시차 · ETA · 검역 · 수하물)', href: 'australia.html#prep-guide',
      k: '준비 ETA 전자여행허가 검역 골프화 골프백 수하물 시차 복장 최적기 권역비교' },

    { p: '뉴질랜드 골프', t: '북섬 명문 코스 & 온천 힐링 5박 7일', href: 'newzealand.html#north',
      k: '북섬 north 오클랜드 로토루아 타우포 걸프하버 와이이라케이 킨로크 온천 힐링 5박7일 18홀3회' },
    { p: '뉴질랜드 골프', t: '남섬 대자연 골프 6박 8일', href: 'newzealand.html#south',
      k: '남섬 south 퀸스타운 queenstown 애로우타운 밀브룩 더힐스 잭스포인트 밀포드사운드 설산 호수 6박8일' },
    { p: '뉴질랜드 골프', t: '남·북섬 세계 100대 골프 투어 10박 12일', href: 'newzealand.html#grand-12d',
      k: '연계 남북섬 12일 10박12일 테아라이링스 카우리클리프 100대 126홀 오클랜드 퀸스타운' },
    { p: '뉴질랜드 골프', t: '두 도시 연계 상품 · 맞춤 조합 가이드', href: 'newzealand.html#combo',
      k: '연계 콤보 두도시 북섬 남섬 오클랜드 퀸스타운 로토루아 베이오브아일랜드 케리케리 맞춤조합' },
    { p: '뉴질랜드 골프', t: '북섬과 남섬 지역 비교 & FAQ', href: 'newzealand.html#compare',
      k: '비교 FAQ 자주묻는질문 시즌 비자 항공 렌탈' },
    { p: '뉴질랜드 여행', t: '뉴질랜드 남섬 여행 · 크라이스트처치 · 테카포 호수 · 퀸스타운 · 밀포드 사운드', href: 'newzealand.html#south-island-travel',
      k: '뉴질랜드여행 뉴질랜드 뉴질랜드남섬 남섬 남섬여행 남섬자유여행 남섬일주 southisland south island 크라이스트처치 christchurch 대성당 크라이스트처치대성당 카드보드대성당 카드보드 대성당 에이번강 해글리공원 해글리 보태닉가든 테카포 테카포호수 lake tekapo 선한목자의교회 선한 목자의 교회 초대교회 양몰이개동상 양몰이 개 동상 목동견 매켄지 매켄지컨트리 맥켄지 트위젤 twizel 포플러 밤하늘보호구역 별관측 마운트존 푸카키 아오라키 마운트쿡 퀸스타운 queenstown 애로우타운 와이너리 기브스턴 카와라우 카와라우협곡 번지점프 bungy 카와라우번지점프 피오르드랜드 밀포드 밀포드사운드 milfordsound milford sound 호머터널 호머 터널 homertunnel 스털링폭포 스털링 sterling 폭포 크루즈 선착장 미터피크 피오르' },

    { p: '뉴질랜드 여행', t: '뉴질랜드 북섬 여행 · 오클랜드 · 로토루아 · 후카 폭포 · 타우포', href: 'newzealand.html#north-island-travel',
      k: '뉴질랜드여행 뉴질랜드 뉴질랜드북섬 북섬 북섬여행 북섬자유여행 northisland north island 오클랜드 auckland 스카이타워 skytower 스카이타워야경 로토루아 rotorua 거버먼트가든 governmentgardens 로토루아박물관 배스하우스 로토루아호수 쌍무지개 무지개 지열 간헐천 포후투 pohutu geyser 마오리 maori 마라에 marae 회당 환영공연 포우히리 레드우드 redwoods 레드우드숲 숲길 와이카레와레와 파라다이스밸리 paradisevalley 스프링스 아그로돔 agrodome 양쇼 sheepshow 양몰이 목장 헬기투어 헬기 heli 키위 키위새 조각상 젖소 전원 풍경 후카 후카폭포 hukafalls huka falls 와이카토강 waikato 타우포 taupo 타우포호수 lake taupo 번지점프 bungy 타우포번지점프 2층버스 시티투어' },

    { p: '호주 여행', t: '시드니 여행 · 일일투어 · 허니문 · 어트랙션', href: 'australia-travel.html#sydney-travel',
      k: '시드니 시드니여행 시드니일일투어 시드니데이투어 시드니가볼만한곳 시드니허니문 시드니콤보 콤보 일일투어 어트랙션 디너크루즈 공항픽업 블루마운틴 포트스테판 별빛투어 러닝투어' },
    { p: '호주 여행', t: '시드니 허니문 5박 7일 · 5성급 호텔 & 데이투어', href: 'australia-travel.html#honeymoon-5n7d',
      k: '허니문 신혼 신혼여행 신혼부부 시드니 5박7일 5성급 5스타 호텔 데이투어 선셋 디너크루즈 하얏트 하얏트리젠시 Hyatt 리젠시 젯스타 블루마운틴 포트스테판' },
    { p: '호주 여행', t: '시드니 BEST 콤보', href: 'australia-travel.html#combo',
      k: '호주여행 시드니 콤보 자유여행' },
    { p: '호주 여행', t: '시드니 일일투어', href: 'australia-travel.html#daytour',
      k: '일일투어 블루마운틴 포트스테판 울런공 헌터밸리 스타라이트' },
    { p: '호주 여행', t: '어트랙션 · 디너크루즈', href: 'australia-travel.html#attraction',
      k: '어트랙션 디너크루즈 관광 상품' },
    { p: '호주 여행', t: '호주 여행 준비 가이드', href: 'australia-travel.html#guide',
      k: '호주여행 준비 가이드 일정' },
    { p: '호주 여행', t: '브리즈번 여행 · 사우스뱅크 · 시티캣 · 론파인 코알라 · 시더크릭 반딧불이 동굴', href: 'australia-travel.html#brisbane-nature',
      k: '브리즈번 brisbane 브리즈번여행 브리즈번가볼만한곳 사우스뱅크 southbank 스트리츠비치 스트리츠 비치 streetsbeach 라군 시티캣 citycat 페리 마운트쿠사 마운트 쿠사 전망대 mtcoottha 론파인 론파인코알라 코알라 보호구역 캥거루 왈라비 트로피컬프루트월드 트로피컬 프루트 월드 열대과일농장 열대과일 농장 아보카도 트위드밸리 시더크릭 시더크릭반딧불이 반딧불이 동굴 글로우웜 탬보린마운트 탬보린 마운틴 더아버 부겐빌레아 정원수로 스탠리스트리트 호주근교' },
    { p: '호주 여행', t: '멜버른 여행 · 그레이트 오션 로드 · 퍼핑빌리 · 필립 아일랜드 펭귄 퍼레이드 · 야라밸리 · 모닝턴 온천 · 소버린힐', href: 'australia-travel.html#melbourne-travel',
      k: '멜버른 멜번 melbourne 멜버른여행 멜버른일일투어 멜버른데이투어 멜버른가볼만한곳 멜버른관광 멜버른시티투어 시티투어 워킹투어 반일투어 시티서클트램 시티 서클 트램 트램 플린더스스트리트역 플린더스 플린더스역 야라강크루즈 야라강 야라리버 사우스뱅크 아트센터 스파이어 도클랜즈 그레이트오션로드 그레이트 오션 로드 그레이트오션로드투어 12사도 12사도바위 로크아드고지 로크아드 로크 아드 고지 런던아치 런던 아치 아폴로베이 아폴로 베이 야생코알라 코알라 서식지 그로또 소규모VIP VIP 프라이빗 전용차량 퍼핑빌리 퍼핑빌리증기기관차 증기기관차 사사프라스 사사프라스동화마을 마루동물원 마루 동물원 노비스 필립아일랜드 필립 아일랜드 펭귄 펭귄퍼레이드 리틀펭귄 쿼카 캥거루 동물투어 모닝턴 모닝턴페닌슐라 모닝턴 온천 핫스프링스 온천 지열온천 야라밸리 야라 밸리 와이너리 와인 시음 힐스빌 소버린힐 소버린 힐 골드러시 금광 금박물관 사금 광산투어 발라렛 보타닉가든 호주근교' },
    { p: '호주 여행', t: '케언즈 여행 · 그레이트 배리어 리프 · 그린 아일랜드 · 쿠란다 스카이레일 · 데인트리 열대우림 · 포트더글라스', href: 'australia-travel.html#cairns-travel',
      k: '케언즈 cairns 케언즈여행 케언즈자유여행 케언즈가볼만한곳 케언즈데이투어 그레이트배리어리프 그레이트 배리어 리프 gbr 그린아일랜드 그린 아일랜드 그린섬 리프플리트터미널 리프 플리트 터미널 반잠수정 반잠수함 세미서브머신 세미서브 유리바닥보트 스노클링 스쿠버다이빙 스쿠버다이빙입문 쿠란다 kuranda 스카이레일 시닉레일웨이 데인트리 daintree 열대우림 케이프트리뷸레이션 케이프 트리뷸레이션 모스만고지 포트더글라스 portdouglas 포시즌비치 에스플러너드라군 에스플러너드 라군 케언즈야시장 야시장 애보리진 횃불문화체험 맨딩갈베이 파마기리 마이클마스케이 마이클마스 케이 michaelmas michaelmascay 마리나 선착장 카타마란 카타마란크루즈 해양공원 안내판 선상뷔페 선상 뷔페 뷔페 선상식 해산물뷔페 해산물 뷔페 아미덕 armyduck army duck 아미덕투어 수륙양용 수륙양용차량 수륙양용투어 쿠란다아미덕 쿠란다 아미덕 호주근교' },
    { p: '호주 여행', t: '태즈메이니아 여행 · 호바트 · 와인글래스 베이 · 크래들 마운틴 · 포트아서 · 브루니 아일랜드 · 론세스턴', href: 'australia-travel.html#tasmania-travel',
      k: '태즈메이니아 tasmania 태즈메이니아여행 태즈메이니아자유여행 호바트 hobart 호바트여행 살라망카마켓 살라망카 마켓 배터리포인트 배터리 포인트 웰링턴산 웰링턴 산 쿠나니 모나 mona 포트아서 portarthur 태즈먼반도 태즈먼 반도 태즈먼아치 데블스키친 크래들마운틴 크래들 마운틴 도브레이크 도브 레이크 프레이시넷 freycinet 와인글래스베이 와인글래스 베이 론세스턴 launceston 카타랙트협곡 카타랙트 협곡 타마르밸리 타마르 밸리 브루니아일랜드 브루니 아일랜드 더넥 트루가니니 스피릿오브태즈메이니아 페리 렌터카 호주근교' },
    { p: '호주 여행', t: '울룰루·에어즈락 여행 · 앨리스 스프링스 · 카타추타 · 론지튜드 131° · 셀즈 인 더 데저트 · 레드 센터', href: 'australia-travel.html#uluru-travel',
      k: '울룰루 uluru 에어즈락 에어즈록 에어즈락여행 울룰루여행 울룰루럭셔리투어 앨리스스프링스 앨리스 스프링스 alice springs alicesprings 카타추타 katatjuta kata tjuta 레드센터 레드 센터 론지튜드131 론지튜드 131 론지튜드 셀즈인더데저트 셀즈 인 더 데저트 데저트가든스 데저트 가든스 필드오브라이트 필드 오브 라이트 테이블131 테이블 131 사운즈오브사일런스 사운즈 오브 사일런스 탈리위루 탈리 위루 윈지리위루 윈지리 위루 말라워크 말라 워크 베이스워크 베이스 워크 문화센터 월파협곡 월파 협곡 밸리오브더윈즈 밸리 오브 더 윈즈 킹스캐년 ayq asp 아난구 호주근교' },
    { p: '호주 여행', t: '애들레이드 여행 · 글레넬그 비치 · 캥거루 아일랜드 · 바로사 밸리 와이너리 · 한도르프', href: 'australia-travel.html#adelaide-travel',
      k: '애들레이드 adelaide 애들레이드여행 남호주 남호주여행 사우스오스트레일리아 southaustralia 글레넬그 글레넬그비치 글레넬그 비치 glenelg 제티 제티로드 제티 로드 모즐리스퀘어 모즐리 스퀘어 moseley 돌고래크루즈 돌고래 크루즈 캥거루아일랜드 캥거루 아일랜드 kangarooisland kangaroo island ki 플린더스체이스 플린더스 체이스 flinderschase 리마커블록스 리마커블 록스 remarkablerocks 어드미럴스아치 어드미럴스 아치 admiralsarch 씰베이 씰 베이 sealbay 바로사 바로사밸리 바로사 밸리 바로사밸리와이너리 바로사 밸리 와이너리 와이너리 바롯사 barossa 쉬라즈 shiraz 펜폴즈 penfolds 세펠츠필드 seppeltsfield 야코브스크릭 야코브스 크릭 jacobscreek 헨치키 henschke 한도르프 hahndorf 하한도르프 애들레이드힐스 센트럴마켓 센트럴 마켓 centralmarket 런들몰 런들 몰 rundle 노스테라스 노스 테라스 보태닉가든 힐스' },
    { p: '호주 여행', t: '호주 원주민(애보리진) 문화 여행 · 드림타임 · 점묘화 · 부메랑 · 디저리두 · 웰컴 투 컨트리', href: 'australia-travel.html#aboriginal-culture',
      k: '애보리진 aboriginal 호주원주민 원주민 호주문화 호주문화여행 드림타임 dreaming 더드리밍 컨트리 country 점묘화 점묘 dotpainting 껍질화 부메랑 boomerang 디저리두 didgeridoo 이디디 yidaki 욜구 아넘랜드 코로보리 corroboree 웰컴투컨트리 welcome 인정선언 울룰루 문화센터 말라워크 쿠니야워크 아난구 시드니 더록스 드리밍투어 카디잼오라 호주박물관 케언즈 파마기리 모스만고지 데인트리 멜버른 분질라카 다윈 magnt 퍼스 불라바딥 캔버라 국립박물관 앨리스스프링스 아랄루엔 인디제너스아트코드 진품 호주근교' },
    { p: '호주 여행', t: '골드코스트 여행 · 서퍼스파라다이스 해변 · 브로드비치 야경 · 다이닝 거리 · 현지 한식당', href: 'australia-travel.html#goldcoast-travel',
      k: '골드코스트 goldcoast gold coast 골드코스트여행 골드코스트자유여행 서퍼스파라다이스 surfersparadise 서퍼스 파라다이스 해변 백사장 상징아치 아치 비치프런트마켓 beachfrontmarkets 비치프런트 마켓 서핑 서핑레전드 조형물 소울보드워크 soulboardwalk 젤라또 q1타워 q1 skypoint 스카이포인트 오션웨이 oceanway 해안선 산책로 브로드비치 broadbeach 야경 운하 보행교 더오아시스 oasis 빅토리아애비뉴 victoriaavenue 다이닝거리 먹자골목 맛집 한식당 한식 바비큐 김치찌개 불고기 삼계탕 카빌애비뉴 cavill g:link 지링크 트램 버리헤즈 burleighheads 쿠라와 비치프런트 마켓 골프 호주근교' },

    { p: '항공편 안내', t: '대한항공 호주·뉴질랜드 노선', href: 'flights.html#koreanair',
      k: '대한항공 koreanair KE401 KE407 KE411 KE412 시드니 브리즈번 멜버른 오클랜드 직항' },
    { p: '항공편 안내', t: '젯스타 노선과 운항 요일', href: 'flights.html#jetstar',
      k: '젯스타 jetstar JQ 골드코스트 케언즈 저비용 노선' },
    { p: '항공편 안내', t: '골프백 위탁 · 수하물 규정', href: 'flights.html#baggage',
      k: '골프백 수하물 위탁 규정 무게 요금' },
    { p: '항공편 안내', t: '항공편 안내 전체 보기', href: 'flights.html',
      k: '항공 항공편 비행기 시간표 출발 도착' },

    { p: '이벤트', t: '세계 골프 대회 (PGA·LPGA 등) — 호주·뉴질랜드 골프 이벤트', href: 'events.html#golf-events',
      k: '이벤트 골프이벤트 골프대회 세계골프대회 세계대회 PGA LPGA dp월드투어 아시안투어 호주골프대회 뉴질랜드골프대회 여자호주오픈 여자호주오픈골프 우먼스오스트레일리안오픈 womens australian open wpga let 레이디스유러피언투어 로열애들레이드 해나그린 호주오픈 오스트레일리안오픈 캐피탈호주오픈 킹스턴히스 페닌슐라킹스우드 호아킨니만 뉴질랜드오픈 밀브룩 퀸스타운 아시안투어 프로암 디오픈 출전권 대니얼힐리어 BMW호주PGA챔피언십 더레이크스 골프관람 스포츠이벤트' },
    { p: '이벤트', t: '마라톤 이벤트 (준비 중) — 골드코스트 마라톤 · 시드니 마라톤', href: 'events.html#marathon-events',
      k: '이벤트 마라톤 마라톤이벤트 골드코스트마라톤 시드니마라톤 마라톤투어 참가 관람 러닝 풀코스' },
    { p: '이벤트', t: '테니스 이벤트 (준비 중) — 호주 오픈 테니스', href: 'events.html#tennis-events',
      k: '이벤트 테니스 테니스이벤트 호주오픈 호주오픈테니스 australianopen 멜버른 그랜드슬램 관람' },
    { p: '이벤트', t: '해외 스포츠 이벤트 전체 보기 — 골프·마라톤·테니스', href: 'events.html',
      k: '이벤트 스포츠이벤트 해외이벤트 해외스포츠 관람투어 이벤트코너' },

    { p: '숙소·리조트', t: '꼭 스테이 해봐야 할 곳 — 호주·뉴질랜드 호텔 & 리조트', href: 'stays.html',
      k: '숙소 리조트 숙소·리조트 꼭스테이 꼭 스테이 해봐야 할 곳 호텔 리조트 호주호텔 호주리조트 뉴질랜드호텔 뉴질랜드리조트 호주숙소 뉴질랜드숙소 호텔리조트 큐레이션 해피레인추천' },
    { p: '숙소·리조트', t: '모튼섬 탕갈루마 리조트 (Tangalooma Island Resort) — 브리즈번 모튼섬', href: 'stays.html#tangalooma',
      k: '탕갈루마 탕갈로마 탕갈루마리조트 모튼섬 모튼아일랜드 모턴섬 moretonisland moreton island tangalooma tangaloomaislandresort 브리즈번 브리즈번리조트 퀸즐랜드 호주리조트 돌고래피딩 야생돌고래 난파선 난파선스노클링 스노클링 사막사파리 샌드터보건 샌드보딩 atv 쿼드바이크 카약 고래관찰 고래투어 페리 페리시간표 홀트스트리트와프 holtstreetwharf 블루라군 케이프모튼 딥블루 비치프런트빌라 패밀리스위트' },
    { p: '숙소·리조트', t: '뉴질랜드 숙소·리조트 (준비 중)', href: 'stays.html#newzealand-stays',
      k: '숙소 리조트 숙소·리조트 뉴질랜드호텔 뉴질랜드리조트 뉴질랜드숙소 뉴질랜드 롯지 준비중' },

    { p: '갤러리', t: '해피레인 현장 스토리', href: 'gallery.html',
      k: '갤러리 사진 영상 현장 스토리 라운딩' },
    { p: '명함', t: '모바일 명함', href: 'profile.html',
      k: '명함 프로필 연락처 소개' },
    { p: '회사 소개', t: '해피레인 투어 & 골프 소개', href: 'index.html#why',
      k: '회사소개 해피레인 대표 이서우 여행사' },
    { p: '상담 절차', t: '상담 절차와 맞춤 견적', href: 'index.html#process',
      k: '상담 절차 견적 문의 진행' },
    { p: '상담 문의', t: '1:1 맞춤 견적 문의', href: 'index.html#contact',
      k: '상담 문의 전화 연락 견적 010-8882-2001' }
  ];

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\s\u00a0]+/g, '');
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function tokens(q) {
    return String(q || '').trim().toLowerCase().split(/[\s,]+/).filter(Boolean);
  }

  function search(q, limit) {
    var tk = tokens(q).map(function (t) { return t.replace(/\s+/g, ''); });
    if (!tk.length) return [];
    var out = [];
    INDEX.forEach(function (item) {
      var hay = norm(item.t + ' ' + item.k + ' ' + item.p);
      var hit = tk.every(function (t) { return hay.indexOf(t) !== -1; });
      if (hit) out.push(item);
    });
    return out.slice(0, limit || out.length);
  }

  /* ---------- 페이지 내 상품 필터 ---------- */
  function initPageSearch() {
    var box = document.querySelector('[data-page-search]');
    if (!box) return;

    var input = box.querySelector('input[type="search"]') || box.querySelector('input');
    var clearBtn = box.querySelector('[data-search-clear]');
    var countEl = box.querySelector('[data-search-count]');
    var xEl = box.querySelector('[data-search-xpage]');
    if (!input || !countEl) return;

    var groups = [].slice.call(document.querySelectorAll('[data-city-group]'));
    var items = [].slice.call(document.querySelectorAll('[data-search-item]'));
    var page = document.body.getAttribute('data-search-page') || '';
    var label = page.indexOf('newzealand') === 0 ? '코너' : '상품';

    function apply() {
      var q = input.value.trim();
      var tk = tokens(q).map(function (t) { return t.replace(/\s+/g, ''); });
      var shown = 0;

      items.forEach(function (el) {
        var hay = norm(el.getAttribute('data-search') || '');
        var hit = tk.every(function (t) { return hay.indexOf(t) !== -1; });
        el.classList.toggle('is-filtered', !hit);
        if (hit) shown += 1;
      });

      groups.forEach(function (g) {
        var kids = g.querySelectorAll('[data-search-item]');
        if (!kids.length) return;
        var visible = 0;
        for (var i = 0; i < kids.length; i += 1) {
          if (!kids[i].classList.contains('is-filtered')) visible += 1;
        }
        g.classList.toggle('is-filtered', visible === 0);
      });

      if (!tk.length) {
        countEl.innerHTML = '이 페이지 ' + label + ' <b>' + items.length + '</b>개 · 도시·골프장·상품명으로 검색해 보세요';
        if (clearBtn) clearBtn.hidden = true;
      } else {
        countEl.innerHTML = '‘' + esc(q) + '’ 검색 결과 <b>' + shown + '</b>건'
          + (shown ? ' / 전체 ' + items.length + '건' : '');
        if (clearBtn) clearBtn.hidden = false;
      }

      if (!xEl) return;
      var others = search(q, 12).filter(function (item) { return item.href.split('#')[0] !== page; }).slice(0, 4);
      if (!others.length) {
        xEl.hidden = true;
        xEl.innerHTML = '';
        return;
      }
      xEl.hidden = false;
      xEl.innerHTML = others.map(function (item) {
        return '<a href="' + item.href + '"><b>' + esc(item.p) + '</b> · ' + esc(item.t) + '</a>';
      }).join('');
    }

    input.addEventListener('input', apply);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        apply();
      }
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        apply();
        input.focus();
      });
    }
    apply();
  }

  /* ---------- 메인 통합 검색 ---------- */
  function initSiteSearch() {
    var box = document.querySelector('[data-site-search]');
    if (!box) return;

    var form = box.querySelector('form');
    var input = box.querySelector('input[type="search"]') || box.querySelector('input');
    var results = box.querySelector('[data-site-results]');
    var chips = box.querySelectorAll('[data-site-chip]');
    if (!input || !results) return;

    function render() {
      var q = input.value.trim();
      if (!q) {
        results.hidden = true;
        results.innerHTML = '';
        return;
      }
      var hits = search(q, 8);
      results.hidden = false;
      if (!hits.length) {
        results.innerHTML = '<p class="site-search-empty">‘' + esc(q) + '’에 맞는 상품을 찾지 못했습니다. '
          + '<a href="tel:010-8882-2001">전화 상담 010-8882-2001</a>로 문의하시면 바로 안내해 드립니다.</p>';
        return;
      }
      results.innerHTML = hits.map(function (item) {
        return '<a href="' + item.href + '"><em style="font-style:normal">' + esc(item.t) + '</em>'
          + '<span>' + esc(item.p) + '</span></a>';
      }).join('');
    }

    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        input.value = '';
        render();
      }
    });
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var hits = search(input.value, 1);
        if (hits.length) window.location.href = hits[0].href;
        else render();
      });
    }
    [].forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        input.value = chip.getAttribute('data-site-chip') || chip.textContent;
        render();
        input.focus();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initPageSearch();
      initSiteSearch();
    });
  } else {
    initPageSearch();
    initSiteSearch();
  }
})();
