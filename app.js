/* KotoFlow — Your First Month in Tokyo (Otome-Inspired True Branching + Progressive Japanese) */

const WORDS = {
  ame: { jp: "雨", romaji: "ame", meaning: "rain", audio: "w_ame" },
  kawaii: { jp: "かわいい", romaji: "kawaii", meaning: "cute, adorable", audio: "w_kawaii" },
  ongaku: { jp: "音楽", romaji: "ongaku", meaning: "music", audio: "w_ongaku" },
  osusume: { jp: "おすすめ", romaji: "osusume", meaning: "recommendation", audio: "w_osusume" },
  asairi: { jp: "浅煎り", romaji: "asairi", meaning: "light roast coffee", audio: "w_asairi" },
  kaori: { jp: "香り", romaji: "kaori", meaning: "pleasant aroma", audio: "w_kaori" },
  oishii: { jp: "おいしい", romaji: "oishii", meaning: "delicious", audio: "w_oishii" },
  yasashii: { jp: "優しい", romaji: "yasashii", meaning: "kind, gentle", audio: "w_yasashii" },
  ocha: { jp: "お茶", romaji: "ocha", meaning: "green tea", audio: "w_ocha" },
  wagashi: { jp: "和菓子", romaji: "wagashi", meaning: "Japanese sweets", audio: "w_wagashi" },
  shizuka: { jp: "静か", romaji: "shizuka", meaning: "quiet, peaceful", audio: "w_shizuka" },
  atatakai: { jp: "温かい", romaji: "atatakai", meaning: "warm", audio: "w_atatakai" }
};

/* Grammar Patterns, Everyday Phrases & Polite / Keigo Expressions */
const GRAMMAR = {
  irasshaimase: {
    tag: "Polite · Keigo",
    jp: "いらっしゃいませ",
    romaji: "irasshaimase",
    meaning: "Welcome! (Shop/cafe honorific greeting — staff say it; customers just smile or nod!)",
    audio: "g_irasshaimase"
  },
  desune: {
    tag: "Everyday Phrase",
    jp: "〜ですね",
    romaji: "~ desu ne",
    meaning: "Isn't it ~? (Softens a statement to invite warm agreement — key to friendly Japanese!)",
    audio: "g_desune"
  },
  yokattara: {
    tag: "Polite · Soft Invite",
    jp: "よかったら",
    romaji: "yokattara",
    meaning: "If you'd like... (Gentle, zero-pressure way to suggest or invite someone)",
    audio: "g_yokattara"
  },
  tameshite: {
    tag: "Key Pattern",
    jp: "〜を試してみたいです",
    romaji: "~ o tameshite mitai desu",
    meaning: "I'd love to try ~ (Verb て-form + みたいです — curious, warm, and polite!)",
    audio: "pat_tameshite"
  },
  onegaishimasu: {
    tag: "Polite · Essential",
    jp: "お願いします",
    romaji: "onegaishimasu",
    meaning: "Please / I'd appreciate it (Universal polite request when ordering or asking for help)",
    audio: "g_onegaishimasu"
  },
  tokorode: {
    tag: "Everyday Phrase",
    jp: "ところで",
    romaji: "tokoro de",
    meaning: "By the way... (Natural bridge to gently shift a conversation to a new topic)",
    audio: "g_tokorode"
  },
  omata: {
    tag: "Polite · Keigo",
    jp: "お待たせしました",
    romaji: "omatase shimashita",
    meaning: "Sorry to keep you waiting (Humble keigo heard every time coffee or food arrives!)",
    audio: "g_omata"
  },
  kitene: {
    tag: "Warm Casual Shift",
    jp: "〜来てね",
    romaji: "~ kite ne",
    meaning: "Come visit, okay? (Dropping です/ます softly signals you're becoming real friends!)",
    audio: "g_kitene"
  },
  ikaga: {
    tag: "Polite · Keigo",
    jp: "いかがですか",
    romaji: "ikaga desu ka",
    meaning: "Would you like ~? / How about ~? (Polite keigo form of どうですか used by hosts)",
    audio: "g_ikaga"
  },
  kudasai: {
    tag: "Key Pattern",
    jp: "〜をください",
    romaji: "~ o kudasai",
    meaning: "Could I have ~, please? (The #1 everyday polite ordering phrase in Japan!)",
    audio: "pat_kudasai"
  },
  kikimashita: {
    tag: "Everyday Phrase",
    jp: "〜から聞きましたよ",
    romaji: "~ kara kikimashita yo",
    meaning: "I heard from ~! (Adding よ warmly shares friendly news with you)",
    audio: "g_kikimashita"
  },
  ittekudasai: {
    tag: "Polite · Hospitality",
    jp: "ゆっくりしていってくださいね",
    romaji: "yukkuri shite itte kudasai ne",
    meaning: "Please take your time and relax (Warm omotenashi hospitality phrasing in cafes)",
    audio: "g_ittekudasai"
  }
};

const TEASERS = {
  ramen: "🍜 Midnight Ramen Stall unlocks on Day 3 in Beta — order late-night ramen & chat with chef Kenji.",
  books: "📚 Old Bookshop & Stationery unlocks on Day 4 in Beta — browse paper goods & trade book picks."
};

/*
 * TRUE BRANCHING STORY GRAPH
 * Starts ultra-simple & natural (Step 1), then smoothly progresses in richness
 * with GENUINELY DIFFERENT character reactions depending on what you say!
 */
