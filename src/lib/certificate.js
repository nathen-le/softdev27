export function drawCertificate(canvas, { name, title, subtitle, skills, color = '#C6FF3D', date = new Date() }) {
  const W = 1600;
  const H = 1130;
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  g.fillStyle = '#F0EDE4';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = '#111';
  g.lineWidth = 14;
  g.strokeRect(40, 40, W - 80, H - 80);
  g.lineWidth = 3;
  g.strokeRect(70, 70, W - 140, H - 140);
  g.fillStyle = color;
  g.fillRect(70, 70, W - 140, 90);
  g.strokeRect(70, 70, W - 140, 90);
  const hex = color.replace('#', '');
  const lum = parseInt(hex.slice(0, 2), 16) * 0.299 + parseInt(hex.slice(2, 4), 16) * 0.587 + parseInt(hex.slice(4, 6), 16) * 0.114;
  const onColor = lum > 150 ? '#111' : '#fff';
  g.fillStyle = onColor;
  g.font = '700 34px "JetBrains Mono", monospace';
  g.textAlign = 'center';
  g.fillText('CIRCUITCRAFT · CERTIFICATE OF COMPLETION', W / 2, 128);
  g.fillStyle = '#111';
  g.font = '600 36px "Bricolage Grotesque", sans-serif';
  g.fillText('This certifies that', W / 2, 280);
  g.font = '800 118px "Bricolage Grotesque", sans-serif';
  const nm = name || 'A CircuitCraft Engineer';
  let size = 118;
  while (g.measureText(nm).width > W - 300 && size > 50) {
    size -= 6;
    g.font = `800 ${size}px "Bricolage Grotesque", sans-serif`;
  }
  g.fillText(nm, W / 2, 410);
  g.fillRect(W / 2 - 420, 440, 840, 5);
  g.font = '600 36px "Bricolage Grotesque", sans-serif';
  g.fillText('has successfully completed', W / 2, 520);
  g.font = '800 64px "Bricolage Grotesque", sans-serif';
  g.fillText(title, W / 2, 605);
  g.font = '500 30px "Bricolage Grotesque", sans-serif';
  g.fillStyle = '#444';
  g.fillText(subtitle, W / 2, 660);
  g.font = '600 24px "JetBrains Mono", monospace';
  g.fillStyle = '#111';
  const lines = [];
  let line = '';
  skills.forEach((s) => {
    const next = line ? `${line}  ·  ${s}` : s;
    if (g.measureText(next).width > W - 640) {
      lines.push(line);
      line = s;
    } else line = next;
  });
  if (line) lines.push(line);
  lines.slice(0, 5).forEach((l, i) => g.fillText(l, W / 2, 740 + i * 38));
  g.textAlign = 'left';
  g.font = '600 26px "JetBrains Mono", monospace';
  g.fillText(`DATE: ${date.toLocaleDateString()}`, 130, H - 140);
  g.textAlign = 'right';
  g.fillText('circuitcraft · take tech apart', W - 130, H - 140);
  g.save();
  g.translate(W - 240, H - 330);
  g.rotate(-0.2);
  g.beginPath();
  for (let i = 0; i < 32; i += 1) {
    const r = i % 2 ? 72 : 86;
    const a = (Math.PI * 2 * i) / 32;
    g.lineTo(r * Math.cos(a), r * Math.sin(a));
  }
  g.closePath();
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = '#111';
  g.stroke();
  g.fillStyle = onColor;
  g.textAlign = 'center';
  g.font = '800 26px "Bricolage Grotesque", sans-serif';
  g.fillText('CERTIFIED', 0, -4);
  g.font = '700 16px "JetBrains Mono", monospace';
  g.fillText('ENGINEER', 0, 24);
  g.restore();
}

export function downloadCertificate(opts, filename) {
  const canvas = document.createElement('canvas');
  drawCertificate(canvas, opts);
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = filename;
  a.click();
}
