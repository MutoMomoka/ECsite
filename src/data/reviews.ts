// src/data/reviews.ts

export type Review = {
  id: number
  user: string
  rating: number
  comment: string
  height: string
  purchasedSize: string
}

// ------------------ 上（アウター / ニットなど）のレビュー ------------------ //

export const MEN_TOP_REVIEWS: Review[] = [
  {
    id: 1,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: 'とにかく軽くて暖かいです。通学用のアウターとしてほぼ毎日着ています。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 2,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: 'ジャケットのラインがきれいで、ビジネスカジュアルにも使えました。',
    height: '175cm',
    purchasedSize: 'L'
  },
  {
    id: 3,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: 'ニットのチクチク感もなく、素肌に着ても気になりませんでした。',
    height: '168cm',
    purchasedSize: 'M'
  },
  {
    id: 4,
    user: '投稿者 40代前半 男性',
    rating: 5,
    comment: '落ち着いた色味でオンオフどちらでも使いやすいです。長く着られそう。',
    height: '172cm',
    purchasedSize: 'L'
  },
  {
    id: 5,
    user: '投稿者 10代後半 男性',
    rating: 4,
    comment: '写真より少しオーバーサイズ気味でしたが、今っぽく着られて満足です。',
    height: '178cm',
    purchasedSize: 'L'
  },
  {
    id: 6,
    user: '投稿者 30代後半 男性',
    rating: 5,
    comment: 'インナーを着込んでも着ぶくれしないシルエットで気に入っています。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 7,
    user: '投稿者 20代後半 男性',
    rating: 3,
    comment: '生地はしっかりしていますが、袖がやや長めに感じました。',
    height: '165cm',
    purchasedSize: 'M'
  },
  {
    id: 8,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: 'フードの形がきれいで、前を開けて着ても収まりが良いです。',
    height: '180cm',
    purchasedSize: 'L'
  },
  {
    id: 9,
    user: '投稿者 40代後半 男性',
    rating: 4,
    comment: '厚手ですが重さはそこまで気になりません。真冬でも活躍しそうです。',
    height: '173cm',
    purchasedSize: 'L'
  },
  {
    id: 10,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: '首元までしっかり閉まるので、自転車通学でも風を通しませんでした。',
    height: '167cm',
    purchasedSize: 'M'
  },
  {
    id: 11,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: '色味が絶妙で、手持ちのパンツどれに合わせても馴染みます。',
    height: '177cm',
    purchasedSize: 'L'
  },
  {
    id: 12,
    user: '投稿者 20代前半 男性',
    rating: 3,
    comment: '思っていたより薄手でしたが、春秋のライトアウターとしてちょうど良いです。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 13,
    user: '投稿者 30代後半 男性',
    rating: 4,
    comment: '肩周りがラクで、長時間着ていても疲れません。出張のときにも持っていきます。',
    height: '174cm',
    purchasedSize: 'L'
  },
  {
    id: 14,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: 'リブのテンションがちょうど良く、袖まくりしても落ちてこないのが地味にうれしい。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 15,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'シンプルなデザインなので、インナー次第で雰囲気を変えられます。',
    height: '176cm',
    purchasedSize: 'L'
  },
  {
    id: 16,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: 'ポケット位置が絶妙で、スマホを入れてもシルエットが崩れにくいです。',
    height: '181cm',
    purchasedSize: 'L'
  },
  {
    id: 17,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: '裏起毛がふわふわで、インナーはTシャツだけでも十分暖かかったです。',
    height: '166cm',
    purchasedSize: 'M'
  },
  {
    id: 18,
    user: '投稿者 30代後半 男性',
    rating: 3,
    comment: '洗濯すると少しだけ毛羽立ちが出ましたが、許容範囲です。',
    height: '172cm',
    purchasedSize: 'M'
  },
  {
    id: 19,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: '首元の開き具合がちょうどよく、シャツをインしてもきれいに見えます。',
    height: '179cm',
    purchasedSize: 'L'
  },
  {
    id: 20,
    user: '投稿者 40代後半 男性',
    rating: 5,
    comment: '縫製がしっかりしていて、高級感があります。この価格なら大満足です。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 21,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: '厚みのあるニットですが、コートの中にも収まりが良いです。',
    height: '178cm',
    purchasedSize: 'L'
  },
  {
    id: 22,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: '身幅に少しゆとりがあるので、中にパーカーを重ねても着られました。',
    height: '173cm',
    purchasedSize: 'L'
  },
  {
    id: 23,
    user: '投稿者 30代後半 男性',
    rating: 5,
    comment: '家で手洗いできるのが助かります。ヘビロテしても型崩れしにくい印象です。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 24,
    user: '投稿者 20代後半 男性',
    rating: 3,
    comment: '色はきれいですが、もう少し丈が短い方が好みでした。',
    height: '182cm',
    purchasedSize: 'L'
  },
  {
    id: 25,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: '肩幅広めですが、窮屈さは感じませんでした。ゆったり着たい人はワンサイズ上でも良さそう。',
    height: '177cm',
    purchasedSize: 'L'
  },
  {
    id: 26,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: '裏地がつるっとしていて、インナーとの摩擦が少なく着脱しやすいです。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 27,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: 'ジッパーの開閉がスムーズで、ストレスなく使えます。',
    height: '168cm',
    purchasedSize: 'M'
  },
  {
    id: 28,
    user: '投稿者 30代後半 男性',
    rating: 4,
    comment: '袖口のリブがしっかりしているので、冷たい風が入りにくいです。',
    height: '175cm',
    purchasedSize: 'L'
  },
  {
    id: 29,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: '色違いでリピート購入しました。シンプルで着回し力が高いです。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 30,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: '少し重さはありますが、その分しっかり防寒できるので気に入っています。',
    height: '174cm',
    purchasedSize: 'L'
  }
]

