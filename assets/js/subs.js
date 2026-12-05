// 在 YouTube 原视频下方同步显示我们自己翻译的中文字幕（不转载、不改动原视频）
(function () {
  function parseTime(s) {
    var p = s.trim().split(':').map(parseFloat);
    while (p.length < 3) p.unshift(0);
    return p[0] * 3600 + p[1] * 60 + p[2];
  }
  function parseVTT(text) {
    var cues = [];
    text.replace(/\r/g, '').split(/\n\n+/).forEach(function (block) {
      var lines = block.split('\n');
      for (var i = 0; i < lines.length; i++) {
        var m = lines[i].match(/([\d:.]+)\s+-->\s+([\d:.]+)/);
        if (m) {
          var body = lines.slice(i + 1).join('\n').trim();
          if (body) cues.push({ start: parseTime(m[1]), end: parseTime(m[2]), text: body });
          break;
        }
      }
    });
    return cues;
  }
  function fmt(t) {
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  var players = document.querySelectorAll('.zh-player');
  if (!players.length) return;
  var pending = [];

  players.forEach(function (el) {
    var id = el.getAttribute('data-video');
    var subBox = el.querySelector('.zh-sub');
    var list = el.querySelector('.transcript');
    var holder = el.querySelector('.video-holder');
    fetch(el.getAttribute('data-subs')).then(function (r) { return r.text(); }).then(function (txt) {
      var cues = parseVTT(txt);
      var rows = cues.map(function (c) {
        var p = document.createElement('p');
        p.innerHTML = '<span class="t">' + fmt(c.start) + '</span>';
        p.appendChild(document.createTextNode(c.text));
        list.appendChild(p);
        return p;
      });
      var item = { id: id, holder: holder, cues: cues, rows: rows, subBox: subBox, ready: false };
      // 视频加载不了（比如在中国大陆打不开 YouTube）时，提示直接读文稿
      setTimeout(function () {
        if (!item.ready) subBox.textContent = '视频暂时无法加载，可以直接阅读下方的中文全文';
      }, 8000);
      pending.push(item);
      if (window.YT && window.YT.Player) start(pending.pop());
    });
  });

  function start(item) {
    var player = new YT.Player(item.holder, {
      videoId: item.id,
      playerVars: { rel: 0, cc_load_policy: 0 },
      events: {
        onReady: function () {
          item.ready = true;
          item.subBox.textContent = '';
          var last = -1;
          item.rows.forEach(function (row, i) {
            row.addEventListener('click', function () { player.seekTo(item.cues[i].start, true); player.playVideo(); });
          });
          setInterval(function () {
            if (!player.getCurrentTime) return;
            var t = player.getCurrentTime(), idx = -1;
            for (var i = 0; i < item.cues.length; i++) {
              if (t >= item.cues[i].start && t < item.cues[i].end) { idx = i; break; }
            }
            if (idx === last) return;
            if (last >= 0) item.rows[last].classList.remove('on');
            last = idx;
            item.subBox.textContent = idx >= 0 ? item.cues[idx].text : '';
            if (idx >= 0) {
              var row = item.rows[idx];
              row.classList.add('on');
              row.parentNode.scrollTop = row.offsetTop - row.parentNode.offsetTop - 60;
            }
          }, 250);
        }
      }
    });
  }

  window.onYouTubeIframeAPIReady = function () {
    while (pending.length) start(pending.pop());
  };
  var s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
})();
