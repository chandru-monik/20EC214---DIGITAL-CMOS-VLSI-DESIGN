// Tab Navigation
function openTab(tabId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('nav.tabs button').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
  if (tabId === 'mosfet-eq') drawMosfetIV();
  if (tabId === 'cmos-dc') drawCmosVTC();
}

// Helper: Synchronize slider and numeric input
function syncInput(srcId, dstId, fn) {
  document.getElementById(dstId).value = document.getElementById(srcId).value;
  fn();
}

// Phase 5: MOSFET Device Physics Explorer
function updatePhysics() {
  const vgs = parseFloat(document.getElementById('phys-vgs').value);
  const vds = parseFloat(document.getElementById('phys-vds').value);
  const vth = parseFloat(document.getElementById('phys-vth').value);
  document.getElementById('phys-vgs-val').textContent = vgs.toFixed(2) + ' V';
  document.getElementById('phys-vds-val').textContent = vds.toFixed(2) + ' V';
  document.getElementById('phys-vth-val').textContent = vth.toFixed(2) + ' V';

  const vov = vgs - vth;
  let mode = '', desc = '', chCond = 'Absent', invState = 'Absent';
  let hSrc = 0, hDrn = 0, xEnd = 260, depH = 12;

  if (vgs < 0) {
    mode = 'Accumulation (Cutoff)';
    desc = 'Negative V_GS attracts majority holes to the Si–SiO2 interface. No electron channel.';
    depH = 4;
  } else if (vgs <= vth) {
    mode = 'Depletion / Cutoff (V_GS <= V_TH)';
    desc = '0 <= V_GS <= V_TH: Holes are repelled, forming a depletion region. No inversion channel.';
    depH = Math.min(35, 10 + vgs * 20);
  } else if (vds < vov) {
    mode = 'Inversion — Linear (Triode) Region';
    chCond = vds < 0.2 * vov ? 'Uniform' : 'Tapered';
    invState = vov < 0.4 ? 'Forming' : 'Established';
    desc = 'V_GS > V_TH and V_DS < V_GS - V_TH: Continuous inversion channel connects Source to Drain.';
    hSrc = Math.min(18, 4 + vov * 4);
    hDrn = hSrc * Math.max(0.05, 1 - vds / vov);
    depH = Math.min(40, 20 + vds * 4);
  } else {
    mode = 'Inversion — Saturation Region (Pinch-Off)';
    chCond = 'Pinched off';
    invState = 'Established';
    desc = 'V_GS > V_TH and V_DS >= V_GS - V_TH: Channel pinches off near Drain; electrons sweep across depletion region.';
    hSrc = Math.min(18, 4 + vov * 4);
    hDrn = 0;
    xEnd = Math.max(170, 260 - (vds - vov) * 18);
    depH = Math.min(45, 25 + vds * 4);
  }

  document.getElementById('phys-mode').textContent = mode;
  document.getElementById('phys-desc').textContent = desc;
  document.getElementById('phys-metrics').textContent =
    `V_OV = ${vov.toFixed(2)} V | V_DS,sat = ${Math.max(0, vov).toFixed(2)} V | Channel: ${chCond} | Inversion: ${invState}`;

  const dep = document.getElementById('depletion-region');
  if (dep) dep.setAttribute('height', depH.toFixed(1));

  const poly = document.getElementById('nmos-channel-poly');
  if (poly) {
    if (hSrc === 0) {
      poly.setAttribute('opacity', '0');
    } else {
      poly.setAttribute('opacity', '0.9');
      const xEnd3D = 115 + (xEnd - 100) * (190 / 160);
      poly.setAttribute('points', `115,95 305,95 ${xEnd3D.toFixed(1)},${(95 + hDrn).toFixed(1)} 115,${(95 + hSrc).toFixed(1)}`);
    }
  }
  const vgsPill = document.getElementById('svg-vgs-pill');
  const vdsPill = document.getElementById('svg-vds-pill');
  if (vgsPill) vgsPill.textContent = `V_GS = ${vgs.toFixed(2)} V`;
  if (vdsPill) vdsPill.textContent = `DRAIN = ${vds.toFixed(2)} V`;

  const showFlow = vgs > vth && vds > 0;
  const eflow = document.getElementById('svg-eflow');
  const iflow = document.getElementById('svg-iflow');
  if (eflow) eflow.style.display = (showFlow && document.getElementById('chk-eflow')?.checked) ? 'block' : 'none';
  if (iflow) iflow.style.display = (showFlow && document.getElementById('chk-iflow')?.checked) ? 'block' : 'none';
}

