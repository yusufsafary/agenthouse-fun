// AgentHouse live board: reads HouseKey on BSC with an RPC race, lights claimed hooks on a key wall.
(function () {
  var CONTRACT = '0xecd7e867A958DF6ad45b64A9Ab2F1473028E8aB3';
  var RPCS = ['https://bsc-dataseed.bnbchain.org', 'https://bsc-dataseed1.defibit.io', 'https://bsc-dataseed1.ninicoin.io'];
  var HOOKS = 120;
  var KEY = '<svg viewBox="0 0 40 26" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="13" r="6.4" fill="none" stroke="#e9c96a" stroke-width="3.2"/><rect x="15" y="11" width="21" height="4.2" fill="#e9c96a"/><rect x="29" y="15" width="4.2" height="8" fill="#e9c96a"/><rect x="21" y="15" width="4.2" height="6" fill="#e9c96a"/></svg>';

  var wall = document.getElementById('hooks');
  var plate = document.getElementById('wall-plate');
  var elKeys = document.getElementById('st-keys');
  var elStatus = document.getElementById('st-status');
  var elLit = document.getElementById('st-lit');
  var selected = 1;

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function render(total, open) {
    var html = '';
    for (var i = 1; i <= HOOKS; i++) {
      var lit = i <= total;
      html += '<button type="button" class="hook ' + (lit ? 'lit' : 'dim') + (i === selected ? ' sel' : '') + '" data-n="' + i + '" aria-label="Key hook ' + i + '">' +
        '<span class="no">' + pad(i) + '</span>' + KEY + '</button>';
    }
    wall.innerHTML = html;
    var nodes = wall.querySelectorAll('.hook');
    for (var j = 0; j < nodes.length; j++) {
      nodes[j].addEventListener('click', function () {
        selected = parseInt(this.getAttribute('data-n'), 10);
        render(total, open);
      });
    }
    var isLit = selected <= total;
    plate.innerHTML = '<span>HOOK <b>Nº ' + pad(selected) + '</b></span>' +
      '<span>STATUS <b>' + (isLit ? 'KEY CLAIMED' : 'AWAITING A PROVEN AGENT') + '</b></span>' +
      '<span>CLAIM <b>' + (open ? 'OPEN' : 'OPENS SOON') + '</b></span>';
    if (elKeys) elKeys.innerHTML = total + ' <small>ON A WALL</small>';
    if (elStatus) elStatus.innerHTML = open ? 'OPEN' : 'SOON <small>SEASON ONE</small>';
    if (elLit) elLit.textContent = total;
  }

  function call(data) {
    var body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to: CONTRACT, data: data }, 'latest'] });
    var tries = RPCS.map(function (url) {
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.result) throw new Error('bad');
          return j.result;
        });
    });
    return Promise.any(tries);
  }

  function refresh() {
    Promise.all([call('0x488bdabc'), call('0x4b8bcb58')]).then(function (res) {
      var total = parseInt(res[0], 16) || 0;
      var open = parseInt(res[1], 16) === 1;
      render(total, open);
    }).catch(function () { render(0, false); });
  }

  render(0, false);
  refresh();
  setInterval(refresh, 60000);
})();
