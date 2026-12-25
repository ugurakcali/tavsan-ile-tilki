(typeof window === "undefined" ? globalThis : window).LEVELS = [
  /* ---------- 1. Fısıltı Ormanı ---------- */
  {
    world: 0,
    name: "Günaydın",
    map: [
      "............",
      "............",
      "............",
      "............",
      ".....##.....",
      ".RF..tt..GG.",
      "############"
    ],
    say: [["F", "Fırtına Kalp Fenerimizi kırmış. Işığı sekiz parça olup uçmuş."], ["R", "Sekiz parça, sekiz diyar… Yanımıza ne alalım?"], ["F", "Ben seni alıyorum. Çantam doldu."]],
    tip: "Gitmek istediğin yere dokun. Diğerine geçmek için ona dokun."
  },
  {
    world: 0,
    name: "Kapıyı tutar mısın?",
    map: [
      ".......##.....",
      ".......##.....",
      "...1...##.....",
      "...#...##.....",
      "RF.t...AA.1.GG",
      "##############"
    ],
    say: [["R", "Ben yukarıdaki taşa basayım, sen geç."], ["F", "Geçer geçmez sana kapı açarım. Eşikte özlemeye başlarım çünkü."]],
    tip: "Parlayan taşa biri basınca kapı açılır."
  },
  {
    world: 0,
    name: "Biraz omuz ver",
    map: [
      "..............",
      "..............",
      "..........1...",
      "..........##..",
      "......#...##..",
      "RF.O..#...AAGG",
      "##############"
    ],
    say: [["R", "Ben bu duvarı zıplarım. Peki sen?"], ["F", "Sandığı iter, üstüne çıkarım. Zarif olmayacak, bakma."], ["R", "Bakacağım."]],
    tip: "Tilki sandık iter. Tavşan da tilkinin sırtından daha yükseğe zıplar."
  },
  /* ---------- 2. Kapadokya ---------- */
  {
    world: 1,
    name: "Balonlar uyanırken",
    map: [
      "..............",
      "..............",
      ".......1...GG.",
      ".....#########",
      ".....#########",
      ".....#########",
      "RF1..#########",
      "####.#########",
      "##############"
    ],
    lifts: [{ x: 4, y0: 7, y1: 3, ch: 1 }],
    say: [["F", "Şu balonlara bak! Hepsi güneşi bekliyor."], ["R", "Ben bineyim, sen taşa bas. Sonra ben basarım, sen binersin."], ["F", "Yukarıdan el salla ama."]],
    tip: "Taşa basılınca balon yükselir."
  },
  {
    world: 1,
    name: "Gökyüzünde bir adım",
    map: [
      ".......#........",
      ".......#........",
      ".......#........",
      ".R.....B.1....GG",
      "##.....####.####",
      "##.....####.####",
      "F.O..2.tttt.####",
      "####.######.####",
      "################"
    ],
    lifts: [{ x: 4, y0: 7, y1: 5 }, { x: 11, y0: 7, y1: 4, ch: 1 }],
    say: [["R", "Aramızda koca bir vadi var."], ["F", "Bekle, sana havada bir basamak yapıyorum."], ["R", "Başkası çiçek getirir, sen basamak… İyi ki sensin."]],
    tip: "Taşsız balon, üstüne ne koyarsan onu yukarı taşır."
  },
  {
    world: 1,
    name: "Sandığın ilk uçuşu",
    map: [
      ".................",
      ".................",
      "..........1..GG..",
      ".........########",
      "..O......########",
      "###......########",
      "###......########",
      "###.R1F..########",
      "###.####.########",
      "#################"
    ],
    lifts: [{ x: 3, y0: 8, y1: 5, ch: 1 }, { x: 8, y0: 8, y1: 5, ch: 1 }],
    say: [["F", "Tek taş, iki balon. Bu sandık bugün uçacak."], ["R", "Ya korkarsa?"], ["F", "Yanında ben varım. Sen ilk uçuşta kulağımı sıkmıştın, o sıkamaz."]],
    tip: "Taş iki balonu birden kaldırır; sandık balonun üstünde basamak olur."
  },
  /* ---------- 3. İstanbul ---------- */
  {
    world: 2,
    name: "Sırtıma atla",
    map: [
      "..........##.....",
      "..........##.....",
      "..........##.....",
      "RF....1...AAO1.GG",
      "###~~~#~~~#######",
      "#################"
    ],
    say: [["R", "Boğaz güzelmiş de… ben yüzemem."], ["F", "Atla sırtıma. Vapurdan rahatım, martılara da simit var."], ["R", "Simidin yarısı benim."]],
    tip: "Tavşanı tilkinin üstüne çıkar, sonra tilkiyle yüz."
  },
  {
    world: 2,
    name: "Kedinin uykusu",
    map: [
      "............##.....",
      "............##.....",
      ".......#....##.....",
      "RF1.O..#....AA.1.GG",
      "#####~~~~~#########",
      "###################"
    ],
    say: [["F", "Şşşt, iskelenin kedisi uyuyor."], ["R", "Köprünün altı alçak, sırtında geçemem. Sandıktan sandal olur mu?"], ["F", "Sen “olur mu” dersen olur."]],
    tip: "Sandık suda yüzer. Tilkinin başı da güzel bir basamaktır."
  },
  {
    world: 2,
    name: "Kız Kulesi’nde randevu",
    map: [
      "........#...#..",
      "........#...#..",
      "........#...#..",
      "RF....1.B.GGAO2",
      "###~~~#~~~#####",
      "###############"
    ],
    say: [["F", "Sen kulede bekle, ben karşıyı açıp geleyim."], ["R", "Kulede bekleyen, denizden gelen… Bu masalı biliyorum."], ["F", "Bizimkinde seni almaya geri dönüyorum."]],
    tip: "Tavşanı kuleye bırak; tilki alçak kapının altından tek başına yüzebilir."
  },
  /* ---------- 4. Derin Deniz ---------- */
  {
    world: 3,
    name: "Kabarcık yolu",
    map: [
      "...............",
      "...............",
      "........2...GG.",
      "......#########",
      "......#########",
      "......#########",
      "RF1...#########",
      "####.##########",
      "###############"
    ],
    lifts: [{ x: 4, y0: 7, y1: 3, ch: 2 }],
    winds: [{ x: 5, y0: 6, y1: 2, ch: 1 }],
    say: [["R", "Kulaklarım yüzüyor. İkisi ayrı yöne!"], ["F", "Kabarcıklar seni taşır. Beni taşımaz, yolda çok kurabiye yedim."]],
    tip: "Kabarcıklar yalnızca tavşanı yukarı taşır."
  },
  {
    world: 3,
    name: "Balinanın şarkısı",
    map: [
      "......#.......",
      "......B.......",
      "......##......",
      "......##......",
      "......##......",
      "......##......",
      "2FRO1.CC.3.GG.",
      "##############"
    ],
    winds: [{ x: 5, y0: 6, y1: 1, ch: 1 }],
    say: [["F", "Duyuyor musun? Balina bize şarkı söylüyor."], ["R", "Ne diyor?"], ["F", "“Küçük olan önden gitsin, kızıl olan arkasından bakakalsın.”"]],
    tip: "Taşın üstünde biri de durabilir, bir sandık da."
  },
  {
    world: 3,
    name: "İki akıntı arasında",
    map: [
      "............#....",
      "............#....",
      ".........3..B..GG",
      "........#########",
      "........#########",
      "........#########",
      "........#########",
      "FO.12R..#########",
      "#######.#########",
      "#################"
    ],
    winds: [{ x: 5, y0: 7, y1: 4, ch: 1 }, { x: 6, y0: 4, y1: 2, ch: 2 }],
    lifts: [{ x: 7, y0: 8, y1: 3, ch: 3 }],
    say: [["R", "Bir akıntı bitiyor, öbürü başlıyor. Arada düşersem?"], ["F", "Düşersen aşağıdayım. Hep aynı yerde, kollarım açık."], ["R", "O zaman bir kere mahsustan düşeceğim."]],
    tip: "İki akıntı aynı anda essin; hangi taşta sandığın kalacağına iyi karar ver."
  },
  /* ---------- 5. Kiraz Çiçeği Tapınağı ---------- */
  {
    world: 4,
    name: "Kırmızı kapılar",
    map: [
      "................",
      "................",
      "......1P..#.....",
      "......###.#.....",
      "....#.....#.....",
      ".P..B..OF2AA.RGG",
      "################"
    ],
    say: [["F", "Bu kapıdan giren öbüründen çıkıyormuş."], ["R", "Sen gir, ben çıktığın yerde olurum."], ["F", "Yanlış kapıdan çıksam da mı?"], ["R", "Hele o zaman."]],
    tip: "Kırmızı kapılar birbirine bağlıdır. Sandık da geçer."
  },
  {
    world: 4,
    name: "Gökte yüzen balıklar",
    map: [
      "..............",
      "..............",
      "1.P......GG.2Q",
      "####bbbbb#####",
      "..............",
      "...P..........",
      "...#......#...",
      "RF.t......A..Q",
      "##############"
    ],
    say: [["R", "Balıklar gökte yüzüyor. Rüyada mıyız?"], ["F", "Kuyruğuma bastın, acıdı. Rüya değil."], ["R", "Pardon. Ama güzel haber."]],
    tip: "Biri köprüyü tutarken diğeri geçer."
  },
  {
    world: 4,
    name: "Kuyuya inen basamak",
    map: [
      "......#..........",
      "......#..........",
      "...1..#..........",
      "..##..#..........",
      ".P...Q#Q...######",
      "########...######",
      "########...######",
      "########...######",
      "F.O.P###..RAAGGt1",
      "#################"
    ],
    say: [["R", "Tarçın? Çok derin bir yerdeyim. Ama gökyüzü buradan yuvarlak, çok şık."], ["F", "Sana iki kapıdan geçirip bir sandık yolluyorum. Arkasından ben de geliyorum."], ["R", "Kargoya sen de dahilsin yani. Çabuk gel."]],
    tip: "Sandığı iki kapı çiftinden de geçir; kuyuda üst üste çıkın."
  },
  /* ---------- 6. Şeker Diyarı ---------- */
  {
    world: 5,
    name: "Jöle zıplaması",
    map: [
      "..............",
      "..............",
      ".....1....GG..",
      ".....##..#####",
      "........a#####",
      ".......a.#####",
      "RF....a..#####",
      "####j#########",
      "##############"
    ],
    say: [["F", "Dağlar dondurmaymış. Bir ısırık alsam manzara bozulur mu?"], ["R", "Önce ışık, sonra tatlı. …Şu köşeden al, belli olmaz."]],
    tip: "Pembe jölenin üstünden çok daha yükseğe zıplanır."
  },
  {
    world: 5,
    name: "Çikolata nehrinde",
    map: [
      "................",
      "................",
      ".......1........",
      ".......#........",
      ".......#......GG",
      ".......#.....###",
      ".......#.....###",
      "RF.....A.....###",
      "###~~~j#~~~~j###",
      "################"
    ],
    say: [["F", "Nehir çikolataymış. Ağzımı kapalı tutup yüzeceğim, söz."], ["R", "Ben kulenin tepesinden atlayacağım. Tutar mısın?"], ["F", "Çikolatayı bırakır, seni tutarım. Bundan büyük söz yok."]],
    tip: "Tilki kulenin dibinde yüzerken tavşan onun sırtına atlayabilir."
  },
  {
    world: 5,
    name: "Tatlı bir plan",
    map: [
      "................",
      "................",
      "................",
      "......O.....2...",
      "....###....##...",
      "....###....##...",
      "RF..###1...AB.GG",
      "###j############",
      "################"
    ],
    say: [["R", "Yukarıda bir kurabiye kutusu var."], ["F", "İtersem düşer, düşerse taşa basar. Dahiyim."], ["R", "Kurabiyeleri soran olmadı ama."]],
    tip: "Kutuyu yukarıdan aşağı, taşın üstüne düşürebilirsin."
  },
  /* ---------- 7. Kuzey Işıkları ---------- */
  {
    world: 6,
    name: "Dur dediğim yerde",
    map: [
      "...........##..",
      "...........##..",
      "...........##..",
      "...........##..",
      ".F.O.R.1...AAGG",
      "###iiiiiiii####",
      "###############"
    ],
    say: [["F", "Buzda her şey kayıp gidiyor."], ["R", "Ben gitmem. Önünde dururum, sen it."], ["F", "Pamuk gibi görünüp kaya gibi durman yok mu…"]],
    tip: "Buzda sandık, bir şeye çarpana kadar kayar."
  },
  {
    world: 6,
    name: "Buzdan merdiven",
    map: [
      "..........##....",
      "..........##....",
      "......1...##....",
      "......##..##....",
      "..........##....",
      "..........##....",
      "F.O.R.....AA1.GG",
      "###iiiiiii######",
      "################"
    ],
    say: [["R", "O taş çok yüksekte. Sandık yetmez, sen de yetmezsin."], ["F", "Sandık, üstünde ben, üstümde sen?"], ["R", "Dünyanın en sevdiğim merdiveni."]],
    tip: "Tavşan sandığı rafın yanında durdursun; sonra üst üste çıkın."
  },
  {
    world: 6,
    name: "Işıklı geyik",
    map: [
      "................##..",
      "................##..",
      "................##..",
      "..........O..1..AAGG",
      "........iiiiiiii####",
      "FR.O....############",
      "iiiiiiii############",
      "####################"
    ],
    say: [["R", "Şu geyiğin boynuzlarında yıldız var! Üşüdün mü sen?"], ["F", "Biraz. Ama kuyruğum ikimize yeter."], ["R", "Kuyruğun bana yeter. Sana ben sarılırım."]],
    tip: "İlk sandık basamak, ikincisi taş için."
  },
  /* ---------- 8. Ay ---------- */
  {
    world: 7,
    name: "Baş aşağı",
    map: [
      "################",
      ".........AA.g...",
      ".........##.....",
      ".........##.....",
      "RF.g..1..##.1.GG",
      "################"
    ],
    say: [["R", "Dünya buradan ne kadar küçük. Yuvamız görünmüyor bile."], ["F", "Görünüyor. Tam yanımda, kulakları havada."]],
    tip: "Ay çiçeği yerçekimini ters çevirir."
  },
  {
    world: 7,
    name: "Biri yerde, biri gökte",
    map: [
      "##################",
      ".g...1.B..3.g#....",
      ".......#.....#....",
      ".......#.....#....",
      ".......#.....#....",
      ".......#.....#....",
      "RF.g...A..2..CC3GG",
      "##################"
    ],
    say: [["F", "Şimdi hangimiz baş aşağı?"], ["R", "Sen. Yok, ben. Fark etmez, yüzün buradan da güzel."], ["F", "Kulakların sarkmış ama. Hiç gülmüyorum bak."]],
    tip: "Biri tavanda, biri yerde yürüsün; sırayla birbirinize kapı açın."
  },
  {
    world: 7,
    name: "Son ışık",
    map: [
      "################",
      "........g.B.....",
      "..........#.....",
      "....21GG..#.....",
      "....#######.....",
      "....g.1.2.#.....",
      "..........#.....",
      "RF...g....A..g..",
      "################"
    ],
    say: [["F", "Son parça orada. Fener tamam olacak."], ["R", "Yavaş yürüsek? Bitsin istemiyorum."], ["F", "Feneri yakınca yeni bir yol çizeriz. Çantam hâlâ seninle dolu."]],
    tip: "Birbirinize sırayla yol açın."
  }
];
