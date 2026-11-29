function cardTextLines(context, text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const nextLine = line ? `${line} ${word}` : word;
    if (line && context.measureText(nextLine).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = nextLine;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawResultCard(canvas, unit) {
  canvas.width = 1200;
  canvas.height = 630;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable');

  const paper = '#fcf8ef';
  const signal = '#ffe2c9';
  const display = 'Bahnschrift, "Aptos Display", "Arial Narrow", Arial, sans-serif';
  const body = 'Aptos, "Segoe UI", Arial, sans-serif';
  const margin = 64;
  const textWidth = 806;

  context.textBaseline = 'top';
  context.fillStyle = '#202e36';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#a92f26';
  context.fillRect(0, 0, 16, canvas.height);
  context.fillRect(914, 139, 222, 375);

  context.fillStyle = '#89938e';
  context.fillRect(margin, 108, 1072, 1);
  context.fillRect(margin, 544, 1072, 1);

  context.fillStyle = signal;
  context.font = `700 25px ${display}`;
  context.fillText('NIKKE WAIFU PICKER', margin, 55);
  context.textAlign = 'right';
  context.fillText('OUTPOST COMPATIBILITY FILE', 1136, 55);
  context.textAlign = 'left';

  context.font = `700 26px ${body}`;
  context.fillText('Your match', margin, 149);

  context.fillStyle = paper;
  context.font = `800 76px ${display}`;
  const nameLines = cardTextLines(context, unit.name, textWidth);
  nameLines.forEach((line, index) => context.fillText(line, margin, 190 + index * 76, textWidth));

  const squadY = 203 + nameLines.length * 76;
  context.fillStyle = signal;
  context.font = `700 27px ${body}`;
  context.fillText(`Squad · ${unit.squad}`, margin, squadY, textWidth);

  context.fillStyle = paper;
  context.font = `400 29px ${body}`;
  cardTextLines(context, unit.description, textWidth).forEach((line, index) => {
    context.fillText(line, margin, squadY + 50 + index * 38, textWidth);
  });

  context.font = `600 24px ${body}`;
  context.fillText('pitpe12.github.io/NikkeWaifuPicker/', margin, 567);
  context.textAlign = 'right';
  context.fillText('Unofficial fan quiz', 1136, 567);

  context.lineWidth = 9;
  context.strokeStyle = signal;
  context.beginPath();
  context.ellipse(1005, 326, 48, 100, -0.4, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.ellipse(1045, 326, 48, 100, 0.4, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = signal;
  context.beginPath();
  context.moveTo(1025, 305);
  context.lineTo(1046, 326);
  context.lineTo(1025, 347);
  context.lineTo(1004, 326);
  context.closePath();
  context.fill();
}

function downloadResultCard(unit) {
  const canvas = document.createElement('canvas');
  drawResultCard(canvas, unit);
  const image = canvas.toDataURL('image/png');
  if (!image.startsWith('data:image/png;')) throw new Error('Could not encode result card');

  const link = document.createElement('a');
  link.download = `nikke-waifu-picker-${unit.id}.png`;
  link.href = image;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
  }
}
