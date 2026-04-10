// Practical phrases for real-life use in Japan.
// Each card: { japanese, reading, english, category, notes? }

const p = (japanese, reading, english, notes) => ({ japanese, reading, english, notes })

const groups = [
  { category: "Communication & Navigation", cards: [
    p("もういちどおねがいします", "Mou ichido onegai shimasu", "One more time, please", "Polite way to ask someone to repeat"),
    p("わかりました", "Wakarimashita", "I understand / Got it"),
    p("わかりません", "Wakarimasen", "I don't understand", "Pair with すみません to soften"),
    p("ちょっとまってください", "Chotto matte kudasai", "Please wait a moment"),
    p("えきはどこですか", "Eki wa doko desu ka", "Where is the train station?"),
    p("コンビニはどこですか", "Konbini wa doko desu ka", "Where is the convenience store?"),
    p("ここはどこですか", "Koko wa doko desu ka", "Where am I?"),
    p("みぎです", "Migi desu", "It is right"),
    p("ひだりです", "Hidari desu", "It is left"),
    p("まっすぐです", "Massugu desu", "It is straight ahead"),
    p("えいごをはなせますか", "Eigo o hanasemasu ka", "Do you speak English?"),
    p("にほんごがすこしわかります", "Nihongo ga sukoshi wakarimasu", "I understand a little Japanese"),
  ]},
  { category: "Shopping & Dining", cards: [
    p("それをみせてください", "Sore o misete kudasai", "Please show me that"),
    p("これをください", "Kore o kudasai", "This one, please"),
    p("カードはつかえますか", "Kaado wa tsukaemasu ka", "Can I use a credit card?"),
    p("りょうしゅうしょをおねがいします", "Ryoushuusho o onegai shimasu", "A receipt, please"),
    p("おすすめはなんですか", "O-susume wa nan desu ka", "What do you recommend?"),
    p("テイクアウトでおねがいします", "Teikuauto de onegai shimasu", "Takeout, please"),
    p("オーツミルクのラテをください", "Ootsu miruku no rate o kudasai", "An oat milk latte, please"),
    p("アーモンドミルクはありますか", "Aamondo miruku wa arimasu ka", "Do you have almond milk?"),
    p("いくらですか", "Ikura desu ka", "How much is it?"),
    p("おいしいです", "Oishii desu", "It's delicious"),
    p("おみずをください", "O-mizu o kudasai", "Water, please"),
    p("べつべつでおねがいします", "Betsubetsu de onegai shimasu", "Separate checks, please"),
  ]},
  { category: "Hobbies & Interests", cards: [
    p("ブルックリンからきました", "Burukkurin kara kimashita", "I am from Brooklyn"),
    p("イタリアりょうりがすきです", "Itaria ryouri ga suki desu", "I like Italian food"),
    p("とうげいがすきです", "Tougei ga suki desu", "I like pottery"),
    p("きんつぎもすきです", "Kintsugi mo suki desu", "I also like kintsugi"),
    p("ゲームをします", "Geemu o shimasu", "I play video games"),
    p("ボルダリングをします", "Borudaringu o shimasu", "I do bouldering"),
    p("しゅみはなんですか", "Shumi wa nan desu ka", "What are your hobbies?"),
  ]},
  { category: "Time, Actions & Permissions", cards: [
    p("いま、なんじですか", "Ima, nan-ji desu ka", "What time is it now?"),
    p("あした、ひまですか", "Ashita, hima desu ka", "Are you free tomorrow?"),
    p("びじゅつかんにいきます", "Bijutsukan ni ikimasu", "I am going to the art museum"),
    p("しゃしんをとってもいいですか", "Shashin o totte mo ii desu ka", "Is it okay to take a picture?"),
    p("ここにすわってもいいですか", "Koko ni suwatte mo ii desu ka", "May I sit here?"),
  ]},
  { category: "New Year's & Cultural", cards: [
    p("あけましておめでとうございます", "Akemashite omedetou gozaimasu", "Happy New Year"),
    p("ことしもよろしくおねがいします", "Kotoshi mo yoroshiku onegai shimasu", "Please treat me well this year too"),
    p("えとはなんですか", "Eto wa nan desu ka", "What is your zodiac?"),
    p("うまどしです", "Uma doshi desu", "I'm year of the horse"),
  ]},
  { category: "Pottery Studios & Galleries", cards: [
    p("けんがくできますか", "Kengaku dekimasu ka", "Can I observe / visit?"),
    p("たいけんはありますか", "Taiken wa arimasu ka", "Do you have a hands-on experience?"),
    p("これはなんのつちですか", "Kore wa nan no tsuchi desu ka", "What kind of clay is this?"),
    p("やきものがだいすきです", "Yakimono ga daisuki desu", "I love ceramics"),
    p("わたしもとうげいをしています", "Watashi mo tougei o shite imasu", "I also do pottery"),
    p("このちゃわんはすてきですね", "Kono chawan wa suteki desu ne", "This tea bowl is lovely, isn't it?"),
    p("つくったひとはだれですか", "Tsukutta hito wa dare desu ka", "Who made this?"),
    p("おくってもらえますか", "Okutte moraemasu ka", "Can you ship it for me?"),
    p("われないようにつつんでください", "Warenai you ni tsutsunde kudasai", "Please wrap it so it won't break"),
    p("かまはどこですか", "Kama wa doko desu ka", "Where is the kiln?"),
  ]},
  { category: "Coffee Shops", cards: [
    p("ハンドドリップはありますか", "Hando dorippu wa arimasu ka", "Do you have hand drip (pour over)?"),
    p("おまかせでおねがいします", "Omakase de onegai shimasu", "I'll leave it up to you"),
    p("ホットでおねがいします", "Hotto de onegai shimasu", "Hot, please"),
    p("アイスでおねがいします", "Aisu de onegai shimasu", "Iced, please"),
    p("まめはどこのですか", "Mame wa doko no desu ka", "Where are the beans from?"),
    p("ブラックでおねがいします", "Burakku de onegai shimasu", "Black, please"),
    p("ここですわってもいいですか", "Koko de suwatte mo ii desu ka", "Can I sit here?"),
  ]},
  { category: "Trains & Getting Around", cards: [
    p("つぎのえきはどこですか", "Tsugi no eki wa doko desu ka", "Where is the next station?"),
    p("このでんしゃは〜にいきますか", "Kono densha wa ~ ni ikimasu ka", "Does this train go to ~?"),
    p("のりかえはどこですか", "Norikae wa doko desu ka", "Where do I transfer?"),
    p("〜までいくらですか", "~ made ikura desu ka", "How much to ~?"),
    p("しんかんせんのきっぷをください", "Shinkansen no kippu o kudasai", "A bullet train ticket, please"),
    p("じゆうせきはありますか", "Jiyuuseki wa arimasu ka", "Are there unreserved seats?"),
    p("おわりのでんしゃはなんじですか", "Owari no densha wa nanji desu ka", "What time is the last train?"),
  ]},
  { category: "Restaurants & Izakayas", cards: [
    p("ひとりです", "Hitori desu", "Just one person"),
    p("にほんごのメニューをください", "Nihongo no menyuu o kudasai", "A Japanese menu, please"),
    p("これはなんですか", "Kore wa nan desu ka", "What is this?"),
    p("アレルギーがあります", "Arerugii ga arimasu", "I have allergies"),
    p("おかわりおねがいします", "Okawari onegai shimasu", "A refill, please"),
    p("おかんじょうおねがいします", "Okanjou onegai shimasu", "The check, please"),
    p("とてもおいしかったです", "Totemo oishikatta desu", "It was very delicious"),
    p("おなかがいっぱいです", "Onaka ga ippai desu", "I'm full"),
  ]},
  { category: "Hotels & Accommodations", cards: [
    p("チェックインおねがいします", "Chekkuin onegai shimasu", "Check-in, please"),
    p("にもつをあずけてもいいですか", "Nimotsu o azukete mo ii desu ka", "Can I leave my luggage?"),
    p("Wi-Fiのパスワードはなんですか", "Waifai no pasuwaado wa nan desu ka", "What's the Wi-Fi password?"),
    p("たおるをもういちまいください", "Taoru o mou ichimai kudasai", "One more towel, please"),
    p("ちかくにいいレストランはありますか", "Chikaku ni ii resutoran wa arimasu ka", "Is there a good restaurant nearby?"),
  ]},
  { category: "Being Social & Making Friends", cards: [
    p("にほんははじめてです", "Nihon wa hajimete desu", "This is my first time in Japan", "Use ふたつめ (futatsume) for second time"),
    p("プエルトリコのしゅっしんです", "Puerutoriko no shusshin desu", "I'm originally from Puerto Rico"),
    p("いまニューヨークにすんでいます", "Ima Nyuuyooku ni sunde imasu", "I live in New York now"),
    p("にほんごをべんきょうしています", "Nihongo o benkyou shite imasu", "I'm studying Japanese"),
    p("まだまだですけど", "Mada mada desu kedo", "I still have a long way to go, but...", "Humble deflection when complimented"),
    p("いっしょにしゃしんをとってもいいですか", "Issho ni shashin o totte mo ii desu ka", "Can we take a photo together?"),
    p("SNSをおしえてもらえますか", "SNS o oshiete moraemasu ka", "Can you share your social media?"),
    p("たのしかったです", "Tanoshikatta desu", "That was fun"),
    p("またあいたいです", "Mata aitai desu", "I'd like to meet again"),
  ]},
  { category: "Emergency & Practical", cards: [
    p("すみません、たすけてください", "Sumimasen, tasukete kudasai", "Excuse me, please help"),
    p("にほんごがすこしだけです", "Nihongo ga sukoshi dake desu", "I only speak a little Japanese"),
    p("やくきょくはどこですか", "Yakkyoku wa doko desu ka", "Where is the pharmacy?"),
    p("びょういんにいきたいです", "Byouin ni ikitai desu", "I want to go to the hospital"),
    p("でんわをかりてもいいですか", "Denwa o karite mo ii desu ka", "Can I borrow a phone?"),
  ]},
]

export const phrases = groups.flatMap(({ category, cards }) =>
  cards.map((card, i) => ({
    ...card,
    category,
    id: `p-${category}-${i}`,
  }))
)

export const phraseCategories = [...new Set(phrases.map((c) => c.category))]
