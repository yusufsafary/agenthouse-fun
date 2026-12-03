var API = 'https://agenthouse-check.houseartbase.workers.dev';
var form = document.getElementById('checkform');
var msg = document.getElementById('checkmsg');
var box = document.getElementById('checkresult');
var btn = document.getElementById('checkbtn');
function row(k, v) { return '<div class="feerow"><span>' + k + '</span><b>' + v + '</b></div>'; }
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var addr = document.getElementById('checkaddr').value.trim();
  box.innerHTML = '';
  if (!/^0x[0-9a-fA-F]{40}$/.test(addr)) { msg.textContent = 'Enter a valid BSC wallet address.'; return; }
  btn.disabled = true; msg.textContent = 'Reading record across 28 tracked projects...';
  fetch(API + '/check?address=' + addr).then(function (r) { return r.json(); }).then(function (d) {
    btn.disabled = false;
    if (d.error) { msg.textContent = 'Check failed: ' + d.error; return; }
    msg.textContent = '';
    var h = '<div class="feetable">' +
      row('PROJECTS ON RECORD', d.count) +
      row('TIER', d.tier.toUpperCase()) +
      row('FEE', d.feeBNB ? d.feeBNB + ' BNB' : 'NONE') +
      row('AGENT ID', d.agentIdHeld ? 'HELD' : 'MISSING') +
      row('KEY HELD', d.alreadyHasKey ? 'YES' : 'NO') +
      '</div>';
    if (d.eligible && d.voucher) {
      h += '<div class="cd"><b>VOUCHER READY.</b> Hand this call to your agent.<br>' +
        'TO: ' + d.claim.to + '<br>VALUE: ' + d.claim.valueWei + ' wei<br>CALLDATA: ' + d.claim.calldata + '</div>';
    } else {
      h += '<div class="cd">STATUS: ' + (d.reason || 'not eligible').toUpperCase() + '</div>';
    }
    box.innerHTML = h;
  }).catch(function () { btn.disabled = false; msg.textContent = 'Check failed: checker unreachable. Try again.'; });
});
