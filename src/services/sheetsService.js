// ============================================================
//  Ruknia App — Google Sheets Service (v1.7)
//  Fetches news data from Google Sheets via gviz JSON endpoint
// ============================================================

import { SHEETS_API_URL, SHEETS_CSV_URL } from '../constants/config';

/**
 * Parse the gviz JSONP response from Google Sheets.
 * Google wraps the JSON in:  google.visualization.Query.setResponse({...});
 */
const parseGvizResponse = (rawText) => {
  // Strip the JSONP wrapper
  const jsonString = rawText
    .replace(/^.*?google\.visualization\.Query\.setResponse\(/, '')
    .replace(/\);?\s*$/, '');

  const data = JSON.parse(jsonString);

  if (!data?.table?.rows) return [];

  const cols = data.table.cols.map((c) => c.label.toLowerCase().trim());

  return data.table.rows
    .map((row, index) => {
      const item = { _rowIndex: index };
      row.c.forEach((cell, i) => {
        item[cols[i]] = cell?.v ?? cell?.f ?? '';
      });
      return item;
    })
    .filter((item) => item.id || item.title); // skip empty rows
};

/**
 * Parse a raw CSV string into an array of objects.
 * Used as fallback if gviz endpoint fails.
 */
const parseCSV = (csvText) => {
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0]
    .split(',')
    .map((h) => h.replace(/^"|"$/g, '').toLowerCase().trim());

  return lines.slice(1).map((line, index) => {
    // Basic CSV parse — handles quoted commas
    const values = [];
    let current = '';
    let inQuotes = false;
    for (const char of line) {
      if (char === '"') { inQuotes = !inQuotes; continue; }
      if (char === ',' && !inQuotes) { values.push(current); current = ''; continue; }
      current += char;
    }
    values.push(current);

    const item = { _rowIndex: index };
    headers.forEach((h, i) => { item[h] = (values[i] ?? '').trim(); });
    return item;
  }).filter((item) => item.id || item.title);
};

/**
 * Main fetch function — tries gviz first, falls back to CSV.
 * Returns: Array of { id, title, content, image }
 */
export const fetchNews = async () => {
  // ── Primary: gviz JSON endpoint ──────────────────────────
  try {
    const response = await fetch(SHEETS_API_URL, {
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const text = await response.text();
    const news = parseGvizResponse(text);

    if (news.length > 0) return news;
    throw new Error('Empty gviz response');

  } catch (primaryError) {
    console.warn('[SheetsService] gviz failed, trying CSV fallback:', primaryError.message);
  }

  // ── Fallback: CSV export ──────────────────────────────────
  try {
    const response = await fetch(SHEETS_CSV_URL, {
      headers: { 'Cache-Control': 'no-cache' },
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const text = await response.text();
    return parseCSV(text);

  } catch (fallbackError) {
    console.error('[SheetsService] CSV fallback also failed:', fallbackError.message);
    throw new Error('Unable to fetch news. Please check your internet connection.');
  }
};
