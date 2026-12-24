# MusicGameRating の楽曲DB

モバイル版を対象に、公開されている楽曲一覧とコミュニティの譜面定数を照合した。各CSVは UTF-8 で1譜面につき1行。既存のスコアとは `song_id:難易度` で紐づけるため、曲の表示名を直しても `song_id` は維持する。

| ゲーム | 対象 | 検索に表示する曲名 | 譜面 |
|---|---|---:|---:|
| [Arcaea](https://apps.apple.com/jp/app/arcaea/id1205999125) | 7.3.10 国際版 | 582 | 1,916 |
| [Phigros](https://apps.apple.com/jp/app/phigros/id1454809109) | 4.2.0 日本版 | 331 | 1,052 |
| [TAKUMI³](https://apps.apple.com/jp/app/id1491836718) | 7.8.6 | 281 | 1,008 |

## Arcaea

[7.3.10の配信](https://x.com/arcaea_jp/status/2135905081144799632) で5曲20譜面を追加した。全573曲と、別名で検索できるBYD譜面9件を登録している。

- 曲名、検索用の読み、難易度とレベルは [SkyEye-FAST/arcaea_wiki_data の国際版 songlist](https://github.com/SkyEye-FAST/arcaea_wiki_data/blob/a82550d97284156950337e90769472c7e792585c/output/intl/songs/songlist) を参照した。同名曲は作曲者やコラボ名で区別した。
- 7.3.10の新曲は、2026年12月24日に [Arcaea中文维基の定数速報](https://wiki.arcaea.cn/index.php?oldid=95657) と [譜面定数データ](https://wiki.arcaea.cn/index.php?oldid=95658) で5曲のFTR・ETRと「Everything」「Rαiden」のPST・PRSを確認した。「Rαiden」のETRは10.3から10.4に訂正した。残る6譜面の定数欄は未判明のため空欄。
- 7.3.1までの譜面定数は [CuSO4Deposit/ArcaeaSongDatabase の arcsong.json](https://github.com/CuSO4Deposit/ArcaeaSongDatabase/blob/e8cd73d41217ccd3129fd5a7552f09f534dd1ec6/arcsong.json) の rating を10で割った値。[Arcaea Wiki](https://wikiwiki.jp/arcaea/譜面定数表) と個別曲ページで変更箇所を確認した。
- 旧DBの曲IDは維持した。[Shades of Light in a Transcendent Realm](https://wikiwiki.jp/arcaea/Shades%20of%20Light%20in%20a%20Transcendent%20Realm) の定数8.3はFTRに修正した。旧DBのETR表記は、サイトが保存済みスコアとベスト枠CSVの読込時に変換する。

## Phigros

[Catrong/phi-plugin の info.csv](https://github.com/Catrong/phi-plugin/blob/6a24ef20ae6f1b24653418675f7c55571e3c447f/resources/info/info.csv) を2026年12月23日にサイト用の6列に変換した。[元リポジトリのライセンス](phi-plugin-LICENSE.txt) を同梱した。

- [日本版の楽曲一覧](https://wikiwiki.jp/phigros/楽曲一覧) に合わせ、中国本土限定曲、チュートリアル、旧譜面、イベント専用譜面を除外した。EZ、HD、IN、AT が対象。
- 曲IDはゲーム内IDから生成した。同名の Another Me は作曲者名を付けて区別した。元データに読み仮名がないため `reading` は空欄。
- [What do you want more than a Happy ending?](https://wikiwiki.jp/phigros/What%20do%20you%20want%20more%20than%20a%20Happy%20ending%3F) の EZ はレベル0、定数0.5で登録した。

## TAKUMI³

[デフォルト順の楽曲一覧](https://wikiwiki.jp/takumi_game/デフォルト順) の281曲について、[レベル順](https://wikiwiki.jp/takumi_game/レベル順) の難易度区分と譜面定数を登録した。7.8.4で追加された [PUPA](https://wikiwiki.jp/takumi_game/PUPA) までを含む。7.8.6の更新情報でも追加曲は同じ。段位とChart Lab専用の譜面は対象外。Normal、Hard、Masterは各281譜面、Insanityは130譜面、Ravageは35譜面。

- Lv.1～9の391譜面には、一覧の整数レベルを定数として使用した。[別の定数一覧](https://zh.moegirl.org.cn/TAKUMI3/曲目列表) にも掲載された363譜面ではすべて一致した。残る28譜面は日本語Wikiの区分に従った。
- Lv.10～12は[中難易度表](https://wikiwiki.jp/takumi_game/中難易度譜面レベル順) の0.5刻み、Lv.13以上は[高難易度表](https://wikiwiki.jp/takumi_game/高難易度譜面定数表) の0.1刻みを採用。表示レベルと定数は別の列に保存した。難易度の変更がデフォルト順の表に未反映の箇所はレベル順を優先した。
- [推し活手帳](https://oshikatsu-techo.com/games/takumi3/chart-constants)、[buu152/takumi3-rate](https://github.com/buu152/takumi3-rate/blob/64122c968b67e58689915725ddf5f3abb3a9f091/songData.js)、上記の別表とも比較した。譜面を特定できた計808件で定数が一致した。
- 曲IDは曲別Wikiページの識別名から生成し、同名の「OMG」は作曲者名を添えた。読み仮名は空欄。
- [レーティングシステム](https://wikiwiki.jp/takumi_game/レーティングシステム) に合わせ、各譜面のレートへの寄与分を合算する。上位40譜面がすべて100万点の場合の合計は21.112。
