(function (global) {
    'use strict';

    // 両ゲームの楽曲DBは同じ6列。ブラウザでは arcaea-csv.js を先に読み込む。
    const csv = typeof module !== 'undefined' && module.exports
        ? require('./arcaea-csv.js')
        : global.ArcaeaCsv;
    const DIFFICULTIES = ['EZ', 'HD', 'IN', 'AT'];

    function validateRows(rows) {
        const errors = csv.validateRows(rows, DIFFICULTIES);
        rows.forEach((row, index) => {
            // Phigrosの計算画面は全譜面に定数があることを前提としている。
            if (row.constant == null || row.constant === '' || row.constant <= 0) {
                errors.push(`${row._row || index + 2}行目: 正の譜面定数を指定してください`);
            }
        });
        return errors;
    }

    function groupSongs(rows) {
        // 既存のPhigros画面では曲名を song として参照する。
        return csv.groupSongs(rows).map(song => ({ ...song, song: song.title }));
    }

    const api = {
        DIFFICULTIES,
        parseCsv: csv.parseCsv,
        parseDatabase: csv.parseDatabase,
        normalizeSearchText: csv.normalizeSearchText,
        validateRows,
        groupSongs
    };
    global.PhigrosCsv = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