// ------------------ 下（パンツ / スラックス）のレビュー ------------------ //

export const MEN_BOTTOM_REVIEWS: Review[] = [
  {
    id: 101,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: '太もも周りに適度なゆとりがあって動きやすいです。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 102,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: '裾の長さがちょうどよく、ロールアップしなくてもスッキリ履けました。',
    height: '176cm',
    purchasedSize: 'L'
  },
  {
    id: 103,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: 'ストレッチが効いていて長時間座っていてもラクです。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 104,
    user: '投稿者 40代前半 男性',
    rating: 5,
    comment: 'センタープレスがきれいで、仕事用のスラックスとして重宝しています。',
    height: '173cm',
    purchasedSize: 'L'
  },
  {
    id: 105,
    user: '投稿者 10代後半 男性',
    rating: 4,
    comment: 'ウエストがゴムで楽なのに、見た目はきちんとしていて良いです。',
    height: '165cm',
    purchasedSize: 'M'
  },
  {
    id: 106,
    user: '投稿者 30代後半 男性',
    rating: 3,
    comment: '少し細身のシルエットなので、太ももががっしりしている人はワンサイズ上げても良さそう。',
    height: '178cm',
    purchasedSize: 'L'
  },
  {
    id: 107,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: '生地にハリがあって、高見えするパンツだと思います。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 108,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: '洗濯してもシワになりにくく、アイロンなしで履けるのがありがたいです。',
    height: '174cm',
    purchasedSize: 'L'
  },
  {
    id: 109,
    user: '投稿者 40代後半 男性',
    rating: 4,
    comment: '裾幅が絶妙で、スニーカーにも革靴にも合わせやすいです。',
    height: '172cm',
    purchasedSize: 'L'
  },
  {
    id: 110,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: 'ウエストコードが内側に付いていて、トップスをタックインしてもすっきり見えます。',
    height: '168cm',
    purchasedSize: 'M'
  },
  {
    id: 111,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: 'ヒップ周りがきれいに見えるカットで、後ろ姿がすっきりします。',
    height: '179cm',
    purchasedSize: 'L'
  },
  {
    id: 112,
    user: '投稿者 20代前半 男性',
    rating: 3,
    comment: '生地はしっかりしていますが、真夏は少し暑いかもしれません。',
    height: '172cm',
    purchasedSize: 'M'
  },
  {
    id: 113,
    user: '投稿者 30代後半 男性',
    rating: 5,
    comment: 'テーパード具合が絶妙で、足が細く長く見えます。',
    height: '175cm',
    purchasedSize: 'L'
  },
  {
    id: 114,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: 'ベルトなしでも落ちてこないフィット感で、リモートワークの日にも重宝しています。',
    height: '167cm',
    purchasedSize: 'M'
  },
  {
    id: 115,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'ポケットが深くて財布を入れても安心です。型崩れもしにくいです。',
    height: '176cm',
    purchasedSize: 'L'
  },
  {
    id: 116,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: '裾上げ済みで届くので、そのまますぐ履けて助かりました。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 117,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: 'シンプルなブラックなので、1本持っておくとかなり使い回せます。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 118,
    user: '投稿者 30代後半 男性',
    rating: 3,
    comment: 'ウエスト周りはちょうど良いですが、ふくらはぎがややピタッとします。',
    height: '180cm',
    purchasedSize: 'L'
  },
  {
    id: 119,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: 'シワになりにくいので、旅行時にも小さく畳んで持っていけました。',
    height: '173cm',
    purchasedSize: 'M'
  },
  {
    id: 120,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: '腰回りに程よく余裕があり、食事のあとも苦しくなりません。',
    height: '178cm',
    purchasedSize: 'L'
  },
  {
    id: 121,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: '生地に少し光沢感があり、カジュアルすぎない印象で気に入っています。',
    height: '174cm',
    purchasedSize: 'L'
  },
  {
    id: 122,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: 'スニーカーに合わせると裾がワンクッションする程度でちょうど良い丈感でした。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 123,
    user: '投稿者 30代後半 男性',
    rating: 4,
    comment: 'ベルトループが太めで、レザーベルトとの相性が良いです。',
    height: '177cm',
    purchasedSize: 'L'
  },
  {
    id: 124,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: '立ったり座ったりを繰り返しても膝が出にくく、きれいな形を保てます。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 125,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'ややゆったりめのストレートシルエットで、体型を選ばず履けそうです。',
    height: '173cm',
    purchasedSize: 'L'
  },
  {
    id: 126,
    user: '投稿者 30代前半 男性',
    rating: 3,
    comment: 'ポケットの袋布が少し薄めなので、鍵を入れるとシルエットに響きます。',
    height: '179cm',
    purchasedSize: 'L'
  },
  {
    id: 127,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: 'ワイドすぎないワイドパンツで、初めて挑戦する人にもおすすめです。',
    height: '168cm',
    purchasedSize: 'M'
  },
  {
    id: 128,
    user: '投稿者 30代後半 男性',
    rating: 4,
    comment: '裏起毛タイプを選びましたが、とても暖かく冬場の通勤が快適になりました。',
    height: '175cm',
    purchasedSize: 'L'
  },
  {
    id: 129,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: '生地の厚みがちょうど良く、オールシーズン使えそうな印象です。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 130,
    user: '投稿者 40代前半 男性',
    rating: 5,
    comment: '動きやすさときちんと感のバランスが良く、リピート検討中です。',
    height: '176cm',
    purchasedSize: 'L'
  }
]

