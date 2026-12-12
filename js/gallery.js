/* 해피레인 투어 & 골프 — Gallery
   Supabase Storage + REST (no external libraries) */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://jprulerfuzpbedxiztvh.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_dway2R3uGg1Hq6cBygToTA_7vzI4G2N';
  var BUCKET = 'gallery-media';
  var SESSION_KEY = 'hr_gallery_session_v1';
  var MAX_BYTES = 50 * 1024 * 1024;

  var state = {
    items: [],
    filter: '전체',
    session: null,
    lightboxList: [],
    lightboxIndex: 0,
    uploading: false,
    visible: []
  };

  function $(id) { return document.getElementById(id); }

  /* ---------------- session ---------------- */

  function loadSession() {
    try {
      var raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || !s.access_token) return null;
      return s;
    } catch (e) {
      return null;
    }
  }

  function saveSession(s) {
    try { window.localStorage.setItem(SESSION_KEY, JSON.stringify(s)); } catch (e) { /* private mode */ }
  }

  function clearSession() {
    try { window.localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
    state.session = null;
  }

  function jwtEmail(token) {
    try {
      var payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      var json = decodeURIComponent(window.atob(payload).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(json).email || '';
    } catch (e) {
      return '';
    }
  }

  function sessionFromTokens(data) {
    var expiresIn = parseInt(data.expires_in, 10) || 3600;
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token || '',
      expires_at: Date.now() + Math.max(expiresIn - 60, 60) * 1000,
      email: (data.user && data.user.email) || jwtEmail(data.access_token)
    };
  }

  /* Magic-link and recovery links come back with tokens in the URL fragment. */
  function captureUrlSession() {
    if (!window.location.hash || window.location.hash.indexOf('access_token=') === -1) return;
    var params = new URLSearchParams(window.location.hash.slice(1));
    var token = params.get('access_token');
    if (!token) return;
    var s = sessionFromTokens({
      access_token: token,
      refresh_token: params.get('refresh_token') || '',
      expires_in: params.get('expires_in')
    });
    saveSession(s);
    state.session = s;
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) { /* ignore */ }
  }

  function ensureSession() {
    var s = state.session || loadSession();
    if (!s) return Promise.resolve(null);
    if (s.expires_at && s.expires_at > Date.now() + 30000) {
      state.session = s;
      return Promise.resolve(s);
    }
    if (!s.refresh_token) {
      clearSession();
      return Promise.resolve(null);
    }
    return fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function (res) {
      if (!res.ok) throw new Error('refresh failed');
      return res.json();
    }).then(function (data) {
      var next = sessionFromTokens(data);
      saveSession(next);
      state.session = next;
      return next;
    }).catch(function () {
      clearSession();
      return null;
    });
  }

  /* ---------------- helpers ---------------- */

  function setStatus(id, message, tone) {
    var box = $(id);
    if (!box) return;
    if (!message) {
      box.className = 'admin-status';
      box.textContent = '';
      return;
    }
    box.className = 'admin-status is-shown';
    box.setAttribute('data-tone', tone || 'info');
    box.textContent = message;
  }

  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var mm = ('0' + (d.getMonth() + 1)).slice(-2);
    var dd = ('0' + d.getDate()).slice(-2);
    return d.getFullYear() + '.' + mm + '.' + dd;
  }

  function publicUrl(path) {
    return SUPABASE_URL + '/storage/v1/object/public/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/');
  }

  function safeName(name) {
    var base = String(name || 'file').replace(/\.[^.]*$/, '');
    var ext = (String(name || '').match(/\.[^.]+$/) || [''])[0].toLowerCase().replace(/[^.a-z0-9]/g, '');
    var clean = base.toLowerCase().replace(/[^a-z0-9가-힣_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'file';
    return clean + ext;
  }

  function isVideo(item) {
    return item.media_type === 'video' || /\.(mp4|webm|mov|m4v)(\?|$)/i.test(item.media_url || '');
  }

  /* ---------------- 정렬 ----------------
     '호주' 탭에서는 골프장 사진을 먼저 보여 줍니다.
     0순위: 호주 골프장 사진 · 1순위: 호주 골프 라운딩 영상 · 2순위: 그 밖의 항목(최신순) */

  var GOLF_TITLE = /(골프|GOLF|코스|홀|링크스|라운딩|PINES|FAIRWAY)/i;
  var NON_COURSE_TITLE = /(볼거리|즐길거리|리조트|호텔|숙소)/;

  function isGolfCourseImage(item) {
    if (item.category !== '호주' || isVideo(item)) return false;
    var title = String(item.title || '');
    if (NON_COURSE_TITLE.test(title)) return false;
    return GOLF_TITLE.test(title);
  }

  function isGolfRoundVideo(item) {
    if (item.category !== '호주' || !isVideo(item)) return false;
    var title = String(item.title || '');
    if (NON_COURSE_TITLE.test(title)) return false;
    return GOLF_TITLE.test(title);
  }

  function auSortRank(item) {
    if (item.category !== '호주') return 2;
    if (isGolfCourseImage(item)) return 0;
    if (isGolfRoundVideo(item)) return 1;
    return 2;
  }

  /* 같은 순위 안에서는 최신순(created_at 내림차순)을 유지합니다.
     '전체' 탭은 카테고리가 섞여 있으므로 기존처럼 최신순 그대로 둡니다. */
  function sortForFilter(items, filter) {
    if (filter !== '호주') return items;
    return items.slice().sort(function (a, b) {
      var diff = auSortRank(a) - auSortRank(b);
      if (diff) return diff;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }

  function svgIcon(kind) {
    if (kind === 'video') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/></svg>';
  }

  /* ---------------- visitor gallery ---------------- */

  function loadItems() {
    var grid = $('galleryGrid');
    if (grid && !grid.querySelector('.gallery-card')) grid.setAttribute('aria-busy', 'true');
    return fetch(SUPABASE_URL + '/rest/v1/gallery_items?select=*&order=created_at.desc', {
      headers: { 'apikey': SUPABASE_KEY }
    }).then(function (res) {
      if (!res.ok) throw new Error('load failed');
      return res.json();
    }).then(function (rows) {
      state.items = Array.isArray(rows) ? rows : [];
      render();
      renderManage();
      if (filterFromHash()) scrollToVideoCorner(true);
    }).catch(function () {
      state.items = [];
      renderLoadError();
    });
  }

  function renderLoadError() {
    var grid = $('galleryGrid');
    if (!grid) return;
    var videoCorner = $('videoCorner');
    if (videoCorner) videoCorner.hidden = true;
    var photoCorner = $('photoCorner');
    if (photoCorner) photoCorner.hidden = false;
    grid.setAttribute('aria-busy', 'false');
    grid.textContent = '';
    var box = document.createElement('div');
    box.className = 'gallery-empty';
    var b = document.createElement('b');
    b.textContent = '갤러리를 불러오지 못했습니다';
    var p = document.createElement('p');
    p.textContent = '잠시 후 새로고침해 주세요. 계속되면 010-8882-2001로 알려 주세요.';
    box.appendChild(b);
    box.appendChild(p);
    grid.appendChild(box);
    var count = $('galleryCount');
    if (count) count.textContent = '';
  }

  function buildEmpty(title, text) {
    var empty = document.createElement('div');
    empty.className = 'gallery-empty';
    var b = document.createElement('b');
    b.textContent = title;
    var p = document.createElement('p');
    p.textContent = text;
    empty.appendChild(b);
    empty.appendChild(p);
    return empty;
  }

  /* 카드 한 장을 만듭니다. 사진 코너와 동영상 코너가 같은 모양을 씁니다. */
  function buildCard(item) {
    var video = isVideo(item);
    var card = document.createElement('figure');
    card.className = 'gallery-card' + (video ? ' is-video' : '');
    card.setAttribute('data-id', item.id);

    var media;
    if (video) {
      media = document.createElement('div');
      media.className = 'gallery-card-media';
      var vid = document.createElement('video');
      vid.src = item.media_url;
      vid.controls = true;
      vid.playsInline = true;
      vid.preload = 'metadata';
      vid.setAttribute('playsinline', '');
      media.appendChild(vid);
    } else {
      media = document.createElement('button');
      media.type = 'button';
      media.className = 'gallery-card-media';
      media.setAttribute('aria-label', (item.title || '사진') + ' 크게 보기');
      var img = document.createElement('img');
      img.src = item.media_url;
      img.alt = item.title || '해피레인 투어 & 골프 라운딩 사진';
      img.loading = 'lazy';
      img.width = 1200;
      img.height = 900;
      media.appendChild(img);
      media.addEventListener('click', function () { openLightbox(item.id); });
    }

    var badge = document.createElement('span');
    badge.className = 'card-type';
    badge.innerHTML = svgIcon(video ? 'video' : 'image') + (video ? '영상' : '사진');
    media.appendChild(badge);

    if (state.session) {
      card.appendChild(buildDeleteButton(item, '카드'));
    }

    var body = document.createElement('figcaption');
    body.className = 'gallery-card-body';
    var h3 = document.createElement('h3');
    h3.textContent = item.title || '제목 없음';
    var meta = document.createElement('div');
    meta.className = 'gallery-card-meta';
    var cat = document.createElement('span');
    cat.textContent = item.category || '';
    var dot = document.createElement('span');
    dot.className = 'dot';
    dot.setAttribute('aria-hidden', 'true');
    var date = document.createElement('span');
    date.textContent = formatDate(item.created_at);
    meta.appendChild(cat);
    meta.appendChild(dot);
    meta.appendChild(date);
    body.appendChild(h3);
    body.appendChild(meta);

    card.appendChild(media);
    card.appendChild(body);
      return card;
  }

  function render() {
    var grid = $('galleryGrid');
    var videoGrid = $('videoGrid');
    var photoCorner = $('photoCorner');
    var videoCorner = $('videoCorner');
    var count = $('galleryCount');
    if (!grid || !videoGrid || !photoCorner || !videoCorner) return;

    grid.setAttribute('aria-busy', 'false');
    videoGrid.setAttribute('aria-busy', 'false');
    grid.textContent = '';
    videoGrid.textContent = '';

    var base;
    if (state.filter === '동영상') {
      /* '동영상' 필터는 카테고리를 가리지 않고 영상만 모읍니다. */
      base = state.items.slice();
    } else {
      base = state.items.filter(function (item) {
        return state.filter === '전체' || item.category === state.filter;
      });
    }
    /* '호주' 탭 정렬은 사진·동영상 각 코너 안에서 그대로 유지됩니다. */
    base = sortForFilter(base, state.filter);

    var photos = base.filter(function (item) { return !isVideo(item); });
    var videos = base.filter(isVideo);

    state.visible = base;
    state.photoVisible = photos;
    state.videoVisible = videos;
    state.lightboxList = photos.slice();
    state.lightboxIndex = 0;

    var viewingVideosOnly = state.filter === '동영상';

    /* 현장 사진 코너 — '동영상' 필터에서는 숨기고,
       사진이 없이 영상만 있는 경우에도 빈 칸을 남기지 않습니다. */
    var showPhotoCorner = !viewingVideosOnly && (photos.length > 0 || videos.length === 0);
    photoCorner.hidden = !showPhotoCorner;
    if (showPhotoCorner) {
      if (photos.length) {
        photos.forEach(function (item) { grid.appendChild(buildCard(item)); });
      } else {
        grid.appendChild(buildEmpty(
          state.items.length ? '이 카테고리에는 아직 사진이나 영상이 없습니다' : '아직 올라온 사진이나 영상이 없습니다',
          state.items.length ? '다른 카테고리를 선택해 보세요.' : '대표님이 사진과 동영상을 올리면 이 화면에 바로 표시됩니다.'
        ));
      }
    }

    /* 현장 동영상 코너 — 영상이 있을 때만 보이고, '동영상' 필터에서는 늘 보입니다. */
    var showVideoCorner = videos.length > 0 || viewingVideosOnly;
    videoCorner.hidden = !showVideoCorner;
    var badge = $('videoCountBadge');
    if (badge) badge.textContent = '영상 ' + videos.length + '개';
    if (showVideoCorner) {
      if (videos.length) {
        videos.forEach(function (item) { videoGrid.appendChild(buildCard(item)); });
      } else {
        videoGrid.appendChild(buildEmpty('아직 올라온 동영상이 없습니다', '대표님이 동영상을 올리면 이 코너에 모아 보여 드립니다.'));
      }
    }

    if (count) {
      var parts = [];
      if (showPhotoCorner && photos.length) parts.push('사진 ' + photos.length + '장');
      if (videos.length) parts.push('영상 ' + videos.length + '개');
      count.textContent = parts.length ? parts.join(' · ') : '사진 0장 · 영상 0개';
    }
  }

  function buildDeleteButton(item, where) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card-delete';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>삭제</span>';
    btn.setAttribute('aria-label', (item.title || '항목') + ' 삭제');
    var armed = false;
    var timer = null;
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (!armed) {
        armed = true;
        btn.querySelector('span').textContent = '정말 삭제?';
        timer = window.setTimeout(function () {
          armed = false;
          btn.querySelector('span').textContent = '삭제';
        }, 4000);
        return;
      }
      window.clearTimeout(timer);
      btn.disabled = true;
      deleteItem(item).then(function () {
        loadItems();
      }).catch(function (err) {
        btn.disabled = false;
        armed = false;
        btn.querySelector('span').textContent = '삭제';
        setStatus('uploadStatus', err.message, 'error');
      });
    });
    return btn;
  }

  function deleteItem(item) {
    return ensureSession().then(function (s) {
      if (!s) throw new Error('로그인이 만료되었습니다. 다시 로그인해 주세요.');
      var headers = {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + s.access_token
      };
      return fetch(SUPABASE_URL + '/rest/v1/gallery_items?id=eq.' + encodeURIComponent(item.id), {
        method: 'DELETE',
        headers: headers
      }).then(function (res) {
        if (!res.ok && res.status !== 204) throw new Error('삭제 권한이 없거나 이미 삭제된 항목입니다.');
        if (!item.storage_path) return null;
        return fetch(SUPABASE_URL + '/storage/v1/object/' + BUCKET, {
          method: 'DELETE',
          headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
          body: JSON.stringify({ prefixes: [item.storage_path] })
        }).catch(function () { return null; });
      });
    });
  }

  /* ---------------- lightbox ---------------- */

  function openLightbox(id) {
    if (!state.lightboxList.length) {
      var pool = state.visible.length ? state.visible : state.items;
      state.lightboxList = pool.filter(function (i) { return !isVideo(i); });
    }
    var index = state.lightboxList.findIndex(function (i) { return i.id === id; });
    if (index < 0) return;
    state.lightboxIndex = index;
    paintLightbox();
    var box = $('lightbox');
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-overlay');
    $('lightboxClose').focus();
  }

  function paintLightbox() {
    var item = state.lightboxList[state.lightboxIndex];
    if (!item) return;
    var img = $('lightboxImg');
    img.src = item.media_url;
    img.alt = item.title || '해피레인 투어 & 골프 라운딩 사진';
    $('lightboxTitle').textContent = item.title || '';
    $('lightboxCategory').textContent = (item.category || '') + (item.created_at ? ' · ' + formatDate(item.created_at) : '');
    var single = state.lightboxList.length < 2;
    $('lightboxPrev').disabled = single;
    $('lightboxNext').disabled = single;
  }

  function stepLightbox(delta) {
    if (state.lightboxList.length < 2) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxList.length) % state.lightboxList.length;
    paintLightbox();
  }

  function closeLightbox() {
    var box = $('lightbox');
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-overlay');
    $('lightboxImg').removeAttribute('src');
  }

  /* ---------------- admin modal ---------------- */

  function openAdmin() {
    var modal = $('adminModal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-overlay');
    refreshAdminUi();
    var focusTarget = state.session ? $('uploadFiles') : $('adminPassword');
    if (focusTarget) focusTarget.focus();
  }

  function closeAdmin() {
    var modal = $('adminModal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-overlay');
    $('adminOpen').focus();
  }

  function refreshAdminUi() {
    var signedIn = !!state.session;
    $('adminLogin').hidden = signedIn;
    $('adminPanel').hidden = !signedIn;
    if (signedIn) {
      $('adminWho').textContent = state.session.email || 'tourdate@nate.com';
    }
    renderManage();
    render();
  }

  function renderManage() {
    var list = $('manageList');
    if (!list) return;
    list.textContent = '';
    if (!state.session) return;
    if (!state.items.length) {
      var li = document.createElement('li');
      li.textContent = '아직 올린 항목이 없습니다.';
      list.appendChild(li);
      return;
    }
    state.items.forEach(function (item) {
      var li = document.createElement('li');
      var video = isVideo(item);
      if (video) {
        var thumb = document.createElement('span');
        thumb.className = 'thumb';
        thumb.textContent = '영상';
        li.appendChild(thumb);
      } else {
        var img = document.createElement('img');
        img.src = item.media_url;
        img.alt = '';
        img.loading = 'lazy';
        li.appendChild(img);
      }
      var title = document.createElement('span');
      title.className = 'm-title';
      title.textContent = (item.title || '제목 없음') + ' · ' + (item.category || '');
      li.appendChild(title);
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'm-del';
      del.textContent = '삭제';
      del.addEventListener('click', function () {
        if (del.getAttribute('data-armed') === '1') {
          del.disabled = true;
          del.textContent = '삭제 중…';
          deleteItem(item).then(function () {
            setStatus('uploadStatus', '삭제했습니다.', 'ok');
            loadItems();
          }).catch(function (err) {
            del.disabled = false;
            del.textContent = '삭제';
            del.removeAttribute('data-armed');
            setStatus('uploadStatus', err.message, 'error');
          });
          return;
        }
        del.setAttribute('data-armed', '1');
        del.textContent = '정말 삭제?';
        window.setTimeout(function () {
          if (del.getAttribute('data-armed') === '1') {
            del.removeAttribute('data-armed');
            del.textContent = '삭제';
          }
        }, 4000);
      });
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  /* ---------------- auth actions ---------------- */

  function friendlyAuthError(data) {
    var code = (data && (data.error_code || data.code)) || '';
    var msg = (data && (data.msg || data.message || data.error_description || data.error)) || '';
    if (code === 'invalid_credentials' || /invalid.*(grant|credential)/i.test(msg)) {
      return '이메일 또는 비밀번호가 맞지 않습니다.';
    }
    if (code === 'email_not_confirmed') {
      return '이메일 인증이 필요합니다. Supabase 대시보드에서 확인해 주세요.';
    }
    if (/rate limit|too many/i.test(msg)) {
      return '요청이 너무 많습니다. 잠시 뒤 다시 시도해 주세요.';
    }
    return msg || '로그인하지 못했습니다.';
  }

  function login(email, password) {
    return fetch(SUPABASE_URL + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) throw new Error(friendlyAuthError(data));
        return data;
      });
    }).then(function (data) {
      var s = sessionFromTokens(data);
      saveSession(s);
      state.session = s;
      refreshAdminUi();
      setStatus('loginStatus', '', '');
      setStatus('uploadStatus', '로그인되었습니다. 사진과 영상을 올려 주세요.', 'ok');
    });
  }

  function sendMagicLink(email) {
    var redirect = window.location.origin + window.location.pathname;
    var url = SUPABASE_URL + '/auth/v1/otp?redirect_to=' + encodeURIComponent(redirect);
    return fetch(url, {
      method: 'POST',
      headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, create_user: false })
    }).then(function (res) {
      if (res.ok) return true;
      return res.json().catch(function () { return {}; }).then(function (data) {
        throw new Error(friendlyAuthError(data));
      });
    });
  }

  function logout() {
    var s = state.session;
    clearSession();
    refreshAdminUi();
    setStatus('uploadStatus', '', '');
    setStatus('loginStatus', '로그아웃했습니다. 사진을 올리려면 다시 로그인해 주세요.', 'info');
    if (s && s.access_token) {
      fetch(SUPABASE_URL + '/auth/v1/logout', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + s.access_token }
      }).catch(function () { /* ignore */ });
    }
  }

  /* ---------------- upload ---------------- */

  function uploadToStorage(path, file, token, onProgress) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', SUPABASE_URL + '/storage/v1/object/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/'));
      xhr.setRequestHeader('apikey', SUPABASE_KEY);
      xhr.setRequestHeader('Authorization', 'Bearer ' + token);
      xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      xhr.setRequestHeader('x-upsert', 'false');
      xhr.upload.addEventListener('progress', function (ev) {
        if (ev.lengthComputable && onProgress) onProgress(ev.loaded / ev.total);
      });
      xhr.addEventListener('load', function () {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(xhr.responseText);
          return;
        }
        var msg = '업로드하지 못했습니다.';
        try {
          var data = JSON.parse(xhr.responseText);
          if (data && data.message) {
            if (/exceeded the maximum allowed size/i.test(data.message)) msg = '파일이 50MB를 넘었습니다.';
            else if (/mime type/i.test(data.message)) msg = '지원하지 않는 파일 형식입니다 (사진·동영상만 가능).';
            else if (/row-level security|Unauthorized/i.test(data.message)) msg = '업로드 권한이 없습니다. 다시 로그인해 주세요.';
            else msg = data.message;
          }
        } catch (e) { /* keep default */ }
        reject(new Error(msg));
      });
      xhr.addEventListener('error', function () {
        reject(new Error('네트워크 오류로 업로드하지 못했습니다.'));
      });
      xhr.send(file);
    });
  }

  function insertRow(row, token) {
    return fetch(SUPABASE_URL + '/rest/v1/gallery_items', {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(row)
    }).then(function (res) {
      if (res.ok) return res.json();
      return res.json().catch(function () { return {}; }).then(function (data) {
        throw new Error(data.message || '목록에 저장하지 못했습니다.');
      });
    });
  }

  function setProgress(percent, label) {
    var box = $('progress');
    box.classList.add('is-shown');
    $('progressFill').style.width = Math.max(0, Math.min(100, percent)) + '%';
    $('progressPct').textContent = Math.round(percent) + '%';
    $('progressLabel').textContent = label || '';
  }

  function hideProgress() {
    $('progress').classList.remove('is-shown');
    $('progressFill').style.width = '0%';
  }

  function handleUpload(ev) {
    ev.preventDefault();
    if (state.uploading) return;
    var input = $('uploadFiles');
    var files = Array.prototype.slice.call(input.files || []);
    if (!files.length) {
      setStatus('uploadStatus', '올릴 사진이나 동영상을 먼저 선택해 주세요.', 'error');
      return;
    }
    var title = $('uploadTitle').value.trim();
    var category = $('uploadCategory').value;
    var queue = $('uploadQueue');
    queue.textContent = '';
    setStatus('uploadStatus', '', '');

    var entries = files.map(function (file) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.textContent = file.name;
      var status = document.createElement('span');
      status.textContent = '대기';
      li.appendChild(name);
      li.appendChild(status);
      queue.appendChild(li);
      return { file: file, li: li, status: status, state: 'pending' };
    });

    var done = 0;
    var failed = [];
    var token;
    state.uploading = true;
    $('uploadBtn').disabled = true;
    setProgress(0, '준비 중…');

    ensureSession().then(function (s) {
      if (!s) {
        throw new Error('로그인이 만료되었습니다. 다시 로그인해 주세요.');
      }
      token = s.access_token;
      var chain = Promise.resolve();
      entries.forEach(function (entry, index) {
        chain = chain.then(function () {
          var file = entry.file;
          if (!/^(image|video)\//.test(file.type || '')) {
            entry.li.setAttribute('data-state', 'error');
            entry.status.textContent = '지원하지 않는 형식';
            failed.push({ name: file.name, reason: '사진·동영상만 올릴 수 있습니다.' });
            return null;
          }
          if (file.size > MAX_BYTES) {
            entry.li.setAttribute('data-state', 'error');
            entry.status.textContent = '50MB 초과';
            failed.push({ name: file.name, reason: '파일이 50MB를 넘습니다.' });
            return null;
          }
          var path = new Date().toISOString().slice(0, 10) + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '-' + safeName(file.name);
          entry.status.textContent = '업로드 중…';
          return uploadToStorage(path, file, token, function (ratio) {
            var overall = ((index + ratio) / entries.length) * 100;
            setProgress(overall, (index + 1) + '/' + entries.length + ' 업로드 중 · ' + file.name);
            entry.status.textContent = Math.round(ratio * 100) + '%';
          }).then(function () {
            return insertRow({
              title: title || file.name.replace(/\.[^.]+$/, ''),
              category: category,
              media_type: /^video\//.test(file.type) ? 'video' : 'image',
              media_url: publicUrl(path),
              storage_path: path
            }, token);
          }).then(function () {
            entry.li.setAttribute('data-state', 'done');
            entry.status.textContent = '완료';
            done += 1;
          }).catch(function (err) {
            entry.li.setAttribute('data-state', 'error');
            entry.status.textContent = '실패';
            failed.push({ name: file.name, reason: err.message });
            // 저장에 실패한 파일은 버킷에 남기지 않습니다.
            return fetch(SUPABASE_URL + '/storage/v1/object/' + BUCKET, {
              method: 'DELETE',
              headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({ prefixes: [path] })
            }).catch(function () { /* ignore */ });
          });
        });
      });
      return chain;
    }).then(function () {
      setProgress(100, '완료');
      window.setTimeout(hideProgress, 1200);
      if (done) {
        $('uploadFiles').value = '';
        $('uploadTitle').value = '';
        state.filter = category;
        syncFilterButtons();
        loadItems();
      }
      if (failed.length) {
        setStatus('uploadStatus', done + '개를 올렸고, ' + failed.length + '개는 실패했습니다. (' + failed.map(function (f) { return f.name + ': ' + f.reason; }).join(' / ') + ')', 'error');
      } else if (done) {
        setStatus('uploadStatus', done + '개를 올렸습니다. 갤러리에 바로 표시됩니다.', 'ok');
      }
    }).catch(function (err) {
      hideProgress();
      setStatus('uploadStatus', err.message, 'error');
    }).then(function () {
      state.uploading = false;
      $('uploadBtn').disabled = false;
    });
  }

  /* ---------------- filters ---------------- */

  function syncFilterButtons() {
    var buttons = document.querySelectorAll('.filter-btn');
    Array.prototype.forEach.call(buttons, function (btn) {
      var active = btn.getAttribute('data-filter') === state.filter;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  /* gallery.html#videos 로 들어오면 '동영상' 필터가 켜집니다. */
  function filterFromHash() {
    var hash = String(window.location.hash || '').toLowerCase();
    return (hash === '#videos' || hash === '#video') ? '동영상' : '';
  }

  function scrollToVideoCorner(settle) {
    var corner = $('videoCorner');
    if (!corner || corner.hidden) return;
    corner.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!settle) return;
    /* 폰트·영상이 늦게 자리 잡으면 목표 위치가 밀리므로 두어 번 맞춰 줍니다. */
    var tries = 0;
    (function align() {
      window.setTimeout(function () {
        if (corner.hidden) return;
        tries += 1;
        var top = corner.getBoundingClientRect().top;
        if (Math.abs(top - 84) > 10 && tries < 4) {
          corner.scrollIntoView({ behavior: 'auto', block: 'start' });
          align();
        }
      }, 800);
    })();
  }

  function revealVideoCorner() {
    var corner = $('videoCorner');
    if (!corner || corner.hidden) return;
    var top = corner.getBoundingClientRect().top;
    if (top < 84 || top > window.innerHeight) scrollToVideoCorner();
  }

  /* 필터에 맞춰 주소의 해시도 맞춰 둡니다(뒤로가기 기록은 건드리지 않음). */
  function syncHashWithFilter() {
    var wants = state.filter === '동영상';
    var has = filterFromHash() !== '';
    if (wants === has) return;
    try {
      window.history.replaceState(null, '', wants ? '#videos' : window.location.pathname + window.location.search);
    } catch (e) { /* ignore */ }
  }

  /* ---------------- wiring ---------------- */

  function init() {
    captureUrlSession();
    state.session = loadSession();
    if (state.session && state.session.email && state.session.email !== 'tourdate@nate.com') {
      // 대표 계정이 아닌 세션은 쓰지 않습니다.
      clearSession();
    }
    if (state.session && $('uploadStatus')) {
      setStatus('uploadStatus', (state.session.email || 'tourdate@nate.com') + ' 계정으로 로그인되어 있습니다.', 'info');
    }

    if (filterFromHash()) state.filter = '동영상';
    loadItems();
    syncFilterButtons();

    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.filter = btn.getAttribute('data-filter');
        syncFilterButtons();
        render();
        syncHashWithFilter();
        if (state.filter === '동영상') revealVideoCorner();
      });
    });

    window.addEventListener('hashchange', function () {
      var wanted = filterFromHash() || (state.filter === '동영상' ? '전체' : '');
      if (!wanted || wanted === state.filter) return;
      state.filter = wanted;
      syncFilterButtons();
      render();
      if (wanted === '동영상') scrollToVideoCorner(true);
    });

    $('adminOpen').addEventListener('click', openAdmin);
    $('adminClose').addEventListener('click', closeAdmin);
    $('adminModal').addEventListener('click', function (ev) {
      if (ev.target === $('adminModal')) closeAdmin();
    });

    $('lightboxClose').addEventListener('click', closeLightbox);
    $('lightboxPrev').addEventListener('click', function () { stepLightbox(-1); });
    $('lightboxNext').addEventListener('click', function () { stepLightbox(1); });
    $('lightbox').addEventListener('click', function (ev) {
      if (ev.target === $('lightbox')) closeLightbox();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        if ($('lightbox').classList.contains('is-open')) closeLightbox();
        else if ($('adminModal').classList.contains('is-open')) closeAdmin();
        return;
      }
      if ($('lightbox').classList.contains('is-open')) {
        if (ev.key === 'ArrowLeft') stepLightbox(-1);
        if (ev.key === 'ArrowRight') stepLightbox(1);
      }
    });

    $('loginForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var email = $('adminEmail').value.trim();
      var password = $('adminPassword').value;
      if (!email || !password) {
        setStatus('loginStatus', '이메일과 비밀번호를 입력해 주세요.', 'error');
        return;
      }
      $('loginBtn').disabled = true;
      setStatus('loginStatus', '로그인 중…', 'info');
      login(email, password).catch(function (err) {
        setStatus('loginStatus', err.message, 'error');
      }).then(function () {
        $('loginBtn').disabled = false;
        $('adminPassword').value = '';
      });
    });

    $('magicLinkBtn').addEventListener('click', function () {
      var email = $('adminEmail').value.trim();
      if (!email) {
        setStatus('loginStatus', '이메일을 입력해 주세요.', 'error');
        return;
      }
      setStatus('loginStatus', '로그인 링크를 보내는 중…', 'info');
      sendMagicLink(email).then(function () {
        setStatus('loginStatus', email + '로 로그인 링크를 보냈습니다. 메일함에서 링크를 눌러 주세요. (스팸함도 확인해 주세요)', 'ok');
      }).catch(function (err) {
        setStatus('loginStatus', err.message, 'error');
      });
    });

    $('logoutBtn').addEventListener('click', logout);
    $('uploadForm').addEventListener('submit', handleUpload);

    refreshAdminUi();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