const SCENES = {
  cafe: {
    id: "cafe",
    portrait: "images/portrait-haru.jpg",
    speaker: "Haru Sato",
    profile: {
      about: "28 · Former Shibuya book-cover designer who opened a 6-seat vinyl & pour-over cafe in Shimokitazawa.",
      quirk: "Spins 1970s Japanese jazz whenever it rains. Sidekick: Mochi (もち), a sleepy calico cat who loves warm kettles.",
      memoryDefault: "Just heard the cafe door chime on a rainy morning."
    },
    pattern: {
      jp: "〜を試してみたいです",
      plain: "試してみたいです",
      romaji: "~ o tameshite mitai desu",
      en: "I'd love to try ~",
      audio: "pat_tameshite"
    },
    diaryTitle: "You became a Friendly Face at Haru's Cafe!",
    pocketWords: ["ame", "kawaii", "ongaku", "asairi", "osusume"],
    memoryNote: "💬 Step outside to the Tokyo Map — Haru just sent you a voice note & texted his friend Aoi down the lane!",
    startNode: "h_open",
    nodes: {
      /* STEP 1: ULTRA-SIMPLE, NATURAL OPENING (Only 2 tiny phrases!) */
      h_open: {
        pace: "Step 1 · Easy",
        bondPct: 18,
        bondLabel: "First Visit",
        image: "images/scene-cafe.jpg",
        mood: "🌧️ Rainy Morning",
        jpHtml: `{{g:irasshaimase}}！{{ame}}、すごい{{g:desune:ですね}}。`,
        plain: "いらっしゃいませ！雨、すごいですね。",
        romaji: "Irasshaimase! Ame, sugoi desu ne.",
        en: "Welcome! Quite some rain out there, huh?",
        audio: "v5_h_open",
        simpleJpHtml: `{{g:irasshaimase}}！{{ame}}{{g:desune:ですね}}。`,
        simplePlain: "いらっしゃいませ！雨ですね。",
        simpleRomaji: "Irasshaimase! Ame desu ne.",
        simpleEn: "(Simpler) Welcome! It's raining, isn't it?",
        simpleAudio: "v5_h_open_s",
        tip: "Real Tokyo cafes start light and easy—just one short phrase about the rain! Pick whichever vibe feels most like you.",
        choices: [
          {
            vibe: "🐱 Notice Mochi",
            vibeClass: "playful",
            jpHtml: `あ、{{kawaii}}<ruby>猫<rt>ねこ</rt></ruby>ですね！`,
            plain: "あ、かわいい猫ですね！",
            romaji: "A, kawaii neko desu ne!",
            en: "Oh, what a cute cat!",
            audio: "v5_c1_cat",
            next: "h_react_cat",
            bondBump: 22,
            memoryTag: "Noticed Mochi right away",
            notice: "🐱 Haru smiled instantly — Mochi rarely gets noticed so fast!"
          },
          {
            vibe: "🎵 Notice Music",
            vibeClass: "warm",
            jpHtml: `いい{{ongaku}}ですね！`,
            plain: "いい音楽ですね！",
            romaji: "Ii ongaku desu ne!",
            en: "Lovely music!",
            audio: "v5_c1_music",
            next: "h_react_music",
            bondBump: 25,
            memoryTag: "Noticed his 70s rainy-day vinyl",
            notice: "🎵 Haru's eyes lit up — you spotted his favorite jazz record!"
          },
          {
            vibe: "🌧️ Chat Rain",
            vibeClass: "",
            jpHtml: `はい、<ruby>少<rt>すこ</rt></ruby>し<ruby>寒<rt>さむ</rt></ruby>いですね。`,
            plain: "はい、少し寒いですね。",
            romaji: "Hai, sukoshi samui desu ne.",
            en: "Yeah, it's a bit chilly.",
            audio: "v5_c1_rain",
            next: "h_react_rain",
            bondBump: 18,
            memoryTag: "Shared a rainy morning shelter",
            notice: "☕ Warm opening — Haru immediately wants to warm you up!"
          }
        ]
      },

      /* STEP 2A: TRUE BRANCH — HARU REACTS TO MOCHI */
      h_react_cat: {
        pace: "Step 2 · Warming Up",
        bondPct: 45,
        bondLabel: "Warming Up",
        image: "images/scene-cafe.jpg",
        mood: "😄 Proud Cat Dad",
        jpHtml: `ふふ、もちっていいます。<ruby>雨<rt>あめ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>はずっとここにいるんですよ。{{g:yokattara}}、<ruby>今日<rt>きょう</rt></ruby>の{{osusume}}の{{asairi}}コーヒー、どうですか？`,
        plain: "ふふ、もちっていいます。雨の日はずっとここにいるんですよ。よかったら、今日のおすすめの浅煎りコーヒー、どうですか？",
        romaji: "Fufu, Mochi tte iimasu. Ame no hi wa zutto koko ni irun desu yo. Yokattara, kyou no osusume no asairi koohii, dou desu ka?",
        en: "Haha, her name is Mochi. She stays right here all day when it rains. If you'd like, how about today's recommended light-roast coffee?",
        audio: "v5_h_cat",
        simpleJpHtml: `もちです！<ruby>雨<rt>あめ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>はずっと<ruby>寝<rt>ね</rt></ruby>ています。{{asairi}}コーヒー、どうですか？`,
        simplePlain: "もちです！雨の日はずっと寝ています。浅煎りコーヒー、どうですか？",
        simpleRomaji: "Mochi desu! Ame no hi wa zutto nete imasu. Asairi koohii, dou desu ka?",
        simpleEn: "(Simpler) That's Mochi! She sleeps all day when it rains. Want light-roast coffee?",
        simpleAudio: "v5_h_cat_s",
        tip: "Notice how naturally we step up to today's key phrase: 「〜を試してみたいです」 (I'd love to try ~).",
        choices: [
          {
            vibe: "✨ Use Key Pattern",
            vibeClass: "pattern",
            jpHtml: `ぜひ{{asairi}}を{{g:tameshite:<ruby>試<rt>ため</rt></ruby>してみたいです}}！`,
            plain: "ぜひ浅煎りを試してみたいです！",
            romaji: "Zehi asairi o tameshite mitai desu!",
            en: "I'd definitely love to try the light roast!",
            audio: "v5_c2_try",
            next: "h_pour_black",
            drinkOrder: "Light Roast · Black",
            notice: "✨ Natural! You used 「〜を試してみたいです」"
          },
          {
            vibe: "🥛 Cozy w/ Milk",
            vibeClass: "warm",
            jpHtml: `ホットにミルクを<ruby>少<rt>すこ</rt></ruby>し{{g:onegaishimasu:お<ruby>願<rt>ねが</rt></ruby>いします}}。`,
            plain: "ホットにミルクを少しお願いします。",
            romaji: "Hotto ni miruku o sukoshi onegaishimasu.",
            en: "Hot with a little milk, please.",
            audio: "v5_c2_milk",
            next: "h_pour_milk",
            drinkOrder: "Hot Light Roast w/ Milk",
            notice: "🥛 Haru noted your exact preference: hot with milk!"
          }
        ]
      },

      /* STEP 2B: TRUE BRANCH — HARU REACTS TO HIS 70s JAZZ VINYL */
      h_react_music: {
        pace: "Step 2 · Shared Taste",
        bondPct: 48,
        bondLabel: "Kindred Spirit",
        image: "images/scene-cafe.jpg",
        mood: "🎵 Eyes Lighting Up",
        jpHtml: `あ、うれしいな！<ruby>前<rt>まえ</rt></ruby>は<ruby>渋谷<rt>しぶや</rt></ruby>でデザイナーをしてて、レコードが<ruby>好<rt>す</rt></ruby>きでこの<ruby>店<rt>みせ</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>いたんです。<ruby>今日<rt>きょう</rt></ruby>の{{asairi}}、すごくいい{{kaori}}ですよ。`,
        plain: "あ、うれしいな！前は渋谷でデザイナーをしてて、レコードが好きでこの店を開いたんです。今日の浅煎り、すごくいい香りですよ。",
        romaji: "A, ureshii na! Mae wa Shibuya de dezainaa o shitete, rekoodo ga suki de kono mise o hiraitan desu. Kyou no asairi, sugoku ii kaori desu yo.",
        en: "Oh, that makes me happy! I used to be a designer in Shibuya, and opened this shop because I love vinyls. Today's light roast has an amazing aroma.",
        audio: "v5_h_music",
        simpleJpHtml: `うれしいです！レコードが<ruby>好<rt>す</rt></ruby>きなんです。<ruby>今日<rt>きょう</rt></ruby>の{{asairi}}コーヒー、いい{{kaori}}ですよ。`,
        simplePlain: "うれしいです！レコードが好きなんです。今日の浅煎りコーヒー、いい香りですよ。",
        simpleRomaji: "Ureshii desu! Rekoodo ga suki nan desu. Kyou no asairi koohii, ii kaori desu yo.",
        simpleEn: "(Simpler) I'm happy! I love vinyl records. Today's light-roast coffee smells great.",
        simpleAudio: "v5_h_music_s",
        tip: "Because you noticed his music, Haru opened up about his past life as a Shibuya designer! Try responding with 「〜を試してみたいです」.",
        choices: [
          {
            vibe: "✨ Use Key Pattern",
            vibeClass: "pattern",
            jpHtml: `ぜひ{{asairi}}を{{g:tameshite:<ruby>試<rt>ため</rt></ruby>してみたいです}}！`,
            plain: "ぜひ浅煎りを試してみたいです！",
            romaji: "Zehi asairi o tameshite mitai desu!",
            en: "I'd definitely love to try the light roast!",
            audio: "v5_c2_try",
            next: "h_pour_black",
            drinkOrder: "Light Roast · Black",
            notice: "✨ Natural! You used 「〜を試してみたいです」"
          },
          {
            vibe: "🥛 Cozy w/ Milk",
            vibeClass: "warm",
            jpHtml: `ホットにミルクを<ruby>少<rt>すこ</rt></ruby>し{{g:onegaishimasu:お<ruby>願<rt>ねが</rt></ruby>いします}}。`,
            plain: "ホットにミルクを少しお願いします。",
            romaji: "Hotto ni miruku o sukoshi onegaishimasu.",
            en: "Hot with a little milk, please.",
            audio: "v5_c2_milk",
            next: "h_pour_milk",
            drinkOrder: "Hot Light Roast w/ Milk",
            notice: "🥛 Haru noted your exact preference: hot with milk!"
          }
        ]
      },

      /* STEP 2C: TRUE BRANCH — HARU WARMS YOU UP FROM THE RAIN */
      h_react_rain: {
        pace: "Step 2 · Cozy Shelter",
        bondPct: 42,
        bondLabel: "Warming Up",
        image: "images/scene-cafe.jpg",
        mood: "☕ Caring Host",
        jpHtml: `ですよね！<ruby>温<rt>あたた</rt></ruby>かいもの、すぐ<ruby>淹<rt>い</rt></ruby>れますね。<ruby>今日<rt>きょう</rt></ruby>はフルーティーな{{kaori}}の{{asairi}}が{{osusume}}ですよ。`,
        plain: "ですよね！温かいもの、すぐ淹れますね。今日はフルーティーな香りの浅煎りがおすすめですよ。",
        romaji: "Desu yo ne! Atatakai mono, sugu iremasu ne. Kyou wa furuutii na kaori no asairi ga osusume desu yo.",
        en: "Right? Let me brew something warm for you right away. Today I recommend our fruity light roast.",
        audio: "v5_h_rain",
        simpleJpHtml: `すぐ{{atatakai}}コーヒーを<ruby>作<rt>つく</rt></ruby>りますね。{{asairi}}が{{osusume}}ですよ。`,
        simplePlain: "すぐ温かいコーヒーを作りますね。浅煎りがおすすめですよ。",
        simpleRomaji: "Sugu atatakai koohii o tsukurimasu ne. Asairi ga osusume desu yo.",
        simpleEn: "(Simpler) I'll make a warm coffee right away. I recommend the light roast.",
        simpleAudio: "v5_h_rain_s",
        tip: "Now try using today's everyday ordering pattern: 「〜を試してみたいです」 (I'd love to try ~).",
        choices: [
          {
            vibe: "✨ Use Key Pattern",
            vibeClass: "pattern",
            jpHtml: `ぜひ{{asairi}}を{{g:tameshite:<ruby>試<rt>ため</rt></ruby>してみたいです}}！`,
            plain: "ぜひ浅煎りを試してみたいです！",
            romaji: "Zehi asairi o tameshite mitai desu!",
            en: "I'd definitely love to try the light roast!",
            audio: "v5_c2_try",
            next: "h_pour_black",
            drinkOrder: "Light Roast · Black",
            notice: "✨ Natural! You used 「〜を試してみたいです」"
          },
          {
            vibe: "🥛 Cozy w/ Milk",
            vibeClass: "warm",
            jpHtml: `ホットにミルクを<ruby>少<rt>すこ</rt></ruby>し{{g:onegaishimasu:お<ruby>願<rt>ねが</rt></ruby>いします}}。`,
            plain: "ホットにミルクを少しお願いします。",
            romaji: "Hotto ni miruku o sukoshi onegaishimasu.",
            en: "Hot with a little milk, please.",
            audio: "v5_c2_milk",
            next: "h_pour_milk",
            drinkOrder: "Hot Light Roast w/ Milk",
            notice: "🥛 Haru noted your exact preference: hot with milk!"
          }
        ]
      },

      /* STEP 3A: HARU POURING BLACK COFFEE + GENUINE HUMAN QUESTION */
      h_pour_black: {
        pace: "Step 3 · Real Chat",
        bondPct: 72,
        bondLabel: "Getting Closer",
        image: "images/haru-pouring.jpg",
        mood: "☕ Pouring Carefully",
        jpHtml: `ブラック{{g:desune:ですね}}、いい<ruby>選<rt>えら</rt></ruby>び<ruby>方<rt>かた</rt></ruby>！…{{g:tokorode}}、この<ruby>辺<rt>あた</rt></ruby>りには<ruby>最近<rt>さいきん</rt></ruby><ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>してきたんですか？`,
        plain: "ブラックですね、いい選び方！ところで、この辺りには最近引っ越してきたんですか？",
        romaji: "Burakku desu ne, ii erabikata! Tokoro de, kono atari ni wa saikin hikkoshite kitan desu ka?",
        en: "Black—great choice! ...By the way, did you just move into this neighborhood recently?",
        audio: "v5_h_pour_black",
        simpleJpHtml: `ブラックですね！この<ruby>近<rt>ちか</rt></ruby>くに<ruby>住<rt>す</rt></ruby>んでいますか？`,
        simplePlain: "ブラックですね！この近くに住んでいますか？",
        simpleRomaji: "Burakku desu ne! Kono chikaku ni sunde imasu ka?",
        simpleEn: "(Simpler) Black coffee! Do you live near here?",
        simpleAudio: "v5_h_pour_black_s",
        tip: "Haru is making real neighborhood small talk while pouring—choose how candidly you want to open up!",
        choices: [
          {
            vibe: "💛 Honest Learner",
            vibeClass: "warm",
            jpHtml: `はい！<ruby>日本語<rt>にほんご</rt></ruby>はまだ<ruby>緊張<rt>きんちょう</rt></ruby>します。`,
            plain: "はい！日本語はまだ緊張します。",
            romaji: "Hai! Nihongo wa mada kinchou shimasu.",
            en: "Yes! I'm still a little nervous with my Japanese.",
            audio: "v5_c3_nervous",
            next: "h_end_warm",
            notice: "💛 Haru's heart melted — he wants to be your daily practice buddy!"
          },
          {
            vibe: "🌿 Love This Street",
            vibeClass: "playful",
            jpHtml: `はい！この<ruby>街<rt>まち</rt></ruby>、{{shizuka}}で<ruby>好<rt>す</rt></ruby>きです。`,
            plain: "はい！この街、静かで好きです。",
            romaji: "Hai! Kono machi, shizuka de suki desu.",
            en: "Yes! I love how quiet this street is.",
            audio: "v5_c3_street",
            next: "h_end_cozy",
            notice: "🌿 Haru loves sharing his favorite hidden corner of Shimokitazawa!"
          }
        ]
      },

      /* STEP 3B: HARU POURING MILK COFFEE + GENUINE HUMAN QUESTION */
      h_pour_milk: {
        pace: "Step 3 · Real Chat",
        bondPct: 72,
        bondLabel: "Getting Closer",
        image: "images/haru-pouring.jpg",
        mood: "☕ Warm & Gentle",
        jpHtml: `ミルク<ruby>少<rt>すこ</rt></ruby>しですね、<ruby>雨<rt>あめ</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>にほっとしますよね。この<ruby>辺<rt>あた</rt></ruby>りには<ruby>最近<rt>さいきん</rt></ruby><ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>してきたんですか？`,
        plain: "ミルク少しですね、雨の朝にほっとしますよね。この辺りには最近引っ越してきたんですか？",
        romaji: "Miruku sukoshi desu ne, ame no asa ni hotto shimasu yo ne. Kono atari ni wa saikin hikkoshite kitan desu ka?",
        en: "A touch of milk—so comforting on a rainy morning. Did you move into this neighborhood recently?",
        audio: "v5_h_pour_milk",
        simpleJpHtml: `ミルクですね、おいしいですよ！この<ruby>近<rt>ちか</rt></ruby>くに<ruby>住<rt>す</rt></ruby>んでいますか？`,
        simplePlain: "ミルクですね、おいしいですよ！この近くに住んでいますか？",
        simpleRomaji: "Miruku desu ne, oishii desu yo! Kono chikaku ni sunde imasu ka?",
        simpleEn: "(Simpler) With milk, delicious! Do you live near here?",
        simpleAudio: "v5_h_pour_milk_s",
        tip: "Haru remembers your exact milk preference—now pick how you want to share about your new life in Tokyo.",
        choices: [
          {
            vibe: "💛 Honest Learner",
            vibeClass: "warm",
            jpHtml: `はい！<ruby>日本語<rt>にほんご</rt></ruby>はまだ<ruby>緊張<rt>きんちょう</rt></ruby>します。`,
            plain: "はい！日本語はまだ緊張します。",
            romaji: "Hai! Nihongo wa mada kinchou shimasu.",
            en: "Yes! I'm still a little nervous with my Japanese.",
            audio: "v5_c3_nervous",
            next: "h_end_warm",
            notice: "💛 Haru's heart melted — he wants to be your daily practice buddy!"
          },
          {
            vibe: "🌿 Love This Street",
            vibeClass: "playful",
            jpHtml: `はい！この<ruby>街<rt>まち</rt></ruby>、{{shizuka}}で<ruby>好<rt>す</rt></ruby>きです。`,
            plain: "はい！この街、静かで好きです。",
            romaji: "Hai! Kono machi, shizuka de suki desu.",
            en: "Yes! I love how quiet this street is.",
            audio: "v5_c3_street",
            next: "h_end_cozy",
            notice: "🌿 Haru loves sharing his favorite hidden corner of Shimokitazawa!"
          }
        ]
      },

      /* STEP 4A: PERSONALIZED FINALE — PRACTICE BUDDY ENDING */
      h_end_warm: {
        pace: "Finale · Bond Lv.2",
        bondPct: 100,
        bondLabel: "Friendly Face ✨",
        image: "images/haru-postcard.jpg",
        mood: "💛 Cheering You On",
        jpHtml: `ぜんぜん<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>！すごく<ruby>自然<rt>しぜん</rt></ruby>ですよ。{{g:yokattara}}<ruby>毎日<rt>まいにち</rt></ruby>もちと<ruby>話<rt>はな</rt></ruby>しに{{g:kitene:<ruby>来<rt>き</rt></ruby>てね}}。どうぞ、{{g:omata:お<ruby>待<rt>ま</rt></ruby>たせしました}}！`,
        plain: "ぜんぜん大丈夫！すごく自然ですよ。よかったら毎日もちと話しに来てね。どうぞ、お待たせしました！",
        romaji: "Zenzen daijoubu! Sugoku shizen desu yo. Yokattara mainichi Mochi to hanashi ni kite ne. Douzo, omatase shimashita!",
        en: "Don't worry at all—you sound so natural! Come chat with me and Mochi every day if you'd like. Here's your coffee!",
        audio: "v5_h_end_warm",
        simpleJpHtml: `<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですよ！とても<ruby>上手<rt>じょうず</rt></ruby>です。またいつでも<ruby>来<rt>き</rt></ruby>てね。どうぞ！`,
        simplePlain: "大丈夫ですよ！とても上手です。またいつでも来てね。どうぞ！",
        simpleRomaji: "Daijoubu desu yo! Totemo jouzu desu. Mata itsudemo kite ne. Douzo!",
        simpleEn: "(Simpler) You're totally fine! You're doing great. Come back anytime. Here you go!",
        simpleAudio: "v5_h_end_warm_s",
        tip: "Haru even switched slightly softer (「来てね」) as he warmed up to you—that's real Japanese friendship happening naturally!",
        choices: [
          {
            vibe: "☕ Become a Regular",
            vibeClass: "pattern",
            jpHtml: `ハルさん、{{yasashii}}ですね！また<ruby>明日<rt>あした</rt></ruby><ruby>来<rt>き</rt></ruby>ます！`,
            plain: "ハルさん、優しいですね！また明日来ます！",
            romaji: "Haru-san, yasashii desu ne! Mata ashita kimasu!",
            en: "Haru, you're so kind! I'll come back tomorrow!",
            audio: "v5_c4_tomorrow",
            next: "COMPLETE"
          }
        ]
      },

      /* STEP 4B: PERSONALIZED FINALE — COZY NEIGHBOR ENDING */
      h_end_cozy: {
        pace: "Finale · Bond Lv.2",
        bondPct: 100,
        bondLabel: "Friendly Face ✨",
        image: "images/haru-postcard.jpg",
        mood: "✨ Sharing a Secret",
        jpHtml: `わかります！<ruby>雨<rt>あめ</rt></ruby>の<ruby>下北沢<rt>しもきたざわ</rt></ruby>、いいですよね。この<ruby>先<rt>さき</rt></ruby>にある<ruby>友達<rt>ともだち</rt></ruby>のアオイの<ruby>茶屋<rt>ちゃや</rt></ruby>もすごく{{shizuka}}ですよ。どうぞ！`,
        plain: "わかります！雨の下北沢、いいですよね。この先にある友達のアオイの茶屋もすごく静かですよ。どうぞ！",
        romaji: "Wakarimasu! Ame no Shimokitazawa, ii desu yo ne. Kono saki ni aru tomodachi no Aoi no chaya mo sugoku shizuka desu yo. Douzo!",
        en: "I totally get it! Rainy Shimokitazawa is special, right? My friend Aoi's tea house down this lane is super peaceful too. Here's your cup!",
        audio: "v5_h_end_cozy",
        simpleJpHtml: `いい<ruby>街<rt>まち</rt></ruby>ですよね！<ruby>近<rt>ちか</rt></ruby>くのアオイの<ruby>茶屋<rt>ちゃや</rt></ruby>も{{shizuka}}ですよ。どうぞ！`,
        simplePlain: "いい街ですよね！近くのアオイの茶屋も静かですよ。どうぞ！",
        simpleRomaji: "Ii machi desu yo ne! Chikaku no Aoi no chaya mo shizuka desu yo. Douzo!",
        simpleEn: "(Simpler) It's a lovely street! Aoi's tea house nearby is peaceful too. Here you go!",
        simpleAudio: "v5_h_end_cozy_s",
        tip: "Haru just slipped you a handwritten doodle postcard pointing to Aoi's tea house down the lane!",
        choices: [
          {
            vibe: "🍵 Follow the Tip",
            vibeClass: "pattern",
            jpHtml: `ありがとう、ハルさん！あとで<ruby>行<rt>い</rt></ruby>ってみます！`,
            plain: "ありがとう、ハルさん！あとで行ってみます！",
            romaji: "Arigatou, Haru-san! Ato de itte mimasu!",
            en: "Thank you, Haru! I'll go check it out later!",
            audio: "v5_c4_visit",
            next: "COMPLETE"
          }
        ]
      }
    }
  },

  /* SCENE 2: AOI'S LANTERN TEA HOUSE (Cross-Scene Memory!) */
  kyoto: {
    id: "kyoto",
    portrait: "images/portrait-aoi.jpg",
    speaker: "Aoi Takahashi",
    profile: {
      about: "31 · Runs a quiet lantern-lit tea house down the lane. Haru's longtime college friend who studied ceramics.",
      quirk: "Lights her paper lanterns at dusk and hand-makes just one seasonal wagashi sweet each evening.",
      memoryDefault: "Loves welcoming quiet evening strollers with warm roasted tea."
    },
    pattern: {
      jp: "〜をください",
      plain: "お茶をください",
      romaji: "~ o kudasai",
      en: "Could I have ~, please?",
      audio: "pat_kudasai"
    },
    diaryTitle: "You became a Friendly Face at Aoi's Tea House!",
    pocketWords: ["ocha", "wagashi", "shizuka", "atatakai"],
    memoryNote: "✨ You've befriended both neighbors on Day 1! In the live Beta, Day 2 brings new morning voice notes and spots across Tokyo.",
    startNode: "a_open",
    nodes: {
      a_open: {
        pace: "Step 1 · Warm Welcome",
        bondPct: 25,
        bondLabel: "First Visit",
        image: "images/scene-kyoto.jpg",
        mood: "🏮 Golden Hour",
        jpHtml: `こんばんは。{{atatakai}}{{ocha}}、{{g:ikaga}}？`,
        plain: "こんばんは。温かいお茶、いかがですか？",
        romaji: "Konbanwa. Atatakai ocha, ikaga desu ka?",
        en: "Good evening. Would you like some warm tea?",
        audio: "v5_a_open",
        memoryJpHtml: `あ！ハルさんから{{g:kikimashita:<ruby>聞<rt>き</rt></ruby>きましたよ}}！{{atatakai}}{{ocha}}、{{g:ikaga}}？`,
        memoryPlain: "あ！ハルさんから聞きましたよ！温かいお茶、いかがですか？",
        memoryRomaji: "A! Haru-san kara kikimashita yo! Atatakai ocha, ikaga desu ka?",
        memoryEn: "Oh! Haru just texted me about you! Would you like some warm tea?",
        memoryAudio: "v5_a_open_mem",
        simpleJpHtml: `こんばんは！{{atatakai}}{{ocha}}を<ruby>飲<rt>の</rt></ruby>みますか？`,
        simplePlain: "こんばんは！温かいお茶を飲みますか？",
        simpleRomaji: "Konbanwa! Atatakai ocha o nomimasu ka?",
        simpleEn: "(Simpler) Good evening! Would you like warm tea?",
        simpleAudio: "v5_a_open_s",
        tip: "Answering with 「〜をください」 (Could I have ~, please?) is one of the easiest, most useful phrases in all of Japan!",
        choices: [
          {
            vibe: "🍵 Warm Tea",
            vibeClass: "pattern",
            jpHtml: `はい、{{atatakai}}{{ocha}}{{g:kudasai:をください}}！`,
            plain: "はい、温かいお茶をください！",
            romaji: "Hai, atatakai ocha o kudasai!",
            en: "Yes, warm tea please!",
            audio: "v5_a_c1_tea",
            next: "a_end",
            notice: "✨ Natural! You used 「〜をください」"
          },
          {
            vibe: "🍡 Tea & Sweets",
            vibeClass: "warm",
            jpHtml: `{{ocha}}と{{wagashi}}{{g:kudasai:をください}}！`,
            plain: "お茶と和菓子をください！",
            romaji: "Ocha to wagashi o kudasai!",
            en: "Could I have tea and Japanese sweets?",
            audio: "v5_a_c1_sweet",
            next: "a_end",
            notice: "🍡 Aoi smiled—she just finished making today's seasonal wagashi!"
          }
        ]
      },
      a_end: {
        pace: "Finale · Bond Lv.2",
        bondPct: 100,
        bondLabel: "Friendly Face ✨",
        image: "images/scene-kyoto.jpg",
        mood: "🍵 Cozy Evening",
        jpHtml: `はい、どうぞ！<ruby>今日<rt>きょう</rt></ruby>の{{osusume}}の{{wagashi}}も<ruby>一緒<rt>いっしょ</rt></ruby>に。{{g:ittekudasai:ゆっくりしていってくださいね}}。`,
        plain: "はい、どうぞ！今日のおすすめの和菓子も一緒に。ゆっくりしていってくださいね。",
        romaji: "Hai, douzo! Kyou no osusume no wagashi mo issho ni. Yukkuri shite itte kudasai ne.",
        en: "Here you go! With today's recommended sweet too. Please relax and stay a while.",
        audio: "v5_a_end",
        simpleJpHtml: `どうぞ！おいしい{{wagashi}}ですよ。ゆっくりしてね。`,
        simplePlain: "どうぞ！おいしい和菓子ですよ。ゆっくりしてね。",
        simpleRomaji: "Douzo! Oishii wagashi desu yo. Yukkuri shite ne.",
        simpleEn: "(Simpler) Here you go! Tasty sweets too. Take it easy.",
        simpleAudio: "v5_a_end_s",
        tip: "Notice 「おすすめ」 came back naturally from Haru's cafe—everyday words repeat across your neighborhood so they stick effortlessly!",
        choices: [
          {
            vibe: "✨ Reuse Haru's Pattern",
            vibeClass: "pattern",
            jpHtml: `ありがとう！{{wagashi}}も<ruby>試<rt>ため</rt></ruby>してみたいです！`,
            plain: "ありがとう！和菓子も試してみたいです！",
            romaji: "Arigatou! Wagashi mo tameshite mitai desu!",
            en: "Thank you! I'd love to try the sweet too!",
            audio: "v5_a_c2_try",
            next: "COMPLETE"
          },
          {
            vibe: "🏮 Enjoy the Peace",
            vibeClass: "warm",
            jpHtml: `ここ、とても{{shizuka}}でいいですね。`,
            plain: "ここ、とても静かでいいですね。",
            romaji: "Koko, totemo shizuka de ii desu ne.",
            en: "It's so peaceful and lovely here.",
            audio: "v5_a_c2_quiet",
            next: "COMPLETE"
          }
        ]
      }
    }
  }
};

