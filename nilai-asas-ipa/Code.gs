/**
 * LANDING PAGE NILAI ASAS IPA KELAS 9 - SMPN 10 YOGYAKARTA
 * Kunci pencarian: NIS + Nama. Sumber data: sheet "KELAS 9A" ... "KELAS 9G".
 * Dikembangkan oleh Edy Thomas
 */
const SPREADSHEET_ID = 'ISI_ID_SPREADSHEET_DI_SINI';
const NAMA_SHEET_AWAL = 'KELAS 9';                        // sheet yang dibaca: berawalan "KELAS 9"
const KKM = 75;
const INFO_REMEDIAL = 'Remedial dilaksanakan hari Selasa, 8 Desember 2026, pukul 08.00 - 11.00 di Geschool.';

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.nis !== undefined) {
    var out;
    try { out = cariNilai(p.nis, p.nama || ''); } catch (err) { out = { ok: false, pesan: 'Terjadi kesalahan, coba lagi.' }; }
    var json = JSON.stringify(out);
    var cb = String(p.callback || '');
    if (/^[A-Za-z_$][0-9A-Za-z_$]{0,40}$/.test(cb)) {
      return ContentService.createTextOutput(cb + '(' + json + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
    return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
  }
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Nilai ASAS IPA Kelas 9 - SMPN 10 Yogyakarta')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function norm_(s) { return String(s || '').toLowerCase().replace(/[^a-z]/g, ''); }
function words_(s) { return String(s || '').toLowerCase().split(/[^a-z]+/).filter(Boolean); }

function namaCocok_(input, data) {
  if (norm_(input) === norm_(data)) return true;
  const wi = words_(input), wd = words_(data);
  return wi.length >= 2 && wi.every(function (w) { return wd.indexOf(w) >= 0; });
}

function cariNilai(nis, nama) {
  nis = String(nis || '').trim();
  nama = String(nama || '').trim();
  if (!nis || !nama) return { ok: false, pesan: 'NIS dan Nama wajib diisi.' };

  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheets = ss.getSheets().filter(function (s) { return s.getName().toUpperCase().indexOf(NAMA_SHEET_AWAL) === 0; });

  for (var si = 0; si < sheets.length; si++) {
    const sh = sheets[si];
    const v = sh.getDataRange().getValues();
    // cari baris header (berisi sel "NIS")
    var h = -1, cNis = -1;
    for (var r = 0; r < Math.min(10, v.length) && h < 0; r++) {
      for (var c = 0; c < v[r].length; c++) {
        if (String(v[r][c]).trim().toUpperCase() === 'NIS') { h = r; cNis = c; break; }
      }
    }
    if (h < 0) continue;
    const idx = function (label) {
      for (var c = 0; c < v[h].length; c++) if (String(v[h][c]).trim().toUpperCase() === label) return c;
      return -1;
    };
    const cNama = idx('NAMA'), cNilai = idx('NILAI'), cBS = idx('BENAR/SALAH'), cMC = idx('MCMA'), cPG = idx('PILIHAN GANDA');
    var cKor = -1;
    for (var rr = h; rr < h + 3 && cKor < 0; rr++)
      for (var c2 = 0; c2 < v[rr].length; c2++) if (String(v[rr][c2]).trim().toUpperCase() === 'KOREKSI') { cKor = c2; break; }

    for (var i = h + 3; i < v.length; i++) {
      const row = v[i];
      if (!String(row[cNis]).trim() || isNaN(Number(row[cNis - 1]))) continue;
      if (String(row[cNis]).trim() !== nis) continue;
      if (!namaCocok_(nama, row[cNama])) continue;

      const nilai = Number(row[cNilai]);
      const pct = function (c) { const x = Number(row[c]); return c >= 0 && !isNaN(x) ? Math.round(x * 100) / 100 : null; };
      const lulus = nilai >= KKM;
      return {
        ok: true,
        nama: String(row[cNama]).trim(),
        nis: String(row[cNis]).trim(),
        kelas: sh.getName().replace(/^KELAS\s*/i, ''),
        nilai: Math.round(nilai * 100) / 100,
        kkm: KKM,
        ket: lulus ? 'BAIK' : 'REMEDIAL',
        benar: cKor >= 0 ? Number(row[cKor]) : null,
        salah: cKor >= 0 ? Number(row[cKor + 1]) : null,
        kosong: cKor >= 0 ? Number(row[cKor + 2]) : null,
        bs: pct(cBS), mcma: pct(cMC), pg: pct(cPG),
        info: lulus ? '' : INFO_REMEDIAL
      };
    }
  }
  return { ok: false, pesan: 'Data tidak ditemukan. Periksa kembali NIS dan penulisan nama (sesuai data sekolah).' };
}