// ------------------ 靴のレビュー ------------------ //

export const MEN_SHOES_REVIEWS: Review[] = [
  {
    id: 201,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: 'クッション性が高く、一日中歩いても足裏が痛くなりませんでした。',
    height: '172cm',
    purchasedSize: 'M'
  },
  {
    id: 202,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: 'いつものサイズでちょうど良かったです。横幅もきつくありません。',
    height: '175cm',
    purchasedSize: 'M'
  },
  {
    id: 203,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: 'レザーの質感が良く、カジュアルにもきれいめにも合わせられます。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 204,
    user: '投稿者 40代前半 男性',
    rating: 5,
    comment: '軽くて履きやすいので、出張時の移動用としても重宝しています。',
    height: '178cm',
    purchasedSize: 'L'
  },
  {
    id: 205,
    user: '投稿者 10代後半 男性',
    rating: 4,
    comment: '靴紐をしっかり締めるとフィット感が増して走っても脱げません。',
    height: '167cm',
    purchasedSize: 'S'
  },
  {
    id: 206,
    user: '投稿者 30代後半 男性',
    rating: 3,
    comment: '甲高なので少しタイトに感じましたが、履き慣れると馴染んできました。',
    height: '173cm',
    purchasedSize: 'M'
  },
  {
    id: 207,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: 'ソールのグリップ力が高く、雨の日でも安心して履けます。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 208,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: 'インソールがふかふかで、立ち仕事の日も疲れがかなり軽減されました。',
    height: '180cm',
    purchasedSize: 'L'
  },
  {
    id: 209,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'シンプルなデザインなのでスーツにも合わせやすいです。',
    height: '172cm',
    purchasedSize: 'M'
  },
  {
    id: 210,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: '履き口が柔らかく、靴擦れせずに初日からガンガン歩けました。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 211,
    user: '投稿者 30代前半 男性',
    rating: 4,
    comment: 'つま先が少し細めのデザインですが、見た目がスマートで気に入っています。',
    height: '177cm',
    purchasedSize: 'L'
  },
  {
    id: 212,
    user: '投稿者 20代前半 男性',
    rating: 3,
    comment: '防水仕様とありましたが、強い雨の日は少し染みてきました。小雨程度なら問題なさそうです。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 213,
    user: '投稿者 30代後半 男性',
    rating: 5,
    comment: '土踏まずのサポートがしっかりしていて、長距離の移動でも快適でした。',
    height: '180cm',
    purchasedSize: 'L'
  },
  {
    id: 214,
    user: '投稿者 20代後半 男性',
    rating: 4,
    comment: 'シューレースを変えると雰囲気が変わるので、コーデに合わせて楽しんでいます。',
    height: '173cm',
    purchasedSize: 'M'
  },
  {
    id: 215,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'ソールの減りも遅く、半年ほど履いていますがまだまだ現役です。',
    height: '176cm',
    purchasedSize: 'L'
  },
  {
    id: 216,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: '革が柔らかく、最初から足に馴染む感じでした。仕事用に追加で購入予定です。',
    height: '174cm',
    purchasedSize: 'M'
  },
  {
    id: 217,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: 'ソックスを厚めに履きたかったので、ハーフサイズ上を選んでちょうど良かったです。',
    height: '168cm',
    purchasedSize: 'M'
  },
  {
    id: 218,
    user: '投稿者 30代後半 男性',
    rating: 3,
    comment: '靴底が少し硬めで、慣れるまでかかとが疲れました。インソールを入れて調整しています。',
    height: '182cm',
    purchasedSize: 'L'
  },
  {
    id: 219,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: '白スニーカーですが汚れが落としやすく、ケアも簡単でした。',
    height: '171cm',
    purchasedSize: 'M'
  },
  {
    id: 220,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'シューホールが多めで、甲のフィット感を細かく調整できます。',
    height: '179cm',
    purchasedSize: 'L'
  },
  {
    id: 221,
    user: '投稿者 30代前半 男性',
    rating: 5,
    comment: 'ビジネス用に購入。見た目はドレスシューズですが、スニーカーのような履き心地です。',
    height: '175cm',
    purchasedSize: 'M'
  },
  {
    id: 222,
    user: '投稿者 20代前半 男性',
    rating: 4,
    comment: '少し重さはありますが、その分ソールがしっかりしていて安心感があります。',
    height: '170cm',
    purchasedSize: 'M'
  },
  {
    id: 223,
    user: '投稿者 30代後半 男性',
    rating: 4,
    comment: 'かかとのホールド感が良く、靴の中で足が前に滑りにくいです。',
    height: '178cm',
    purchasedSize: 'L'
  },
  {
    id: 224,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: '休日はこればかり履いています。どんなパンツにも合わせやすいデザインです。',
    height: '172cm',
    purchasedSize: 'M'
  },
  {
    id: 225,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: 'レザー部分にクリームを塗るとツヤが出て、高級感が増しました。',
    height: '176cm',
    purchasedSize: 'L'
  },
  {
    id: 226,
    user: '投稿者 30代前半 男性',
    rating: 3,
    comment: '幅広の足にはややタイトかもしれません。ハーフサイズ上げても良かったかも。',
    height: '181cm',
    purchasedSize: 'L'
  },
  {
    id: 227,
    user: '投稿者 20代前半 男性',
    rating: 5,
    comment: '通気性が良く、夏場でも蒸れにくいと感じました。',
    height: '169cm',
    purchasedSize: 'M'
  },
  {
    id: 228,
    user: '投稿者 30代後半 男性',
    rating: 4,
    comment: '靴紐がほどけにくい素材で、結び直す回数が減りました。',
    height: '177cm',
    purchasedSize: 'L'
  },
  {
    id: 229,
    user: '投稿者 20代後半 男性',
    rating: 5,
    comment: 'アウトドア用に購入。凸凹した道でもしっかりグリップしてくれます。',
    height: '174cm',
    purchasedSize: 'M'
  },
  {
    id: 230,
    user: '投稿者 40代前半 男性',
    rating: 4,
    comment: '雨の日用としても使えるデザインで、1足で何役もこなしてくれます。',
    height: '178cm',
    purchasedSize: 'L'
  }
]

