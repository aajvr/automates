function ptc(x1, y1, x2, y2, at, R) {
  const dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy)
  const f = (at ? d - R - 3 : R + 3) / d
  return [x1 + dx * f, y1 + dy * f]
}

function aH(ctx, x, y, a, col) {
  const s = 6
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(a)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(-s, -s * 0.4)
  ctx.lineTo(-s, s * 0.4)
  ctx.closePath()
  ctx.fillStyle = col
  ctx.fill()
  ctx.restore()
}

function isEdgeActive(dfaState, from, to) {
  if (!dfaState.str || !dfaState.done) return false
  for (let i = 0; i < dfaState.path.length - 1; i++) {
    if (dfaState.path[i] === from && dfaState.path[i + 1] === to) return true
  }
  return false
}

function drawEdge(ctx, pos, R, a, b, lbl, cv, lo, col, labelCol) {
  const [x1, y1] = pos[a], [x2, y2] = pos[b]
  ctx.save()
  ctx.strokeStyle = col
  ctx.fillStyle = col
  ctx.lineWidth = 1.5
  let sx, sy, ex, ey, lx, ly
  if (!cv) {
    ;[sx, sy] = ptc(x1, y1, x2, y2, false, R)
    ;[ex, ey] = ptc(x2, y2, x1, y1, false, R)
    ctx.beginPath()
    ctx.moveTo(sx, sy)
    ctx.lineTo(ex, ey)
    ctx.stroke()
    lx = (sx + ex) / 2 + (lo ? lo[0] : 0)
    ly = (sy + ey) / 2 + (lo ? lo[1] : 0)
    aH(ctx, ex, ey, Math.atan2(ey - sy, ex - sx), col)
  } else {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
    const dx = x2 - x1, dy = y2 - y1, dd = Math.sqrt(dx * dx + dy * dy)
    const cpx = mx - cv * dy / dd, cpy = my + cv * dx / dd
    const a1 = Math.atan2(cpy - y1, cpx - x1), a2 = Math.atan2(y2 - cpy, x2 - cpx)
    sx = x1 + (R + 2) * Math.cos(a1); sy = y1 + (R + 2) * Math.sin(a1)
    ex = x2 - (R + 3) * Math.cos(a2); ey = y2 - (R + 3) * Math.sin(a2)
    ctx.beginPath()
    ctx.moveTo(sx, sy)
    ctx.quadraticCurveTo(cpx, cpy, ex, ey)
    ctx.stroke()
    aH(ctx, ex, ey, a2, col)
    lx = cpx + (lo ? lo[0] : 0)
    ly = cpy + (lo ? lo[1] : 0)
  }
  ctx.fillStyle = labelCol
  ctx.font = 'bold 11px "JetBrains Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(lbl, lx, ly)
  ctx.restore()
}

function drawSelfLoop(ctx, pos, R, id, lbl, dx, dy, r2, col, labelCol) {
  const [x, y] = pos[id]
  r2 = r2 || 14
  const lx = x + dx, ly = y + dy
  ctx.save()
  ctx.strokeStyle = col
  ctx.fillStyle = col
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(lx, ly, r2, 0, Math.PI * 2)
  ctx.stroke()
  const ang = Math.atan2(ly - y, lx - x) + Math.PI
  const ex = lx + r2 * Math.cos(ang + 0.4), ey = ly + r2 * Math.sin(ang + 0.4)
  aH(ctx, ex, ey, ang + 0.4, col)
  ctx.fillStyle = labelCol
  ctx.font = 'bold 11px "JetBrains Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(lbl, lx + (lx - x) * 0.55, ly + (ly - y) * 0.55)
  ctx.restore()
}

function drawSelfLoopAlt(ctx, pos, R, id, lbl, dir, col, labelCol) {
  const [x, y] = pos[id]
  const lx = x + dir * (R + 16), ly = y - (R + 14)
  ctx.save()
  ctx.strokeStyle = col
  ctx.fillStyle = col
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(lx, ly, 13, 0, Math.PI * 2)
  ctx.stroke()
  aH(ctx, lx + (dir > 0 ? -10 : 10), ly + 13, dir > 0 ? 2.4 : 0.75, col)
  ctx.fillStyle = labelCol
  ctx.font = 'bold 11px "JetBrains Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(lbl, lx, ly - 23)
  ctx.restore()
}