/* State */
const state = {
  view: "map",
  sceneId: "cafe",
  nodeId: "h_open",
  simpler: false,
  scaffoldMode: "romaji",
  showEn: true,
  befriended: new Set(),
  shownLinePopup: false,
  shownAoiMemBanner: false,
  haruMemoryTag: "Shared a rainy morning",
  haruDrinkOrder: "Light Roast · Black",
  currentAudio: null,
  isMainPlaying: false
};

/* DOM */
const els = {
  hudFriends: document.getElementById("hud-friends"),
  mapView: document.getElementById("map-view"),
  sceneView: document.getElementById("scene-view"),
  pinCafe: document.getElementById("pin-cafe"),
  pinKyoto: document.getElementById("pin-kyoto"),
  pulseCafe: document.getElementById("pulse-cafe"),
  pulseKyoto: document.getElementById("pulse-kyoto"),
  pinCafeStatus: document.getElementById("pin-cafe-status"),
  pinKyotoStatus: document.getElementById("pin-kyoto-status"),
  tileCafeRel: document.getElementById("tile-cafe-rel"),
  tileKyotoRel: document.getElementById("tile-kyoto-rel"),
  tileKyotoBio: document.getElementById("tile-kyoto-bio"),
  pinCustom: document.getElementById("pin-custom"),
  pinCustomTitle: document.getElementById("pin-custom-title"),
  lineMsgPopup: document.getElementById("line-msg-popup"),
  lmpPlay: document.getElementById("lmp-play"),
  lmpClose: document.getElementById("lmp-close"),
  lmpReplies: document.getElementById("lmp-replies"),
  lmpSent: document.getElementById("lmp-sent"),
  mapTeaserBar: document.getElementById("map-teaser-bar"),
  mapTeaserText: document.getElementById("map-teaser-text"),
  mapTeaserClose: document.getElementById("map-teaser-close"),
  sceneImg: document.getElementById("scene-img"),
  btnBackMap: document.getElementById("btn-back-map"),
  bondHeart: document.getElementById("bond-heart"),
  bondLabel: document.getElementById("bond-label"),
  bondFill: document.getElementById("bond-fill"),
  scaffoldSeg: document.getElementById("scaffold-seg"),
  enToggle: document.getElementById("en-toggle"),
  softNotice: document.getElementById("soft-notice"),
  btnCharProfile: document.getElementById("btn-char-profile"),
  charPortrait: document.getElementById("char-portrait"),
  speakerName: document.getElementById("speaker-name"),
  speakerMood: document.getElementById("speaker-mood"),
  paceBadge: document.getElementById("pace-badge"),
  profileDrawer: document.getElementById("profile-drawer"),
  pdAbout: document.getElementById("pd-about"),
  pdQuirk: document.getElementById("pd-quirk"),
  pdMemory: document.getElementById("pd-memory"),
  btnListen: document.getElementById("btn-listen"),
  listenLabel: document.getElementById("listen-label"),
  btnSimpler: document.getElementById("btn-simpler"),
  simplerLabel: document.getElementById("simpler-label"),
  btnTip: document.getElementById("btn-tip"),
  lineJp: document.getElementById("line-jp"),
  lineRomaji: document.getElementById("line-romaji"),
  lineEn: document.getElementById("line-en"),
  tipStrip: document.getElementById("tip-strip"),
  tipText: document.getElementById("tip-text"),
  wordChipBar: document.getElementById("word-chip-bar"),
  wcTag: document.getElementById("wc-tag"),
  wcJp: document.getElementById("wc-jp"),
  wcRomaji: document.getElementById("wc-romaji"),
  wcMeaning: document.getElementById("wc-meaning"),
  wcSpeak: document.getElementById("wc-speak"),
  wcClose: document.getElementById("wc-close"),
  choicesGrid: document.getElementById("choices-grid"),
  pocketOverlay: document.getElementById("pocket-overlay"),
  diaryAvatar: document.getElementById("diary-avatar"),
  pocketTitle: document.getElementById("pocket-title"),
  notebookBox: document.getElementById("notebook-box"),
  ppJp: document.getElementById("pp-jp"),
  ppRomaji: document.getElementById("pp-romaji"),
  ppEn: document.getElementById("pp-en"),
  ppPlay: document.getElementById("pp-play"),
  pocketWords: document.getElementById("pocket-words"),
  memoryCallout: document.getElementById("memory-callout"),
  btnDiaryMap: document.getElementById("btn-diary-map"),
  btnReplayBranch: document.getElementById("btn-replay-branch"),
  openCustomBtn: document.getElementById("open-custom-btn"),
  customModal: document.getElementById("custom-modal"),
  closeCustomBtn: document.getElementById("close-custom-btn"),
  customSpotInput: document.getElementById("custom-spot-input"),
  modalChips: document.getElementById("modal-chips"),
  customSubmitBtn: document.getElementById("custom-submit-btn")
};

