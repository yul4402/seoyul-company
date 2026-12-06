/* =========================================================
   서율 컴퍼니 · AI 사무실
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- 날짜 ---------------- */
  var now = new Date();
  var dateText;
  try {
    dateText = now.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
  } catch (e) {
    dateText = now.getFullYear() + '년 ' + (now.getMonth() + 1) + '월 ' + now.getDate() + '일';
  }
  $$('[data-today]').forEach(function (el) { el.textContent = dateText; });

  /* ---------------- 아바타 ---------------- */
  var AV = {
    ceo: {
      tint: '#e3eefb',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#e3eefb"/>' +
        '<circle cx="48" cy="44" r="28" fill="#f3f9ff" opacity=".7"/>' +
        '<path d="M18 96c2-15 14-23 30-23s28 8 30 23z" fill="#c9dcf2"/>' +
        '<path d="M37 73l11 8 11-8 4 3.2L48 89 33 76.2z" fill="#fff" opacity=".9"/>' +
        '<rect x="44" y="57" width="8" height="13" rx="4" fill="#eec9ad"/>' +
        '<circle cx="48" cy="43" r="18.5" fill="#f7d9c0"/>' +
        '<circle cx="29.8" cy="45" r="3.2" fill="#f7d9c0"/>' +
        '<circle cx="66.2" cy="45" r="3.2" fill="#f7d9c0"/>' +
        '<path d="M29.6 42.5c.4-12 8.4-19.5 18.4-19.5s18 7.5 18.4 19.5c-1.6-5.4-5-8.2-10-9.2-2.6-.5-5-1.9-8.4-1.9s-5.8 1.4-8.4 1.9c-5 1-8.4 3.8-10 9.2z" fill="#3b342c"/>' +
        '<path d="M31 40c2.2-3.6 5.6-5.6 10-6.4l-2 5.6z" fill="#3b342c"/>' +
        '<circle cx="41" cy="45" r="2.2" fill="#3a342d"/>' +
        '<circle cx="55" cy="45" r="2.2" fill="#3a342d"/>' +
        '<path d="M37.6 40.4q3.2-1.5 6.2.2M58.4 40.4q-3.2-1.5-6.2.2" stroke="#3b342c" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M44.4 52.4q3.6 3 7.2 0" stroke="#b4786c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="35.4" cy="50.6" r="3" fill="#f0b3a3" opacity=".55"/>' +
        '<circle cx="60.6" cy="50.6" r="3" fill="#f0b3a3" opacity=".55"/>' +
        '</svg>'
    },
    pickle: {
      tint: '#e6f2dd',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#e6f2dd"/>' +
        '<ellipse cx="48" cy="87" rx="24" ry="6" fill="#d5e7c6" opacity=".85"/>' +
        '<path d="M48 13c0-5 4-8 8-8" stroke="#5f8f4a" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="61" cy="8" rx="7" ry="3.8" fill="#7fb765" transform="rotate(-22 61 8)"/>' +
        '<ellipse cx="26" cy="62" rx="5" ry="9" fill="#7fae67" transform="rotate(28 26 62)"/>' +
        '<ellipse cx="70" cy="62" rx="5" ry="9" fill="#7fae67" transform="rotate(-28 70 62)"/>' +
        '<path d="M48 15c12.5 0 20.5 8.5 20.5 20.5v26c0 13-8.5 21.5-20.5 21.5S27.5 74.5 27.5 61.5v-26C27.5 23.5 35.5 15 48 15z" fill="#93c17a" stroke="#77a65d" stroke-width="2"/>' +
        '<circle cx="37" cy="29" r="1.7" fill="#6f9c56" opacity=".65"/>' +
        '<circle cx="58" cy="26" r="1.4" fill="#6f9c56" opacity=".6"/>' +
        '<circle cx="52" cy="36" r="1.5" fill="#6f9c56" opacity=".55"/>' +
        '<circle cx="33" cy="42" r="1.3" fill="#6f9c56" opacity=".5"/>' +
        '<circle cx="63" cy="44" r="1.6" fill="#6f9c56" opacity=".5"/>' +
        '<circle cx="41" cy="46" r="2.7" fill="#3c4436"/>' +
        '<circle cx="55" cy="46" r="2.7" fill="#3c4436"/>' +
        '<circle cx="41.9" cy="45.2" r=".9" fill="#fff"/>' +
        '<circle cx="55.9" cy="45.2" r=".9" fill="#fff"/>' +
        '<path d="M43.6 53.4q4.4 4.2 8.8 0" stroke="#3c4436" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="33.4" cy="51" r="3.2" fill="#ef9f8e" opacity=".5"/>' +
        '<circle cx="62.6" cy="51" r="3.2" fill="#ef9f8e" opacity=".5"/>' +
        '</svg>'
    },
    gemini: {
      tint: '#eae7fb',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#eae7fb"/>' +
        '<path d="M72 17l2.4 5.8 5.8 2.4-5.8 2.4L72 33.4l-2.4-5.8-5.8-2.4 5.8-2.4z" fill="#8b7cf0" opacity=".9"/>' +
        '<path d="M20 96c1.4-15 12.6-23.5 28-23.5S74.6 81 76 96z" fill="#c6c0f4"/>' +
        '<path d="M40 71l8 7 8-7 3 2.5L48 86 37 73.5z" fill="#fff" opacity=".75"/>' +
        '<rect x="44" y="57" width="8" height="13" rx="4" fill="#f2d4b8"/>' +
        '<circle cx="48" cy="43" r="18" fill="#f8ddc4"/>' +
        '<path d="M30 46c-1.6-14 6.4-24 18-24s19.6 10 18 24c-1.2-4.4-3-7.4-4.6-8.8-2.2 3-7.6 4.6-13.4 4.6s-11.2-1.6-13.4-4.6c-1.6 1.4-3.4 4.4-4.6 8.8z" fill="#5a4aa0"/>' +
        '<path d="M30 44c-1 7 1 13 3.4 16.4-3.4-.6-6.4-3.8-6.4-9.4 0-3.6 1-5.6 3-7z" fill="#5a4aa0"/>' +
        '<path d="M66 44c1 7-1 13-3.4 16.4 3.4-.6 6.4-3.8 6.4-9.4 0-3.6-1-5.6-3-7z" fill="#5a4aa0"/>' +
        '<circle cx="41" cy="45" r="2.3" fill="#35322d"/>' +
        '<circle cx="55" cy="45" r="2.3" fill="#35322d"/>' +
        '<path d="M44 52.4q4 3 8 0" stroke="#c08a7c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="35" cy="50.5" r="2.8" fill="#f0b3a3" opacity=".5"/>' +
        '<circle cx="61" cy="50.5" r="2.8" fill="#f0b3a3" opacity=".5"/>' +
        '</svg>'
    },
    keyring: {
      tint: '#fdeee2',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#fdeee2"/>' +
        '<circle cx="48" cy="21" r="7.2" fill="none" stroke="#b3aa9c" stroke-width="3.2"/>' +
        '<path d="M27 59l-5-5M69 59l5-5" stroke="#e08f49" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="48" cy="56" r="25" fill="#f4aa63" stroke="#de9148" stroke-width="2"/>' +
        '<ellipse cx="48" cy="71" rx="13" ry="3.2" fill="#fff" opacity=".22"/>' +
        '<circle cx="39.5" cy="51" r="2.6" fill="#4a3a2c"/>' +
        '<circle cx="56.5" cy="51" r="2.6" fill="#4a3a2c"/>' +
        '<path d="M42.5 59.5q5.5 5.4 11 0" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="32" cy="57.5" r="3.2" fill="#dd7c52" opacity=".45"/>' +
        '<circle cx="64" cy="57.5" r="3.2" fill="#dd7c52" opacity=".45"/>' +
        '</svg>'
    },
    roblox: {
      tint: '#e8eef3',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#e8eef3"/>' +
        '<rect x="15" y="63" width="10" height="23" rx="5" fill="#5d7891"/>' +
        '<rect x="71" y="63" width="10" height="23" rx="5" fill="#5d7891"/>' +
        '<rect x="28" y="61" width="40" height="29" rx="8" fill="#5d7891"/>' +
        '<rect x="41" y="56" width="14" height="9" rx="2" fill="#f7d9bf"/>' +
        '<rect x="30" y="22" width="36" height="35" rx="9" fill="#f8dabf"/>' +
        '<path d="M30 34c0-8 6-12 18-12s18 4 18 12v1H30z" fill="#3b342d"/>' +
        '<rect x="38" y="39" width="5.5" height="6.5" rx="1.6" fill="#3b342d"/>' +
        '<rect x="52.5" y="39" width="5.5" height="6.5" rx="1.6" fill="#3b342d"/>' +
        '<path d="M41.5 50.5q6.5 4.6 13 0" stroke="#3b342d" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '</svg>'
    },
    shorts: {
      tint: '#fce7ee',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#fce7ee"/>' +
        '<path d="M19 96c1.5-15 13-23.5 29-23.5S75.5 81 77 96z" fill="#f0bfd0"/>' +
        '<rect x="44" y="57" width="8" height="13" rx="4" fill="#f2d0b6"/>' +
        '<circle cx="48" cy="43" r="18" fill="#f8dcc2"/>' +
        '<path d="M30 45c-1.6-13 6.4-23 18-23s19.6 10 18 23c-1.2-4.4-3-7.4-4.6-8.8-2.2 3-7.6 4.6-13.4 4.6s-11.2-1.6-13.4-4.6c-1.6 1.4-3.4 4.4-4.6 8.8z" fill="#3a3230"/>' +
        '<path d="M29 45a19 19 0 0 1 38 0" stroke="#46556b" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
        '<rect x="25.5" y="43.5" width="7" height="12" rx="3.5" fill="#46556b"/>' +
        '<rect x="63.5" y="43.5" width="7" height="12" rx="3.5" fill="#46556b"/>' +
        '<circle cx="41" cy="45.5" r="2.3" fill="#35322d"/>' +
        '<circle cx="55" cy="45.5" r="2.3" fill="#35322d"/>' +
        '<path d="M44 53q4 3 8 0" stroke="#c08a7c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<circle cx="72" cy="79" r="11" fill="#e2657f"/>' +
        '<path d="M69 74.6l7.4 4.4-7.4 4.4z" fill="#fff"/>' +
        '</svg>'
    },
    exam: {
      tint: '#fbf1da',
      svg: '<svg viewBox="0 0 96 96" aria-hidden="true">' +
        '<circle cx="48" cy="48" r="48" fill="#fbf1da"/>' +
        '<path d="M20 96c1.4-15 12.6-23.5 28-23.5S74.6 81 76 96z" fill="#cfe0c4"/>' +
        '<rect x="44" y="56" width="8" height="13" rx="4" fill="#f2d4b8"/>' +
        '<circle cx="48" cy="42" r="18" fill="#f8ddc4"/>' +
        '<path d="M30 44c-1.4-13 6.4-22 18-22s19.4 9 18 22c-1.2-4.4-3-7.4-4.6-8.8-2.2 3-7.6 4.6-13.4 4.6s-11.2-1.6-13.4-4.6c-1.6 1.4-3.4 4.4-4.6 8.8z" fill="#4a3d30"/>' +
        '<circle cx="41" cy="44.5" r="5" fill="none" stroke="#4a443c" stroke-width="1.7"/>' +
        '<circle cx="55" cy="44.5" r="5" fill="none" stroke="#4a443c" stroke-width="1.7"/>' +
        '<path d="M46 44.5h4" stroke="#4a443c" stroke-width="1.7"/>' +
        '<circle cx="41" cy="44.5" r="1.8" fill="#35322d"/>' +
        '<circle cx="55" cy="44.5" r="1.8" fill="#35322d"/>' +
        '<path d="M44.5 52.5q3.5 2.8 7 0" stroke="#c08a7c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
        '<path d="M24 88c8-4 16-5 24-2 8-3 16-2 24 2V76c-8-4-16-5-24-2-8-3-16-2-24 2z" fill="#fffdf7" stroke="#ddd3bf" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M48 74v12" stroke="#ddd3bf" stroke-width="1.6"/>' +
        '<path d="M29.5 80h13M29.5 84h13M54 80h13M54 84h13" stroke="#e6ddc9" stroke-width="1.5" stroke-linecap="round"/>' +
        '</svg>'
    }
  };

  function avatar(key, cls) {
    var a = AV[key] || AV.ceo;
    return '<span class="seat-ava ' + (cls || '') + '" style="--tint:' + a.tint + '">' + a.svg + '</span>';
  }

  /* ---------------- 좌석 데이터 ---------------- */
  var seats = [
    {
      id: 'ceo', room: '대표실', dept: '대표실', avatar: 'ceo',
      name: '이서율 대표', role: '최종 승인 · 주제 던지기', status: '승인 대기',
      duties: ['주제와 방향 던지기', '결과 최종 승인', '다음에 할 일 고르기'],
      activity: '오늘 21:52 · AI 사무실 웹사이트 제작 지시를 올렸어요.',
      projectOwner: '이서율'
    },
    {
      id: 'pickle', room: '팀장실', dept: '팀장실', avatar: 'pickle',
      name: '피클 팀장', role: '업무 배분 · 셋톡/노션 총괄', status: '가동 중',
      duties: ['일을 쪼개서 실행팀에 배분', '셋톡 · 노션 기록 정리', '결과 취합해서 대표님께 보고'],
      activity: '5분 전 · 상태를 확인하고 다음 작업을 고르는 중이에요.',
      projectOwner: '피클 팀장'
    },
    {
      id: 'gemini', room: '실행팀 & 파트실', dept: '실행팀', avatar: 'gemini',
      name: '제미나이', role: '기획 · 초안 작성', status: '가동 중',
      duties: ['기획안 · 초안 작성', '자료 조사와 요약', '문장 다듬기'],
      activity: '3분 전 · 초안 2건을 작성했어요. (3.6 Flash)',
      projectOwner: '제미나이'
    },
    {
      id: 'keyring', room: '실행팀 & 파트실', dept: '실행팀', avatar: 'keyring',
      name: '키링', role: '검수 · 요약', status: '가동 중',
      duties: ['초안 검수', '핵심만 요약', '빠진 부분 체크'],
      activity: '12분 전 · 검수 1건을 마쳤어요.',
      projectOwner: '키링'
    },
    {
      id: 'roblox', room: '실행팀 & 파트실', dept: '파트실', avatar: 'roblox',
      name: '🎮 로블록스 · 웹게임', role: '게임 제작 · 수익화 실험', status: '대기 중',
      duties: ['로블록스 스크립트 작성', '웹게임 제작', '게임 수익화 실험'],
      activity: '어제 · 새 게임 아이디어를 정리해 뒀어요.',
      projectOwner: '로블록스 파트'
    },
    {
      id: 'shorts', room: '실행팀 & 파트실', dept: '파트실', avatar: 'shorts',
      name: '💡 AI 수익화 · 쇼츠', role: '콘텐츠 기획 · 편집', status: '대기 중',
      duties: ['쇼츠 기획', 'AI 영상 편집', '수익화 루트 조사'],
      activity: '2일 전 · 쇼츠 소재 3개를 모았어요.',
      projectOwner: '쇼츠 파트'
    },
    {
      id: 'exam', room: '실행팀 & 파트실', dept: '파트실', avatar: 'exam',
      name: '📚 기말고사 문제 출제', role: '문제 출제 · 검토', status: '진행 중',
      duties: ['기말고사 예상문제', '서술형 대비 세트', '오답 정리'],
      activity: '오늘 19:20 · 과학 8단원 문제를 만드는 중이에요.',
      projectOwner: '기말고사 파트'
    }
  ];

  var STATUS_CLASS = {
    '가동 중': 'st-go',
    '진행 중': 'st-prog',
    '검수 중': 'st-review',
    '대기 중': 'st-wait',
    '승인 대기': 'st-appr',
    '완료': 'st-done'
  };

  var liveCount = seats.filter(function (s) { return s.status === '가동 중'; }).length;
  $$('[data-live-count]').forEach(function (el) { el.textContent = liveCount; });

  /* ---------------- 좌석 렌더 ---------------- */
  function seatMarkup(s) {
    return '<button class="seat" type="button" data-seat="' + s.id + '" data-dept="' + s.dept + '" data-status="' + s.status + '" aria-label="' + s.name + ' 상세 보기">' +
      avatar(s.avatar) +
      '<span class="seat-name">' + s.name + '</span>' +
      '<span class="seat-role">' + s.role + '</span>' +
      '<span class="seat-status ' + (STATUS_CLASS[s.status] || 'st-wait') + '"><i></i>' + s.status + '</span>' +
      '</button>';
  }

  $$('.seats[data-room]').forEach(function (box) {
    var roomName = box.getAttribute('data-room');
    box.innerHTML = seats.filter(function (s) { return s.room === roomName; }).map(seatMarkup).join('');
  });

  /* ---------------- 상세 모달 ---------------- */
  var modal = $('#seatModal');
  var modalBody = $('#seatModalBody');
  var lastFocus = null;

  function openSeat(id) {
    var s = seats.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML =
      '<div class="modal-head">' + avatar(s.avatar) +
        '<div><h3 id="seatTitle">' + s.name + '</h3><p>' + s.role + '</p></div>' +
      '</div>' +
      '<div class="chip-row" style="margin-top:16px">' +
        '<span class="chip">' + s.dept + '</span>' +
        '<span class="seat-status ' + (STATUS_CLASS[s.status] || 'st-wait') + '"><i></i>' + s.status + '</span>' +
      '</div>' +
      '<div class="modal-section"><h4>담당 업무</h4><ul class="duties">' +
        s.duties.map(function (d) { return '<li>' + d + '</li>'; }).join('') +
      '</ul></div>' +
      '<div class="modal-section"><h4>최근 활동</h4><p class="activity"><span class="dot"></span><span>' + s.activity + '</span></p></div>' +
      '<div class="modal-actions">' +
        '<button class="btn btn--ghost" type="button" data-close-modal>닫기</button>' +
        '<button class="btn btn--accent" type="button" data-to-board>프로젝트 보드 열기</button>' +
      '</div>';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#modalClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (modal) {
    $('#modalClose').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.hasAttribute('data-close-modal')) closeModal();
      if (e.target.hasAttribute('data-to-board')) { closeModal(); go('board'); }
    });
  }

  /* ---------------- 필터 · 줌 · 전체 화면 ---------------- */
  var deptFilter = $('#deptFilter');
  var statusFilter = $('#statusFilter');
  var zoomValue = $('#zoomValue');
  var floor = $('#floor');
  var floorCard = $('#floorCard');
  var floorEmpty = $('#floorEmpty');
  var zoom = 100;

  function applyFilters() {
    var dept = deptFilter.value;
    var status = statusFilter.value;
    var any = false;
    var shown = 0;

    $$('.seat', floor).forEach(function (seat) {
      var ok = (dept === 'all' || seat.getAttribute('data-dept') === dept) &&
               (status === 'all' || seat.getAttribute('data-status') === status);
      seat.hidden = !ok;
      if (ok) { any = true; shown++; }
    });

    $$('.room', floor).forEach(function (room) {
      var visible = room.querySelectorAll('.seat:not([hidden])').length;
      room.hidden = visible === 0;
    });

    var filtered = dept !== 'all' || status !== 'all';
    floor.classList.toggle('is-filtered', filtered);
    var teamName = floor.querySelector('.room--team .room-name');
    if (teamName) {
      teamName.textContent = (dept === '실행팀' || dept === '파트실') ? dept : '실행팀 & 파트실';
    }
    var meta = document.getElementById('floorMeta');
    if (meta) {
      meta.textContent = filtered
        ? '필터 적용 · ' + shown + '자리'
        : '3개 구역 · 7자리 · 보고 대기 1건';
    }

    floorEmpty.hidden = any;
  }

  function setZoom(v) {
    zoom = Math.min(160, Math.max(60, v));
    floor.style.zoom = zoom / 100;
    zoomValue.textContent = zoom + '%';
  }

  if (deptFilter) deptFilter.addEventListener('change', applyFilters);
  if (statusFilter) statusFilter.addEventListener('change', applyFilters);
  $('#zoomIn').addEventListener('click', function () { setZoom(zoom + 10); });
  $('#zoomOut').addEventListener('click', function () { setZoom(zoom - 10); });
  $('#resetZoom').addEventListener('click', function () { setZoom(100); });

  var fullBtn = $('#fullBtn');
  fullBtn.addEventListener('click', function () {
    if (document.fullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen();
    } else if (floorCard.requestFullscreen) {
      floorCard.requestFullscreen().catch(function () {});
    } else if (floorCard.webkitRequestFullscreen) {
      floorCard.webkitRequestFullscreen();
    }
  });
  document.addEventListener('fullscreenchange', function () {
    fullBtn.textContent = document.fullscreenElement ? '전체 화면 나가기' : '전체 화면';
  });

  /* ---------------- 사이드바 ---------------- */
  var sidebar = $('#sidebar');
  var overlay = $('#overlay');
  var menuBtn = $('#menuBtn');
  var collapseBtn = $('#collapseBtn');
  var MOBILE = window.matchMedia('(max-width: 900px)');

  function closeMobileMenu() {
    sidebar.classList.remove('is-open');
    overlay.hidden = true;
    document.body.style.overflow = '';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = !sidebar.classList.contains('is-open');
      sidebar.classList.toggle('is-open', open);
      overlay.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }
  if (overlay) overlay.addEventListener('click', closeMobileMenu);

  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      sidebar.classList.toggle('is-collapsed');
      var collapsed = sidebar.classList.contains('is-collapsed');
      collapseBtn.setAttribute('aria-label', collapsed ? '사이드바 펼치기' : '사이드바 접기');
      collapseBtn.title = collapsed ? '사이드바 펼치기' : '사이드바 접기';
    });
  }

  /* ---------------- 프로젝트 보드 ---------------- */
  var BOARD_KEY = 'seoyul-company.projects.v1';
  var STATUSES = ['대기 중', '진행 중', '검수 중', '완료'];

  var seed = [
    { id: 'p1', name: '서율 컴퍼니 AI 사무실 웹사이트', owner: '피클 팀장', status: '완료' },
    { id: 'p2', name: '기말고사 예상문제 · 서술형 대비', owner: '제미나이 · 키링', status: '진행 중' },
    { id: 'p3', name: '로블록스 미니게임 제작', owner: '로블록스 파트', status: '대기 중' }
  ];

  function loadProjects() {
    try {
      var raw = localStorage.getItem(BOARD_KEY);
      if (!raw) return seed.slice();
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return seed.slice();
      return parsed.filter(function (p) { return p && typeof p.name === 'string'; }).map(function (p) {
        return {
          id: p.id || 'p' + Math.random().toString(36).slice(2, 8),
          name: p.name,
          owner: p.owner || '',
          status: STATUSES.indexOf(p.status) >= 0 ? p.status : '대기 중'
        };
      });
    } catch (e) { return seed.slice(); }
  }

  var projects = loadProjects();

  function saveProjects() {
    try { localStorage.setItem(BOARD_KEY, JSON.stringify(projects)); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var board = $('#board');

  function renderBoard() {
    if (!board) return;
    board.innerHTML = STATUSES.map(function (st) {
      var cards = projects.filter(function (p) { return p.status === st; });
      return '<section class="col" data-col="' + st + '">' +
        '<div class="col-head">' +
          '<span class="col-title"><span class="dot" style="background:' + ({
            '대기 중': '#c2b9a6', '진행 중': '#7f9ec4', '검수 중': '#a48ccb', '완료': '#8cb096'
          })[st] + '"></span>' + st + '</span>' +
          '<span class="col-count">' + cards.length + '</span>' +
        '</div>' +
        '<div class="col-cards">' +
          (cards.length ? cards.map(function (p) {
            return '<article class="pcard" data-id="' + p.id + '">' +
              '<div class="pcard-top"><h4>' + esc(p.name) + '</h4>' +
                '<button class="del" type="button" data-del="' + p.id + '" aria-label="' + esc(p.name) + ' 삭제" title="삭제">×</button>' +
              '</div>' +
              (p.owner ? '<p class="owner">' + esc(p.owner) + '</p>' : '<p class="owner">담당 미정</p>') +
              '<button class="status-btn pill ' + (STATUS_CLASS[p.status] || 'st-wait') + '" type="button" data-cycle="' + p.id + '" title="다음 단계로">' + p.status + '</button>' +
            '</article>';
          }).join('') : '<p class="col-empty">여기 있는 프로젝트는 없어요</p>') +
        '</div>' +
      '</section>';
    }).join('');
  }

  if (board) {
    board.addEventListener('click', function (e) {
      var delBtn = e.target.closest('[data-del]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-del');
        var target = projects.filter(function (p) { return p.id === id; })[0];
        if (target && window.confirm('"' + target.name + '" 프로젝트를 삭제할까요?')) {
          projects = projects.filter(function (p) { return p.id !== id; });
          saveProjects();
          renderBoard();
        }
        return;
      }
      var cycle = e.target.closest('[data-cycle]');
      if (cycle) {
        var cid = cycle.getAttribute('data-cycle');
        projects = projects.map(function (p) {
          if (p.id !== cid) return p;
          var next = STATUSES[(STATUSES.indexOf(p.status) + 1) % STATUSES.length];
          return { id: p.id, name: p.name, owner: p.owner, status: next };
        });
        saveProjects();
        renderBoard();
      }
    });
  }

  var addForm = $('#addForm');
  if (addForm) {
    addForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#newName').value.trim();
      var owner = $('#newOwner').value.trim();
      var status = $('#newStatus').value;
      if (!name) return;
      projects.push({
        id: 'p' + Date.now().toString(36),
        name: name,
        owner: owner,
        status: STATUSES.indexOf(status) >= 0 ? status : '대기 중'
      });
      saveProjects();
      renderBoard();
      addForm.reset();
      $('#newName').focus();
    });
  }

  /* ---------------- 상세 뷰 ---------------- */
  var detailBody = $('#detailBody');
  var ROUTE_SEAT = { ceo: 'ceo', manager: 'pickle', planning: 'gemini', review: 'keyring' };

  function renderDetail(route) {
    var s = seats.filter(function (x) { return x.id === ROUTE_SEAT[route]; })[0];
    if (!s || !detailBody) return;
    var related = s.id === 'ceo' ? projects.slice() : projects.filter(function (p) {
      return s.projectOwner && (p.owner || '').indexOf(s.projectOwner) >= 0;
    });
    detailBody.innerHTML =
      '<div class="detail-hero">' + avatar(s.avatar) +
        '<div>' +
          '<h1>' + s.name + '</h1>' +
          '<p class="detail-role">' + s.role + '</p>' +
          '<div class="chip-row">' +
            '<span class="chip">' + s.dept + '</span>' +
            '<span class="seat-status ' + (STATUS_CLASS[s.status] || 'st-wait') + '" style="margin:0;padding:4px 11px;font-size:11px"><i></i>' + s.status + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="detail-grid">' +
        '<div class="detail-card"><h3>담당 업무</h3><ul class="duties">' +
          s.duties.map(function (d) { return '<li>' + d + '</li>'; }).join('') +
        '</ul></div>' +
        '<div class="detail-card"><h3>최근 활동</h3>' +
          '<p class="activity"><span class="dot"></span><span>' + s.activity + '</span></p>' +
          '<p class="muted-small">상태는 프로젝트 보드에서 바뀐 내용을 함께 봅니다.</p>' +
        '</div>' +
        '<div class="detail-card"><h3>맡은 프로젝트</h3>' +
          (related.length
            ? '<ul class="duties">' + related.map(function (p) {
                return '<li>' + esc(p.name) + ' <span class="pill ' + (STATUS_CLASS[p.status] || 'st-wait') + '" style="margin-left:6px">' + p.status + '</span></li>';
              }).join('') + '</ul>'
            : '<p class="muted-small" style="margin:0">아직 배정된 프로젝트가 없어요. 보드에서 담당을 적어 추가해 보세요.</p>') +
        '</div>' +
      '</div>' +
      '<div class="detail-actions">' +
        '<button class="btn btn--accent" type="button" data-to-board>프로젝트 보드 열기</button>' +
        '<button class="btn btn--ghost" type="button" data-route="home">평면 사무실로</button>' +
      '</div>';
  }

  /* ---------------- 라우팅 ---------------- */
  var VIEWS = {
    home: 'view-home', ceo: 'view-detail', manager: 'view-detail',
    planning: 'view-detail', review: 'view-detail', board: 'view-board', org: 'view-org'
  };

  function currentRoute() {
    var hash = (location.hash || '').replace(/^#\/?/, '');
    return VIEWS[hash] ? hash : 'home';
  }

  function go(route) {
    if (!VIEWS[route]) route = 'home';
    $$('.view').forEach(function (v) { v.classList.toggle('is-active', v.id === VIEWS[route]); });
    $$('.nav-item[data-route]').forEach(function (n) {
      n.classList.toggle('is-active', n.getAttribute('data-route') === route);
    });
    if (route !== 'home' && ROUTE_SEAT[route]) renderDetail(route);
    if (route === 'board') renderBoard();
    if (MOBILE.matches) closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (route !== currentRoute()) {
      history.replaceState(null, '', '#/' + route);
    }
  }

  document.addEventListener('click', function (e) {
    var routeEl = e.target.closest('[data-route]');
    if (routeEl) {
      e.preventDefault();
      var route = routeEl.getAttribute('data-route');
      go(route);
      if (location.hash !== '#/' + route) history.pushState(null, '', '#/' + route);
      return;
    }
    var seatEl = e.target.closest('[data-seat]');
    if (seatEl) {
      openSeat(seatEl.getAttribute('data-seat'));
      return;
    }
    var orgEl = e.target.closest('[data-goto-seat]');
    if (orgEl) {
      openSeat(orgEl.getAttribute('data-goto-seat'));
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) closeModal();
      if (MOBILE.matches) closeMobileMenu();
    }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute('data-goto-seat')) {
      e.preventDefault();
      openSeat(document.activeElement.getAttribute('data-goto-seat'));
    }
  });

  window.addEventListener('popstate', function () { go(currentRoute()); });
  window.addEventListener('hashchange', function () { go(currentRoute()); });

  /* 조직도 아바타 */
  $$('[data-ava]').forEach(function (el) {
    var a = AV[el.getAttribute('data-ava')];
    if (a) el.innerHTML = a.svg;
  });

  /* 시작 */
  renderBoard();
  applyFilters();
  setZoom(100);
  go(currentRoute());
})();