// ------------------ 上（アウター / ニットなど）女性のレビュー ------------------ //

export const WOMEN_TOP_REVIEWS: Review[] = [
  {
    id: 301,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: '軽くて羽織りやすく、通学用のアウターとして毎日着ています。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 302,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: 'ジャケットのシルエットがきれいで、オフィスカジュアルにぴったりです。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 303,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: 'ニットでもチクチクせず、素肌の上からでも快適に着られました。',
    height: '155cm',
    purchasedSize: 'S'
  },
  {
    id: 304,
    user: '投稿者 40代前半 女性',
    rating: 5,
    comment: '落ち着いた色味で長く使えそうです。肌なじみも良くてお気に入りです。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 305,
    user: '投稿者 10代後半 女性',
    rating: 4,
    comment: 'オーバーサイズで着たかったのでワンサイズ上げました。理想通りのシルエットでした。',
    height: '163cm',
    purchasedSize: 'L'
  },
  {
    id: 306,
    user: '投稿者 30代後半 女性',
    rating: 5,
    comment: 'インナーを重ね着しても肩まわりが窮屈にならず、冬場も活躍しそうです。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 307,
    user: '投稿者 20代後半 女性',
    rating: 3,
    comment: '袖が少し長めでしたが、折り返して着れば問題ありませんでした。',
    height: '154cm',
    purchasedSize: 'S'
  },
  {
    id: 308,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: 'フードの形がきれいで、前を開けて羽織ってもバランスよく見えます。',
    height: '167cm',
    purchasedSize: 'M'
  },
  {
    id: 309,
    user: '投稿者 40代後半 女性',
    rating: 4,
    comment: '厚みはありますが重さは気になりません。通勤の防寒にぴったりです。',
    height: '161cm',
    purchasedSize: 'M'
  },
  {
    id: 310,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: '首元までしっかり閉まるので、自転車でも風が入りにくく助かっています。',
    height: '156cm',
    purchasedSize: 'S'
  },
  {
    id: 311,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: 'くすみカラーがかわいくて、どのボトムスとも合わせやすいです。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 312,
    user: '投稿者 20代前半 女性',
    rating: 3,
    comment: '思っていたより薄手でしたが、春秋のライトアウターとして使えそうです。',
    height: '164cm',
    purchasedSize: 'M'
  },
  {
    id: 313,
    user: '投稿者 30代後半 女性',
    rating: 4,
    comment: '肩が落ちるデザインで、さっと羽織るだけでこなれた雰囲気になります。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 314,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: '袖口のリブがしっかりしていて、冷たい風を通さないのが良いです。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 315,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: 'シンプルなデザインなので、ストールやアクセサリーでアレンジしやすいです。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 316,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: '裏地がつるっとしていて、ニットの上からでも袖を通しやすいです。',
    height: '165cm',
    purchasedSize: 'M'
  },
  {
    id: 317,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: '裏起毛がふわふわで、とてもあたたかいです。真冬の夜の外出でも安心でした。',
    height: '157cm',
    purchasedSize: 'S'
  },
  {
    id: 318,
    user: '投稿者 30代後半 女性',
    rating: 3,
    comment: '洗濯したあと少し毛羽立ちましたが、デザインが気に入っているので許容範囲です。',
    height: '161cm',
    purchasedSize: 'M'
  },
  {
    id: 319,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: '首元の開き具合がちょうどよく、タートルネックとも相性が良いです。',
    height: '166cm',
    purchasedSize: 'M'
  },
  {
    id: 320,
    user: '投稿者 40代前半 女性',
    rating: 5,
    comment: '縫製がきれいで安っぽく見えません。価格以上のクオリティだと思います。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 321,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: '厚手のニットですが、コートの中に着てもごわつかずスッキリ見えました。',
    height: '163cm',
    purchasedSize: 'L'
  },
  {
    id: 322,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: '身幅にゆとりがあるので、中にスウェットを着ても動きやすいです。',
    height: '155cm',
    purchasedSize: 'M'
  },
  {
    id: 323,
    user: '投稿者 30代後半 女性',
    rating: 5,
    comment: '手洗いできるのがうれしいです。何度か洗いましたが形崩れしていません。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 324,
    user: '投稿者 20代後半 女性',
    rating: 3,
    comment: '丈が少し長めで、低身長だとワンピースっぽく見えることもあります。',
    height: '152cm',
    purchasedSize: 'S'
  },
  {
    id: 325,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: '二の腕まわりがゆったりしていて、体型カバーにもなってうれしいです。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 326,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: 'チャックの開閉がスムーズでストレスがありません。ポケットも大きくて便利です。',
    height: '164cm',
    purchasedSize: 'M'
  },
  {
    id: 327,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: 'シンプルですが、袖のボリュームがさりげなくてかわいいです。',
    height: '157cm',
    purchasedSize: 'S'
  },
  {
    id: 328,
    user: '投稿者 30代後半 女性',
    rating: 4,
    comment: '袖をまくっても落ちてこないので、家事のときにもそのまま着ていられます。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 329,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: '色違いで購入しました。どちらも使いやすくてヘビロテ中です。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 330,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: 'やや重さはありますが、そのぶんしっかり暖かく、防寒性は抜群です。',
    height: '161cm',
    purchasedSize: 'M'
  }
]