/* Studio Neural Japanese Audio */
function stopAudio() {
  if (state.currentAudio) {
    state.currentAudio.pause();
    state.currentAudio.currentTime = 0;
    state.currentAudio.onended = null;
    state.currentAudio.onerror = null;
    state.currentAudio = null;
  }
  state.isMainPlaying = false;
  els.btnListen.classList.remove("playing");
  els.listenLabel.textContent = "Listen";
}

function playClip(name, highlightMain = false) {
  stopAudio();
  if (!name) return;
  const audio = new Audio(`audio/${name}.mp3`);
  state.currentAudio = audio;
  if (highlightMain) {
    state.isMainPlaying = true;
    els.btnListen.classList.add("playing");
    els.listenLabel.textContent = "Stop";
  }
  const reset = () => {
    if (state.currentAudio === audio) state.currentAudio = null;
    if (highlightMain) {
      state.isMainPlaying = false;
      els.btnListen.classList.remove("playing");
      els.listenLabel.textContent = "Listen";
    }
  };
  audio.onended = reset;
  audio.onerror = reset;
  audio.play().catch(reset);
}

let noticeTimer = null;
function showNotice(text) {
  els.softNotice.textContent = text;
  els.softNotice.classList.remove("hidden");
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => els.softNotice.classList.add("hidden"), 3800);
}

