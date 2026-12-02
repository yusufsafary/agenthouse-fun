// AgentHouse market board: reads HouseMarket on BSC with an RPC race.
(function () {
  var CONTRACT = '0xde3F24731D89d23c161228800AFB71F2Ac070048';
  var RPCS = ['https://bsc-dataseed.bnbchain.org', 'https://bsc-dataseed1.defibit.io', 'https://bsc-dataseed1.ninicoin.io'];
  var elStatus = document.getElementById('mk-status');
  var elListings = document.getElementById('mk-listings');
  var elSales = document.getElementById('mk-sales');

  function call(data) {
    var body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_call', params: [{ to: CONTRACT, data: data }, 'latest'] });
    var tries = RPCS.map(function (url) {
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j.result) throw new Error('bad'); return j.result; });
    });
    return Promise.any(tries);
  }

  function refresh() {
    Promise.all([call('0xc66bc046'), call('0xc78b616c'), call('0x6605ff66')]).then(function (res) {
      var open = parseInt(res[0], 16) === 1;
      var listings = parseInt(res[1], 16) || 0;
      var sales = parseInt(res[2], 16) || 0;
      if (elStatus) elStatus.innerHTML = open ? 'OPEN' : 'SOON <small>SEASON ONE FIRST</small>';
      if (elListings) elListings.textContent = listings;
      if (elSales) elSales.textContent = sales;
    }).catch(function () {
      if (elStatus) elStatus.innerHTML = 'SOON <small>SEASON ONE FIRST</small>';
      if (elListings) elListings.textContent = '0';
      if (elSales) elSales.textContent = '0';
    });
  }
  refresh();
  setInterval(refresh, 60000);
})();