// ------------------ 下（パンツ / スカートなど）女性のレビュー ------------------ //

export const WOMEN_BOTTOM_REVIEWS: Review[] = [
  {
    id: 401,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: 'ウエストゴムで楽なのに、きちんと見えするシルエットがうれしいです。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 402,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: '裾の長さがちょうどよく、フラットシューズにも合わせやすいです。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 403,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: 'ストレッチが効いていて、一日デスクワークでも窮屈さを感じませんでした。',
    height: '155cm',
    purchasedSize: 'S'
  },
  {
    id: 404,
    user: '投稿者 40代前半 女性',
    rating: 5,
    comment: 'センタープレスのおかげで脚がまっすぐきれいに見えます。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 405,
    user: '投稿者 10代後半 女性',
    rating: 4,
    comment: '腰回りに余裕があり、しゃがんだときもお腹が苦しくなりません。',
    height: '157cm',
    purchasedSize: 'S'
  },
  {
    id: 406,
    user: '投稿者 30代後半 女性',
    rating: 3,
    comment: 'やや細身のラインなので、太ももが気になる人はワンサイズ上げても良さそうです。',
    height: '165cm',
    purchasedSize: 'L'
  },
  {
    id: 407,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: 'ハイウエストでスタイルアップして見えます。トップスをインするとバランス◎です。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 408,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: 'シワになりにくい素材で、旅行にも持っていきやすいです。',
    height: '163cm',
    purchasedSize: 'M'
  },
  {
    id: 409,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: '裾幅が広すぎず細すぎずで、パンプスにもスニーカーにも合わせやすい形です。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 410,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: 'ウエストの紐が内側についていて、トップスをインしてもすっきり見えます。',
    height: '156cm',
    purchasedSize: 'S'
  },
  {
    id: 411,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: 'ヒップラインを拾いすぎず、後ろ姿に自信が持てるシルエットでした。',
    height: '164cm',
    purchasedSize: 'M'
  },
  {
    id: 412,
    user: '投稿者 20代前半 女性',
    rating: 3,
    comment: '生地がしっかりしているぶん、真夏は少し暑いかもしれません。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 413,
    user: '投稿者 30代後半 女性',
    rating: 5,
    comment: 'テーパードラインがきれいで、オフィスでも浮かないデザインです。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 414,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: 'ロングスカートですが、階段の上り下りもしやすいほどよいボリューム感です。',
    height: '157cm',
    purchasedSize: 'M'
  },
  {
    id: 415,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: 'ポケットが深くてスマホもすっぽり入り、実用性もばっちりです。',
    height: '161cm',
    purchasedSize: 'M'
  },
  {
    id: 416,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: '裾上げ不要の長さで届いたのがうれしいです。すぐに履いて出かけられました。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 417,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: 'ベーシックなカラーでどんなトップスにも合わせやすく、出番が多いです。',
    height: '154cm',
    purchasedSize: 'S'
  },
  {
    id: 418,
    user: '投稿者 30代後半 女性',
    rating: 3,
    comment: 'ウエストはちょうど良いですが、ふくらはぎ部分が少しタイトに感じました。',
    height: '166cm',
    purchasedSize: 'L'
  },
  {
    id: 419,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: 'シワになりにくいので、座り仕事でも見た目がきれいなまま保てます。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 420,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: '裏起毛タイプを選びましたが、とても暖かく冬の通勤が快適になりました。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 421,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: 'ほのかな光沢感があり、カジュアルすぎない印象で使いやすいです。',
    height: '165cm',
    purchasedSize: 'M'
  },
  {
    id: 422,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: 'スニーカーと合わせたときに、裾が少しクッションするくらいの丈感でした。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 423,
    user: '投稿者 30代後半 女性',
    rating: 4,
    comment: '太めのベルトループで、太幅のベルトも通しやすいです。',
    height: '163cm',
    purchasedSize: 'M'
  },
  {
    id: 424,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: '座ったときにも膝周りにゆとりがあり、長時間の移動も楽でした。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 425,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: 'ワイドすぎないワイドパンツで、体型を選ばず履けそうです。',
    height: '161cm',
    purchasedSize: 'M'
  },
  {
    id: 426,
    user: '投稿者 30代前半 女性',
    rating: 3,
    comment: 'ポケットの布が少し薄めで、鍵を入れるとラインに響きました。',
    height: '164cm',
    purchasedSize: 'M'
  },
  {
    id: 427,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: 'プリーツスカートですが広がりすぎず、大人っぽく着られます。',
    height: '156cm',
    purchasedSize: 'S'
  },
  {
    id: 428,
    user: '投稿者 30代後半 女性',
    rating: 4,
    comment: '裏地付きで透け感を気にせず履けるので、オフィスにも使えます。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 429,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: 'シーズンレスで使えそうな生地感で、ロングシーズン活躍しそうです。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 430,
    user: '投稿者 40代前半 女性',
    rating: 5,
    comment: '動きやすさときちんと感のバランスが良く、色違いの購入も検討しています。',
    height: '162cm',
    purchasedSize: 'M'
  }
]