// Helper: Draw scientific grid & numerical ticks
function drawSciGrid(ctx, pad, w, h, xMax, yMax, xLabel, yLabel, title) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  // Title
  ctx.fillStyle = '#071b49'; ctx.font = 'bold 12px sans-serif';
  ctx.fillText(title, pad, 18);
  // Minor & Major Grid
  for (let i = 0; i <= 10; i++) {
    const gx = pad + (i / 10) * w;
    const gy = pad + (i / 10) * h;
    ctx.strokeStyle = (i % 2 === 0) ? '#e2e8f0' : '#f1f5f9';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(gx, pad); ctx.lineTo(gx, pad + h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(pad + w, gy); ctx.stroke();
    if (i % 2 === 0) {
      ctx.fillStyle = '#475569'; ctx.font = '10px sans-serif';
      ctx.fillText(((i / 10) * xMax).toFixed(1), gx - 8, pad + h + 14);
      ctx.fillText((((10 - i) / 10) * yMax).toFixed(2), 6, gy + 3);
    }
  }
  // Axes
  ctx.strokeStyle = '#071b49'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(pad, pad); ctx.lineTo(pad, pad + h); ctx.lineTo(pad + w, pad + h); ctx.stroke();
  ctx.fillStyle = '#071b49'; ctx.font = 'bold 11px sans-serif';
  ctx.fillText(xLabel, pad + w / 2 - 22, ctx.canvas.height - 6);
  ctx.fillText(yLabel, 8, pad - 8);
}