function parseWords(htmlStr) {
  return htmlStr
    .replace(/\{\{g:(\w+)(?::([^}]+))?\}\}/g, (_, gId, customSurface) => {
      const g = GRAMMAR[gId];
      if (!g) return customSurface || gId;
      return `<button type="button" class="kg" data-gram="${gId}">${customSurface || g.jp}</button>`;
    })
    .replace(/\{\{(\w+)\}\}/g, (_, wordId) => {
      const w = WORDS[wordId];
      if (!w) return wordId;
      return `<button type="button" class="kw" data-word="${wordId}">${w.jp}</button>`;
    });
}

let activeWordAudio = null;
function showWordChip(wordId) {
  const w = WORDS[wordId];
  if (!w) return;
  activeWordAudio = w.audio;
  els.wordChipBar.classList.remove("is-grammar");
  els.wcTag.classList.add("hidden");
  els.wcJp.textContent = w.jp;
  els.wcRomaji.textContent = w.romaji;
  els.wcMeaning.textContent = `— ${w.meaning}`;
  els.wordChipBar.classList.remove("hidden");
}

function showGrammarChip(gId) {
  const g = GRAMMAR[gId];
  if (!g) return;
  activeWordAudio = g.audio;
  els.wordChipBar.classList.add("is-grammar");
  els.wcTag.textContent = g.tag;
  els.wcTag.classList.remove("hidden");
  els.wcJp.textContent = g.jp;
  els.wcRomaji.textContent = g.romaji;
  els.wcMeaning.textContent = `— ${g.meaning}`;
  els.wordChipBar.classList.remove("hidden");
}

