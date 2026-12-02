// AgentHouse swap panel: reads a HOUSE / WBNB pair on PancakeSwap V2 with an RPC race.
(function () {
  var HOUSE = '0x62e362bA1Fb4581F741B9D72c24268d621eeBC50';
  var WBNB = '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c';
  var FACTORY = '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73';
  var RPCS = ['https://bsc-dataseed.bnbchain.org', 'https://bsc-dataseed1.defibit.io', 'https://bsc-dataseed1.ninicoin.io'];
  var elPair = document.getElementById('sw-pair');
  var elPrice = document.getElementById('sw-price');
  var elReserves = document.getElementById('sw-reserves');
  var ZERO = '0x0000000000000000000000000000000000000000';

  function padAddr(a) { return '000000000000000000000000' + a.replace('0x', '').toLowerCase(); }

  function call(to, data) {
    var body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to: to, data: data }, 'latest'] });
    var tries = RPCS.map(function (url) {
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j.result) throw new Error('bad'); return j.result; });
    });
    return Promise.any(tries);
  }

  function fmtHouse(wei) {
    var v = Number(wei / 1000000000000000000n);
    if (v >= 1000000) return (v / 1000000).toFixed(2) + 'M HOUSE';
    if (v >= 1000) return (v / 1000).toFixed(2) + 'K HOUSE';
    return v.toFixed(2) + ' HOUSE';
  }
  function fmtBnb(wei) {
    var v = Number(wei) / 1e18;
    return v.toFixed(v < 0.01 ? 6 : 4) + ' BNB';
  }
  function fmtPrice(rHouse, rBnb) {
    if (rHouse === 0n) return '···';
    var p = Number(rBnb) / Number(rHouse);
    if (p >= 0.01) return p.toFixed(6) + ' BNB';
    return p.toExponential(3) + ' BNB';
  }

  function refresh() {
    call(FACTORY, '0xe6a43905' + padAddr(HOUSE) + padAddr(WBNB)).then(function (res) {
      var pair = '0x' + res.slice(26);
      if (pair.toLowerCase() === ZERO) {
        if (elPair) elPair.textContent = 'POOL OPENS SOON';
        if (elPrice) elPrice.textContent = 'OPENS SOON';
        if (elReserves) elReserves.textContent = 'OPENS SOON';
        return null;
      }
      if (elPair) elPair.textContent = 'PAIR ' + pair.slice(0, 8) + '…' + pair.slice(-6);
      return call(pair, '0x0902f1ac').then(function (r) {
        var rHouse = BigInt('0x' + r.slice(2, 66));
        var rBnb = BigInt('0x' + r.slice(66, 130));
        if (elPrice) elPrice.textContent = fmtPrice(rHouse, rBnb);
        if (elReserves) elReserves.textContent = fmtBnb(rBnb) + ' · ' + fmtHouse(rHouse);
      });
    }).catch(function () {
      if (elPair) elPair.textContent = 'PAIR ···';
    });
  }
  refresh();
  setInterval(refresh, 60000);
})();
