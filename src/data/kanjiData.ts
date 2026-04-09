export type QuestionType = 'reading' | 'writing' | 'meaning';

export interface KanjiQuestion {
  id: string;
  grade: number;
  kanji: string;
  type: QuestionType;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export const KANJI_DATABASE: Record<number, KanjiQuestion[]> = {
  10: [
    { id: '10-1', grade: 10, kanji: '一', type: 'reading', question: '「一つ」の読み方は？', options: ['ひとつ', 'ふたつ', 'みっつ', 'よっつ'], correctAnswerIndex: 0 },
    { id: '10-2', grade: 10, kanji: '右', type: 'reading', question: '「右」の読み方は？', options: ['ひだり', 'みぎ', 'うえ', 'した'], correctAnswerIndex: 1 },
    { id: '10-3', grade: 10, kanji: '雨', type: 'reading', question: '「雨」の読み方は？', options: ['あめ', 'ゆき', 'くも', 'かぜ'], correctAnswerIndex: 0 },
    { id: '10-4', grade: 10, kanji: '円', type: 'reading', question: '「百円」の「円」の読み方は？', options: ['えん', 'まる', 'かく', 'せん'], correctAnswerIndex: 0 },
    { id: '10-5', grade: 10, kanji: '王', type: 'reading', question: '「王様」の「王」の読み方は？', options: ['おう', 'ぎょく', 'きみ', 'たま'], correctAnswerIndex: 0 },
    { id: '10-6', grade: 10, kanji: '音', type: 'reading', question: '「音楽」の「音」の読み方は？', options: ['おと', 'おん', 'ね', 'いん'], correctAnswerIndex: 1 },
    { id: '10-7', grade: 10, kanji: '火', type: 'reading', question: '「火曜日」の読み方は？', options: ['かようび', 'もくようび', 'きんようび', 'ひようび'], correctAnswerIndex: 0 },
    { id: '10-8', grade: 10, kanji: '花', type: 'reading', question: '「花火」の「花」の読み方は？', options: ['か', 'け', 'はな', 'ばな'], correctAnswerIndex: 2 },
    { id: '10-9', grade: 10, kanji: '学', type: 'reading', question: '「学校」の「学」の読み方は？', options: ['がく', 'がっ', 'まな', 'まなぶ'], correctAnswerIndex: 1 },
    { id: '10-10', grade: 10, kanji: '金', type: 'reading', question: '「お金」の「金」の読み方は？', options: ['きん', 'こん', 'ごん', 'かね'], correctAnswerIndex: 3 },
  ],
  9: [
    { id: '9-1', grade: 9, kanji: '秋', type: 'reading', question: '「秋」の読み方は？', options: ['あき', 'はる', 'なつ', 'ふゆ'], correctAnswerIndex: 0 },
    { id: '9-2', grade: 9, kanji: '春', type: 'reading', question: '「春」の読み方は？', options: ['あき', 'はる', 'なつ', 'ふゆ'], correctAnswerIndex: 1 },
    { id: '9-3', grade: 9, kanji: '海', type: 'reading', question: '「海外」の「海」の読み方は？', options: ['うみ', 'かい', 'がい', 'かわ'], correctAnswerIndex: 1 },
    { id: '9-4', grade: 9, kanji: '絵', type: 'reading', question: '「絵本」の読み方は？', options: ['えほん', 'かいほん', 'かいぼん', 'えぼん'], correctAnswerIndex: 0 },
    { id: '9-5', grade: 9, kanji: '角', type: 'reading', question: '「四角」の「角」の読み方は？', options: ['かく', 'がく', 'つの', 'かど'], correctAnswerIndex: 0 },
    { id: '9-6', grade: 9, kanji: '楽', type: 'reading', question: '「楽しい」の「楽」の読み方は？', options: ['たの', 'がく', 'らく', 'らっ'], correctAnswerIndex: 0 },
    { id: '9-7', grade: 9, kanji: '顔', type: 'reading', question: '「顔」の読み方は？', options: ['がん', 'かお', 'がお', 'くび'], correctAnswerIndex: 1 },
    { id: '9-8', grade: 9, kanji: '曜', type: 'reading', question: '「曜日」の「曜」の読み方は？', options: ['よう', 'ひ', 'び', 'か'], correctAnswerIndex: 0 },
    { id: '9-9', grade: 9, kanji: '星', type: 'reading', question: '「流れ星」の「星」の読み方は？', options: ['せい', 'しょう', 'ほし', 'ぼし'], correctAnswerIndex: 3 },
    { id: '9-10', grade: 9, kanji: '雪', type: 'reading', question: '「雪だるま」の「雪」の読み方は？', options: ['ゆき', 'せつ', 'あめ', 'ほし'], correctAnswerIndex: 0 },
  ],
  8: [
    { id: '8-1', grade: 8, kanji: '安', type: 'reading', question: '「安心」の「安」の読み方は？', options: ['あん', 'やす', 'き', 'しん'], correctAnswerIndex: 0 },
    { id: '8-2', grade: 8, kanji: '医', type: 'reading', question: '「医学」の「医」の読み方は？', options: ['い', 'いん', 'え', 'あん'], correctAnswerIndex: 0 },
    { id: '8-3', grade: 8, kanji: '飲', type: 'reading', question: '「飲む」の読み方は？', options: ['のむ', 'かむ', 'いむ', 'よむ'], correctAnswerIndex: 0 },
    { id: '8-4', grade: 8, kanji: '院', type: 'reading', question: '「病院」の「院」の読み方は？', options: ['いん', 'あん', 'えん', 'おん'], correctAnswerIndex: 0 },
    { id: '8-5', grade: 8, kanji: '泳', type: 'reading', question: '「水泳」の「泳」の読み方は？', options: ['えい', 'およ', 'すい', 'せき'], correctAnswerIndex: 0 },
    { id: '8-6', grade: 8, kanji: '駅', type: 'reading', question: '「東京駅」の「駅」の読み方は？', options: ['えき', 'てい', 'しゃ', 'えん'], correctAnswerIndex: 0 },
    { id: '8-7', grade: 8, kanji: '横', type: 'reading', question: '「横断」の「横」の読み方は？', options: ['おう', 'よこ', 'こう', 'どう'], correctAnswerIndex: 0 },
    { id: '8-8', grade: 8, kanji: '温', type: 'reading', question: '「温泉」の「温」の読み方は？', options: ['おん', 'あたた', 'ぬる', 'うん'], correctAnswerIndex: 0 },
    { id: '8-9', grade: 8, kanji: '荷', type: 'reading', question: '「荷物」の「荷」の読み方は？', options: ['に', 'か', 'が', 'は'], correctAnswerIndex: 0 },
    { id: '8-10', grade: 8, kanji: '界', type: 'reading', question: '「世界」の「界」の読み方は？', options: ['かい', 'がい', 'き', 'け'], correctAnswerIndex: 0 },
  ],
  7: [
    { id: '7-1', grade: 7, kanji: '愛', type: 'reading', question: '「愛情」の「愛」の読み方は？', options: ['あい', 'あ', 'い', 'う'], correctAnswerIndex: 0 },
    { id: '7-2', grade: 7, kanji: '案', type: 'reading', question: '「案内」の「案」の読み方は？', options: ['あん', 'いん', 'えん', 'おん'], correctAnswerIndex: 0 },
    { id: '7-3', grade: 7, kanji: '以', type: 'reading', question: '「以上」の「以」の読み方は？', options: ['い', 'し', 'じ', 'もっ'], correctAnswerIndex: 0 },
    { id: '7-4', grade: 7, kanji: '衣', type: 'reading', question: '「衣服」の「衣」の読み方は？', options: ['い', 'え', 'ころも', 'ぎ'], correctAnswerIndex: 0 },
    { id: '7-5', grade: 7, kanji: '位', type: 'reading', question: '「順位」の「位」の読み方は？', options: ['い', 'くらい', 'ぐらい', 'き'], correctAnswerIndex: 0 },
    { id: '7-6', grade: 7, kanji: '印', type: 'reading', question: '「目印」の「印」の読み方は？', options: ['いん', 'しるし', 'じるし', 'あん'], correctAnswerIndex: 2 },
    { id: '7-7', grade: 7, kanji: '英', type: 'reading', question: '「英語」の「英」の読み方は？', options: ['えい', 'え', 'あい', 'おう'], correctAnswerIndex: 0 },
    { id: '7-8', grade: 7, kanji: '栄', type: 'reading', question: '「栄養」の「栄」の読み方は？', options: ['えい', 'はえ', 'さか', 'え'], correctAnswerIndex: 0 },
    { id: '7-9', grade: 7, kanji: '塩', type: 'reading', question: '「食塩」の「塩」の読み方は？', options: ['えん', 'しお', 'じお', 'いん'], correctAnswerIndex: 0 },
    { id: '7-10', grade: 7, kanji: '億', type: 'reading', question: '「一億」の「億」の読み方は？', options: ['おく', 'いん', 'おん', 'えん'], correctAnswerIndex: 0 },
  ],
  6: [
    { id: '6-1', grade: 6, kanji: '胃', type: 'reading', question: '「胃袋」の読み方は？', options: ['いぶくろ', 'ちぶくろ', 'きぶくろ', 'はぶくろ'], correctAnswerIndex: 0 },
    { id: '6-2', grade: 6, kanji: '異', type: 'reading', question: '「異常」の「異」の読み方は？', options: ['い', 'こと', 'あ', 'え'], correctAnswerIndex: 0 },
    { id: '6-3', grade: 6, kanji: '遺', type: 'reading', question: '「遺産」の「遺」の読み方は？', options: ['い', 'ゆい', 'え', 'き'], correctAnswerIndex: 0 },
    { id: '6-4', grade: 6, kanji: '域', type: 'reading', question: '「地域」の「域」の読み方は？', options: ['いき', 'ちき', 'えき', 'あき'], correctAnswerIndex: 0 },
    { id: '6-5', grade: 6, kanji: '宇', type: 'reading', question: '「宇宙」の「宇」の読み方は？', options: ['う', 'うつ', 'そら', 'うう'], correctAnswerIndex: 0 },
    { id: '6-6', grade: 6, kanji: '映', type: 'reading', question: '「映画」の「映」の読み方は？', options: ['えい', 'うつ', 'はえ', 'あき'], correctAnswerIndex: 0 },
    { id: '6-7', grade: 6, kanji: '延', type: 'reading', question: '「延長」の「延」の読み方は？', options: ['えん', 'の', 'え', 'いん'], correctAnswerIndex: 0 },
    { id: '6-8', grade: 6, kanji: '沿', type: 'reading', question: '「沿岸」の「沿」の読み方は？', options: ['えん', 'そ', 'ぞ', 'あん'], correctAnswerIndex: 0 },
    { id: '6-9', grade: 6, kanji: '恩', type: 'reading', question: '「恩人」の「恩」の読み方は？', options: ['おん', 'あん', 'いん', 'えん'], correctAnswerIndex: 0 },
    { id: '6-10', grade: 6, kanji: '我', type: 'reading', question: '「自我」の「我」の読み方は？', options: ['が', 'われ', 'わ', 'か'], correctAnswerIndex: 0 },
  ],
  5: [
    { id: '5-1', grade: 5, kanji: '圧', type: 'reading', question: '「圧力」の読み方は？', options: ['あつりょく', 'いんりょく', 'じゅうりょく', 'きりょく'], correctAnswerIndex: 0 },
    { id: '5-2', grade: 5, kanji: '移', type: 'reading', question: '「移動」の「移」の読み方は？', options: ['い', 'うつ', 'え', 'あ'], correctAnswerIndex: 0 },
    { id: '5-3', grade: 5, kanji: '因', type: 'reading', question: '「原因」の「因」の読み方は？', options: ['いん', 'よ', 'おん', 'あん'], correctAnswerIndex: 0 },
    { id: '5-4', grade: 5, kanji: '永', type: 'reading', question: '「永遠」の「永」の読み方は？', options: ['えい', 'なが', 'え', 'い'], correctAnswerIndex: 0 },
    { id: '5-5', grade: 5, kanji: '営', type: 'reading', question: '「営業」の「営」の読み方は？', options: ['えい', 'いとな', 'え', 'おう'], correctAnswerIndex: 0 },
    { id: '5-6', grade: 5, kanji: '衛', type: 'reading', question: '「衛生」の「衛」の読み方は？', options: ['えい', 'え', 'い', 'あん'], correctAnswerIndex: 0 },
    { id: '5-7', grade: 5, kanji: '易', type: 'reading', question: '「容易」の「易」の読み方は？', options: ['い', 'えき', 'やさ', 'やす'], correctAnswerIndex: 0 },
    { id: '5-8', grade: 5, kanji: '益', type: 'reading', question: '「利益」の「益」の読み方は？', options: ['えき', 'やく', 'い', 'え'], correctAnswerIndex: 0 },
    { id: '5-9', grade: 5, kanji: '液', type: 'reading', question: '「液体」の「液」の読み方は？', options: ['えき', 'え', 'やく', 'い'], correctAnswerIndex: 0 },
    { id: '5-10', grade: 5, kanji: '演', type: 'reading', question: '「演説」の「演」の読み方は？', options: ['えん', 'え', 'いん', 'あん'], correctAnswerIndex: 0 },
  ],
  4: [
    { id: '4-1', grade: 4, kanji: '愛', type: 'reading', question: '「愛媛」の読み方は？', options: ['えひめ', 'あいひめ', 'あひめ', 'えいひめ'], correctAnswerIndex: 0 },
    { id: '4-2', grade: 4, kanji: '案', type: 'reading', question: '「名案」の「案」の読み方は？', options: ['あん', 'いん', 'えん', 'おん'], correctAnswerIndex: 0 },
    { id: '4-3', grade: 4, kanji: '以', type: 'reading', question: '「以下」の「以」の読み方は？', options: ['い', 'し', 'もち', 'み'], correctAnswerIndex: 0 },
    { id: '4-4', grade: 4, kanji: '衣', type: 'reading', question: '「衣食住」の「衣」の読み方は？', options: ['い', 'え', 'ころも', 'き'], correctAnswerIndex: 0 },
    { id: '4-5', grade: 4, kanji: '囲', type: 'reading', question: '「包囲」の「囲」の読み方は？', options: ['い', 'かこ', 'き', 'え'], correctAnswerIndex: 0 },
    { id: '4-6', grade: 4, kanji: '委', type: 'reading', question: '「委員会」の「委」の読み方は？', options: ['い', 'ゆだ', 'え', 'き'], correctAnswerIndex: 0 },
    { id: '4-7', grade: 4, kanji: '威', type: 'reading', question: '「威圧」の「威」の読み方は？', options: ['い', 'おどし', 'え', 'き'], correctAnswerIndex: 0 },
    { id: '4-8', grade: 4, kanji: '胃', type: 'reading', question: '「胃腸」の「胃」の読み方は？', options: ['い', 'え', 'ち', 'お'], correctAnswerIndex: 0 },
    { id: '4-9', grade: 4, kanji: '尉', type: 'reading', question: '「大尉」の「尉」の読み方は？', options: ['い', 'じょう', 'き', 'え'], correctAnswerIndex: 0 },
    { id: '4-10', grade: 4, kanji: '意', type: 'reading', question: '「意見」の「意」の読み方は？', options: ['い', 'え', 'お', 'ん'], correctAnswerIndex: 0 },
  ],
  3: [
    { id: '3-1', grade: 3, kanji: '握', type: 'reading', question: '「握手」の「握」の読み方は？', options: ['あく', 'あ', 'お', 'おく'], correctAnswerIndex: 0 },
    { id: '3-2', grade: 3, kanji: '扱', type: 'reading', question: '「扱う」の読み方は？', options: ['あつかう', 'すくう', 'はらう', 'さそあう'], correctAnswerIndex: 0 },
    { id: '3-3', grade: 3, kanji: '依', type: 'reading', question: '「依存」の「依」の読み方は？', options: ['い', 'え', 'き', 'お'], correctAnswerIndex: 0 },
    { id: '3-4', grade: 3, kanji: '威', type: 'reading', question: '「威張る」の「威」の読み方は？', options: ['い', 'え', 'た', 'あ'], correctAnswerIndex: 0 },
    { id: '3-5', grade: 3, kanji: '為', type: 'reading', question: '「行為」の「為」の読み方は？', options: ['い', 'え', 'な', 'き'], correctAnswerIndex: 0 },
    { id: '3-6', grade: 3, kanji: '偉', type: 'reading', question: '「偉大」の「偉」の読み方は？', options: ['い', 'え', 'き', 'あ'], correctAnswerIndex: 0 },
    { id: '3-7', grade: 3, kanji: '違', type: 'reading', question: '「違反」の「違」の読み方は？', options: ['い', 'え', 'き', 'あ'], correctAnswerIndex: 0 },
    { id: '3-8', grade: 3, kanji: '維', type: 'reading', question: '「維持」の「維」の読み方は？', options: ['い', 'え', 'き', 'あ'], correctAnswerIndex: 0 },
    { id: '3-9', grade: 3, kanji: '慰', type: 'reading', question: '「慰める」の読み方は？', options: ['なぐさめる', 'あやめる', 'たしなめる', 'いさめる'], correctAnswerIndex: 0 },
    { id: '3-10', grade: 3, kanji: '遺', type: 'reading', question: '「遺言」の読み方は？', options: ['ゆいごん', 'いごん', 'えごん', 'いきん'], correctAnswerIndex: 0 },
  ],
  2.5: [
    { id: 'pre2-1', grade: 2.5, kanji: '哀', type: 'reading', question: '「哀れ」の読み方は？', options: ['あわれ', 'うれえ', 'いたえ', 'きばえ'], correctAnswerIndex: 0 },
    { id: 'pre2-2', grade: 2.5, kanji: '慰', type: 'reading', question: '「慰安」の「慰」の読み方は？', options: ['い', 'え', 'あ', 'お'], correctAnswerIndex: 0 },
    { id: 'pre2-3', grade: 2.5, kanji: '詠', type: 'reading', question: '「詠む」の読み方は？', options: ['よむ', 'うたう', 'かく', 'えむ'], correctAnswerIndex: 0 },
    { id: 'pre2-4', grade: 2.5, kanji: '悦', type: 'reading', question: '「満悦」の「悦」の読み方は？', options: ['えつ', 'いき', 'うつ', 'えき'], correctAnswerIndex: 0 },
    { id: 'pre2-5', grade: 2.5, kanji: '閲', type: 'reading', question: '「閲覧」の「閲」の読み方は？', options: ['えつ', 'えん', 'いん', 'あん'], correctAnswerIndex: 0 },
    { id: 'pre2-6', grade: 2.5, kanji: '炎', type: 'reading', question: '「炎天下」の「炎」の読み方は？', options: ['えん', 'ほのお', 'え', 'いん'], correctAnswerIndex: 0 },
    { id: 'pre2-7', grade: 2.5, kanji: '宴', type: 'reading', question: '「宴会」の「宴」の読み方は？', options: ['えん', 'うたげ', 'あん', 'いん'], correctAnswerIndex: 0 },
    { id: 'pre2-8', grade: 2.5, kanji: '欧', type: 'reading', question: '「欧米」の「欧」の読み方は？', options: ['おう', 'えい', 'あ', 'う'], correctAnswerIndex: 0 },
    { id: 'pre2-9', grade: 2.5, kanji: '殴', type: 'reading', question: '「殴る」の読み方は？', options: ['なぐる', 'ける', 'はる', 'あぐる'], correctAnswerIndex: 0 },
    { id: 'pre2-10', grade: 2.5, kanji: '乙', type: 'reading', question: '「甲乙」の「乙」の読み方は？', options: ['おつ', 'きのと', 'いつ', 'えつ'], correctAnswerIndex: 0 },
  ],
  2: [
    { id: '2-1', grade: 2, kanji: '挨拶', type: 'reading', question: '「挨拶」の読み方は？', options: ['あいさつ', 'かいさつ', 'あいさ', 'あいちゃ'], correctAnswerIndex: 0 },
    { id: '2-2', grade: 2, kanji: '曖', type: 'reading', question: '「曖昧」の「曖」の読み方は？', options: ['あい', 'あ', 'あん', 'えい'], correctAnswerIndex: 0 },
    { id: '2-3', grade: 2, kanji: '宛', type: 'reading', question: '「宛先」の「宛」の読み方は？', options: ['あて', 'えん', 'あん', 'いん'], correctAnswerIndex: 0 },
    { id: '2-4', grade: 2, kanji: '嵐', type: 'reading', question: '「嵐」の読み方は？', options: ['あらし', 'かぜ', 'あめ', 'らん'], correctAnswerIndex: 0 },
    { id: '2-5', grade: 2, kanji: '畏', type: 'reading', question: '「畏敬」の「畏」の読み方は？', options: ['い', 'え', 'き', 'あ'], correctAnswerIndex: 0 },
    { id: '2-6', grade: 2, kanji: '萎', type: 'reading', question: '「萎える」の読み方は？', options: ['なえる', 'しぼむ', 'たえる', 'はえる'], correctAnswerIndex: 0 },
    { id: '2-7', grade: 2, kanji: '椅子', type: 'reading', question: '「椅子」の読み方は？', options: ['いす', 'いこ', 'きす', 'きこ'], correctAnswerIndex: 0 },
    { id: '2-8', grade: 2, kanji: '彙', type: 'reading', question: '「語彙」の「彙」の読み方は？', options: ['い', 'え', 'ご', 'き'], correctAnswerIndex: 0 },
    { id: '2-9', grade: 2, kanji: '茨', type: 'reading', question: '「茨城」の読み方は？', options: ['いばらき', 'いばらぎ', 'いっぱらき', 'ちばらき'], correctAnswerIndex: 0 },
    { id: '2-10', grade: 2, kanji: '咽', type: 'reading', question: '「咽喉」の「咽」の読み方は？', options: ['いん', 'えん', 'おん', 'のど'], correctAnswerIndex: 0 },
  ],
  1.5: [
    { id: 'pre1-1', grade: 1.5, kanji: '阿', type: 'reading', question: '「阿吽」の「阿」の読み方は？', options: ['あ', 'い', 'う', 'え'], correctAnswerIndex: 0 },
    { id: 'pre1-2', grade: 1.5, kanji: '或', type: 'reading', question: '「或いは」の読み方は？', options: ['あるいは', 'たまに', 'しかし', 'また'], correctAnswerIndex: 0 },
    { id: 'pre1-3', grade: 1.5, kanji: '杏', type: 'reading', question: '「杏子」の読み方は？', options: ['あんず', 'きょうこ', 'あんこ', 'すもも'], correctAnswerIndex: 0 },
    { id: 'pre1-4', grade: 1.5, kanji: '伊', type: 'reading', question: '「伊達」の読み方は？', options: ['だて', 'いたつ', 'いみち', 'これたつ'], correctAnswerIndex: 0 },
    { id: 'pre1-5', grade: 1.5, kanji: '夷', type: 'reading', question: '「蝦夷」の読み方は？', options: ['えぞ', 'かえび', 'えびす', 'えい'], correctAnswerIndex: 0 },
    { id: 'pre1-6', grade: 1.5, kanji: '烏', type: 'reading', question: '「烏」の読み方は？', options: ['からす', 'とり', 'つる', 'たか'], correctAnswerIndex: 0 },
    { id: 'pre1-7', grade: 1.5, kanji: '嘘', type: 'reading', question: '「嘘」の読み方は？', options: ['うそ', 'まこと', 'きょ', 'ご'], correctAnswerIndex: 0 },
    { id: 'pre1-8', grade: 1.5, kanji: '嬉', type: 'reading', question: '「嬉しい」の読み方は？', options: ['うれしい', 'たのしい', 'かなしい', 'さびしい'], correctAnswerIndex: 0 },
    { id: 'pre1-9', grade: 1.5, kanji: '云', type: 'reading', question: '「云々」の読み方は？', options: ['うんぬん', 'いういう', 'いい', 'うんうん'], correctAnswerIndex: 0 },
    { id: 'pre1-10', grade: 1.5, kanji: '堰', type: 'reading', question: '「堰き止める」の「堰」の読み方は？', options: ['せ', 'えん', 'つつ', 'た'], correctAnswerIndex: 0 },
  ],
  1: [
    { id: '1-1', grade: 1, kanji: '靨', type: 'reading', question: '「靨」の読み方は？', options: ['えくぼ', 'ほくろ', 'あざ', 'しわ'], correctAnswerIndex: 0 },
    { id: '1-2', grade: 1, kanji: '薔薇', type: 'reading', question: '「薔薇」の読み方は？', options: ['ばら', 'ゆり', 'ぼたん', 'ひまわり'], correctAnswerIndex: 0 },
    { id: '1-3', grade: 1, kanji: '躊躇', type: 'reading', question: '「躊躇」の読み方は？', options: ['ちゅうちょ', 'はいかい', 'ぼんのう', 'ぎゃくせつ'], correctAnswerIndex: 0 },
    { id: '1-4', grade: 1, kanji: '憂鬱', type: 'reading', question: '「憂鬱」の読み方は？', options: ['ゆううつ', 'ごうぎ', 'きょうがく', 'せんえつ'], correctAnswerIndex: 0 },
    { id: '1-5', grade: 1, kanji: '魑魅魍魎', type: 'reading', question: '「魑魅魍魎」の読み方は？', options: ['ちみもうりょう', 'ちみきもう', 'きみもうりょう', 'もうりょうちみ'], correctAnswerIndex: 0 },
    { id: '1-6', grade: 1, kanji: '顰蹙', type: 'reading', question: '「顰蹙」の読み方は？', options: ['ひんしゅく', 'ひんかく', 'はんしゅう', 'びんしゅく'], correctAnswerIndex: 0 },
    { id: '1-7', grade: 1, kanji: '忖度', type: 'reading', question: '「忖度」の読み方は？', options: ['そんたく', 'すんたく', 'そんど', 'すんど'], correctAnswerIndex: 0 },
    { id: '1-8', grade: 1, kanji: '瑕疵', type: 'reading', question: '「瑕疵」の読み方は？', options: ['かし', 'かさ', 'けし', 'けき'], correctAnswerIndex: 0 },
    { id: '1-9', grade: 1, kanji: '脆弱', type: 'reading', question: '「脆弱」の読み方は？', options: ['ぜいじゃく', 'きじゃく', 'ひんじゃく', 'ききょう'], correctAnswerIndex: 0 },
    { id: '1-10', grade: 1, kanji: '払拭', type: 'reading', question: '「払拭」の読み方は？', options: ['ふっしょく', 'ほっしょく', 'ふっしき', 'はいしき'], correctAnswerIndex: 0 },
  ]
};

export const generateQuestionsForStage = (grade: number, count: number = 100): KanjiQuestion[] => {
  const gradeQuestions = KANJI_DATABASE[grade] || [];
  
  if (gradeQuestions.length === 0) return [];
  
  const generated: KanjiQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const q = gradeQuestions[i % gradeQuestions.length];
    generated.push({ ...q, id: `${q.id}-inst-${i}` });
  }
  
  return generated.sort(() => Math.random() - 0.5);
};