function syncMapState() {
  els.hudFriends.textContent = `${state.befriended.size} / 2`;
  const metHaru = state.befriended.has("cafe");
  const metAoi = state.befriended.has("kyoto");

  if (metHaru) {
    els.pinCafeStatus.textContent = "💛 Friendly Face";
    els.pinCafeStatus.className = "pin-meta friendly";
    els.tileCafeRel.textContent = "💛 Friendly Face";
    els.tileCafeRel.className = "rel-badge friendly";
    els.pulseCafe.classList.add("hidden");
  } else {
    els.pinCafeStatus.textContent = "Start Day 1 · Branching Story";
    els.pinCafeStatus.className = "pin-meta";
    els.tileCafeRel.textContent = "First Visit";
    els.tileCafeRel.className = "rel-badge";
    els.pulseCafe.classList.remove("hidden");
  }

  if (metAoi) {
    els.pinKyotoStatus.textContent = "💛 Friendly Face";
    els.pinKyotoStatus.className = "pin-meta friendly";
    els.tileKyotoRel.textContent = "💛 Friendly Face";
    els.tileKyotoRel.className = "rel-badge friendly";
    els.pulseKyoto.classList.add("hidden");
  } else if (metHaru) {
    els.pinKyotoStatus.textContent = "💌 Haru texted Aoi about you!";
    els.pinKyotoStatus.className = "pin-meta invite";
    els.tileKyotoRel.textContent = "💌 Expecting you";
    els.tileKyotoRel.className = "rel-badge invite";
    els.tileKyotoBio.textContent = "Haru just texted Aoi about you! Step inside to hear her greet you warmly.";
    els.pulseKyoto.classList.remove("hidden");
  } else {
    els.pinKyotoStatus.textContent = "First Visit · 2 min";
    els.pinKyotoStatus.className = "pin-meta";
    els.tileKyotoRel.textContent = "First Visit";
    els.tileKyotoRel.className = "rel-badge";
    els.pulseKyoto.classList.add("hidden");
  }
}