function drawEdges0(ctx, dfaState, pos, R, colors) {
  const eC = (a, b) => isEdgeActive(dfaState, a, b) ? colors.edgeActive : colors.edge
  const e = (a, b, lbl, cv, lo) => drawEdge(ctx, pos, R, a, b, lbl, cv, lo, eC(a, b), colors.edgeLabel)
  const sl = (id, lbl, dx, dy, r2) => drawSelfLoop(ctx, pos, R, id, lbl, dx, dy, r2, colors.edge, colors.edgeLabel)

  e(0, 10, 'a', 0, [0, -13]); e(0, 3, 'b', 30, [0, -13]); e(3, 14, 'a', 0, [0, 13]); e(3, 4, 'b', -25, [-10, 0])
  e(14, 8, 'a', 25, [0, 13]); e(14, 9, 'b', -30, [0, 13]); e(9, 15, 'a', 0, [0, -13]); e(9, 3, 'b', 35, [0, 13])
  e(10, 12, 'a', 30, [0, 13]); e(10, 4, 'b', 0, [0, -13]); e(4, 11, 'a', 0, [0, -13]); e(4, 8, 'b', 25, [13, 0])
  e(11, 8, 'a', 0, [13, 0]); e(11, 15, 'b', 0, [0, -13]); e(12, 8, 'a', 0, [13, 0]); e(12, 7, 'b', -25, [0, 13])
  e(7, 15, 'a', 0, [0, -13]); e(7, 8, 'b', 0, [0, 13]); e(15, 5, 'a,b', 0, [0, -13])
  e(5, 13, 'a', -20, [0, -13]); e(5, 6, 'b', 0, [0, -13]); e(13, 2, 'a', -20, [0, -13]); e(13, 6, 'b', 0, [0, -13])
  e(6, 13, 'a', -25, [0, 13]); e(6, 1, 'b', -25, [0, -13])
  sl(1, 'b', 40, 0); e(1, 13, 'a', -30, [0, -14])
  sl(2, 'a', -40, 0); e(2, 6, 'b', 20, [0, 14])
  sl(8, 'a,b', 0, 35)
}

function drawEdges1(ctx, dfaState, pos, R, colors) {
  const eC = (a, b) => isEdgeActive(dfaState, a, b) ? colors.edgeActive : colors.edge
  const e = (a, b, lbl, cv, lo) => drawEdge(ctx, pos, R, a, b, lbl, cv, lo, eC(a, b), colors.edgeLabel)
  const sl = (id, lbl, dir) => drawSelfLoopAlt(ctx, pos, R, id, lbl, dir, colors.edge, colors.edgeLabel)

  e(0, 7, '0', -22, [0, 14]); e(0, 4, '1', 22, [0, -14]); e(7, 2, '0', 0, [0, -13]); e(7, 4, '1', 28, [12, 0])
  e(4, 7, '0', -28, [-12, 0]); e(4, 2, '1', 0, [0, 14]); e(2, 3, '0,1', 0, [0, -13]); sl(3, '0', -1)
  e(3, 5, '1', 0, [0, -13]); e(5, 6, '0', 0, [12, 8]); e(5, 8, '1', 0, [0, -13])
  e(6, 3, '0', -38, [0, 22]); e(6, 1, '1', -28, [0, 16]); e(8, 6, '0', 0, [18, 0]); e(8, 1, '1', -18, [0, -16])
  sl(1, '0,1', 1)
}

