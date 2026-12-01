/**
 * Gerador leve de QR Code em SVG para a demo do Hub Conversão Itacaré.
 * Usa `window.qrcode` (qrcode-generator via CDN) quando disponível e
 * oferece fallback determinístico offline para manter a UI intacta sem rede.
 */
(function (global) {
  function hashCode(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function isFinderCell(r, c, size) {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  }

  function fallbackMatrix(text) {
    const size = 21;
    let seed = hashCode(text || 'hub-itacare');
    const grid = [];
    for (let r = 0; r < size; r++) {
      const row = [];
      for (let c = 0; c < size; c++) {
        const finder = isFinderCell(r, c, size);
        if (finder !== null) {
          row.push(finder);
          continue;
        }
        const sep =
          (r === 7 && c < 8) ||
          (c === 7 && r < 8) ||
          (r === 7 && c >= size - 8) ||
          (c === size - 8 && r < 8) ||
          (r === size - 8 && c < 8) ||
          (c === 7 && r >= size - 8);
        if (sep) {
          row.push(false);
          continue;
        }
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        row.push((seed & 1) === 1);
      }
      grid.push(row);
    }
    return grid;
  }

  function buildQrSvg(text, options) {
    const opts = Object.assign({ size: 180, fg: '#0f172a', bg: '#ffffff', margin: 2 }, options || {});
    let matrix = null;

    if (typeof global.qrcode === 'function') {
      try {
        const qr = global.qrcode(0, 'M');
        qr.addData(String(text || 'https://h.itacare.app'));
        qr.make();
        const count = qr.getModuleCount();
        matrix = [];
        for (let r = 0; r < count; r++) {
          const row = [];
          for (let c = 0; c < count; c++) {
            row.push(qr.isDark(r, c));
          }
          matrix.push(row);
        }
      } catch (e) {
        matrix = null;
      }
    }

    if (!matrix) {
      matrix = fallbackMatrix(text);
    }

    const n = matrix.length;
    const total = n + opts.margin * 2;
    let rects = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          rects += `<rect x="${c + opts.margin}" y="${r + opts.margin}" width="1" height="1" rx="0.12" fill="${opts.fg}"/>`;
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${opts.size}" height="${opts.size}" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" rx="2" fill="${opts.bg}"/>${rects}</svg>`;
  }

  global.HubQR = {
    svg: buildQrSvg
  };
})(window);
