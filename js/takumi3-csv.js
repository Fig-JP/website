(function (global) {
    'use strict';

    const csv = typeof module !== 'undefined' && module.exports
        ? require('./arcaea-csv.js')
        : global.ArcaeaCsv;
    const DIFFICULTIES = ['Normal', 'Hard', 'Master', 'Insanity', 'Ravage'];
    const labels = new Map(DIFFICULTIES.map(label => [label.toUpperCase(), label]));

    // 共通のCSVパーサーが大文字に変換した難易度を、従来の保存データの表記に戻す。
    function parseDatabase(text) {
        return csv.parseDatabase(text).map(row => ({
            ...row, difficulty: labels.get(row.difficulty) || row.difficulty
        }));
    }

    function validateRows(rows) {
        const errors = csv.validateRows(rows, Array.from(labels.keys()));
        if (!rows.length) errors.push('譜面がありません');
        for (const row of rows) {
            if (!Number.isFinite(row.constant) || row.constant <= 0) {
                errors.push(`${row._row}行目: 譜面定数には正の数が必要です`);
            }
        }
        return errors;
    }

    function search(songs, value) {
        const query = csv.normalizeSearchText(value.trim());
        const starts = song => csv.normalizeSearchText(song.title).startsWith(query);
        return songs.filter(song => !query || csv.matchesSearchText(song.title + '\n' + song.reading, query))
            .sort((a, b) => Number(starts(b)) - Number(starts(a)) || a.title.localeCompare(b.title, 'ja'))
            .slice(0, 30);
    }

    const api = {
        DIFFICULTIES, parseDatabase, validateRows, search,
        parseCsv: csv.parseCsv,
        groupSongs: csv.groupSongs
    };
    global.Takumi3Csv = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