// ------------------ 靴（パンプス / スニーカーなど）女性のレビュー ------------------ //

export const WOMEN_SHOES_REVIEWS: Review[] = [
  {
    id: 501,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: '一日中歩き回っても足が痛くならず、旅行用の靴として大活躍でした。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 502,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: 'いつものサイズでぴったりでした。横幅も窮屈さはありません。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 503,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: 'レザーの質感がきれいで、カジュアルにもきれいめにも合わせやすいです。',
    height: '155cm',
    purchasedSize: 'S'
  },
  {
    id: 504,
    user: '投稿者 40代前半 女性',
    rating: 5,
    comment: '軽くて履きやすく、通勤の行き帰りも足が疲れにくくなりました。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 505,
    user: '投稿者 10代後半 女性',
    rating: 4,
    comment: '靴紐をしっかり締めるとフィット感が増して、走っても脱げません。',
    height: '157cm',
    purchasedSize: 'M'
  },
  {
    id: 506,
    user: '投稿者 30代後半 女性',
    rating: 3,
    comment: '甲高なので、最初は少しきつく感じましたが、何度か履くうちに馴染んできました。',
    height: '163cm',
    purchasedSize: 'L'
  },
  {
    id: 507,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: 'ソールのグリップ力が高く、雨の日でも滑りにくいと感じました。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 508,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: 'インソールがふかふかで、立ち仕事の日もかなり楽になりました。',
    height: '165cm',
    purchasedSize: 'L'
  },
  {
    id: 509,
    user: '投稿者 40代後半 女性',
    rating: 4,
    comment: 'シンプルなデザインで、スーツにもワンピースにも合わせやすいです。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 510,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: 'かかとのクッションがしっかりしていて、靴擦れせずに履けました。',
    height: '156cm',
    purchasedSize: 'S'
  },
  {
    id: 511,
    user: '投稿者 30代前半 女性',
    rating: 4,
    comment: 'つま先は細めですが、生地が柔らかいので痛くなりにくいです。',
    height: '164cm',
    purchasedSize: 'M'
  },
  {
    id: 512,
    user: '投稿者 20代前半 女性',
    rating: 3,
    comment: '防水仕様とのことですが、強い雨の日は少し水が染みました。小雨程度なら問題なさそうです。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 513,
    user: '投稿者 30代後半 女性',
    rating: 5,
    comment: '土踏まずのサポートがしっかりしていて、長時間歩いても疲れにくいです。',
    height: '166cm',
    purchasedSize: 'L'
  },
  {
    id: 514,
    user: '投稿者 20代後半 女性',
    rating: 4,
    comment: 'カラーが絶妙で、コーデのポイントになります。意外とどんな服にも合います。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 515,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: 'ソールの減りが少なく、数ヶ月履いてもまだしっかりしています。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 516,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: '仕事用のパンプスとして購入。ヒールが低めで安定感があり、歩きやすいです。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 517,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: '靴下を厚めに履きたかったのでハーフサイズ上げました。ちょうど良かったです。',
    height: '157cm',
    purchasedSize: 'M'
  },
  {
    id: 518,
    user: '投稿者 30代後半 女性',
    rating: 3,
    comment: 'ソールが少し硬めで、長時間立ちっぱなしだとかかとが疲れました。',
    height: '165cm',
    purchasedSize: 'L'
  },
  {
    id: 519,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: '白スニーカーですが、汚れが落としやすくお手入れも簡単でした。',
    height: '160cm',
    purchasedSize: 'M'
  },
  {
    id: 520,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: 'かかとのホールド感が良く、靴の中で足が前に滑りにくいです。',
    height: '161cm',
    purchasedSize: 'M'
  },
  {
    id: 521,
    user: '投稿者 30代前半 女性',
    rating: 5,
    comment: 'フォーマルにも使えるデザインで、とっても素敵でした！',
    height: '163cm',
    purchasedSize: 'M'
  },
  {
    id: 522,
    user: '投稿者 20代前半 女性',
    rating: 4,
    comment: '少し重さはありますが、そのぶんソールがしっかりしていて安心感があります。',
    height: '159cm',
    purchasedSize: 'M'
  },
  {
    id: 523,
    user: '投稿者 30代後半 女性',
    rating: 4,
    comment: 'ストラップ付きで脱げにくく、長時間歩く日も安心です。',
    height: '164cm',
    purchasedSize: 'L'
  },
  {
    id: 524,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: '週末はこればかり履いています。デニムにもスカートにも合わせやすいです。',
    height: '158cm',
    purchasedSize: 'M'
  },
  {
    id: 525,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: '防水スプレーを使うとさらに汚れが付きにくくなり、キレイな状態を保てています。',
    height: '162cm',
    purchasedSize: 'M'
  },
  {
    id: 526,
    user: '投稿者 30代前半 女性',
    rating: 3,
    comment: '幅広の足だと少し窮屈に感じるかもしれません。ハーフサイズ上げても良かったかも。',
    height: '166cm',
    purchasedSize: 'L'
  },
  {
    id: 527,
    user: '投稿者 20代前半 女性',
    rating: 5,
    comment: '通気性がよく、夏場でも足が蒸れにくいと感じました。',
    height: '157cm',
    purchasedSize: 'M'
  },
  {
    id: 528,
    user: '投稿者 30代後半 女性',
    rating: 4,
    comment: '靴紐がほどけにくい素材で、結び直す回数が減りました。',
    height: '163cm',
    purchasedSize: 'M'
  },
  {
    id: 529,
    user: '投稿者 20代後半 女性',
    rating: 5,
    comment: 'アウトドア用に購入しましたが、街履きとしても違和感のないデザインです。',
    height: '161cm',
    purchasedSize: 'M'
  },
  {
    id: 530,
    user: '投稿者 40代前半 女性',
    rating: 4,
    comment: '雨の日にも履けるデザインで、1足あるととても便利だと感じました。',
    height: '160cm',
    purchasedSize: 'M'
  }
]