function showView(viewName) {
  stopAudio();
  state.view = viewName;
  document.querySelectorAll(".scene-tab").forEach(b => {
    b.classList.toggle("active", b.dataset.view === viewName);
  });

  if (viewName === "map") {
    els.mapView.classList.remove("hidden");
    els.sceneView.classList.add("hidden");
    els.mapTeaserBar.classList.add("hidden");
    syncMapState();

    // Living LINE voice-note moment right after finishing Haru's Cafe!
    if (state.befriended.has("cafe") && !state.shownLinePopup) {
      state.shownLinePopup = true;
      setTimeout(() => {
        els.lineMsgPopup.classList.remove("hidden");
        playClip("v5_haru_line_msg", false);
      }, 450);
    }
    return;
  }

  els.mapView.classList.add("hidden");
  els.sceneView.classList.remove("hidden");
  state.sceneId = viewName;
  state.nodeId = SCENES[viewName].startNode;
  state.simpler = false;
  if (viewName === "kyoto") state.shownAoiMemBanner = false;
  renderNode(true);
}

function renderNode(autoPlay = false) {
  stopAudio();
  const scene = SCENES[state.sceneId];
  const node = scene.nodes[state.nodeId];
  const useMem = state.sceneId === "kyoto" && state.befriended.has("cafe") && Boolean(node.memoryJpHtml);

  els.sceneImg.src = node.image;
  els.charPortrait.src = scene.portrait;
  els.speakerName.textContent = scene.speaker;
  els.speakerMood.textContent = node.mood;
  els.paceBadge.textContent = node.pace;

  // Bond gauge
  els.bondFill.style.width = `${node.bondPct}%`;
  els.bondLabel.textContent = node.bondLabel;
  els.bondHeart.textContent = node.bondPct >= 70 ? "💛" : node.bondPct >= 40 ? "🧡" : "🤍";
  els.bondHeart.classList.add("pulse");
  setTimeout(() => els.bondHeart.classList.remove("pulse"), 300);

  // Character Profile Drawer
  els.pdAbout.textContent = scene.profile.about;
  els.pdQuirk.textContent = scene.profile.quirk;
  els.pdMemory.textContent = scene.id === "cafe"
    ? `${state.haruMemoryTag} · Drink: ${state.haruDrinkOrder}`
    : state.befriended.has("cafe")
      ? `Heard from Haru that you're our new neighbor (${state.haruDrinkOrder})!`
      : scene.profile.memoryDefault;

  els.btnSimpler.classList.toggle("active", state.simpler);
  els.simplerLabel.textContent = state.simpler ? "Normal" : "Simpler";

  let jpSrc = node.jpHtml;
  let romajiSrc = node.romaji;
  let enSrc = node.en;
  let clip = node.audio;

  if (state.simpler) {
    jpSrc = node.simpleJpHtml;
    romajiSrc = node.simpleRomaji;
    enSrc = node.simpleEn;
    clip = node.simpleAudio;
  } else if (useMem) {
    jpSrc = node.memoryJpHtml;
    romajiSrc = node.memoryRomaji;
    enSrc = node.memoryEn;
    clip = node.memoryAudio;
    if (!state.shownAoiMemBanner) {
      state.shownAoiMemBanner = true;
      showNotice("💌 Neighborhood Memory: Aoi received Haru's text about you!");
    }
  }

  els.lineJp.innerHTML = parseWords(jpSrc);
  els.lineRomaji.textContent = romajiSrc;
  els.lineEn.textContent = enSrc;

  els.lineJp.querySelectorAll(".kw").forEach(btn => {
    btn.addEventListener("click", () => showWordChip(btn.dataset.word));
  });
  els.lineJp.querySelectorAll(".kg").forEach(btn => {
    btn.addEventListener("click", () => showGrammarChip(btn.dataset.gram));
  });

  els.tipText.textContent = node.tip;
  els.tipStrip.classList.add("hidden");
  els.profileDrawer.classList.add("hidden");
  els.wordChipBar.classList.add("hidden");

  // Render Otome-Inspired Vibe Choice Cards
  els.choicesGrid.innerHTML = "";
  els.choicesGrid.classList.toggle("cols-2", node.choices.length <= 2);

  node.choices.forEach(ch => {
    const card = document.createElement("div");
    card.className = "choice-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
      <div class="choice-top">
        <span class="vibe-tag ${ch.vibeClass || ""}">${ch.vibe}</span>
        <button type="button" class="choice-hear" title="Listen first">🔊 Hear</button>
      </div>
      <div class="choice-jp">${parseWords(ch.jpHtml)}</div>
      <div class="choice-romaji">${ch.romaji}</div>
      <div class="choice-en">"${ch.en}"</div>
    `;

    // Hear preview without submitting
    card.querySelector(".choice-hear").addEventListener("click", e => {
      e.stopPropagation();
      playClip(ch.audio, false);
    });

    // Clickable underlined words & grammar expressions inside choices too!
    card.querySelectorAll(".kw").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        showWordChip(btn.dataset.word);
      });
    });
    card.querySelectorAll(".kg").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        showGrammarChip(btn.dataset.gram);
      });
    });

    // Selecting card advances to Haru's / Aoi's UNIQUE branching response!
    card.addEventListener("click", () => handleChoice(ch));
    els.choicesGrid.appendChild(card);
  });

  els.pocketOverlay.classList.add("hidden");

  if (autoPlay) {
    playClip(clip, true);
  }
}

function handleChoice(ch) {
  stopAudio();
  if (ch.memoryTag) state.haruMemoryTag = ch.memoryTag;
  if (ch.drinkOrder) state.haruDrinkOrder = ch.drinkOrder;
  if (ch.notice) showNotice(ch.notice);

  if (ch.next === "COMPLETE") {
    showDiaryCard();
    return;
  }

  state.nodeId = ch.next;
  state.simpler = false;
  renderNode(true);
}

function showDiaryCard() {
  stopAudio();
  const scene = SCENES[state.sceneId];
  state.befriended.add(scene.id);
  syncMapState();

  els.diaryAvatar.src = scene.portrait;
  els.pocketTitle.textContent = scene.diaryTitle;

  els.notebookBox.textContent = scene.id === "cafe"
    ? `📝 Haru's Counter Notebook: "${state.haruMemoryTag} · Favorite: ${state.haruDrinkOrder}"`
    : `📝 Aoi's Tea Journal: "Warm new neighbor on the lane · Enjoys quiet evenings & seasonal sweets"`;

  els.ppJp.textContent = scene.pattern.jp;
  els.ppRomaji.textContent = scene.pattern.romaji;
  els.ppEn.textContent = `"${scene.pattern.en}"`;

  els.pocketWords.innerHTML = "";
  scene.pocketWords.forEach(wId => {
    const w = WORDS[wId];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pw-btn";
    btn.textContent = `🔊 ${w.jp} · ${w.meaning}`;
    btn.addEventListener("click", () => playClip(w.audio, false));
    els.pocketWords.appendChild(btn);
  });

  els.memoryCallout.textContent = scene.memoryNote;
  els.pocketOverlay.classList.remove("hidden");
}

/* Events */
document.querySelectorAll(".scene-tab").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});