export function renderDFAToCanvas(canvas, dfa, dfaIndex, dfaState, colors) {
  const area = canvas.parentElement
  if (!area || !area.clientWidth || !area.clientHeight) return

  const W = area.clientWidth, H = area.clientHeight
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const cur = dfaState.cur

  ctx.fillStyle = colors.canvasBg
  ctx.fillRect(0, 0, W, H)

  ctx.fillStyle = colors.grid
  for (let gx = 36; gx < W; gx += 36)
    for (let gy = 36; gy < H; gy += 36) {
      ctx.beginPath()
      ctx.arc(gx, gy, 1.2, 0, Math.PI * 2)
      ctx.fill()
    }

  const scale = Math.min(W / dfa.W, H / dfa.H, 1.5)
  const offX = (W - dfa.W * scale) / 2, offY = (H - dfa.H * scale) / 2

  ctx.save()
  ctx.translate(offX, offY)
  ctx.scale(scale, scale)

  const pos = dfa.pos, R = dfa.R

  ctx.font = '9px "JetBrains Mono", monospace'
  ctx.textAlign = 'center'
  if (dfaIndex === 0) {
    ctx.fillStyle = colors.phaseA
    ctx.fillText('Phase A — (bab)* prefix', 140, 24)
    ctx.fillStyle = colors.phaseB
    ctx.fillText('Phase B — F3 matching', 430, 24)
    ctx.fillStyle = colors.phaseC
    ctx.fillText('Phase C — suffix', 780, 24)
  } else {
    ctx.fillStyle = colors.phaseA
    ctx.fillText('Phase A — Σ* pair hunt', 170, 68)
    ctx.fillStyle = colors.phaseB
    ctx.fillText('Phase B — triple hunt', 550, 68)
  }

  if (dfaIndex === 0) drawEdges0(ctx, dfaState, pos, R, colors)
  else drawEdges1(ctx, dfaState, pos, R, colors)

  ctx.save()
  ctx.strokeStyle = colors.startArrow
  ctx.fillStyle = colors.startArrow
  ctx.lineWidth = 1.3
  ctx.setLineDash([3, 3])
  ctx.beginPath()
  ctx.moveTo(pos[0][0] - 50, pos[0][1])
  ctx.lineTo(pos[0][0] - R - 4, pos[0][1])
  ctx.stroke()
  ctx.setLineDash([])
  aH(ctx, pos[0][0] - R - 4, pos[0][1], 0, colors.startArrow)
  ctx.restore()

  for (let id = 0; id < dfa.n; id++) {
    const [x, y] = pos[id]

    if (id === cur) {
      const g = ctx.createRadialGradient(x, y, R, x, y, R + 28)
      g.addColorStop(0, colors.glow)
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, R + 28, 0, Math.PI * 2)
      ctx.fill()
    }

    if (dfa.ACC.has(id)) {
      ctx.save()
      ctx.strokeStyle = colors.acceptRing
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(x, y, R + 6, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()
    }

    let fillColor, borderColor, textColor
    if (id === cur) {
      fillColor = colors.nodeActive
      borderColor = colors.nodeActiveBorder
      textColor = colors.nodeTextActive
    } else if (dfa.ACC.has(id)) {
      fillColor = colors.nodeAccept
      borderColor = colors.acceptRing
      textColor = colors.nodeTextAccept
    } else if (dfa.dead.has(id)) {
      fillColor = colors.nodeDead
      borderColor = colors.nodeDeadBorder
      textColor = colors.nodeTextDead
    } else if (id === dfa.START) {
      fillColor = colors.nodeStart
      borderColor = colors.nodeStartBorder
      textColor = colors.nodeText
    } else {
      fillColor = colors.nodeDefault
      borderColor = colors.nodeBorderDefault
      textColor = colors.nodeText
    }

    ctx.beginPath()
    ctx.arc(x, y, R, 0, Math.PI * 2)
    ctx.fillStyle = fillColor
    ctx.fill()
    ctx.strokeStyle = borderColor
    ctx.lineWidth = id === dfa.START ? 2.5 : 1.5
    ctx.stroke()

    ctx.fillStyle = textColor
    ctx.font = `bold ${dfaIndex === 0 ? 12 : 13}px "JetBrains Mono", monospace`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('q' + id, x, y)
  }

  ctx.restore()
}