// ------------------ 商品 → レビュー候補の選択 ------------------ //

import type { Product } from '../types/product'

export const getReviewPoolForProduct = (product: Product): Review[] => {
  const name = product.name.toLowerCase()
  const category = (product as any).category?.toLowerCase() ?? ''
  const isWomen = product.gender === 'women'

  const topPool = isWomen ? WOMEN_TOP_REVIEWS : MEN_TOP_REVIEWS
  const bottomPool = isWomen ? WOMEN_BOTTOM_REVIEWS : MEN_BOTTOM_REVIEWS
  const shoesPool = isWomen ? WOMEN_SHOES_REVIEWS : MEN_SHOES_REVIEWS

  if (
    ['outer', 'tops', 'knit'].includes(category) ||
    name.includes('ジャケット') ||
    name.includes('コート') ||
    name.includes('ニット') ||
    name.includes('ブルゾン')
  ) {
    return topPool
  }

  if (
    ['bottoms', 'pants', 'skirt'].includes(category) ||
    name.includes('パンツ') ||
    name.includes('デニム') ||
    name.includes('スラックス') ||
    name.includes('スカート')
  ) {
    return bottomPool
  }

  if (
    ['shoes'].includes(category) ||
    name.includes('シューズ') ||
    name.includes('スニーカー') ||
    name.includes('ブーツ') ||
    name.includes('パンプス')
  ) {
    return shoesPool
  }

  return topPool
}

// ------------------ ランダムなレビューを返す関数 ------------------ //

export const pickRandomReviews = (pool: Review[], n: number): Review[] => {
  const arr = [...pool]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.slice(0, Math.min(n, arr.length))
}