els.pinCafe.addEventListener("click", () => showView("cafe"));
els.pinKyoto.addEventListener("click", () => showView("kyoto"));
document.querySelectorAll(".nt-go").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.go));
});

document.querySelectorAll(".pin-teaser").forEach(btn => {
  btn.addEventListener("click", () => {
    els.mapTeaserText.textContent = TEASERS[btn.dataset.teaser];
    els.mapTeaserBar.classList.remove("hidden");
  });
});

els.mapTeaserClose.addEventListener("click", () => els.mapTeaserBar.classList.add("hidden"));
els.btnBackMap.addEventListener("click", () => showView("map"));
els.btnDiaryMap.addEventListener("click", () => showView("map"));
els.btnReplayBranch.addEventListener("click", () => showView(state.sceneId));

els.btnCharProfile.addEventListener("click", () => els.profileDrawer.classList.toggle("hidden"));

els.scaffoldSeg.addEventListener("click", e => {
  const btn = e.target.closest(".scaf-btn");
  if (!btn) return;
  state.scaffoldMode = btn.dataset.mode;
  document.body.classList.remove("mode-romaji", "mode-kana", "mode-pure");
  document.body.classList.add(`mode-${state.scaffoldMode}`);
  els.scaffoldSeg.querySelectorAll(".scaf-btn").forEach(b => b.classList.toggle("active", b === btn));
});

els.enToggle.addEventListener("click", () => {
  state.showEn = !state.showEn;
  document.body.classList.toggle("show-en", state.showEn);
  els.enToggle.classList.toggle("active", state.showEn);
});

els.btnListen.addEventListener("click", () => {
  if (state.isMainPlaying) {
    stopAudio();
    return;
  }
  const node = SCENES[state.sceneId].nodes[state.nodeId];
  const useMem = state.sceneId === "kyoto" && state.befriended.has("cafe") && Boolean(node.memoryAudio);
  const clip = state.simpler ? node.simpleAudio : useMem ? node.memoryAudio : node.audio;
  playClip(clip, true);
});

els.btnSimpler.addEventListener("click", () => {
  state.simpler = !state.simpler;
  if (state.simpler) showNotice("🌀 Softened & slowed down — stay immersed!");
  renderNode(true);
});

els.btnTip.addEventListener("click", () => els.tipStrip.classList.toggle("hidden"));
els.wcSpeak.addEventListener("click", () => { if (activeWordAudio) playClip(activeWordAudio, false); });
els.wcClose.addEventListener("click", () => els.wordChipBar.classList.add("hidden"));
els.ppPlay.addEventListener("click", () => playClip(SCENES[state.sceneId].pattern.audio, false));

/* Living LINE Message Events */
els.lmpPlay.addEventListener("click", () => playClip("v5_haru_line_msg", false));
els.lmpClose.addEventListener("click", () => els.lineMsgPopup.classList.add("hidden"));
els.lmpReplies.addEventListener("click", e => {
  const chip = e.target.closest(".lmp-chip");
  if (!chip) return;
  const replyClip = chip.dataset.reply === "arigatou" ? "v5_line_arigatou" : "v5_line_ashita";
  playClip(replyClip, false);
  els.lmpReplies.classList.add("hidden");
  els.lmpSent.textContent = `✓ Sent "${chip.textContent}" · Haru reacted ☕`;
  els.lmpSent.classList.remove("hidden");
});

/* Custom Spot Modal */
els.openCustomBtn.addEventListener("click", () => {
  els.customModal.classList.remove("hidden");
  els.customSpotInput.focus();
});
els.closeCustomBtn.addEventListener("click", () => els.customModal.classList.add("hidden"));
els.customModal.addEventListener("click", e => {
  if (e.target === els.customModal) els.customModal.classList.add("hidden");
});
els.modalChips.addEventListener("click", e => {
  const chip = e.target.closest(".idea-chip");
  if (!chip) return;
  els.customSpotInput.value = chip.textContent.replace(/^[^\s]+\s/, "");
});

function submitCustomSpot() {
  const val = els.customSpotInput.value.trim() || "Morning Bakery";
  els.customModal.classList.add("hidden");
  els.pinCustomTitle.textContent = val.slice(0, 22) + (val.length > 22 ? "…" : "");
  els.pinCustom.classList.remove("hidden");
  els.mapTeaserText.textContent = `✨ Dropped "${val}" onto your Tokyo Map! Live AI spot creation unlocks in Beta.`;
  els.mapTeaserBar.classList.remove("hidden");
}

els.customSubmitBtn.addEventListener("click", submitCustomSpot);
els.customSpotInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    submitCustomSpot();
  }
});
els.pinCustom.addEventListener("click", () => {
  els.mapTeaserText.textContent = `✨ "${els.pinCustomTitle.textContent}" — Custom AI neighbors unlock in Beta!`;
  els.mapTeaserBar.classList.remove("hidden");
});

/* Initial Render */
syncMapState();
