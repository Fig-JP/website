# MusicGameRating の楽曲DB

2026年12月23日時点のモバイル版を対象に、公開されている楽曲一覧とコミュニティの譜面定数を照合した。CSVはどちらも UTF-8 で1譜面につき1行。既存のスコアとは `song_id:難易度` で紐づけるため、曲の表示名を直しても `song_id` は維持する。

| ゲーム | 対象 | 検索に表示する曲名 | 譜面 |
|---|---|---:|---:|
| [Arcaea](https://apps.apple.com/jp/app/arcaea/id1205999125) | 7.3.1 国際版 | 577 | 1,896 |
| [Phigros](https://apps.apple.com/jp/app/phigros/id1454809109) | 4.2.0 日本版 | 331 | 1,052 |

## Arcaea

[楽曲一覧](https://wikiwiki.jp/arcaea/パック順) の568曲と、別名で検索できるBYD譜面9件を登録した。7.3.0で追加されたアークナイツコラボまでを含む。7.3.1では収録曲に変更がない。[アップデート履歴](https://wikiwiki.jp/arcaea/アップデート履歴/v7.0.0～)

- 曲名、検索用の読み、難易度とレベルは [SkyEye-FAST/arcaea_wiki_data の国際版 songlist](https://github.com/SkyEye-FAST/arcaea_wiki_data/blob/0699885388465f90a3d1c20571f4a3b5359eacc8/output/intl/songs/songlist) を参照した。同名曲は作曲者やコラボ名で区別した。
- 譜面定数は [CuSO4Deposit/ArcaeaSongDatabase の arcsong.json](https://github.com/CuSO4Deposit/ArcaeaSongDatabase/blob/e8cd73d41217ccd3129fd5a7552f09f534dd1ec6/arcsong.json) の rating を10で割った値。[Arcaea Wiki](https://wikiwiki.jp/arcaea/譜面定数表) と個別曲ページで変更箇所を確認した。
- 旧DBの曲IDは維持した。[Shades of Light in a Transcendent Realm](https://wikiwiki.jp/arcaea/Shades%20of%20Light%20in%20a%20Transcendent%20Realm) の定数8.3はFTRに修正した。旧DBのETR表記は、サイトが保存済みスコアとベスト枠CSVの読込時に変換する。

## Phigros

[Catrong/phi-plugin の info.csv](https://github.com/Catrong/phi-plugin/blob/6a24ef20ae6f1b24653418675f7c55571e3c447f/resources/info/info.csv) を2026年12月23日にサイト用の6列に変換した。[元リポジトリのライセンス](phi-plugin-LICENSE.txt) を同梱した。

- [日本版の楽曲一覧](https://wikiwiki.jp/phigros/楽曲一覧) に合わせ、中国本土限定曲、チュートリアル、旧譜面、イベント専用譜面を除外した。EZ、HD、IN、AT が対象。
- 曲IDはゲーム内IDから生成した。同名の Another Me は作曲者名を付けて区別した。元データに読み仮名がないため `reading` は空欄。
- [What do you want more than a Happy ending?](https://wikiwiki.jp/phigros/What%20do%20you%20want%20more%20than%20a%20Happy%20ending%3F) の EZ はレベル0、定数0.5で登録した。