// Phase 6: MOSFET Equation Laboratory (Square-Law + Channel-Length Modulation)
function drawMosfetIV() {
  const canvas = document.getElementById('ivCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const kn = parseFloat(document.getElementById('eq-kn').value) || 0.2;
  const vth = parseFloat(document.getElementById('eq-vth').value) || 0.7;
  const lam = parseFloat(document.getElementById('eq-lam').value) || 0.0;
  const vgsSel = parseFloat(document.getElementById('eq-vgs').value) || 0;
  const vdsSel = parseFloat(document.getElementById('eq-vds').value) || 0;

  const pad = 42, w = canvas.width - 2 * pad, h = canvas.height - 2 * pad;
  const vddMax = 5.0;
  const idMax = Math.max(0.5, 0.5 * kn * Math.pow(4.5 - vth, 2) * (1 + lam * vddMax) * 1.15);

  drawSciGrid(ctx, pad, w, h, vddMax, idMax, 'V_DS (V)', 'I_D (mA)', 'MOSFET OUTPUT CHARACTERISTICS');

  const colors = ['#94a3b8', '#0891b2', '#1d4ed8', '#059669'];
  [1.5, 2.5, 3.5, 4.5].forEach((vg, idx) => {
    ctx.strokeStyle = colors[idx]; ctx.lineWidth = Math.abs(vg - vgsSel) < 0.2 ? 3 : 1.8;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const vd = (i / 100) * vddMax;
      let id = 0;
      if (vg > vth) {
        const vov = vg - vth;
        id = vd < vov
          ? kn * (vov * vd - 0.5 * vd * vd) * (1 + lam * vd)
          : 0.5 * kn * vov * vov * (1 + lam * vd);
      }
      const x = pad + (vd / vddMax) * w;
      const y = pad + h - Math.min(id / idMax, 1) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = colors[idx]; ctx.font = 'bold 10px sans-serif';
    ctx.fillText(`Vgs=${vg}V`, pad + w - 58, pad + 14 + idx * 13);
  });

  // Dashed vertical line at V_DS,sat for selected V_GS
  if (vgsSel > vth) {
    const vsat = Math.min(vgsSel - vth, vddMax);
    const sx = pad + (vsat / vddMax) * w;
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#d97706';
    ctx.beginPath(); ctx.moveTo(sx, pad); ctx.lineTo(sx, pad + h); ctx.stroke();
    ctx.restore();
  }

  // Calculate selected operating point
  let idOp = 0, reg = 'Cutoff';
  if (vgsSel > vth) {
    const vov = vgsSel - vth;
    if (vdsSel < vov) {
      reg = 'Linear (Triode)';
      idOp = kn * (vov * vdsSel - 0.5 * vdsSel * vdsSel) * (1 + lam * vdsSel);
    } else {
      reg = 'Saturation';
      idOp = 0.5 * kn * vov * vov * (1 + lam * vdsSel);
    }
  }
  // Plot operating point on Graph A
  const opx = pad + (Math.min(vdsSel, vddMax) / vddMax) * w;
  const opy = pad + h - Math.min(idOp / idMax, 1) * h;
  ctx.fillStyle = '#d97706';
  ctx.beginPath(); ctx.arc(opx, opy, 6, 0, 2 * Math.PI); ctx.fill();

  const roText = (lam > 0 && idOp > 0 && reg === 'Saturation') ? ` | r_o ≈ ${(1 / (lam * idOp)).toFixed(2)} kΩ` : '';
  document.getElementById('eq-result').innerHTML =
    `<strong>Operating Region:</strong> ${reg} &nbsp;|&nbsp; <strong>I_D:</strong> ${idOp.toFixed(4)} mA${roText}<br/>` +
    `<small>Long-channel model: k_n = &mu;_n C_ox (W/L) in mA/V&sup2;</small>`;

  // Graph B: ID vs VGS for selected VDS
  const c2 = document.getElementById('idvgsCanvas');
  if (c2) {
    const ctx2 = c2.getContext('2d');
    drawSciGrid(ctx2, pad, w, h, vddMax, idMax, 'V_GS (V)', 'I_D (mA)', 'MOSFET TRANSFER CHARACTERISTICS');
    // Dashed vertical line at V_TH
    const tx = pad + (vth / vddMax) * w;
    ctx2.save(); ctx2.setLineDash([4, 4]); ctx2.strokeStyle = '#64748b';
    ctx2.beginPath(); ctx2.moveTo(tx, pad); ctx2.lineTo(tx, pad + h); ctx2.stroke();
    ctx2.restore();
    ctx2.strokeStyle = '#0891b2'; ctx2.lineWidth = 2.5;
    ctx2.beginPath();
    for (let i = 0; i <= 100; i++) {
      const vg = (i / 100) * vddMax;
      let id = 0;
      if (vg > vth) {
        const vov = vg - vth;
        id = vdsSel < vov
          ? kn * (vov * vdsSel - 0.5 * vdsSel * vdsSel) * (1 + lam * vdsSel)
          : 0.5 * kn * vov * vov * (1 + lam * vdsSel);
      }
      const x = pad + (vg / vddMax) * w;
      const y = pad + h - Math.min(id / idMax, 1) * h;
      if (i === 0) ctx2.moveTo(x, y); else ctx2.lineTo(x, y);
    }
    ctx2.stroke();
    const opx2 = pad + (Math.min(vgsSel, vddMax) / vddMax) * w;
    ctx2.fillStyle = '#d97706';
    ctx2.beginPath(); ctx2.arc(opx2, opy, 6, 0, 2 * Math.PI); ctx2.fill();
  }

  // Graph C: Channel-Length Modulation Comparison (lambda = 0, 0.02, 0.05, 0.10)
  const c3 = document.getElementById('clmCanvas');
  if (c3) {
    const ctx3 = c3.getContext('2d');
    const h3 = c3.height - 2 * pad;
    drawSciGrid(ctx3, pad, w, h3, vddMax, idMax, 'V_DS (V)', 'I_D (mA)', 'CHANNEL-LENGTH MODULATION');
    const lams = [0, 0.02, 0.05, 0.10];
    const lColors = ['#64748b', '#0891b2', '#1d4ed8', '#d97706'];
    lams.forEach((lVal, idx) => {
      ctx3.strokeStyle = lColors[idx]; ctx3.lineWidth = 2;
      ctx3.beginPath();
      for (let i = 0; i <= 100; i++) {
        const vd = (i / 100) * vddMax;
        let id = 0;
        if (vgsSel > vth) {
          const vov = vgsSel - vth;
          id = vd < vov
            ? kn * (vov * vd - 0.5 * vd * vd) * (1 + lVal * vd)
            : 0.5 * kn * vov * vov * (1 + lVal * vd);
        }
        const x = pad + (vd / vddMax) * w;
        const y = pad + h3 - Math.min(id / idMax, 1) * h3;
        if (i === 0) ctx3.moveTo(x, y); else ctx3.lineTo(x, y);
      }
      ctx3.stroke();
      ctx3.fillStyle = lColors[idx]; ctx3.font = 'bold 10px sans-serif';
      ctx3.fillText(`λ=${lVal}`, pad + w - 48, pad + 14 + idx * 12);
    });
  }
}

function resetEqParams() {
  document.getElementById('eq-kn').value = 0.2;
  document.getElementById('eq-vth').value = 0.7;
  document.getElementById('eq-lam').value = 0.05;
  document.getElementById('eq-vgs').value = 2.5;
  document.getElementById('eq-vds').value = 2.0;
  drawMosfetIV();
}

function exportGraphPNG() {
  const canvas = document.getElementById('ivCanvas');
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = 'MOSFET_Output_Characteristics.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// Phase 7: CMOS DC Analysis Studio (Piecewise Square-Law Numerical Solver)
function solveVout(vin, vdd, vtn, vtp, kn, kp) {
  // Solve I_Dn(vin, vout) = I_Dp(vin, vout) via bisection on vout in [0, vdd]
  function idn(vo) {
    if (vin <= vtn) return 0;
    const vov = vin - vtn;
    return vo < vov ? kn * (vov * vo - 0.5 * vo * vo) : 0.5 * kn * vov * vov;
  }
  function idp(vo) {
    const vsg = vdd - vin;
    const vsd = vdd - vo;
    if (vsg <= Math.abs(vtp)) return 0;
    const vov = vsg - Math.abs(vtp);
    return vsd < vov ? kp * (vov * vsd - 0.5 * vsd * vsd) : 0.5 * kp * vov * vov;
  }
  if (vin <= vtn) return vdd;
  if (vin >= vdd - Math.abs(vtp)) return 0;
  let lo = 0, hi = vdd;
  for (let i = 0; i < 40; i++) {
    const mid = 0.5 * (lo + hi);
    if (idn(mid) > idp(mid)) hi = mid; else lo = mid;
  }
  return 0.5 * (lo + hi);
}

function drawCmosVTC() {
  const canvas = document.getElementById('vtcCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const vdd = 3.3, vtn = 0.7, vtp = -0.7, kn = 1.0, kp = 1.0;
  const vinSel = parseFloat(document.getElementById('dc-vin').value);
  document.getElementById('dc-vin-val').textContent = vinSel.toFixed(2) + ' V';

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const pad = 45, w = canvas.width - 2 * pad, h = canvas.height - 2 * pad;
  ctx.strokeStyle = '#071b49'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(pad, pad); ctx.lineTo(pad, pad + h); ctx.lineTo(pad + w, pad + h); ctx.stroke();
  ctx.fillStyle = '#071b49'; ctx.font = '12px sans-serif';
  ctx.fillText('V_in (V)', pad + w / 2 - 20, canvas.height - 10);
  ctx.fillText('V_out (V)', 6, pad - 10);

  // Plot VTC
  ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  let vil = 0, vih = vdd, vm = vdd / 2;
  const pts = [];
  for (let i = 0; i <= 200; i++) {
    const vi = (i / 200) * vdd;
    const vo = solveVout(vi, vdd, vtn, vtp, kn, kp);
    pts.push({ vi, vo });
    const x = pad + (vi / vdd) * w;
    const y = pad + h - (vo / vdd) * h;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Find V_M, V_IL, V_IH
  for (let i = 1; i < pts.length - 1; i++) {
    const slope = (pts[i + 1].vo - pts[i - 1].vo) / (pts[i + 1].vi - pts[i - 1].vi);
    if (slope <= -1 && vil === 0) vil = pts[i].vi;
    if (slope <= -1) vih = pts[i].vi;
    if (Math.abs(pts[i].vo - pts[i].vi) < 0.05) vm = pts[i].vi;
  }

  // Operating point marker
  const voutSel = solveVout(vinSel, vdd, vtn, vtp, kn, kp);
  const mx = pad + (vinSel / vdd) * w, my = pad + h - (voutSel / vdd) * h;
  ctx.fillStyle = '#059669';
  ctx.beginPath(); ctx.arc(mx, my, 6, 0, 2 * Math.PI); ctx.fill();

  const nmosReg = vinSel < vtn ? 'Cutoff' : (voutSel < vinSel - vtn ? 'Linear' : 'Saturation');
  const pmosReg = (vdd - vinSel) < Math.abs(vtp) ? 'Cutoff' : ((vdd - voutSel) < (vdd - vinSel - Math.abs(vtp)) ? 'Linear' : 'Saturation');
  document.getElementById('dc-metrics').innerHTML =
    `<strong>V_out:</strong> ${voutSel.toFixed(2)} V | <strong>V_M:</strong> ${vm.toFixed(2)} V | <strong>NM_L:</strong> ${vil.toFixed(2)} V | <strong>NM_H:</strong> ${(vdd - vih).toFixed(2)} V<br/>` +
    `<strong>NMOS:</strong> ${nmosReg} &nbsp;|&nbsp; <strong>PMOS:</strong> ${pmosReg}`;
  const voutPill = document.getElementById('dc-vout-pill');
  if (voutPill) voutPill.textContent = `V_out = ${voutSel.toFixed(2)} V`;
  const pBox = document.getElementById('dc-pmos-box');
  const nBox = document.getElementById('dc-nmos-box');
  if (pBox) pBox.setAttribute('opacity', pmosReg === 'Cutoff' ? '0.25' : '0.95');
  if (nBox) nBox.setAttribute('opacity', nmosReg === 'Cutoff' ? '0.25' : '0.95');
}

// Phase 3: Timing Analysis Studio
function updateTiming() {
  const tclk = parseFloat(document.getElementById('tm-clk').value) || 10;
  const tpd = parseFloat(document.getElementById('tm-pd').value) || 4;
  const tsu = parseFloat(document.getElementById('tm-su').value) || 1.5;
  const th = parseFloat(document.getElementById('tm-h').value) || 1.0;
  const skew = parseFloat(document.getElementById('tm-skew').value) || 0.5;
  const setupSlack = (tclk + skew) - (tpd + tsu);
  const holdSlack = tpd - (th + skew);
  const setupOk = setupSlack >= 0 ? 'PASS' : 'VIOLATION';
  const holdOk = holdSlack >= 0 ? 'PASS' : 'VIOLATION';
  document.getElementById('tm-out').innerHTML =
    `<strong>Setup Slack:</strong> ${setupSlack.toFixed(2)} ns (${setupOk}) &nbsp;|&nbsp; ` +
    `<strong>Hold Slack:</strong> ${holdSlack.toFixed(2)} ns (${holdOk})`;
}

// Phase 3: 6T SRAM Explorer
let sramBit = 1;
function sramOp(op) {
  if (op === 'write0') sramBit = 0;
  if (op === 'write1') sramBit = 1;
  const q = sramBit, qb = sramBit ? 0 : 1;
  const msg = op === 'read'
    ? `READ: WL=1, Precharged BL/BLB sensed -> Q=${q}, Q'=${qb}`
    : `WRITE ${q}: WL=1, BL=${q}, BL'=${qb} -> Stored Q=${q}, Q'=${qb}`;
  document.getElementById('sram-out').textContent = msg;
}

// Phase 8: Dynamic Power Calculator
function calcDynamic() {
  const a = parseFloat(document.getElementById('dyn-a').value) || 0;
  const cl = (parseFloat(document.getElementById('dyn-cl').value) || 0) * 1e-12;
  const v = parseFloat(document.getElementById('dyn-vdd').value) || 0;
  const f = (parseFloat(document.getElementById('dyn-f').value) || 0) * 1e6;
  const pMw = a * cl * v * v * f * 1e3;
  document.getElementById('dyn-out').textContent = `P_dynamic = ${pMw.toFixed(3)} mW`;
}

// Phase 9: CMOS Logic Explorer
function updateLogic() {
  const gate = document.getElementById('logic-gate').value;
  const a = parseInt(document.getElementById('logic-a').value, 10);
  const b = parseInt(document.getElementById('logic-b').value, 10);
  let out = 0, pun = '', pdn = '';
  if (gate === 'INV') { out = a ? 0 : 1; pun = a ? 'OFF' : 'ON'; pdn = a ? 'ON' : 'OFF'; }
  if (gate === 'NAND') { out = (a && b) ? 0 : 1; pun = (!a || !b) ? 'ON (Parallel)' : 'OFF'; pdn = (a && b) ? 'ON (Series)' : 'OFF'; }
  if (gate === 'NOR') { out = (a || b) ? 0 : 1; pun = (!a && !b) ? 'ON (Series)' : 'OFF'; pdn = (a || b) ? 'ON (Parallel)' : 'OFF'; }
  if (gate === 'XOR') { out = a ^ b; pun = out ? 'ON' : 'OFF'; pdn = out ? 'OFF' : 'ON'; }
  document.getElementById('logic-out').innerHTML = `Output Y = <strong>${out}</strong> | Pull-Up (PMOS): <strong>${pun}</strong> | Pull-Down (NMOS): <strong>${pdn}</strong>`;
}

// Phase 14 & 15: 100-Question Assessment Engine & AI VLSI Assistant
let activeQuiz = [];
function startQuiz() {
  if (typeof QUESTION_BANK === 'undefined') return;
  const mode = document.getElementById('quiz-mode').value;
  const unit = parseInt(document.getElementById('quiz-unit').value, 10);
  if (mode === 'full') {
    activeQuiz = [];
    for (let u = 1; u <= 5; u++) {
      const uq = QUESTION_BANK.filter(q => q.unit === u).sort(() => 0.5 - Math.random()).slice(0, 10);
      activeQuiz.push(...uq);
    }
  } else {
    const count = mode === 'unit' ? 20 : 10;
    activeQuiz = QUESTION_BANK.filter(q => q.unit === unit).sort(() => 0.5 - Math.random()).slice(0, count);
  }
  const cont = document.getElementById('quiz-container');
  cont.innerHTML = activeQuiz.map((q, idx) => `
    <div style="padding:10px 0; border-bottom:1px solid #e2e8f0;">
      <p style="margin:0 0 6px;"><strong>Q${idx + 1}.</strong> [${q.topic}] ${q.question}</p>
      ${q.options.map((opt, oi) => `<label style="font-weight:400; margin:3px 0;"><input type="radio" name="aq_${idx}" value="${oi}" /> ${opt}</label>`).join('')}
      <div id="aq_exp_${idx}" style="font-size:0.82rem; color:#059669; display:none; margin-top:4px;"></div>
    </div>
  `).join('');
  document.getElementById('quiz-status').textContent = `Loaded ${activeQuiz.length} questions (${mode.toUpperCase()} mode). No options preselected.`;
  document.getElementById('quiz-submit-btn').style.display = 'inline-block';
  document.getElementById('quiz-res').textContent = 'Answer the questions and click Submit Assessment.';
}

function submitQuiz() {
  let correct = 0, unanswered = 0;
  activeQuiz.forEach((q, idx) => {
    const sel = document.querySelector(`input[name="aq_${idx}"]:checked`);
    const expEl = document.getElementById(`aq_exp_${idx}`);
    if (!sel) { unanswered++; }
    else if (parseInt(sel.value, 10) === q.answer) { correct++; }
    if (expEl) {
      expEl.style.display = 'block';
      expEl.style.color = (sel && parseInt(sel.value, 10) === q.answer) ? '#059669' : '#d97706';
      expEl.textContent = `Correct: ${q.options[q.answer]} — ${q.explanation}`;
    }
  });
  const pct = ((correct / activeQuiz.length) * 100).toFixed(1);
  document.getElementById('quiz-res').innerHTML =
    `<strong>Score: ${correct} / ${activeQuiz.length} (${pct}%)</strong> | Incorrect: ${activeQuiz.length - correct - unanswered} | Unanswered: ${unanswered}`;
}

function askAssistant() {
  const q = (document.getElementById('ai-q').value || '').toLowerCase();
  const out = document.getElementById('ai-a');
  if (q.includes('power') || q.includes('dynamic')) {
    out.textContent = 'Unit I (Energy & Power): Dynamic power is P_dyn = α · C_L · V_DD² · f_clk. Reducing V_DD gives quadratic power savings.';
  } else if (q.includes('vtc') || q.includes('inverter') || q.includes('noise')) {
    out.textContent = 'Unit II (CMOS Inverter): V_M is where V_in = V_out. V_IL and V_IH are the unity-gain points (dV_out/dV_in = -1). NM_L = V_IL - V_OL, NM_H = V_OH - V_IH.';
  } else if (q.includes('skew') || q.includes('jitter') || q.includes('timing')) {
    out.textContent = 'Unit IV (Timing Issues): Clock skew is spatial variation in clock arrival; jitter is temporal variation. Setup/hold violations occur when data arrives too late or changes too early around the clock edge.';
  } else if (q.includes('sram') || q.includes('dram') || q.includes('memory')) {
    out.textContent = 'Unit V (Memory Array): 6T SRAM uses cross-coupled inverters + 2 access transistors (fast, volatile). 1T1C DRAM stores charge on a capacitor and requires periodic refresh.';
  } else {
    out.textContent = 'Grounded in 20EC214 Syllabus: Ask about MOSFET scaling, dynamic power, CMOS VTC/noise margins, clock skew/jitter, or 6T SRAM/DRAM.';
  }
}
