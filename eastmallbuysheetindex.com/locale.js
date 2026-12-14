// Common source-catalog phrases, including actual seller option values.
// A blank cell leaves the source wording intact in that language.
const catalogLanguages = 'nl ro sv da fi el cs hu bg sk hr ja ko vi th id'.split(' ');
const catalogRows = `
accessories|Accessoires|Accesorii|Accessoarer|Tilbehør|Asusteet|Αξεσουάρ|Doplňky|Kiegészítők|Аксесоари|Doplnky|Dodaci|アクセサリー|액세서리|Phụ kiện|เครื่องประดับ|Aksesori
all products|Alle producten|Toate produsele|Alla produkter|Alle produkter|Kaikki tuotteet|Όλα τα προϊόντα|Všechny produkty|Összes termék|Всички продукти|Všetky produkty|Svi proizvodi|すべての商品|모든 상품|Tất cả sản phẩm|สินค้าทั้งหมด|Semua produk
backpack|Rugzakken|Rucsacuri|Ryggsäckar|Rygsække|Reput|Σακίδια|Batohy|Hátizsákok|Раници|Batohy|Ruksaci|リュック|백팩|Ba lô|กระเป๋าเป้|Ransel
backpacks|Rugzakken|Rucsacuri|Ryggsäckar|Rygsække|Reput|Σακίδια|Batohy|Hátizsákok|Раници|Batohy|Ruksaci|リュック|백팩|Ba lô|กระเป๋าเป้|Ransel
bag|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
bags|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
bangle|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
beanie|gebreide muts|căciulă|mössa|strikhue|pipo|σκούφος|pletená čepice|kötött sapka|плетена шапка|pletená čiapka|pletena kapa|ニット帽|비니|Mũ len|หมวกไหมพรม|Kupluk
beanies|gebreide muts|căciulă|mössa|strikhue|pipo|σκούφος|pletená čepice|kötött sapka|плетена шапка|pletená čiapka|pletena kapa|ニット帽|비니|Mũ len|หมวกไหมพรม|Kupluk
beige|Beige|Bej|Beige|Beige|Beige|Μπεζ|Béžová|Bézs|Бежово|Béžová|Bež|ベージュ|베이지|Be|เบจ|Krem
belt|Riemen|Curele|Bälten|Bælter|Vyöt|Ζώνες|Pásky|Övek|Колани|Opasky|Remeni|ベルト|벨트|Thắt lưng|เข็มขัด|Ikat pinggang
belts|Riemen|Curele|Bälten|Bælter|Vyöt|Ζώνες|Pásky|Övek|Колани|Opasky|Remeni|ベルト|벨트|Thắt lưng|เข็มขัด|Ikat pinggang
bese quality|Hoge kwaliteit|Calitate superioară|Hög kvalitet|Høj kvalitet|Korkea laatu|Υψηλή ποιότητα|Vysoká kvalita|Kiváló minőség|Високо качество|Vysoká kvalita|Visoka kvaliteta|高品質|고품질|Chất lượng cao|คุณภาพสูง|Kualitas tinggi
best quality|Hoge kwaliteit|Calitate superioară|Hög kvalitet|Høj kvalitet|Korkea laatu|Υψηλή ποιότητα|Vysoká kvalita|Kiváló minőség|Високо качество|Vysoká kvalita|Visoka kvaliteta|高品質|고품질|Chất lượng cao|คุณภาพสูง|Kualitas tinggi
black|Zwart|Negru|Svart|Sort|Musta|Μαύρο|Černá|Fekete|Черно|Čierna|Crna|ブラック|블랙|Đen|ดำ|Hitam
blue|Blauw|Albastru|Blå|Blå|Sininen|Μπλε|Modrá|Kék|Синьо|Modrá|Plava|ブルー|블루|Xanh dương|น้ำเงิน|Biru
bolso|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
bolsos|Tassen|Genți|Väskor|Tasker|Laukut|Τσάντες|Tašky|Táskák|Чанти|Tašky|Torbe|バッグ|가방|Túi|กระเป๋า|Tas
boot|Laarzen|Ghete|Stövlar|Støvler|Saappaat|Μπότες|Kozačky|Csizmák|Ботуши|Čižmy|Čizme|ブーツ|부츠|Bốt|รองเท้าบูท|Sepatu bot
boots|Laarzen|Ghete|Stövlar|Støvler|Saappaat|Μπότες|Kozačky|Csizmák|Ботуши|Čižmy|Čizme|ブーツ|부츠|Bốt|รองเท้าบูท|Sepatu bot
bracelet|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
bracelets|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
brazalete|Armbanden|Brățări|Armband|Armbånd|Rannekorut|Βραχιόλια|Náramky|Karkötők|Гривни|Náramky|Narukvice|ブレスレット|팔찌|Vòng tay|สร้อยข้อมือ|Gelang
brown|Bruin|Maro|Brun|Brun|Ruskea|Καφέ|Hnědá|Barna|Кафяво|Hnedá|Smeđa|ブラウン|브라운|Nâu|น้ำตาล|Cokelat
camisa|Overhemden|Cămăși|Skjortor|Skjorter|Paidat|Πουκάμισα|Košile|Ingek|Ризи|Košele|Košulje|シャツ|셔츠|Áo sơ mi|เสื้อเชิ้ต|Kemeja
camiseta|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
camisetas|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
cap|Pet|Șapcă|Keps|Kasket|Lippalakki|Καπέλο τζόκεϊ|Kšiltovka|Baseballsapka|Шапка с козирка|Šiltovka|Šilterica|キャップ|캡 모자|Mũ lưỡi trai|หมวกแก๊ป|Topi bisbol
caps|Pet|Șapcă|Keps|Kasket|Lippalakki|Καπέλο τζόκεϊ|Kšiltovka|Baseballsapka|Шапка с козирка|Šiltovka|Šilterica|キャップ|캡 모자|Mũ lưỡi trai|หมวกแก๊ป|Topi bisbol
card holder|Kaarthouder|Suport de carduri|Korthållare|Kortholder|Korttikotelo|Θήκη καρτών|Pouzdro na karty|Kártyatartó|Калъф за карти|Puzdro na karty|Etui za kartice|カードケース|카드 지갑|Ví đựng thẻ|กระเป๋าใส่บัตร|Tempat kartu
cartera|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
casual pants|vrijetijdsbroek|pantaloni casual|fritidsbyxor|fritidsbukser|vapaa-ajan housut|καθημερινό παντελόνι|volnočasové kalhoty|szabadidőnadrág|ежедневен панталон|voľnočasové nohavice|ležerne hlače|カジュアルパンツ|캐주얼 바지|Quần thường ngày|กางเกงลำลอง|Celana kasual
cazadora|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
cazadoras|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
chaleco|gilet|vestă|väst|vest|liivi|γιλέκο|vesta|mellény|елек|vesta|prsluk|ベスト|조끼|Áo gile|เสื้อกั๊ก|Rompi
chaqueta|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
cinturón|Riemen|Curele|Bälten|Bælter|Vyöt|Ζώνες|Pásky|Övek|Колани|Opasky|Remeni|ベルト|벨트|Thắt lưng|เข็มขัด|Ikat pinggang
coat|Mantels|Paltoane|Kappor|Frakker|Päällystakit|Παλτά|Kabáty|Kabátok|Палта|Kabáty|Kaputi|コート|코트|Áo măng tô|เสื้อโค้ท|Mantel
coats|Mantels|Paltoane|Kappor|Frakker|Päällystakit|Παλτά|Kabáty|Kabátok|Палта|Kabáty|Kaputi|コート|코트|Áo măng tô|เสื้อโค้ท|Mantel
color|Kleur|Culoare|Färg|Farve|Väri|Χρώμα|Barva|Szín|Цвят|Farba|Boja|色|색상|Màu|สี|Warna
color scheme|Kleurstelling|Combinație de culori|Färgkombination|Farvekombination|Väriyhdistelmä|Συνδυασμός χρωμάτων|Barevná kombinace|Színösszeállítás|Цветова комбинация|Farebná kombinácia|Kombinacija boja|配色|색상 조합|Phối màu|ชุดสี|Kombinasi warna
colores|kleuren|culori|färger|farver|väriä|χρώματα|barvy|szín|цвята|farby|boje|カラー|색상|Màu sắc|สี|Warna
colors|kleuren|culori|färger|farver|väriä|χρώματα|barvy|szín|цвята|farby|boje|カラー|색상|Màu sắc|สี|Warna
colour|Kleur|Culoare|Färg|Farve|Väri|Χρώμα|Barva|Szín|Цвят|Farba|Boja|色|색상|Màu|สี|Warna
colours||||||||||||カラー|색상|Màu sắc|สี|Warna
cotton|Katoen|Bumbac|Bomull|Bomuld|Puuvilla|Βαμβάκι|Bavlna|Pamut|Памук|Bavlna|Pamuk|コットン|면|Cotton|ผ้าฝ้าย|Katun
cotton fabric|Katoen|Bumbac|Bomull|Bomuld|Puuvilla|Βαμβάκι|Bavlna|Pamut|Памук|Bavlna|Pamuk|コットン|면|Cotton|ผ้าฝ้าย|Katun
crossbody bag|schoudertas|geantă de umăr|axelväska|skuldertaske|olkalaukku|τσάντα ώμου|taška přes rameno|válltáska|чанта за рамо|taška cez rameno|torba za rame|ショルダーバッグ|숄더백|Túi đeo vai|กระเป๋าสะพายไหล่|Tas bahu
dark gray|Donkergrijs|Gri închis|Mörkgrå|Mørkegrå|Tummanharmaa|Σκούρο γκρι|Tmavě šedá|Sötétszürke|Тъмносив|Tmavosivá|Tamnosiva|ダークグレー|진회색|Xám đậm|เทาเข้ม|Abu-abu tua
denim|Denim|Denim|Denim|Denim|Denim|Τζιν ύφασμα|Džínovina|Farmeranyag|Деним|Džínsovina|Traper|デニム|데님|Vải denim|ผ้ายีนส์|Denim
denim jacket|spijkerjack|geacă de blugi|jeansjacka|denimjakke|farkkutakki|τζιν μπουφάν|džínová bunda|farmerdzseki|дънково яке|rifľová bunda|traper jakna|デニムジャケット|데님 재킷|Áo khoác bò|เสื้อแจ็กเก็ตยีนส์|Jaket denim
doll|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
dolls|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
down coat|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
down jacket|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
down jackets|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
duffel bag|reistas|geantă de voiaj|sportbag|sportstaske|urheilukassi|σακβουαγιάζ|cestovní taška|utazótáska|пътна чанта|cestovná taška|putna torba|ボストンバッグ|더플백|Túi du lịch|กระเป๋าเดินทาง|Tas perjalanan
duffle bag|reistas|geantă de voiaj|sportbag|sportstaske|urheilukassi|σακβουαγιάζ|cestovní taška|utazótáska|пътна чанта|cestovná taška|putna torba|ボストンバッグ|더플백|Túi du lịch|กระเป๋าเดินทาง|Tas perjalanan
earring|Oorbellen|Cercei|Örhängen|Øreringe|Korvakorut|Σκουλαρίκια|Náušnice|Fülbevalók|Обеци|Náušnice|Naušnice|イヤリング|귀걸이|Khuyên tai|ต่างหู|Anting
earrings|Oorbellen|Cercei|Örhängen|Øreringe|Korvakorut|Σκουλαρίκια|Náušnice|Fülbevalók|Обеци|Náušnice|Naušnice|イヤリング|귀걸이|Khuyên tai|ต่างหู|Anting
electronics|Elektronica|Electronice|Elektronik|Elektronik|Elektroniikka|Ηλεκτρονικά|Elektronika|Elektronika|Електроника|Elektronika|Elektronika|電子機器|전자제품|Đồ điện tử|อุปกรณ์อิเล็กทรอนิกส์|Elektronik
estilos|varianten|variante|varianter|varianter|vaihtoehtoa|σχέδια|varianty|változat|варианта|varianty|varijante|種類|가지 스타일|kiểu|แบบ|varian
eyeglasses|Brillen|Ochelari|Glasögon|Briller|Silmälasit|Γυαλιά|Brýle|Szemüvegek|Очила|Okuliare|Naočale|眼鏡|안경|Kính|แว่นตา|Kacamata
fashionable and versatile|modieus en veelzijdig|modern și versatil|modern och mångsidig|moderne og alsidig|muodikas ja monikäyttöinen|μοντέρνο και ευέλικτο|módní a univerzální|divatos és sokoldalú|модерен и универсален|módny a všestranný|moderno i svestrano|おしゃれで合わせやすい|세련되고 활용도 높은|thời trang, dễ phối|ทันสมัยและเข้ากับหลายสไตล์|modis dan serbaguna
football jersey|Voetbalshirt|Tricou de fotbal|Fotbollströja|Fodboldtrøje|Jalkapallopaita|Φανέλα ποδοσφαίρου|Fotbalový dres|Futballmez|Футболна фланелка|Futbalový dres|Nogometni dres|サッカーユニフォーム|축구 유니폼|Áo bóng đá|เสื้อฟุตบอล|Jersey sepak bola
football jerseys|Voetbalshirt|Tricou de fotbal|Fotbollströja|Fodboldtrøje|Jalkapallopaita|Φανέλα ποδοσφαίρου|Fotbalový dres|Futballmez|Футболна фланелка|Futbalový dres|Nogometni dres|サッカーユニフォーム|축구 유니폼|Áo bóng đá|เสื้อฟุตบอล|Jersey sepak bola
for men and women|voor dames en heren|pentru femei și bărbați|för dam och herr|til kvinder og mænd|naisille ja miehille|για άνδρες και γυναίκες|pro muže a ženy|férfiaknak és nőknek|за мъже и жени|pre mužov a ženy|za muškarce i žene|男女兼用|남녀 공용|Dành cho nam và nữ|สำหรับผู้ชายและผู้หญิง|Untuk pria dan wanita
gift box|Geschenkdoos|Cutie cadou|Presentask|Gaveæske|Lahjarasia|Κουτί δώρου|Dárková krabička|Díszdoboz|Подаръчна кутия|Darčeková škatuľka|Darovna kutija|ギフトボックス|선물 상자|Hộp quà|กล่องของขวัญ|Kotak hadiah
glasses|Brillen|Ochelari|Glasögon|Briller|Silmälasit|Γυαλιά|Brýle|Szemüvegek|Очила|Okuliare|Naočale|眼鏡|안경|Kính|แว่นตา|Kacamata
gold|Goud|Auriu|Guld|Guld|Kulta|Χρυσό|Zlatá|Arany|Златист|Zlatá|Zlatna|ゴールド|골드|Vàng kim|ทอง|Emas
gorra|Pet|Șapcă|Keps|Kasket|Lippalakki|Καπέλο τζόκεϊ|Kšiltovka|Baseballsapka|Шапка с козирка|Šiltovka|Šilterica|キャップ|캡 모자|Mũ lưỡi trai|หมวกแก๊ป|Topi bisbol
gray|Grijs|Gri|Grå|Grå|Harmaa|Γκρι|Šedá|Szürke|Сиво|Sivá|Siva|グレー|그레이|Xám|เทา|Abu-abu
green|Groen|Verde|Grön|Grøn|Vihreä|Πράσινο|Zelená|Zöld|Зелено|Zelená|Zelena|グリーン|그린|Xanh lá|เขียว|Hijau
grey|Grijs|Gri|Grå|Grå|Harmaa|Γκρι|Šedá|Szürke|Сиво|Sivá|Siva|グレー|그레이|Xám|เทา|Abu-abu
hat|Hoofddeksels|Pălării și șepci|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Topi
hats|Hoofddeksels|Pălării și șepci|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Topi
head wear|Hoofddeksels|Articole pentru cap|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα και σκούφοι|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Penutup kepala
headwear|Hoofddeksels|Articole pentru cap|Huvudbonader|Hovedbeklædning|Päähineet|Καπέλα και σκούφοι|Pokrývky hlavy|Fejfedők|Шапки|Pokrývky hlavy|Pokrivala za glavu|帽子|모자|Mũ|หมวก|Penutup kepala
high quality|Hoge kwaliteit|Calitate superioară|Hög kvalitet|Høj kvalitet|Korkea laatu|Υψηλή ποιότητα|Vysoká kvalita|Kiváló minőség|Високо качество|Vysoká kvalita|Visoka kvaliteta|高品質|고품질|Chất lượng cao|คุณภาพสูง|Kualitas tinggi
high-quality jacket|hoogwaardig jack|geacă de calitate|jacka av hög kvalitet|jakke af høj kvalitet|laadukas takki|μπουφάν υψηλής ποιότητας|kvalitní bunda|minőségi dzseki|висококачествено яке|kvalitná bunda|kvalitetna jakna|上質なジャケット|고급 재킷|Áo khoác chất lượng cao|เสื้อแจ็กเก็ตคุณภาพสูง|Jaket berkualitas tinggi
hooded jacket|Jas met capuchon|Geacă cu glugă|Huvjacka|Jakke med hætte|Hupullinen takki|Μπουφάν με κουκούλα|Bunda s kapucí|Kapucnis dzseki|Яке с качулка|Bunda s kapucňou|Jakna s kapuljačom|フード付きジャケット|후드 재킷|Áo khoác có mũ|เสื้อแจ็กเก็ตมีฮู้ด|Jaket bertudung
hooded sweatshirt|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodi|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodie|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodies|Hoodies|Hanorace cu glugă|Huvtröjor|Hættetrøjer|Hupparit|Φούτερ με κουκούλα|Mikiny s kapucí|Kapucnis pulóverek|Суитшърти с качулка|Mikiny s kapucňou|Majice s kapuljačom|パーカー|후드티|Áo hoodie|เสื้อฮู้ด|Hoodie
hoodies/sweaters|Hoodies & truien|Pulovere|Hoodies och tröjor|Hætteglas og sweatere|Puvut ja puserot|Ακούσια και πουλόβερ|Svetry a svetry|Takaró és pulóver|Hoodia и пуловери|Mikiny a svetre|Hoodia i džemperi|パーカー・セーター|후드티·스웨터|Áo hoodie và áo len|เสื้อฮู้ดและเสื้อไหมพรม|Hoodie dan sweter
jacket|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|เสื้อแจ็กเก็ต|Jaket
jackets|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|ジャケット|재킷|Áo khoác|แจ็กเก็ต|Jaket
jeans|Jeans|Blugi|Jeans|Jeans|Farkut|Τζιν|Džíny|Farmerek|Дънки|Džínsy|Traperice|ジーンズ|청바지|Quần jean|กางเกงยีนส์|Jeans
jersey|Sportshirts|Tricouri sportive|Sporttröjor|Sportstrøjer|Pelipaidat|Αθλητικές φανέλες|Dresy|Mezek|Спортни фланелки|Dresy|Dresovi|ユニフォーム|스포츠 유니폼|Áo đấu|เสื้อกีฬา|Jersey
jerseys|Sportshirts|Tricouri sportive|Sporttröjor|Sportstrøjer|Pelipaidat|Αθλητικές φανέλες|Dresy|Mezek|Спортни фланелки|Dresy|Dresovi|ユニフォーム|스포츠 유니폼|Áo đấu|เสื้อกีฬา|Jersey
jewellery|Sieraden|Bijuterii|Smycken|Smykker|Korut|Κοσμήματα|Šperky|Ékszerek|Бижута|Šperky|Nakit|ジュエリー|주얼리|Trang sức|เครื่องประดับอัญมณี|Perhiasan
jewelry|Sieraden|Bijuterii|Smycken|Smykker|Korut|Κοσμήματα|Šperky|Ékszerek|Бижута|Šperky|Nakit|ジュエリー|주얼리|Trang sức|เครื่องประดับอัญมณี|Perhiasan
joggers|Joggingbroek|Pantaloni de trening|Joggingbyxor|Joggingbukser|Collegehousut|Παντελόνι φόρμας|Tepláky|Melegítőnadrág|Спортно долнище|Tepláky|Donji dio trenirke|ジョガーパンツ|조거 팬츠|Quần thể thao|กางเกงวอร์ม|Celana joger
khaki|Kaki|Kaki|Khaki|Khaki|Khaki|Χακί|Khaki|Khaki|Каки|Khaki|Kaki|カーキ|카키|Kaki|กากี|Khaki
knit|Gebreid|Tricotat|Stickad|Strikket|Neulottu|Πλεκτό|Pletené|Kötött|Плетено|Pletené|Pleteno|ニット|니트|Dệt kim|ผ้าถัก|Rajutan
knitted|Gebreid|Tricotat|Stickad|Strikket|Neulottu|Πλεκτό|Pletené|Kötött|Плетено|Pletené|Pleteno|ニット|니트|Dệt kim|ผ้าถัก|Rajutan
knitted hat|gebreide muts|căciulă|mössa|strikhue|pipo|σκούφος|pletená čepice|kötött sapka|плетена шапка|pletená čiapka|pletena kapa|ニット帽|비니|Mũ len|หมวกไหมพรม|Kupluk
leather|Leer|Piele|Läder|Læder|Nahka|Δέρμα|Kůže|Bőr|Кожа|Koža|Koža|レザー|가죽|Da|หนัง|Kulit
leather wallet|leren portemonnee|portofel din piele|läderplånbok|læderpung|nahkalompakko|δερμάτινο πορτοφόλι|kožená peněženka|bőr pénztárca|кожен портфейл|kožená peňaženka|kožni novčanik|革財布|가죽 지갑|Ví da|กระเป๋าสตางค์หนัง|Dompet kulit
light gray|Lichtgrijs|Gri deschis|Ljusgrå|Lysegrå|Vaaleanharmaa|Ανοιχτό γκρι|Světle šedá|Világosszürke|Светлосив|Svetlosivá|Svijetlosiva|ライトグレー|연회색|Xám nhạt|เทาอ่อน|Abu-abu muda
long sleeves|lange mouwen|cu mâneci lungi|långa ärmar|lange ærmer|pitkät hihat|μακριά μανίκια|dlouhé rukávy|hosszú ujjú|с дълги ръкави|dlhé rukávy|dugi rukavi|長袖|긴소매|tay dài|แขนยาว|lengan panjang
men|Heren|Bărbați|Herr|Herre|Miesten|Ανδρικό|Pánské|Férfi|Мъжки|Pánske|Muški|メンズ|남성용|Nam|ผู้ชาย|Pria
men's|Heren|Bărbați|Herr|Herre|Miesten|Ανδρικό|Pánské|Férfi|Мъжки|Pánske|Muški|メンズ|남성용|Nam|ผู้ชาย|Pria
men’s|Heren|Bărbați|Herr|Herre|Miesten|Ανδρικό|Pánské|Férfi|Мъжки|Pánske|Muški|メンズ|남성용|Nam|ผู้ชาย|Pria
messenger bag|schoudertas|geantă de umăr|axelväska|skuldertaske|olkalaukku|τσάντα ώμου|taška přes rameno|válltáska|чанта за рамо|taška cez rameno|torba za rame|ショルダーバッグ|숄더백|Túi đeo vai|กระเป๋าสะพายไหล่|Tas bahu
models|modellen|modele|modeller|modeller|mallia|μοντέλα|modely|modell|модела|modely|modela|モデル|모델|mẫu|รุ่น|model
navy|Marineblauw|Bleumarin|Marinblå|Marineblå|Laivastonsininen|Μπλε ναυτικό|Námořnická modrá|Tengerészkék|Тъмносин|Námornícka modrá|Tamnoplava|ネイビー|네이비|Xanh hải quân|กรมท่า|Biru dongker
necklace|Kettingen|Coliere|Halsband|Halskæder|Kaulakorut|Κολιέ|Náhrdelníky|Nyakláncok|Колиета|Náhrdelníky|Ogrlice|ネックレス|목걸이|Dây chuyền|สร้อยคอ|Kalung
necklaces|Kettingen|Coliere|Halsband|Halskæder|Kaulakorut|Κολιέ|Náhrdelníky|Nyakláncok|Колиета|Náhrdelníky|Ogrlice|ネックレス|목걸이|Dây chuyền|สร้อยคอ|Kalung
one size|Eén maat|Mărime universală|En storlek|Én størrelse|Yksi koko|Ένα μέγεθος|Univerzální velikost|Egyméretes|Универсален размер|Univerzálna veľkosť|Univerzalna veličina|フリーサイズ|단일 사이즈|Một cỡ|ขนาดเดียว|Satu ukuran
orange|Oranje|Portocaliu|Orange|Orange|Oranssi|Πορτοκαλί|Oranžová|Narancssárga|Оранжево|Oranžová|Narančasta|オレンジ|오렌지|Cam|ส้ม|Oranye
original gift box (quality guaranteed, no returns or exchanges)|Originele geschenkdoos (kwaliteit gegarandeerd, geen retour of omruiling)|Cutie cadou originală (calitate garantată, fără retur sau schimb)|Originalpresentask (garanterad kvalitet, ingen retur eller bytesrätt)|Original gaveæske (garanteret kvalitet, ingen returnering eller ombytning)|Alkuperäinen lahjarasia (laatutakuu, ei palautus- eikä vaihto-oikeutta)|Αυθεντικό κουτί δώρου (εγγυημένη ποιότητα, χωρίς επιστροφές ή αλλαγές)|Originální dárková krabička (zaručená kvalita, bez možnosti vrácení či výměny)|Eredeti díszdoboz (garantált minőség, visszaküldés és csere nélkül)|Оригинална подаръчна кутия (гарантирано качество, без връщане или замяна)|Originálna darčeková škatuľka (zaručená kvalita, bez možnosti vrátenia alebo výmeny)|Izvorna darovna kutija (zajamčena kvaliteta, bez povrata ili zamjene)|純正ギフトボックス（品質保証、返品・交換不可）|정품 선물 상자 (품질 보증, 반품 및 교환 불가)|Hộp quà nguyên bản (bảo đảm chất lượng, không đổi trả)|กล่องของขวัญแท้ (รับประกันคุณภาพ ไม่รับคืนหรือเปลี่ยน)|Kotak hadiah asli (kualitas terjamin, tidak dapat dikembalikan atau ditukar)
other stuff|Overige|Altele|Övrigt|Andet|Muut|Άλλα|Ostatní|Egyéb|Други|Ostatné|Ostalo|その他|기타|Khác|อื่น ๆ|Lainnya
oversized|ruime pasvorm|croială largă|rymlig passform|løs pasform|väljä malli|φαρδιά γραμμή|volný střih|bő szabás|свободна кройка|voľný strih|široki kroj|ゆったりしたシルエット|오버핏|dáng rộng|ทรงหลวม|potongan longgar
pantalones|Broeken|Pantaloni|Byxor|Bukser|Housut|Παντελόνια|Kalhoty|Nadrágok|Панталони|Nohavice|Hlače|パンツ|바지|Quần dài|กางเกงขายาว|Celana panjang
pants|Broeken|Pantaloni|Byxor|Bukser|Housut|Παντελόνια|Kalhoty|Nadrágok|Панталони|Nohavice|Hlače|パンツ|바지|Quần dài|กางเกงขายาว|Celana panjang
pants/shorts|Broeken / Shorts|Pantaloni / Pantaloni scurți|Byxor / Shorts|Bukser / Shorts|Housut / Shortsit|Παντελόνια / Σορτς|Kalhoty / Šortky|Nadrágok / Rövidnadrágok|Панталони / Къси панталони|Nohavice / Šortky|Hlače / Kratke hlače|パンツ / ショートパンツ|바지 / 반바지|Quần dài / Quần short|กางเกงขายาว / กางเกงขาสั้น|Celana panjang / Celana pendek
perfume|Parfum|Parfumuri|Parfym|Parfume|Hajuvedet|Αρώματα|Parfémy|Parfümök|Парфюми|Parfumy|Parfemi|香水|향수|Nước hoa|น้ำหอม|Parfum
perfumes|Parfum|Parfumuri|Parfym|Parfume|Hajuvedet|Αρώματα|Parfémy|Parfümök|Парфюми|Parfumy|Parfemi|香水|향수|Nước hoa|น้ำหอม|Parfum
phone case|Telefoonhoesje|Husă de telefon|Mobilskal|Mobilcover|Puhelinkuori|Θήκη κινητού|Kryt na telefon|Telefontok|Калъф за телефон|Kryt na telefón|Maska za mobitel|スマホケース|휴대폰 케이스|Ốp điện thoại|เคสโทรศัพท์|Casing ponsel
pink|Roze|Roz|Rosa|Lyserød|Vaaleanpunainen|Ροζ|Růžová|Rózsaszín|Розово|Ružová|Ružičasta|ピンク|핑크|Hồng|ชมพู|Merah muda
plaid jacket for men|geruit herenjack|geacă în carouri pentru bărbați|rutig herrjacka|ternet herrejakke|miesten ruututakki|ανδρικό καρό μπουφάν|pánská kostkovaná bunda|férfi kockás dzseki|мъжко карирано яке|pánska károvaná bunda|muška karirana jakna|メンズチェック柄ジャケット|남성용 체크 재킷|Áo khoác kẻ ô nam|เสื้อแจ็กเก็ตลายสก๊อตผู้ชาย|Jaket kotak-kotak pria
polo|poloshirt|tricou polo|pikétröja|polotrøje|poolopaita|μπλούζα πόλο|polokošile|galléros póló|поло тениска|polokošeľa|polo majica|ポロシャツ|폴로 셔츠|Áo polo|เสื้อโปโล|Kaus polo
polo shirt|poloshirt|tricou polo|pikétröja|polotrøje|poolopaita|μπλούζα πόλο|polokošile|galléros póló|поло тениска|polokošeľa|polo majica|ポロシャツ|폴로 셔츠|Áo polo|เสื้อโปโล|Kaus polo
polo shirts|poloshirt|tricou polo|pikétröja|polotrøje|poolopaita|μπλούζα πόλο|polokošile|galléros póló|поло тениска|polokošeľa|polo majica|ポロシャツ|폴로 셔츠|Áo polo|เสื้อโปโล|Kaus polo
print|Bedrukt|Imprimat|Med tryck|Med tryk|Painokuvioitu|Με στάμπα|S potiskem|Nyomott mintás|С принт|S potlačou|S tiskom|プリント|프린트|In họa tiết|ลายพิมพ์|Motif cetak
printed|Bedrukt|Imprimat|Med tryck|Med tryk|Painokuvioitu|Με στάμπα|S potiskem|Nyomott mintás|С принт|S potlačou|S tiskom|プリント|프린트|In họa tiết|ลายพิมพ์|Motif cetak
puffer|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
puffer jacket|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
puffers|donsjack|geacă de puf|dunjacka|dunjakke|untuvatakki|πουπουλένιο μπουφάν|péřová bunda|pehelykabát|пухено яке|páperová bunda|pernata jakna|ダウンジャケット|다운 재킷|Áo khoác lông vũ|เสื้อแจ็กเก็ตขนเป็ด|Jaket bulu angsa
pullover|Truien|Pulovere|Tröjor|Sweatre|Neuleet|Πουλόβερ|Svetry|Kötött pulóverek|Пуловери|Svetre|Džemperi|セーター|스웨터|Áo len|เสื้อไหมพรม|Sweter
purple|Paars|Mov|Lila|Lilla|Violetti|Μωβ|Fialová|Lila|Лилаво|Fialová|Ljubičasta|パープル|퍼플|Tím|ม่วง|Ungu
quilted jacket|Gewatteerde jas|Geacă matlasată|Quiltad jacka|Quiltet jakke|Tikkitakki|Καπιτονέ μπουφάν|Prošívaná bunda|Steppelt dzseki|Капитонирано яке|Prešívaná bunda|Prošivena jakna|キルティングジャケット|퀼팅 재킷|Áo khoác chần bông|เสื้อแจ็กเก็ตบุนวม|Jaket berlapis
red|Rood|Roșu|Röd|Rød|Punainen|Κόκκινο|Červená|Piros|Червено|Červená|Crvena|レッド|레드|Đỏ|แดง|Merah
reloj|Horloges|Ceasuri|Klockor|Ure|Kellot|Ρολόγια|Hodinky|Órák|Часовници|Hodinky|Satovi|腕時計|시계|Đồng hồ|นาฬิกา|Jam tangan
ring|Ringen|Inele|Ringar|Ringe|Sormukset|Δαχτυλίδια|Prsteny|Gyűrűk|Пръстени|Prstene|Prstenje|指輪|반지|Nhẫn|แหวน|Cincin
rings|Ringen|Inele|Ringar|Ringe|Sormukset|Δαχτυλίδια|Prsteny|Gyűrűk|Пръстени|Prstene|Prstenje|指輪|반지|Nhẫn|แหวน|Cincin
running shoes|hardloopschoenen|pantofi de alergare|löparskor|løbesko|juoksukengät|παπούτσια για τρέξιμο|běžecké boty|futócipő|обувки за бягане|bežecké topánky|tenisice za trčanje|ランニングシューズ|러닝화|Giày chạy bộ|รองเท้าวิ่ง|Sepatu lari
sandal|Sandalen|Sandale|Sandaler|Sandaler|Sandaalit|Σανδάλια|Sandály|Szandálok|Сандали|Sandále|Sandale|サンダル|샌들|Xăng đan|รองเท้ารัดส้น|Sandal
sandals|Sandalen|Sandale|Sandaler|Sandaler|Sandaalit|Σανδάλια|Sandály|Szandálok|Сандали|Sandále|Sandale|サンダル|샌들|Xăng đan|รองเท้ารัดส้น|Sandal
scarf|Sjaals|Eșarfe|Halsdukar|Halstørklæder|Huivit|Κασκόλ|Šály|Sálak|Шалове|Šály|Šalovi|マフラー|목도리|Khăn quàng|ผ้าพันคอ|Syal
scarves|Sjaals|Eșarfe|Halsdukar|Halstørklæder|Huivit|Κασκόλ|Šály|Sálak|Шалове|Šály|Šalovi|マフラー|목도리|Khăn quàng|ผ้าพันคอ|Syal
set|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
sets|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
shirt|Overhemden|Cămăși|Skjortor|Skjorter|Paidat|Πουκάμισα|Košile|Ingek|Ризи|Košele|Košulje|シャツ|셔츠|Áo sơ mi|เสื้อเชิ้ต|Kemeja
shirts|Overhemden|Cămăși|Skjortor|Skjorter|Paidat|Πουκάμισα|Košile|Ingek|Ризи|Košele|Košulje|シャツ|셔츠|Áo sơ mi|เสื้อเชิ้ต|Kemeja
shoe|Schoenen|Încălțăminte|Skor|Sko|Kengät|Παπούτσια|Obuv|Cipők|Обувки|Obuv|Obuća|靴|신발|Giày dép|รองเท้า|Sepatu
shoes|Schoenen|Încălțăminte|Skor|Sko|Kengät|Παπούτσια|Obuv|Cipők|Обувки|Obuv|Obuća|靴|신발|Giày dép|รองเท้า|Sepatu
shoes sneakers|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
short|Shorts|Pantaloni scurți|Shorts|Shorts|Shortsit|Σορτς|Šortky|Rövidnadrágok|Къси панталони|Šortky|Kratke hlače|||||
short set|Sets met shorts|Seturi cu pantaloni scurți|Set med shorts|Sæt med shorts|Shortsiasut|Σετ με σορτς|Soupravy se šortkami|Rövidnadrágos szettek|Комплекти с къси панталони|Súpravy so šortkami|Kompleti s kratkim hlačama|ショートパンツのセット|반바지 세트|Bộ đồ quần short|ชุดกางเกงขาสั้น|Setelan celana pendek
short sets|Sets met shorts|Seturi cu pantaloni scurți|Set med shorts|Sæt med shorts|Shortsiasut|Σετ με σορτς|Soupravy se šortkami|Rövidnadrágos szettek|Комплекти с къси панталони|Súpravy so šortkami|Kompleti s kratkim hlačama|ショートパンツのセット|반바지 세트|Bộ đồ quần short|ชุดกางเกงขาสั้น|Setelan celana pendek
short sleeves|korte mouwen|cu mâneci scurte|korta ärmar|korte ærmer|lyhyet hihat|κοντά μανίκια|krátké rukávy|rövid ujjú|с къси ръкави|krátke rukávy|kratki rukavi|半袖|반소매|tay ngắn|แขนสั้น|lengan pendek
shorts|Shorts|Pantaloni scurți|Shorts|Shorts|Shortsit|Σορτς|Šortky|Rövidnadrágok|Къси панталони|Šortky|Kratke hlače|ショートパンツ|반바지|Quần đùi|กางเกงขาสั้น|Celana pendek
shoulder bag|schoudertas|geantă de umăr|axelväska|skuldertaske|olkalaukku|τσάντα ώμου|taška přes rameno|válltáska|чанта за рамо|taška cez rameno|torba za rame|ショルダーバッグ|숄더백|Túi đeo vai|กระเป๋าสะพายไหล่|Tas bahu
silver|Zilver|Argintiu|Silver|Sølv|Hopea|Ασημί|Stříbrná|Ezüst|Сребрист|Strieborná|Srebrna|シルバー|실버|Bạc|เงิน|Perak
size|Maat|Mărime|Storlek|Størrelse|Koko|Μέγεθος|Velikost|Méret|Размер|Veľkosť|Veličina|サイズ|사이즈|Kích cỡ|ขนาด|Ukuran
sleeves|mouwen|mâneci|ärmar|ærmer|hihat|μανίκια|rukávy|ujjak|ръкави|rukávy|rukavi|袖|소매|tay áo|แขนเสื้อ|lengan
slide|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
slides|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
slim fit|Aansluitend model|Croi cambrat|Smal passform|Smal pasform|Kapea malli|Στενή γραμμή|Přiléhavý střih|Karcsúsított|Вталена кройка|Priliehavý strih|Uski kroj|スリムフィット|슬림핏|Dáng ôm|ทรงเข้ารูป|Potongan ramping
slipper|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
slippers|Slippers|Papuci|Tofflor|Hjemmesko|Tohvelit|Παντόφλες|Pantofle|Papucsok|Чехли|Papuče|Papuče|スリッパ|슬리퍼|Dép|รองเท้าแตะ|Sandal rumah
sneaker|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
sneaker shoes|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
sneakers|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
snrakersa|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
soccer jersey|Voetbalshirt|Tricou de fotbal|Fotbollströja|Fodboldtrøje|Jalkapallopaita|Φανέλα ποδοσφαίρου|Fotbalový dres|Futballmez|Футболна фланелка|Futbalový dres|Nogometni dres|サッカーユニフォーム|축구 유니폼|Áo bóng đá|เสื้อฟุตบอล|Jersey sepak bola
sock|Sokken|Șosete|Strumpor|Strømper|Sukat|Κάλτσες|Ponožky|Zoknik|Чорапи|Ponožky|Čarape|靴下|양말|Tất|ถุงเท้า|Kaus kaki
socks|Sokken|Șosete|Strumpor|Strømper|Sukat|Κάλτσες|Ponožky|Zoknik|Чорапи|Ponožky|Čarape|靴下|양말|Tất|ถุงเท้า|Kaus kaki
standard gift box|Standaardgeschenkdoos|Cutie cadou standard|Standardpresentask|Standardgaveæske|Tavallinen lahjarasia|Τυπικό κουτί δώρου|Standardní dárková krabička|Normál díszdoboz|Стандартна подаръчна кутия|Štandardná darčeková škatuľka|Standardna darovna kutija|標準ギフトボックス|기본 선물 상자|Hộp quà tiêu chuẩn|กล่องของขวัญมาตรฐาน|Kotak hadiah standar
standard sizing|Standaardmaatvoering|Mărimi standard|Standardstorlekar|Standardstørrelser|Vakiomitoitus|Τυπικά μεγέθη|Standardní velikosti|Szabványos méretezés|Стандартни размери|Štandardné veľkosti|Standardne veličine|標準サイズ|표준 사이즈|Kích cỡ tiêu chuẩn|ขนาดมาตรฐาน|Ukuran standar
style|Variant|Variantă|Variant|Variant|Malli|Σχέδιο|Varianta|Változat|Вариант|Variant|Varijanta|スタイル|스타일|Kiểu|แบบ|Varian
styles|varianten|variante|varianter|varianter|vaihtoehtoa|σχέδια|varianty|változat|варианта|varianty|varijante|種類|가지 스타일|kiểu|แบบ|varian
styles available|Variant|Variantă|Variant|Variant|Malli|Σχέδιο|Varianta|Változat|Вариант|Variant|Varijanta|スタイル|스타일|Kiểu|แบบ|Varian
stylish and warm outerwear|stijlvolle en warme bovenkleding|îmbrăcăminte elegantă și călduroasă|snygga och varma ytterkläder|stilfuldt og varmt overtøj|tyylikäs ja lämmin ulkovaate|κομψό και ζεστό πανωφόρι|stylové a teplé svrchní oblečení|stílusos és meleg felsőruházat|стилна и топла връхна дреха|štýlové a teplé vrchné oblečenie|moderna i topla gornja odjeća|暖かくおしゃれなアウター|따뜻하고 세련된 아우터|Áo khoác ấm và thời trang|เสื้อคลุมกันหนาวมีสไตล์|Pakaian luar hangat dan bergaya
sudadera|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
sudaderas|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
suit|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
suits|Set|Set|Set|Sæt|Setti|Σετ|Souprava|Szett|Комплект|Súprava|Komplet|セット|세트|Bộ|ชุด|Setelan
sunglass|Zonnebril|Ochelari de soare|Solglasögon|Solbriller|Aurinkolasit|Γυαλιά ηλίου|Sluneční brýle|Napszemüveg|Слънчеви очила|Slnečné okuliare|Sunčane naočale|サングラス|선글라스|Kính râm|แว่นกันแดด|Kacamata hitam
sunglasses|Zonnebril|Ochelari de soare|Solglasögon|Solbriller|Aurinkolasit|Γυαλιά ηλίου|Sluneční brýle|Napszemüveg|Слънчеви очила|Slnečné okuliare|Sunčane naočale|サングラス|선글라스|Kính râm|แว่นกันแดด|Kacamata hitam
sweater|Truien|Pulovere|Tröjor|Sweatre|Neuleet|Πουλόβερ|Svetry|Kötött pulóverek|Пуловери|Svetre|Džemperi|セーター|스웨터|Áo len|เสื้อไหมพรม|Sweter
sweaters|Truien|Pulovere|Tröjor|Sweatre|Neuleet|Πουλόβερ|Svetry|Kötött pulóverek|Пуловери|Svetre|Džemperi|セーター|스웨터|Áo len|เสื้อไหมพรม|Sweter
sweatpants|Joggingbroek|Pantaloni de trening|Joggingbyxor|Joggingbukser|Collegehousut|Παντελόνι φόρμας|Tepláky|Melegítőnadrág|Спортно долнище|Tepláky|Donji dio trenirke|ジョガーパンツ|조거 팬츠|Quần thể thao|กางเกงวอร์ม|Celana joger
sweatshirt|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
sweatshirts|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
sweatsirt|Sweatshirts|Bluze sport|Sweatshirts|Sweatshirts|Collegepaidat|Φούτερ|Mikiny|Pulóverek|Суитшърти|Mikiny|Dukserice|スウェット|맨투맨|Áo nỉ|เสื้อสเวตเชิ้ต|Sweatshirt
t shirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t shirts|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-shir|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-shirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-shirts|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
t-sirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
tee|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
tees|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
toy|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
toys|Speelgoed|Jucării|Leksaker|Legetøj|Lelut|Παιχνίδια|Hračky|Játékok|Играчки|Hračky|Igračke|おもちゃ|장난감|Đồ chơi|ของเล่น|Mainan
trainer|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
trainers|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
trousers|Broeken|Pantaloni|Byxor|Bukser|Housut|Παντελόνια|Kalhoty|Nadrágok|Панталони|Nohavice|Hlače|パンツ|바지|Quần dài|กางเกงขายาว|Celana panjang
tshirt|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
tshirts|T-shirts|Tricouri|T-shirts|T-shirts|T-paidat|Κοντομάνικα|Trička|Pólók|Тениски|Tričká|Majice kratkih rukava|Tシャツ|티셔츠|Áo thun|เสื้อยืด|Kaos
underpants|Ondergoed|Lenjerie|Underkläder|Undertøj|Alusvaatteet|Εσώρουχα|Spodní prádlo|Fehérnemű|Бельо|Spodná bielizeň|Donje rublje|下着|속옷|Đồ lót|ชุดชั้นใน|Pakaian dalam
underwear|Ondergoed|Lenjerie|Underkläder|Undertøj|Alusvaatteet|Εσώρουχα|Spodní prádlo|Fehérnemű|Бельо|Spodná bielizeň|Donje rublje|下着|속옷|Đồ lót|ชุดชั้นใน|Pakaian dalam
various top brands|diverse topmerken|diverse mărci de top|flera ledande märken|forskellige førende mærker|eri huippumerkkejä|διάφορες κορυφαίες μάρκες|různé přední značky|különböző élvonalbeli márkák|различни водещи марки|rôzne popredné značky|razne vodeće marke|人気ブランド各種|다양한 인기 브랜드|nhiều thương hiệu hàng đầu|หลากหลายแบรนด์ชั้นนำ|beragam merek terkemuka
vest|gilet|vestă|väst|vest|liivi|γιλέκο|vesta|mellény|елек|vesta|prsluk|ベスト|조끼|Áo gile|เสื้อกั๊ก|Rompi
vests|gilet|vestă|väst|vest|liivi|γιλέκο|vesta|mellény|елек|vesta|prsluk|ベスト|조끼|Áo gile|เสื้อกั๊ก|Rompi
walle|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
wallet|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
wallets|Portemonnees|Portofele|Plånböcker|Punge|Lompakot|Πορτοφόλια|Peněženky|Pénztárcák|Портфейли|Peňaženky|Novčanici|財布|지갑|Ví|กระเป๋าสตางค์|Dompet
washed|gewassen|prespălat|tvättad|vasket|pesty|πλυμένο|opraný vzhled|mosott|с изпран ефект|opraný vzhľad|isprano|ウォッシュ加工|워싱 가공|xử lý giặt|ผ่านการฟอก|efek pudar
watch|Horloges|Ceasuri|Klockor|Ure|Kellot|Ρολόγια|Hodinky|Órák|Часовници|Hodinky|Satovi|腕時計|시계|Đồng hồ|นาฬิกา|Jam tangan
watches|Horloges|Ceasuri|Klockor|Ure|Kellot|Ρολόγια|Hodinky|Órák|Часовници|Hodinky|Satovi|腕時計|시계|Đồng hồ|นาฬิกา|Jam tangan
waterproof automatic ring watch|waterbestendig automatisch ringhorloge|ceas-inel automat rezistent la apă|vattentålig automatisk ringklocka|vandtæt automatisk ringur|vedenkestävä automaattinen sormuskello|αδιάβροχο αυτόματο ρολόι δαχτυλίδι|vodotěsné automatické prstýnkové hodinky|vízálló automata gyűrűóra|водоустойчив автоматичен часовник пръстен|vodotesné automatické prsteňové hodinky|vodootporni automatski sat u obliku prstena|防水自動巻きリングウォッチ|방수 자동 반지 시계|đồng hồ nhẫn tự động chống nước|นาฬิกาแหวนอัตโนมัติกันน้ำ|jam cincin otomatis tahan air
white|Wit|Alb|Vit|Hvid|Valkoinen|Λευκό|Bílá|Fehér|Бяло|Biela|Bijela|ホワイト|화이트|Trắng|ขาว|Putih
wind breaker|Windjack|Geacă de vânt|Vindjacka|Vindjakke|Tuulitakki|Αντιανεμικό|Větrovka|Széldzseki|Ветровка|Vetrovka|Vjetrovka|ウインドブレーカー|바람막이|Áo khoác gió|เสื้อกันลม|Jaket angin
windbreaker|Windjack|Geacă de vânt|Vindjacka|Vindjakke|Tuulitakki|Αντιανεμικό|Větrovka|Széldzseki|Ветровка|Vetrovka|Vjetrovka|ウインドブレーカー|바람막이|Áo khoác gió|เสื้อกันลม|Jaket angin
windbreakers|Jassen|Jachete|Jackor|Jakker|Takit|Μπουφάν|Bundy|Dzsekik|Якета|Bundy|Jakne|||||
without a gift box|Zonder geschenkdoos|Fără cutie cadou|Utan presentask|Uden gaveæske|Ilman lahjarasiaa|Χωρίς κουτί δώρου|Bez dárkové krabičky|Díszdoboz nélkül|Без подаръчна кутия|Bez darčekovej škatuľky|Bez darovne kutije|ギフトボックスなし|선물 상자 없음|Không kèm hộp quà|ไม่มีกล่องของขวัญ|Tanpa kotak hadiah
women|Dames|Femei|Dam|Dame|Naisten|Γυναικείο|Dámské|Női|Дамски|Dámske|Ženski|レディース|여성용|Nữ|ผู้หญิง|Wanita
women's|Dames|Femei|Dam|Dame|Naisten|Γυναικείο|Dámské|Női|Дамски|Dámske|Ženski|レディース|여성용|Nữ|ผู้หญิง|Wanita
women’s|Dames|Femei|Dam|Dame|Naisten|Γυναικείο|Dámské|Női|Дамски|Dámske|Ženski|レディース|여성용|Nữ|ผู้หญิง|Wanita
yellow|Geel|Galben|Gul|Gul|Keltainen|Κίτρινο|Žlutá|Sárga|Жълто|Žltá|Žuta|イエロー|옐로|Vàng|เหลือง|Kuning
zapatillas|Sneakers|Pantofi sport|Sneakers|Sneakers|Lenkkarit|Αθλητικά παπούτσια|Tenisky|Sportcipők|Маратонки|Tenisky|Tenisice|スニーカー|운동화|Giày thể thao|รองเท้าผ้าใบ|Sepatu kets
zapatos|Schoenen|Încălțăminte|Skor|Sko|Kengät|Παπούτσια|Obuv|Cipők|Обувки|Obuv|Obuća|靴|신발|Giày dép|รองเท้า|Sepatu
zip up|Met ritssluiting|Cu fermoar|Med dragkedja|Med lynlås|Vetoketjullinen|Με φερμουάρ|Na zip|Cipzáras|С цип|Na zips|S patentnim zatvaračem|ジップアップ|집업|Khóa kéo|แบบรูดซิป|Ritsleting
zip-up|Met ritssluiting|Cu fermoar|Med dragkedja|Med lynlås|Vetoketjullinen|Με φερμουάρ|Na zip|Cipzáras|С цип|Na zips|S patentnim zatvaračem|ジップアップ|집업|Khóa kéo|แบบรูดซิป|Ritsleting
`.trim().split('\n');
const catalogWords = Object.fromEntries(catalogLanguages.map(code => [code, new Map()]));
for (const row of catalogRows) {
  const [source, ...translations] = row.split('|');
  translations.forEach((value,index) => {
    if(value) catalogWords[catalogLanguages[index]].set(source,value);
  });
}

const westCopy = {
  nl: {
    home: "Startpagina",
    sheet: "Productoverzicht",
    categories: "Categorieën",
    register: "Registreren",
    hero: "EastMallBuy-productoverzicht",
    intro: "Blader door de catalogus, vergelijk de foto’s van de verkoper en bekijk het artikel op EastMallBuy.",
    browse: "Bekijk het productoverzicht",
    search: "Zoeken",
    placeholder: "Zoek naar schoenen, jassen, tassen…",
    latest: "Nieuwste producten",
    all: "Alle producten",
    price: "Artikelprijs",
    buy: "Openen op EastMallBuy",
    next: "Volgende",
    prev: "Vorige",
    empty: "Geen producten gevonden. Probeer een andere zoekterm.",
    retry: "Opnieuw proberen",
    error: "De catalogus kan niet worden geladen.",
    gallery: "Productfoto’s",
    back: "Terug",
    faq: "Veelgestelde vragen",
    q1: "Waar kan ik bestellen?",
    a1: "Open het artikel op EastMallBuy, kies de gewenste uitvoering en plaats je bestelling.",
    q2: "Wat is bij de prijs inbegrepen?",
    a2: "De catalogus toont de prijs uit de advertentie. Controleer de gekozen uitvoering, bijkomende kosten en verzendkosten op EastMallBuy.",
    q3: "Waar komen de foto’s vandaan?",
    a3: "De galerij toont foto’s uit de oorspronkelijke advertentie. Foto’s van de kwaliteitscontrole in het magazijn vind je bij je bestelling op EastMallBuy.",
    page: "Pagina",
    language: "Taal",
    currency: "Valuta",
    fxError: "De wisselkoersen zijn niet beschikbaar. Je ziet de oorspronkelijke prijs.",
    imgSearch: "Zoeken op afbeelding",
    uploadImage: "Kies een foto",
    imageUrl: "Afbeeldings-URL",
    imageHint: "Kies een foto of plak de URL van een afbeelding uit de catalogus.",
    searching: "Foto’s vergelijken…",
    matches: "Vergelijkbare producten",
    imageError: "De afbeelding kan niet worden gelezen. Probeer een JPG-, PNG- of WebP-bestand, of een afbeeldings-URL uit de catalogus.",
    agents: "Andere aankoopagenten",
    copyItem: "Weidian-link kopiëren",
    copyStyle: "Link naar deze variant kopiëren",
    styles: "Uitvoeringen",
    qc: "Foto’s van de kwaliteitscontrole",
    detailPhotos: "Detailfoto’s",
    noQc: "Er zijn geen foto’s van de kwaliteitscontrole beschikbaar.",
    noStyles: "Er zijn geen uitvoeringen opgegeven.",
    copied: "Gekopieerd",
    copyManually: "Selecteer en kopieer de link.",
    chooseOptions: "Kies opties",
    option: "Optie",
    size: "Maat",
    color: "Kleur",
    skuChoice: "Kies voor elke optie een waarde om de link naar deze variant te kopiëren.",
    productId: "Product-ID",
  },
  ro: {
    home: "Acasă",
    sheet: "Tabel de produse",
    categories: "Categorii",
    register: "Creează un cont",
    hero: "Tabel de produse EastMallBuy",
    intro: "Răsfoiește catalogul, compară fotografiile vânzătorului și deschide produsul pe EastMallBuy.",
    browse: "Răsfoiește tabelul",
    search: "Caută",
    placeholder: "Caută pantofi, jachete, genți…",
    latest: "Cele mai noi produse",
    all: "Toate produsele",
    price: "Prețul produsului",
    buy: "Deschide pe EastMallBuy",
    next: "Înainte",
    prev: "Înapoi",
    empty: "Nu s-au găsit produse. Încearcă alt termen de căutare.",
    retry: "Încearcă din nou",
    error: "Catalogul nu a putut fi încărcat.",
    gallery: "Fotografii ale produsului",
    back: "Înapoi",
    faq: "Întrebări frecvente",
    q1: "Unde pot plasa o comandă?",
    a1: "Deschide produsul pe EastMallBuy, alege varianta dorită și plasează comanda.",
    q2: "Ce include prețul?",
    a2: "Catalogul afișează prețul din anunț. Verifică pe EastMallBuy varianta aleasă, comisioanele și costul livrării.",
    q3: "De unde provin fotografiile?",
    a3: "Galeria conține fotografii din anunțul original. Găsești fotografiile de la controlul calității din depozit în detaliile comenzii tale pe EastMallBuy.",
    page: "Pagină",
    language: "Limbă",
    currency: "Monedă",
    fxError: "Cursurile de schimb nu sunt disponibile. Se afișează prețul inițial.",
    imgSearch: "Căutare după imagine",
    uploadImage: "Alege o fotografie",
    imageUrl: "Adresa imaginii",
    imageHint: "Alege o fotografie sau lipește adresa unei imagini din catalog.",
    searching: "Se compară fotografiile…",
    matches: "Produse similare",
    imageError: "Imaginea nu a putut fi citită. Încearcă un fișier JPG, PNG sau WebP ori adresa unei imagini din catalog.",
    agents: "Alți agenți de cumpărături",
    copyItem: "Copiază linkul Weidian",
    copyStyle: "Copiază linkul variantei",
    styles: "Variante",
    qc: "Fotografii de la controlul calității",
    detailPhotos: "Fotografii de detaliu",
    noQc: "Nu sunt disponibile fotografii de la controlul calității.",
    noStyles: "Nu au fost indicate variante.",
    copied: "Copiat",
    copyManually: "Selectează și copiază linkul.",
    chooseOptions: "Alege opțiunile",
    option: "Opțiune",
    size: "Mărime",
    color: "Culoare",
    skuChoice: "Selectează toate opțiunile pentru a copia linkul variantei dorite.",
    productId: "ID produs",
  },
  sv: {
    home: "Hem",
    sheet: "Produktblad",
    categories: "Kategorier",
    register: "Skapa konto",
    hero: "EastMallBuys produktblad",
    intro: "Bläddra i katalogen, jämför säljarens bilder och öppna produkten på EastMallBuy.",
    browse: "Bläddra i produktbladet",
    search: "Sök",
    placeholder: "Sök efter skor, jackor, väskor…",
    latest: "Senaste produkterna",
    all: "Alla produkter",
    price: "Produktpris",
    buy: "Öppna på EastMallBuy",
    next: "Nästa",
    prev: "Föregående",
    empty: "Inga produkter hittades. Prova en annan sökterm.",
    retry: "Försök igen",
    error: "Det gick inte att läsa in katalogen.",
    gallery: "Produktbilder",
    back: "Tillbaka",
    faq: "Vanliga frågor",
    q1: "Var lägger jag min beställning?",
    a1: "Öppna produkten på EastMallBuy, välj variant och lägg din beställning.",
    q2: "Vad ingår i priset?",
    a2: "Katalogen visar priset i annonsen. Kontrollera vald variant, avgifter och frakt på EastMallBuy.",
    q3: "Varifrån kommer bilderna?",
    a3: "Galleriet visar bilder från den ursprungliga annonsen. Bilder från lagrets kvalitetskontroll finns under din beställning på EastMallBuy.",
    page: "Sida",
    language: "Språk",
    currency: "Valuta",
    fxError: "Valutakurserna är inte tillgängliga. Det ursprungliga priset visas.",
    imgSearch: "Bildsökning",
    uploadImage: "Välj en bild",
    imageUrl: "Bildadress",
    imageHint: "Välj en bild eller klistra in adressen till en bild från katalogen.",
    searching: "Jämför bilder…",
    matches: "Liknande produkter",
    imageError: "Det gick inte att läsa bilden. Prova en JPG-, PNG- eller WebP-fil eller adressen till en bild från katalogen.",
    agents: "Andra inköpsagenter",
    copyItem: "Kopiera Weidian-länk",
    copyStyle: "Kopiera länk till varianten",
    styles: "Varianter",
    qc: "Bilder från kvalitetskontrollen",
    detailPhotos: "Detaljbilder",
    noQc: "Inga bilder från kvalitetskontrollen har tillhandahållits.",
    noStyles: "Inga varianter har angetts.",
    copied: "Kopierat",
    copyManually: "Markera och kopiera länken.",
    chooseOptions: "Välj alternativ",
    option: "Alternativ",
    size: "Storlek",
    color: "Färg",
    skuChoice: "Gör ett val för varje alternativ för att kopiera länken till varianten.",
    productId: "Produkt-ID",
  },
  da: {
    home: "Forside",
    sheet: "Produktoversigt",
    categories: "Kategorier",
    register: "Opret konto",
    hero: "EastMallBuys produktoversigt",
    intro: "Gå på opdagelse i kataloget, sammenlign sælgerens billeder, og åbn produktet på EastMallBuy.",
    browse: "Se produktoversigten",
    search: "Søg",
    placeholder: "Søg efter sko, jakker, tasker…",
    latest: "Nyeste produkter",
    all: "Alle produkter",
    price: "Produktpris",
    buy: "Åbn på EastMallBuy",
    next: "Næste",
    prev: "Forrige",
    empty: "Ingen produkter fundet. Prøv en anden søgning.",
    retry: "Prøv igen",
    error: "Kataloget kunne ikke indlæses.",
    gallery: "Produktbilleder",
    back: "Tilbage",
    faq: "Ofte stillede spørgsmål",
    q1: "Hvor bestiller jeg?",
    a1: "Åbn produktet på EastMallBuy, vælg den ønskede variant, og afgiv din bestilling.",
    q2: "Hvad er med i prisen?",
    a2: "Kataloget viser prisen fra annoncen. Tjek den valgte variant, gebyrerne og fragten på EastMallBuy.",
    q3: "Hvor kommer billederne fra?",
    a3: "Galleriet viser billeder fra den oprindelige annonce. Du finder billeder fra lagerets kvalitetskontrol under din ordre på EastMallBuy.",
    page: "Side",
    language: "Sprog",
    currency: "Valuta",
    fxError: "Valutakurserne er ikke tilgængelige. Den oprindelige pris vises.",
    imgSearch: "Billedsøgning",
    uploadImage: "Vælg et billede",
    imageUrl: "Billedadresse",
    imageHint: "Vælg et billede, eller indsæt adressen på et billede fra kataloget.",
    searching: "Sammenligner billeder…",
    matches: "Lignende produkter",
    imageError: "Billedet kunne ikke læses. Prøv en JPG-, PNG- eller WebP-fil eller adressen på et billede fra kataloget.",
    agents: "Andre indkøbsagenter",
    copyItem: "Kopiér Weidian-link",
    copyStyle: "Kopiér link til varianten",
    styles: "Varianter",
    qc: "Billeder fra kvalitetskontrollen",
    detailPhotos: "Detaljebilleder",
    noQc: "Der er ingen billeder fra kvalitetskontrollen.",
    noStyles: "Der er ingen angivne varianter.",
    copied: "Kopieret",
    copyManually: "Markér og kopiér linket.",
    chooseOptions: "Vælg muligheder",
    option: "Valgmulighed",
    size: "Størrelse",
    color: "Farve",
    skuChoice: "Vælg en mulighed i hver gruppe for at kopiere linket til varianten.",
    productId: "Produkt-id",
  },
  fi: {
    home: "Etusivu",
    sheet: "Tuotetaulukko",
    categories: "Tuoteryhmät",
    register: "Rekisteröidy",
    hero: "EastMallBuyn tuotetaulukko",
    intro: "Selaa luetteloa, vertaile myyjän kuvia ja avaa tuote EastMallBuyssa.",
    browse: "Selaa tuotetaulukkoa",
    search: "Hae",
    placeholder: "Hae kenkiä, takkeja, laukkuja…",
    latest: "Uusimmat tuotteet",
    all: "Kaikki tuotteet",
    price: "Tuotteen hinta",
    buy: "Avaa EastMallBuyssa",
    next: "Seuraava",
    prev: "Edellinen",
    empty: "Tuotteita ei löytynyt. Kokeile toista hakusanaa.",
    retry: "Yritä uudelleen",
    error: "Luetteloa ei voitu ladata.",
    gallery: "Tuotekuvat",
    back: "Takaisin",
    faq: "Usein kysytyt kysymykset",
    q1: "Missä teen tilauksen?",
    a1: "Avaa tuote EastMallBuyssa, valitse haluamasi vaihtoehdot ja tee tilaus.",
    q2: "Mitä hintaan sisältyy?",
    a2: "Luettelossa näkyy myynti-ilmoituksen hinta. Tarkista valitsemasi vaihtoehto, palvelumaksut ja toimituskulut EastMallBuysta.",
    q3: "Mistä kuvat ovat peräisin?",
    a3: "Gallerian kuvat ovat alkuperäisestä myynti-ilmoituksesta. Varaston laaduntarkastuskuvat löydät tilauksesi tiedoista EastMallBuyssa.",
    page: "Sivu",
    language: "Kieli",
    currency: "Valuutta",
    fxError: "Valuuttakursseja ei ole saatavilla. Hinta näytetään alkuperäisessä valuutassa.",
    imgSearch: "Kuvahaku",
    uploadImage: "Valitse kuva",
    imageUrl: "Kuvan osoite",
    imageHint: "Valitse kuva tai liitä luettelossa olevan kuvan osoite.",
    searching: "Verrataan kuvia…",
    matches: "Samankaltaiset tuotteet",
    imageError: "Kuvaa ei voitu lukea. Kokeile JPG-, PNG- tai WebP-tiedostoa tai luettelossa olevan kuvan osoitetta.",
    agents: "Muut ostovälittäjät",
    copyItem: "Kopioi Weidian-linkki",
    copyStyle: "Kopioi linkki valittuun vaihtoehtoon",
    styles: "Tuotevaihtoehdot",
    qc: "Laaduntarkastuskuvat",
    detailPhotos: "Yksityiskohtakuvat",
    noQc: "Laaduntarkastuskuvia ei ole saatavilla.",
    noStyles: "Tuotevaihtoehtoja ei ole ilmoitettu.",
    copied: "Kopioitu",
    copyManually: "Valitse ja kopioi linkki.",
    chooseOptions: "Valitse vaihtoehdot",
    option: "Vaihtoehto",
    size: "Koko",
    color: "Väri",
    skuChoice: "Tee valinta jokaisessa ryhmässä, niin voit kopioida linkin valitsemaasi vaihtoehtoon.",
    productId: "Tuotetunnus",
  },
  el: {
    home: "Αρχική",
    sheet: "Πίνακας προϊόντων",
    categories: "Κατηγορίες",
    register: "Εγγραφή",
    hero: "Πίνακας προϊόντων EastMallBuy",
    intro: "Περιηγήσου στον κατάλογο, σύγκρινε τις φωτογραφίες του πωλητή και άνοιξε το προϊόν στο EastMallBuy.",
    browse: "Προβολή πίνακα προϊόντων",
    search: "Αναζήτηση",
    placeholder: "Αναζήτησε παπούτσια, μπουφάν, τσάντες…",
    latest: "Νεότερα προϊόντα",
    all: "Όλα τα προϊόντα",
    price: "Τιμή προϊόντος",
    buy: "Άνοιγμα στο EastMallBuy",
    next: "Επόμενη",
    prev: "Προηγούμενη",
    empty: "Δεν βρέθηκαν προϊόντα. Δοκίμασε άλλη αναζήτηση.",
    retry: "Νέα προσπάθεια",
    error: "Δεν ήταν δυνατή η φόρτωση του καταλόγου.",
    gallery: "Φωτογραφίες προϊόντος",
    back: "Πίσω",
    faq: "Συχνές ερωτήσεις",
    q1: "Πού μπορώ να κάνω παραγγελία;",
    a1: "Άνοιξε το προϊόν στο EastMallBuy, διάλεξε την παραλλαγή που θέλεις και κάνε την παραγγελία σου.",
    q2: "Τι περιλαμβάνει η τιμή;",
    a2: "Ο κατάλογος εμφανίζει την τιμή της αγγελίας. Έλεγξε στο EastMallBuy την παραλλαγή που επέλεξες, τις προμήθειες και τα μεταφορικά.",
    q3: "Από πού προέρχονται οι φωτογραφίες;",
    a3: "Οι φωτογραφίες προέρχονται από την αρχική αγγελία. Θα βρεις τις φωτογραφίες του ελέγχου ποιότητας της αποθήκης στα στοιχεία της παραγγελίας σου στο EastMallBuy.",
    page: "Σελίδα",
    language: "Γλώσσα",
    currency: "Νόμισμα",
    fxError: "Οι συναλλαγματικές ισοτιμίες δεν είναι διαθέσιμες. Εμφανίζεται η αρχική τιμή.",
    imgSearch: "Αναζήτηση με εικόνα",
    uploadImage: "Επιλογή φωτογραφίας",
    imageUrl: "Διεύθυνση εικόνας",
    imageHint: "Διάλεξε μια φωτογραφία ή επικόλλησε τη διεύθυνση μιας εικόνας από τον κατάλογο.",
    searching: "Σύγκριση φωτογραφιών…",
    matches: "Παρόμοια προϊόντα",
    imageError: "Δεν ήταν δυνατή η ανάγνωση της εικόνας. Δοκίμασε αρχείο JPG, PNG ή WebP ή τη διεύθυνση μιας εικόνας από τον κατάλογο.",
    agents: "Άλλοι μεσάζοντες αγορών",
    copyItem: "Αντιγραφή συνδέσμου Weidian",
    copyStyle: "Αντιγραφή συνδέσμου παραλλαγής",
    styles: "Παραλλαγές",
    qc: "Φωτογραφίες ελέγχου ποιότητας",
    detailPhotos: "Φωτογραφίες λεπτομερειών",
    noQc: "Δεν υπάρχουν φωτογραφίες ελέγχου ποιότητας.",
    noStyles: "Δεν έχουν οριστεί παραλλαγές.",
    copied: "Αντιγράφηκε",
    copyManually: "Επίλεξε και αντέγραψε τον σύνδεσμο.",
    chooseOptions: "Επιλογή χαρακτηριστικών",
    option: "Επιλογή",
    size: "Μέγεθος",
    color: "Χρώμα",
    skuChoice: "Διάλεξε μία επιλογή σε κάθε ομάδα για να αντιγράψεις τον σύνδεσμο της συγκεκριμένης παραλλαγής.",
    productId: "Κωδικός προϊόντος",
  },
  cs: {
    home: "Domů",
    sheet: "Tabulka produktů",
    categories: "Kategorie",
    register: "Registrovat se",
    hero: "Tabulka produktů EastMallBuy",
    intro: "Projděte si katalog, porovnejte fotografie prodejce a otevřete produkt na EastMallBuy.",
    browse: "Procházet tabulku produktů",
    search: "Hledat",
    placeholder: "Hledat boty, bundy, tašky…",
    latest: "Nejnovější produkty",
    all: "Všechny produkty",
    price: "Cena produktu",
    buy: "Otevřít na EastMallBuy",
    next: "Další",
    prev: "Předchozí",
    empty: "Nebyly nalezeny žádné produkty. Zkuste jiný hledaný výraz.",
    retry: "Zkusit znovu",
    error: "Katalog se nepodařilo načíst.",
    gallery: "Fotografie produktu",
    back: "Zpět",
    faq: "Časté dotazy",
    q1: "Kde si mohu produkt objednat?",
    a1: "Otevřete produkt na EastMallBuy, vyberte požadovanou variantu a odešlete objednávku.",
    q2: "Co zahrnuje uvedená cena?",
    a2: "V katalogu vidíte cenu z nabídky prodejce. Vybranou variantu, poplatky a cenu dopravy si ověřte na EastMallBuy.",
    q3: "Odkud pocházejí fotografie?",
    a3: "Galerie obsahuje fotografie z původní nabídky. Fotografie z kontroly kvality ve skladu najdete v podrobnostech své objednávky na EastMallBuy.",
    page: "Stránka",
    language: "Jazyk",
    currency: "Měna",
    fxError: "Směnné kurzy nejsou dostupné. Zobrazuje se původní cena.",
    imgSearch: "Vyhledávání podle obrázku",
    uploadImage: "Vybrat fotografii",
    imageUrl: "Adresa obrázku",
    imageHint: "Vyberte fotografii nebo vložte adresu obrázku z katalogu.",
    searching: "Porovnávání fotografií…",
    matches: "Podobné produkty",
    imageError: "Obrázek se nepodařilo načíst. Zkuste soubor JPG, PNG nebo WebP nebo adresu obrázku z katalogu.",
    agents: "Další nákupní zprostředkovatelé",
    copyItem: "Kopírovat odkaz na Weidian",
    copyStyle: "Kopírovat odkaz na variantu",
    styles: "Varianty",
    qc: "Fotografie z kontroly kvality",
    detailPhotos: "Detailní fotografie",
    noQc: "Fotografie z kontroly kvality nejsou k dispozici.",
    noStyles: "Žádné varianty nebyly uvedeny.",
    copied: "Zkopírováno",
    copyManually: "Označte a zkopírujte odkaz.",
    chooseOptions: "Vybrat možnosti",
    option: "Možnost",
    size: "Velikost",
    color: "Barva",
    skuChoice: "Vyberte možnost v každé skupině a poté zkopírujte odkaz na zvolenou variantu.",
    productId: "ID produktu",
  },
  hu: {
    home: "Kezdőlap",
    sheet: "Terméktáblázat",
    categories: "Kategóriák",
    register: "Regisztráció",
    hero: "EastMallBuy terméktáblázat",
    intro: "Böngéssz a katalógusban, hasonlítsd össze az eladó fotóit, majd nyisd meg a terméket a EastMallBuy oldalán.",
    browse: "A terméktáblázat megnyitása",
    search: "Keresés",
    placeholder: "Cipők, kabátok, táskák keresése…",
    latest: "Legújabb termékek",
    all: "Összes termék",
    price: "Termék ára",
    buy: "Megnyitás a EastMallBuy oldalán",
    next: "Következő",
    prev: "Előző",
    empty: "Nincs találat. Próbálj másik keresőkifejezést.",
    retry: "Újrapróbálás",
    error: "A katalógust nem sikerült betölteni.",
    gallery: "Termékfotók",
    back: "Vissza",
    faq: "Gyakori kérdések",
    q1: "Hol adhatom le a rendelést?",
    a1: "Nyisd meg a terméket a EastMallBuy oldalán, válaszd ki a kívánt változatot, és add le a rendelést.",
    q2: "Mit tartalmaz az ár?",
    a2: "A katalógusban a hirdetésben szereplő ár látható. A kiválasztott változatot, a díjakat és a szállítási költséget a EastMallBuy oldalán ellenőrizheted.",
    q3: "Honnan származnak a fotók?",
    a3: "A galéria az eredeti hirdetés fotóit tartalmazza. A raktári minőség-ellenőrzés fotóit a EastMallBuy oldalán, a rendelésed részleteinél találod.",
    page: "Oldal",
    language: "Nyelv",
    currency: "Pénznem",
    fxError: "Az árfolyamok nem érhetők el. Az eredeti ár jelenik meg.",
    imgSearch: "Képkeresés",
    uploadImage: "Fotó kiválasztása",
    imageUrl: "Kép URL-címe",
    imageHint: "Válassz egy fotót, vagy illeszd be egy katalógusbeli kép URL-címét.",
    searching: "Fotók összehasonlítása…",
    matches: "Hasonló termékek",
    imageError: "A képet nem sikerült beolvasni. Próbálj JPG-, PNG- vagy WebP-fájlt, vagy illeszd be egy katalógusbeli kép URL-címét.",
    agents: "Más vásárlási közvetítők",
    copyItem: "Weidian-hivatkozás másolása",
    copyStyle: "A változat hivatkozásának másolása",
    styles: "Változatok",
    qc: "Minőség-ellenőrzési fotók",
    detailPhotos: "Részletfotók",
    noQc: "Nincsenek minőség-ellenőrzési fotók.",
    noStyles: "Nincsenek megadva választható változatok.",
    copied: "Másolva",
    copyManually: "Jelöld ki és másold ki a hivatkozást.",
    chooseOptions: "Lehetőségek kiválasztása",
    option: "Lehetőség",
    size: "Méret",
    color: "Szín",
    skuChoice: "Válassz minden csoportból egy lehetőséget, hogy kimásolhasd a kiválasztott változat hivatkozását.",
    productId: "Termékazonosító",
  },
};

const eastCopy = {
  "bg": {
    "home": "Начало",
    "sheet": "Таблица с продукти",
    "categories": "Категории",
    "register": "Регистрация",
    "hero": "Продуктова таблица на EastMallBuy",
    "intro": "Разгледайте каталога, сравнете снимките на продавачите и отворете избрания продукт в EastMallBuy.",
    "browse": "Разгледайте таблицата",
    "search": "Търсене",
    "placeholder": "Търсене на обувки, якета, чанти…",
    "latest": "Най-нови продукти",
    "all": "Всички продукти",
    "price": "Цена на продукта",
    "buy": "Отваряне в EastMallBuy",
    "next": "Следваща",
    "prev": "Предишна",
    "empty": "Няма съвпадащи продукти. Опитайте с друга дума.",
    "retry": "Нов опит",
    "error": "Каталогът не може да се зареди.",
    "gallery": "Снимки на продукта",
    "back": "Назад",
    "faq": "Често задавани въпроси",
    "q1": "Къде да направя поръчката?",
    "a1": "Отворете продукта в EastMallBuy, изберете вариант и направете поръчката.",
    "q2": "Какво включва цената?",
    "a2": "Каталогът показва обявената цена на продукта. Проверете избрания вариант, таксите и доставката в EastMallBuy.",
    "q3": "Откъде са снимките?",
    "a3": "Галерията съдържа снимки от обявата. Снимките от проверката в склада ще намерите в поръчката си в EastMallBuy.",
    "page": "Страница",
    "language": "Език",
    "currency": "Валута",
    "fxError": "Валутният курс е недостъпен. Показана е първоначалната цена.",
    "imgSearch": "Търсене по снимка",
    "uploadImage": "Изберете снимка",
    "imageUrl": "Адрес на снимката",
    "imageHint": "Изберете снимка или поставете адрес на снимка от каталога.",
    "searching": "Сравняване на снимките…",
    "matches": "Подобни продукти",
    "imageError": "Снимката не може да се прочете. Използвайте JPG, PNG, WebP или адрес на снимка от каталога.",
    "agents": "Други посредници",
    "copyItem": "Копиране на връзката към Weidian",
    "copyStyle": "Копиране на връзката към варианта",
    "styles": "Варианти",
    "qc": "Снимки от проверката на качеството",
    "detailPhotos": "Детайлни снимки",
    "noQc": "Няма предоставени снимки от проверката.",
    "noStyles": "Няма посочени варианти.",
    "copied": "Копирано",
    "copyManually": "Маркирайте и копирайте връзката.",
    "chooseOptions": "Изберете опции",
    "option": "Опция",
    "size": "Размер",
    "color": "Цвят",
    "skuChoice": "Изберете всички опции, за да копирате връзката към конкретния вариант.",
    "productId": "Номер на продукта"
  },
  "sk": {
    "home": "Domov",
    "sheet": "Tabuľka produktov",
    "categories": "Kategórie",
    "register": "Registrovať sa",
    "hero": "Tabuľka produktov EastMallBuy",
    "intro": "Prezrite si katalóg, porovnajte fotografie predajcov a otvorte produkt na EastMallBuy.",
    "browse": "Prehliadať tabuľku",
    "search": "Hľadať",
    "placeholder": "Hľadať obuv, bundy, tašky…",
    "latest": "Najnovšie produkty",
    "all": "Všetky produkty",
    "price": "Cena produktu",
    "buy": "Otvoriť na EastMallBuy",
    "next": "Ďalšia",
    "prev": "Predchádzajúca",
    "empty": "Nenašli sa žiadne produkty. Skúste iný výraz.",
    "retry": "Skúsiť znova",
    "error": "Katalóg sa nepodarilo načítať.",
    "gallery": "Fotografie produktu",
    "back": "Späť",
    "faq": "Časté otázky",
    "q1": "Kde môžem objednať?",
    "a1": "Otvorte produkt na EastMallBuy, vyberte si variant a odošlite objednávku.",
    "q2": "Čo zahŕňa cena?",
    "a2": "Katalóg uvádza cenu produktu podľa ponuky. Cenu zvoleného variantu, poplatky a dopravu si overte na EastMallBuy.",
    "q3": "Odkiaľ pochádzajú fotografie?",
    "a3": "Galéria zobrazuje fotografie z pôvodnej ponuky. Fotografie z kontroly kvality v sklade nájdete vo svojej objednávke na EastMallBuy.",
    "page": "Strana",
    "language": "Jazyk",
    "currency": "Mena",
    "fxError": "Výmenné kurzy nie sú dostupné. Zobrazuje sa pôvodná cena.",
    "imgSearch": "Vyhľadávanie podľa obrázka",
    "uploadImage": "Vybrať fotografiu",
    "imageUrl": "Adresa obrázka",
    "imageHint": "Vyberte fotografiu alebo vložte adresu obrázka z katalógu.",
    "searching": "Porovnávanie fotografií…",
    "matches": "Podobné produkty",
    "imageError": "Obrázok sa nepodarilo načítať. Skúste súbor JPG, PNG, WebP alebo adresu obrázka z katalógu.",
    "agents": "Ďalší nákupní sprostredkovatelia",
    "copyItem": "Kopírovať odkaz na Weidian",
    "copyStyle": "Kopírovať odkaz na variant",
    "styles": "Varianty",
    "qc": "Fotografie z kontroly kvality",
    "detailPhotos": "Detailné fotografie",
    "noQc": "Fotografie z kontroly kvality nie sú k dispozícii.",
    "noStyles": "Varianty nie sú uvedené.",
    "copied": "Skopírované",
    "copyManually": "Označte a skopírujte odkaz.",
    "chooseOptions": "Vyberte možnosti",
    "option": "Možnosť",
    "size": "Veľkosť",
    "color": "Farba",
    "skuChoice": "Vyberte všetky možnosti a skopírujte odkaz na tento variant.",
    "productId": "ID produktu"
  },
  "hr": {
    "home": "Početna",
    "sheet": "Tablica proizvoda",
    "categories": "Kategorije",
    "register": "Registracija",
    "hero": "Tablica proizvoda EastMallBuy",
    "intro": "Pregledajte katalog, usporedite fotografije prodavača i otvorite proizvod na EastMallBuyu.",
    "browse": "Pregledaj tablicu",
    "search": "Pretraži",
    "placeholder": "Pretražite obuću, jakne, torbe…",
    "latest": "Najnoviji proizvodi",
    "all": "Svi proizvodi",
    "price": "Cijena proizvoda",
    "buy": "Otvori na EastMallBuyu",
    "next": "Sljedeća",
    "prev": "Prethodna",
    "empty": "Nema odgovarajućih proizvoda. Pokušajte s drugim pojmom.",
    "retry": "Pokušaj ponovno",
    "error": "Katalog se nije mogao učitati.",
    "gallery": "Fotografije proizvoda",
    "back": "Natrag",
    "faq": "Česta pitanja",
    "q1": "Gdje mogu naručiti?",
    "a1": "Otvorite proizvod na EastMallBuyu, odaberite varijantu i pošaljite narudžbu.",
    "q2": "Što je uključeno u cijenu?",
    "a2": "Katalog prikazuje cijenu iz oglasa. Na EastMallBuyu provjerite cijenu odabrane varijante, naknade i dostavu.",
    "q3": "Odakle su fotografije?",
    "a3": "Galerija prikazuje fotografije iz izvornog oglasa. Fotografije provjere kvalitete u skladištu potražite u svojoj narudžbi na EastMallBuyu.",
    "page": "Stranica",
    "language": "Jezik",
    "currency": "Valuta",
    "fxError": "Tečaj nije dostupan. Prikazana je izvorna cijena.",
    "imgSearch": "Pretraživanje slikom",
    "uploadImage": "Odaberite fotografiju",
    "imageUrl": "Adresa slike",
    "imageHint": "Odaberite fotografiju ili zalijepite adresu slike iz kataloga.",
    "searching": "Uspoređivanje fotografija…",
    "matches": "Slični proizvodi",
    "imageError": "Slika se nije mogla učitati. Pokušajte s datotekom JPG, PNG ili WebP ili s adresom slike iz kataloga.",
    "agents": "Drugi posrednici za kupnju",
    "copyItem": "Kopiraj poveznicu na Weidian",
    "copyStyle": "Kopiraj poveznicu na varijantu",
    "styles": "Varijante",
    "qc": "Fotografije kontrole kvalitete",
    "detailPhotos": "Fotografije detalja",
    "noQc": "Nema dostupnih fotografija kontrole kvalitete.",
    "noStyles": "Varijante nisu navedene.",
    "copied": "Kopirano",
    "copyManually": "Označite i kopirajte poveznicu.",
    "chooseOptions": "Odaberite opcije",
    "option": "Opcija",
    "size": "Veličina",
    "color": "Boja",
    "skuChoice": "Odaberite sve opcije kako biste kopirali poveznicu na tu varijantu.",
    "productId": "ID proizvoda"
  },
  "ja": {
    "home": "ホーム",
    "sheet": "商品一覧表",
    "categories": "カテゴリー",
    "register": "新規登録",
    "hero": "EastMallBuy 商品一覧表",
    "intro": "カタログで販売者の写真を見比べ、気になる商品を EastMallBuy で確認できます。",
    "browse": "商品一覧表を見る",
    "search": "検索",
    "placeholder": "靴、ジャケット、バッグなどを検索…",
    "latest": "新着商品",
    "all": "すべての商品",
    "price": "商品価格",
    "buy": "EastMallBuy で開く",
    "next": "次へ",
    "prev": "前へ",
    "empty": "該当する商品が見つかりません。別のキーワードで検索してください。",
    "retry": "再試行",
    "error": "カタログを読み込めませんでした。",
    "gallery": "商品写真",
    "back": "戻る",
    "faq": "よくある質問",
    "q1": "どこで注文できますか？",
    "a1": "商品を EastMallBuy で開き、色やサイズを選んで注文してください。",
    "q2": "表示価格には何が含まれますか？",
    "a2": "カタログには出品時の商品価格を表示しています。選択した仕様の価格、手数料、送料は EastMallBuy でご確認ください。",
    "q3": "写真はどこから取得していますか？",
    "a3": "ギャラリーには元の商品ページの写真を掲載しています。倉庫で撮影された検品写真は EastMallBuy の注文詳細でご確認ください。",
    "page": "ページ",
    "language": "言語",
    "currency": "通貨",
    "fxError": "為替レートを取得できないため、元の通貨で表示しています。",
    "imgSearch": "画像検索",
    "uploadImage": "写真を選択",
    "imageUrl": "画像の URL",
    "imageHint": "写真を選ぶか、カタログ内の画像の URL を貼り付けてください。",
    "searching": "写真を照合中…",
    "matches": "類似商品",
    "imageError": "画像を読み込めませんでした。JPG、PNG、WebP のファイルか、カタログ内の画像の URL をお試しください。",
    "agents": "その他の購入代行サービス",
    "copyItem": "微店（Weidian）のリンクをコピー",
    "copyStyle": "選択した仕様のリンクをコピー",
    "styles": "バリエーション",
    "qc": "検品写真",
    "detailPhotos": "商品詳細の写真",
    "noQc": "検品写真は掲載されていません。",
    "noStyles": "選択できる仕様は掲載されていません。",
    "copied": "コピーしました",
    "copyManually": "リンクを選択してコピーしてください。",
    "chooseOptions": "仕様を選択",
    "option": "オプション",
    "size": "サイズ",
    "color": "色",
    "skuChoice": "すべての項目を選ぶと、その組み合わせのリンクをコピーできます。",
    "productId": "商品 ID"
  },
  "ko": {
    "home": "홈",
    "sheet": "상품 목록표",
    "categories": "카테고리",
    "register": "회원 가입",
    "hero": "EastMallBuy 상품 목록표",
    "intro": "카탈로그에서 판매자 사진을 비교하고 원하는 상품을 EastMallBuy에서 확인하세요.",
    "browse": "상품 목록표 보기",
    "search": "검색",
    "placeholder": "신발, 재킷, 가방 검색…",
    "latest": "신상품",
    "all": "전체 상품",
    "price": "상품 가격",
    "buy": "EastMallBuy에서 보기",
    "next": "다음",
    "prev": "이전",
    "empty": "일치하는 상품이 없습니다. 다른 검색어를 입력해 보세요.",
    "retry": "다시 시도",
    "error": "카탈로그를 불러올 수 없습니다.",
    "gallery": "상품 사진",
    "back": "뒤로",
    "faq": "자주 묻는 질문",
    "q1": "어디에서 주문하나요?",
    "a1": "EastMallBuy에서 상품을 열고 옵션을 선택한 후 주문하세요.",
    "q2": "표시 가격에는 무엇이 포함되나요?",
    "a2": "카탈로그에는 판매자가 표시한 상품 가격이 나옵니다. 선택한 옵션의 가격과 수수료, 배송비는 EastMallBuy에서 확인하세요.",
    "q3": "사진은 어디에서 가져오나요?",
    "a3": "갤러리에는 원래 상품 페이지의 사진이 표시됩니다. 창고 검수 사진은 EastMallBuy 주문 내역에서 확인하세요.",
    "page": "페이지",
    "language": "언어",
    "currency": "통화",
    "fxError": "환율을 불러올 수 없어 원래 통화로 표시합니다.",
    "imgSearch": "이미지 검색",
    "uploadImage": "사진 선택",
    "imageUrl": "이미지 URL",
    "imageHint": "사진을 선택하거나 카탈로그 이미지 URL을 붙여 넣으세요.",
    "searching": "사진 비교 중…",
    "matches": "비슷한 상품",
    "imageError": "이미지를 읽을 수 없습니다. JPG, PNG, WebP 파일 또는 카탈로그 이미지 URL을 이용하세요.",
    "agents": "다른 구매대행 서비스",
    "copyItem": "웨이디엔 링크 복사",
    "copyStyle": "선택한 옵션 링크 복사",
    "styles": "스타일",
    "qc": "검수 사진",
    "detailPhotos": "상세 사진",
    "noQc": "제공된 검수 사진이 없습니다.",
    "noStyles": "제공된 스타일 옵션이 없습니다.",
    "copied": "복사됨",
    "copyManually": "링크를 선택하여 복사하세요.",
    "chooseOptions": "옵션 선택",
    "option": "옵션",
    "size": "사이즈",
    "color": "색상",
    "skuChoice": "모든 옵션을 선택하면 해당 조합의 링크를 복사할 수 있습니다.",
    "productId": "상품 ID"
  },
  "vi": {
    "home": "Trang chủ",
    "sheet": "Bảng sản phẩm",
    "categories": "Danh mục",
    "register": "Đăng ký",
    "hero": "Bảng sản phẩm EastMallBuy",
    "intro": "Duyệt danh mục, so sánh ảnh của người bán và mở sản phẩm trên EastMallBuy.",
    "browse": "Xem bảng sản phẩm",
    "search": "Tìm kiếm",
    "placeholder": "Tìm giày, áo khoác, túi…",
    "latest": "Sản phẩm mới nhất",
    "all": "Tất cả sản phẩm",
    "price": "Giá sản phẩm",
    "buy": "Mở trên EastMallBuy",
    "next": "Tiếp",
    "prev": "Trước",
    "empty": "Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác.",
    "retry": "Thử lại",
    "error": "Không tải được danh mục.",
    "gallery": "Ảnh sản phẩm",
    "back": "Quay lại",
    "faq": "Câu hỏi thường gặp",
    "q1": "Tôi đặt hàng ở đâu?",
    "a1": "Mở sản phẩm trên EastMallBuy, chọn phân loại rồi đặt hàng.",
    "q2": "Giá hiển thị bao gồm những gì?",
    "a2": "Danh mục hiển thị giá niêm yết của sản phẩm. Hãy kiểm tra giá của phân loại đã chọn, phí dịch vụ và phí vận chuyển trên EastMallBuy.",
    "q3": "Ảnh do ai cung cấp?",
    "a3": "Thư viện hiển thị ảnh từ trang bán hàng gốc. Bạn có thể xem ảnh kiểm hàng tại kho trong chi tiết đơn hàng trên EastMallBuy.",
    "page": "Trang",
    "language": "Ngôn ngữ",
    "currency": "Tiền tệ",
    "fxError": "Không lấy được tỷ giá. Giá được hiển thị theo đơn vị tiền tệ gốc.",
    "imgSearch": "Tìm bằng hình ảnh",
    "uploadImage": "Chọn ảnh",
    "imageUrl": "Đường dẫn ảnh",
    "imageHint": "Chọn ảnh hoặc dán đường dẫn đến một ảnh trong danh mục.",
    "searching": "Đang so sánh ảnh…",
    "matches": "Sản phẩm tương tự",
    "imageError": "Không đọc được ảnh. Hãy thử tệp JPG, PNG, WebP hoặc đường dẫn đến ảnh trong danh mục.",
    "agents": "Nền tảng mua hộ khác",
    "copyItem": "Sao chép liên kết Weidian",
    "copyStyle": "Sao chép liên kết phân loại",
    "styles": "Phân loại",
    "qc": "Ảnh kiểm hàng",
    "detailPhotos": "Ảnh chi tiết",
    "noQc": "Chưa có ảnh kiểm hàng.",
    "noStyles": "Chưa có thông tin phân loại.",
    "copied": "Đã sao chép",
    "copyManually": "Chọn và sao chép liên kết.",
    "chooseOptions": "Chọn phân loại",
    "option": "Tùy chọn",
    "size": "Kích cỡ",
    "color": "Màu sắc",
    "skuChoice": "Chọn đủ các tùy chọn để sao chép liên kết của đúng phân loại đó.",
    "productId": "Mã sản phẩm"
  },
  "th": {
    "home": "หน้าแรก",
    "sheet": "ตารางสินค้า",
    "categories": "หมวดหมู่",
    "register": "สมัครสมาชิก",
    "hero": "ตารางสินค้า EastMallBuy",
    "intro": "เลือกดูสินค้า เปรียบเทียบรูปจากผู้ขาย แล้วเปิดสินค้าที่สนใจบน EastMallBuy",
    "browse": "ดูตารางสินค้า",
    "search": "ค้นหา",
    "placeholder": "ค้นหารองเท้า แจ็กเก็ต กระเป๋า…",
    "latest": "สินค้าใหม่ล่าสุด",
    "all": "สินค้าทั้งหมด",
    "price": "ราคาสินค้า",
    "buy": "เปิดบน EastMallBuy",
    "next": "ถัดไป",
    "prev": "ก่อนหน้า",
    "empty": "ไม่พบสินค้าที่ตรงกัน ลองใช้คำค้นอื่น",
    "retry": "ลองอีกครั้ง",
    "error": "โหลดแค็ตตาล็อกไม่ได้",
    "gallery": "รูปสินค้า",
    "back": "ย้อนกลับ",
    "faq": "คำถามที่พบบ่อย",
    "q1": "สั่งซื้อได้ที่ไหน",
    "a1": "เปิดสินค้าบน EastMallBuy เลือกตัวเลือกที่ต้องการ แล้วสั่งซื้อ",
    "q2": "ราคาที่แสดงรวมอะไรบ้าง",
    "a2": "แค็ตตาล็อกแสดงราคาที่ผู้ขายระบุ โปรดตรวจสอบราคาของตัวเลือกที่เลือก ค่าบริการ และค่าจัดส่งบน EastMallBuy",
    "q3": "รูปภาพมาจากไหน",
    "a3": "แกลเลอรีแสดงรูปจากหน้าสินค้าต้นฉบับ ดูรูปตรวจคุณภาพจากคลังสินค้าได้ในรายละเอียดคำสั่งซื้อบน EastMallBuy",
    "page": "หน้า",
    "language": "ภาษา",
    "currency": "สกุลเงิน",
    "fxError": "ไม่สามารถโหลดอัตราแลกเปลี่ยนได้ จึงแสดงราคาในสกุลเงินเดิม",
    "imgSearch": "ค้นหาด้วยรูปภาพ",
    "uploadImage": "เลือกรูป",
    "imageUrl": "ลิงก์รูปภาพ",
    "imageHint": "เลือกรูปหรือวางลิงก์รูปภาพจากแค็ตตาล็อก",
    "searching": "กำลังเปรียบเทียบรูปภาพ…",
    "matches": "สินค้าที่คล้ายกัน",
    "imageError": "ไม่สามารถอ่านรูปภาพได้ ลองใช้ไฟล์ JPG, PNG, WebP หรือลิงก์รูปภาพจากแค็ตตาล็อก",
    "agents": "บริการรับสั่งซื้ออื่น",
    "copyItem": "คัดลอกลิงก์ Weidian",
    "copyStyle": "คัดลอกลิงก์ตัวเลือกที่เลือก",
    "styles": "แบบสินค้า",
    "qc": "รูปตรวจคุณภาพ",
    "detailPhotos": "รูปแสดงรายละเอียด",
    "noQc": "ยังไม่มีรูปตรวจคุณภาพ",
    "noStyles": "ยังไม่มีตัวเลือกแบบสินค้า",
    "copied": "คัดลอกแล้ว",
    "copyManually": "เลือกลิงก์แล้วคัดลอก",
    "chooseOptions": "เลือกตัวเลือกสินค้า",
    "option": "ตัวเลือก",
    "size": "ขนาด",
    "color": "สี",
    "skuChoice": "เลือกตัวเลือกให้ครบเพื่อคัดลอกลิงก์ของสินค้ารูปแบบนั้น",
    "productId": "รหัสสินค้า"
  },
  "id": {
    "home": "Beranda",
    "sheet": "Lembar produk",
    "categories": "Kategori",
    "register": "Daftar",
    "hero": "Lembar Produk EastMallBuy",
    "intro": "Jelajahi katalog, bandingkan foto penjual, lalu buka produk di EastMallBuy.",
    "browse": "Lihat lembar produk",
    "search": "Cari",
    "placeholder": "Cari sepatu, jaket, tas…",
    "latest": "Produk terbaru",
    "all": "Semua produk",
    "price": "Harga produk",
    "buy": "Buka di EastMallBuy",
    "next": "Berikutnya",
    "prev": "Sebelumnya",
    "empty": "Tidak ada produk yang cocok. Coba kata kunci lain.",
    "retry": "Coba lagi",
    "error": "Katalog tidak dapat dimuat.",
    "gallery": "Foto produk",
    "back": "Kembali",
    "faq": "Pertanyaan umum",
    "q1": "Di mana saya bisa memesan?",
    "a1": "Buka produk di EastMallBuy, pilih variannya, lalu buat pesanan.",
    "q2": "Apa saja yang termasuk dalam harga?",
    "a2": "Katalog menampilkan harga produk yang tercantum di halaman penjual. Periksa harga varian yang dipilih, biaya layanan, dan ongkos kirim di EastMallBuy.",
    "q3": "Dari mana foto produk berasal?",
    "a3": "Galeri menampilkan foto dari halaman produk asli. Foto pemeriksaan kualitas di gudang dapat dilihat di detail pesanan EastMallBuy Anda.",
    "page": "Halaman",
    "language": "Bahasa",
    "currency": "Mata uang",
    "fxError": "Kurs tidak tersedia. Harga ditampilkan dalam mata uang asal.",
    "imgSearch": "Pencarian gambar",
    "uploadImage": "Pilih foto",
    "imageUrl": "URL gambar",
    "imageHint": "Pilih foto atau tempel URL gambar dari katalog.",
    "searching": "Membandingkan foto…",
    "matches": "Produk serupa",
    "imageError": "Gambar tidak dapat dibaca. Coba berkas JPG, PNG, WebP, atau URL gambar dari katalog.",
    "agents": "Agen pembelian lain",
    "copyItem": "Salin tautan Weidian",
    "copyStyle": "Salin tautan varian",
    "styles": "Varian",
    "qc": "Foto pemeriksaan kualitas",
    "detailPhotos": "Foto detail",
    "noQc": "Foto pemeriksaan kualitas belum tersedia.",
    "noStyles": "Pilihan varian belum tersedia.",
    "copied": "Disalin",
    "copyManually": "Pilih dan salin tautan.",
    "chooseOptions": "Pilih opsi",
    "option": "Opsi",
    "size": "Ukuran",
    "color": "Warna",
    "skuChoice": "Pilih semua opsi untuk menyalin tautan varian tersebut.",
    "productId": "ID produk"
  }
};


const languages = {
  en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français',
  it: 'Italiano', pl: 'Polski', pt: 'Português', 'zh-CN': '简体中文',
  nl:'Nederlands', ro:'Română', sv:'Svenska', da:'Dansk', fi:'Suomi', el:'Ελληνικά',
  cs:'Čeština', hu:'Magyar', bg:'Български', sk:'Slovenčina', hr:'Hrvatski',
  ja:'日本語', ko:'한국어', vi:'Tiếng Việt', th:'ไทย', id:'Bahasa Indonesia'
};

const fields = 'home sheet categories register hero intro browse search placeholder latest all price buy next prev empty retry error gallery back faq q1 a1 q2 a2 q3 a3 page language'.split(' ');
const messages = {
  en: [
    'Home','Spreadsheet','Categories','Register','EastMallBuy Spreadsheet','Explore the catalog, compare seller photos and open the item on EastMallBuy.',
    'Browse the spreadsheet','Search','Search shoes, jackets, bags…','Latest products','All products','Item price','Open on EastMallBuy','Next','Previous',
    'No matching products. Try another search.','Try again','The catalog could not be loaded.','Product photos','Back','FAQ',
    'Where do I place an order?','Open the product on EastMallBuy to choose your options and place your order.',
    'What does the price include?','The catalog shows the listed item price. Check the selected option, fees and shipping on EastMallBuy.',
    'Who provides the photos?','The gallery shows images from the original product listing. For warehouse QC photos, check your order on EastMallBuy.',
    'Page','Language'],
  de: [
    'Startseite','Produkttabelle','Kategorien','Registrieren','EastMallBuy-Produkttabelle','Durchsuche den Katalog, vergleiche die Verkäuferfotos und öffne den Artikel auf EastMallBuy.',
    'Produkttabelle ansehen','Suchen','Schuhe, Jacken, Taschen suchen…','Neueste Artikel','Alle Artikel','Artikelpreis','Auf EastMallBuy öffnen','Weiter','Zurück',
    'Keine passenden Artikel. Versuche einen anderen Suchbegriff.','Erneut versuchen','Der Katalog konnte nicht geladen werden.','Produktbilder','Zurück','Häufige Fragen',
    'Wo kann ich bestellen?','Öffne den Artikel auf EastMallBuy, wähle die gewünschte Variante und gib dort deine Bestellung auf.',
    'Was ist im Preis enthalten?','Der Katalog zeigt den angegebenen Artikelpreis. Prüfe Variante, Gebühren und Versand auf EastMallBuy.',
    'Woher stammen die Fotos?','Die Galerie zeigt die Bilder aus dem ursprünglichen Angebot. Fotos der Qualitätskontrolle findest du bei deiner Bestellung auf EastMallBuy.',
    'Seite','Sprache'],
  es: [
    'Inicio','Hoja de cálculo','Categorías','Registrarse','Hoja de cálculo de EastMallBuy','Explora el catálogo, compara las fotos del vendedor y abre el artículo en EastMallBuy.',
    'Explorar la hoja de cálculo','Buscar','Buscar zapatos, chaquetas, bolsos…','Últimos artículos','Todos los artículos','Precio del artículo','Abrir en EastMallBuy','Siguiente','Anterior',
    'No se encontraron artículos. Prueba con otra búsqueda.','Reintentar','No se pudo cargar el catálogo.','Fotos del artículo','Volver','Preguntas frecuentes',
    '¿Dónde hago el pedido?','Abre el artículo en EastMallBuy para elegir una variante y hacer el pedido.',
    '¿Qué incluye el precio?','El catálogo muestra el precio anunciado. Comprueba la variante elegida, las comisiones y el envío en EastMallBuy.',
    '¿De dónde vienen las fotos?','La galería muestra las imágenes del anuncio original. Consulta las fotos de control de calidad en tu pedido de EastMallBuy.',
    'Página','Idioma'],
  fr: [
    'Accueil','Tableur','Catégories',"S’inscrire",'Tableur EastMallBuy','Parcourez le catalogue, comparez les photos du vendeur et ouvrez la fiche sur EastMallBuy.',
    'Parcourir le tableur','Rechercher','Rechercher des chaussures, vestes, sacs…','Derniers articles','Tous les articles','Prix de l’article','Ouvrir sur EastMallBuy','Suivant','Précédent',
    'Aucun article trouvé. Essayez un autre terme.','Réessayer','Impossible de charger le catalogue.','Photos de l’article','Retour','Questions fréquentes',
    'Où passer commande ?','Ouvrez la fiche sur EastMallBuy pour choisir une variante et passer commande.',
    'Que comprend le prix ?','Le catalogue affiche le prix annoncé de l’article. Vérifiez la variante, les frais et la livraison sur EastMallBuy.',
    'D’où viennent les photos ?','La galerie reprend les images de l’annonce d’origine. Consultez les photos du contrôle qualité dans votre commande EastMallBuy.',
    'Page','Langue'],
  it: [
    'Home','Foglio di calcolo','Categorie','Registrati','Foglio di calcolo EastMallBuy','Esplora il catalogo, confronta le foto del venditore e apri il prodotto su EastMallBuy.',
    'Sfoglia il foglio di calcolo','Cerca','Cerca scarpe, giacche, borse…','Ultimi prodotti','Tutti i prodotti','Prezzo del prodotto','Apri su EastMallBuy','Avanti','Indietro',
    'Nessun prodotto trovato. Prova un altro termine.','Riprova','Impossibile caricare il catalogo.','Foto del prodotto','Indietro','Domande frequenti',
    'Dove posso ordinare?','Apri il prodotto su EastMallBuy per scegliere la variante ed effettuare l’ordine.',
    'Cosa include il prezzo?','Il catalogo mostra il prezzo indicato per il prodotto. Verifica variante, commissioni e spedizione su EastMallBuy.',
    'Chi fornisce le foto?','La galleria mostra le immagini dell’annuncio originale. Trovi le foto del controllo qualità nel tuo ordine su EastMallBuy.',
    'Pagina','Lingua'],
  pl: [
    'Strona główna','Arkusz produktów','Kategorie','Zarejestruj się','Arkusz produktów EastMallBuy','Przeglądaj katalog, porównuj zdjęcia sprzedawcy i otwieraj produkty w EastMallBuy.',
    'Przeglądaj arkusz','Szukaj','Szukaj butów, kurtek, toreb…','Najnowsze produkty','Wszystkie produkty','Cena produktu','Otwórz w EastMallBuy','Dalej','Wstecz',
    'Brak pasujących produktów. Spróbuj innej frazy.','Spróbuj ponownie','Nie udało się wczytać katalogu.','Zdjęcia produktu','Wstecz','Częste pytania',
    'Gdzie złożyć zamówienie?','Otwórz produkt w EastMallBuy, wybierz wariant i złóż zamówienie.',
    'Co obejmuje cena?','Katalog podaje cenę produktu z oferty. Sprawdź wybrany wariant, opłaty i koszt wysyłki w EastMallBuy.',
    'Skąd pochodzą zdjęcia?','Galeria zawiera zdjęcia z oryginalnej oferty. Zdjęcia z kontroli jakości znajdziesz w swoim zamówieniu w EastMallBuy.',
    'Strona','Język'],
  pt: [
    'Início','Planilha','Categorias','Criar conta','Planilha EastMallBuy','Explore o catálogo, compare as fotos do vendedor e abra o produto na EastMallBuy.',
    'Explorar a planilha','Buscar','Buscar calçados, jaquetas, bolsas…','Produtos recentes','Todos os produtos','Preço do produto','Abrir na EastMallBuy','Próxima','Anterior',
    'Nenhum produto encontrado. Tente outro termo.','Tentar novamente','Não foi possível carregar o catálogo.','Fotos do produto','Voltar','Perguntas frequentes',
    'Onde faço o pedido?','Abra o produto na EastMallBuy para escolher a variante e fazer o pedido.',
    'O que o preço inclui?','O catálogo mostra o preço anunciado do produto. Confira a variante escolhida, as taxas e o frete na EastMallBuy.',
    'De onde vêm as fotos?','A galeria mostra as imagens do anúncio original. Consulte as fotos do controle de qualidade no seu pedido na EastMallBuy.',
    'Página','Idioma'],
  'zh-CN': [
    '首页','电子表格','商品分类','注册','EastMallBuy 商品电子表格','浏览商品、对比卖家图片，选好后前往 EastMallBuy 查看商品。',
    '浏览电子表格','搜索','搜索鞋子、夹克、包袋…','最新商品','全部商品','商品价格','在 EastMallBuy 查看','下一页','上一页',
    '没有找到匹配的商品，试试其他关键词。','重新加载','暂时无法加载商品目录。','商品图片','返回','常见问题',
    '在哪里下单？','打开商品的 EastMallBuy 页面，选择款式、尺码和数量后下单。',
    '显示的价格包含什么？','目录展示商品标价。所选款式的实际价格、服务费和运费请在 EastMallBuy 核对。',
    '商品图片来自哪里？','相册展示原商品页面提供的图片。仓库质检照片请在对应的 EastMallBuy 订单中查看。',
    '页','语言']
};

const copy = Object.fromEntries(Object.entries(messages).map(([lang, values]) => {
  if (values.length !== fields.length) throw new Error('Incomplete translations for ' + lang);
  return [lang, Object.fromEntries(fields.map((field, index) => [field, values[index]]))];
}));


const featureFields = 'currency fxError imgSearch uploadImage imageUrl imageHint searching matches imageError agents copyItem copyStyle styles qc detailPhotos noQc noStyles copied copyManually chooseOptions option size color skuChoice productId'.split(' ');
const featureMessages = {
  en: [
    'Currency','Exchange rates unavailable. Showing the original price.','Image search','Choose a photo','Image URL','Choose a photo or paste a catalog image URL.','Comparing photos…','Similar products','Could not read the image. Try a JPG, PNG, WebP or a catalog image URL.',
    'Other buying agents','Copy Weidian link','Copy style link','Styles','QC photos','Detail photos','No QC photos supplied.','No style options supplied.','Copied','Select and copy the link.','Choose options','Option','Size','Color','Select each option to copy the link for that variant.','Product ID'],
  de: [
    'Währung','Wechselkurse nicht verfügbar. Der Originalpreis wird angezeigt.','Bildersuche','Foto auswählen','Bild-URL','Wähle ein Foto oder füge die URL eines Katalogbilds ein.','Fotos werden verglichen…','Ähnliche Artikel','Bild nicht lesbar. Versuche ein JPG, PNG, WebP oder die URL eines Katalogbilds.',
    'Weitere Einkaufsagenten','Weidian-Link kopieren','Variantenlink kopieren','Varianten','QC-Fotos','Detailfotos','Keine QC-Fotos vorhanden.','Keine Varianten angegeben.','Kopiert','Link markieren und kopieren.','Optionen wählen','Option','Größe','Farbe','Wähle alle Optionen aus, um den Link für diese Variante zu kopieren.','Artikel-ID'],
  es: [
    'Moneda','Tipos de cambio no disponibles. Se muestra el precio original.','Búsqueda por imagen','Elegir una foto','URL de la imagen','Elige una foto o pega la URL de una imagen del catálogo.','Comparando fotos…','Productos similares','No se pudo leer la imagen. Prueba con un archivo JPG, PNG o WebP o con la URL de una imagen del catálogo.',
    'Otros agentes de compra','Copiar enlace de Weidian','Copiar enlace de la variante','Variantes','Fotos de control de calidad','Fotos de detalle','No hay fotos de control de calidad disponibles.','No se han indicado variantes.','Copiado','Selecciona y copia el enlace.','Elegir opciones','Opción','Talla','Color','Selecciona todas las opciones para copiar el enlace de esa variante.','ID del producto'],
  fr: [
    'Devise','Taux de change indisponibles. Le prix d’origine est affiché.','Recherche par image','Choisir une photo','URL de l’image','Choisissez une photo ou collez l’URL d’une image du catalogue.','Comparaison des photos…','Articles similaires','Image illisible. Essayez un fichier JPG, PNG ou WebP, ou l’URL d’une image du catalogue.',
    'Autres agents d’achat','Copier le lien Weidian','Copier le lien de la variante','Variantes','Photos de contrôle qualité','Photos de détail','Aucune photo de contrôle qualité fournie.','Aucune variante indiquée.','Copié','Sélectionnez et copiez le lien.','Choisir les options','Option','Taille','Couleur','Choisissez chaque option pour copier le lien de cette variante.','Identifiant du produit'],
  it: [
    'Valuta','Tassi di cambio non disponibili. Viene mostrato il prezzo originale.','Ricerca per immagine','Scegli una foto','URL immagine','Scegli una foto o incolla l’URL di un’immagine del catalogo.','Confronto delle foto…','Prodotti simili','Impossibile leggere l’immagine. Prova un file JPG, PNG o WebP oppure l’URL di un’immagine del catalogo.',
    'Altri agenti di acquisto','Copia il link Weidian','Copia il link della variante','Varianti','Foto del controllo qualità','Foto dei dettagli','Nessuna foto del controllo qualità disponibile.','Nessuna variante indicata.','Copiato','Seleziona e copia il link.','Scegli le opzioni','Opzione','Taglia','Colore','Seleziona tutte le opzioni per copiare il link della variante.','ID prodotto'],
  pl: [
    'Waluta','Kursy walut są niedostępne. Podano cenę oryginalną.','Wyszukiwanie obrazem','Wybierz zdjęcie','Adres URL zdjęcia','Wybierz zdjęcie lub wklej adres zdjęcia z katalogu.','Porównywanie zdjęć…','Podobne produkty','Nie udało się odczytać zdjęcia. Użyj pliku JPG, PNG lub WebP albo adresu zdjęcia z katalogu.',
    'Inni pośrednicy zakupowi','Kopiuj link do Weidian','Kopiuj link do wariantu','Warianty','Zdjęcia z kontroli jakości','Zdjęcia szczegółów','Brak zdjęć z kontroli jakości.','Brak dostępnych wariantów.','Skopiowano','Zaznacz i skopiuj link.','Wybierz opcje','Opcja','Rozmiar','Kolor','Wybierz wszystkie opcje, aby skopiować link do wariantu.','ID produktu'],
  pt: [
    'Moeda','Taxas de câmbio indisponíveis. O preço original é exibido.','Busca por imagem','Escolher uma foto','URL da imagem','Escolha uma foto ou cole a URL de uma imagem do catálogo.','Comparando fotos…','Produtos semelhantes','Não foi possível ler a imagem. Tente um arquivo JPG, PNG ou WebP ou a URL de uma imagem do catálogo.',
    'Outros agentes de compra','Copiar link da Weidian','Copiar link da variante','Variantes','Fotos do controle de qualidade','Fotos dos detalhes','Nenhuma foto do controle de qualidade disponível.','Nenhuma variante informada.','Copiado','Selecione e copie o link.','Escolher opções','Opção','Tamanho','Cor','Selecione cada opção para copiar o link desta variante.','ID do produto'],
  'zh-CN': [
    '货币','汇率暂不可用，显示原币价格。','以图搜商品','选择图片','图片网址','选择一张照片，或粘贴商品目录中的图片网址。','正在比对图片…','相似商品','无法读取图片，请尝试 JPG、PNG、WebP 格式，或使用商品目录中的图片网址。',
    '其他代购平台','复制微店链接','复制款式链接','款式','质检照片','商品详情图','暂无质检照片。','暂无款式选项。','已复制','请选中并复制链接。','选择规格','选项','尺码','颜色','选好各项规格后，即可复制该款式的链接。','商品编号']
};
for (const [lang, values] of Object.entries(featureMessages)) {
  if (values.length !== featureFields.length) throw new Error('Missing feature labels for ' + lang);
  featureFields.forEach((field,index) => { copy[lang][field] = values[index]; });
}

// Column order follows languages. Keep marketplace names, model numbers and SKU suffixes intact.
const terms = [
 ['All Products','Alle Artikel','Todos los artículos','Tous les articles','Tutti i prodotti','Wszystkie produkty','Todos os produtos','全部商品'],
 ['Hoodies/Sweaters','Hoodies/Pullover','Sudaderas/Jerséis','Sweats à capuche/Pulls','Felpe con cappuccio/Maglioni','Bluzy z kapturem/Swetry','Moletons/Suéteres','连帽衫/毛衣'],
 ['Pants/Shorts','Hosen/Shorts','Pantalones/Pantalones cortos','Pantalons/Shorts','Pantaloni/Pantaloncini','Spodnie/Szorty','Calças/Shorts','长裤/短裤'],
 ['Other Stuff','Sonstiges','Otros artículos','Autres articles','Altri articoli','Pozostałe produkty','Outros produtos','其他商品'],
 ['Short Sets','Sommersets','Conjuntos cortos','Ensembles courts','Completi corti','Komplety letnie','Conjuntos curtos','短装套装'],
 ['T-Shirts','T-Shirts','Camisetas','T-shirts','Magliette','Koszulki','Camisetas','T恤'],
 ['Sweatshirts','Sweatshirts','Sudaderas','Sweats','Felpe','Bluzy','Moletons','卫衣'],
 ['Hoodies','Kapuzenpullover','Sudaderas con capucha','Sweats à capuche','Felpe con cappuccio','Bluzy z kapturem','Moletons com capuz','连帽衫'],
 ['Sweaters','Pullover','Jerséis','Pulls','Maglioni','Swetry','Suéteres','毛衣'],
 ['Jackets','Jacken','Chaquetas','Vestes','Giacche','Kurtki','Jaquetas','夹克'],
 ['Shoes','Schuhe','Zapatos','Chaussures','Scarpe','Buty','Calçados','鞋子'],
 ['Headwear','Kopfbedeckungen','Gorras y sombreros','Couvre-chefs','Copricapi','Nakrycia głowy','Bonés e chapéus','帽饰'],
 ['Accessories','Accessoires','Accesorios','Accessoires','Accessori','Akcesoria','Acessórios','配饰'],
 ['Electronics','Elektronik','Electrónica','Électronique','Elettronica','Elektronika','Eletrônicos','电子产品'],
 ['Jersey','Trikots','Camisetas deportivas','Maillots','Maglie sportive','Koszulki sportowe','Camisas esportivas','球衣'],
 ['Shorts','Shorts','Pantalones cortos','Shorts','Pantaloncini','Szorty','Shorts','短裤'],
 ['Pants','Hosen','Pantalones','Pantalons','Pantaloni','Spodnie','Calças','长裤'],
 ['Bags','Taschen','Bolsos','Sacs','Borse','Torby','Bolsas','包袋'],
 ['Wallets','Geldbörsen','Carteras','Portefeuilles','Portafogli','Portfele','Carteiras','钱包'],
 ['Sneakers','Sneaker','Zapatillas','Baskets','Sneakers','Sneakersy','Tênis','运动鞋'],
 ['Socks','Socken','Calcetines','Chaussettes','Calze','Skarpety','Meias','袜子'],
 ['Watches','Uhren','Relojes','Montres','Orologi','Zegarki','Relógios','手表'],
 ['Jewelry','Schmuck','Joyas','Bijoux','Gioielli','Biżuteria','Joias','首饰']
];
const codes = Object.keys(languages);
for (const row of terms) {
  for (const code of catalogLanguages) row.push(catalogWords[code].get(row[0].toLowerCase()) || row[0]);
}
function key(text) {
  return String(text).normalize('NFKC').trim().toLowerCase().replace(/[-_]/g,' ').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
}

const titleRows = `
closed-toe roman sandals|Closed-toe Roman sandals|Geschlossene Römersandalen|Sandalias romanas de punta cerrada|Spartiates à bout fermé|Sandali alla romana a punta chiusa|Sandały rzymianki z zakrytymi palcami|Sandálias romanas de bico fechado|包头罗马凉鞋
distressed paint-splatter jeans|Distressed paint-splatter jeans|Jeans in Used-Optik mit Farbspritzern|Vaqueros desgastados con salpicaduras de pintura|Jean usé à éclaboussures de peinture|Jeans effetto vissuto con schizzi di vernice|Przecierane dżinsy z efektem farby|Jeans desgastados com respingos de tinta|做旧泼墨牛仔裤
lace-up breathable high-top sneakers|Breathable lace-up high-top sneakers|Atmungsaktive High-Top-Sneaker mit Schnürung|Zapatillas altas transpirables con cordones|Baskets montantes respirantes à lacets|Sneaker alte traspiranti con lacci|Sznurowane przewiewne sneakersy za kostkę|Tênis de cano alto respiráveis com cadarço|透气系带高帮运动鞋
high-top sneakers|High-top sneakers|High-Top-Sneaker|Zapatillas altas|Baskets montantes|Sneaker alte|Sneakersy za kostkę|Tênis de cano alto|高帮运动鞋
low-top sneakers|Low-top sneakers|Low-Top-Sneaker|Zapatillas bajas|Baskets basses|Sneaker basse|Niskie sneakersy|Tênis de cano baixo|低帮运动鞋
high-top|high-top|hoch geschnitten|de caña alta|montant|a collo alto|za kostkę|de cano alto|高帮
low-top|low-top|niedrig geschnitten|de caña baja|bas|a collo basso|z niską cholewką|de cano baixo|低帮
lace-up|lace-up|mit Schnürung|con cordones|à lacets|con lacci|sznurowane|com cadarço|系带
breathable|breathable|atmungsaktiv|transpirable|respirant|traspirante|przewiewne|respirável|透气
colorful|multicolored|mehrfarbig|multicolor|multicolore|multicolore|wielokolorowe|multicolorido|多彩
lambswool|lambswool|Lammwolle|lana de cordero|laine d’agneau|lana d’agnello|wełna jagnięca|lã de cordeiro|羊羔毛
gradient|gradient|Farbverlauf|degradado|dégradé|sfumato|gradient|degradê|渐变
fabric|fabric|Stoff|tejido|tissu|tessuto|tkanina|tecido|织物
non-slip|non-slip|rutschfest|antideslizante|antidérapant|antiscivolo|antypoślizgowe|antiderrapante|防滑
wear-resistant|wear-resistant|abriebfest|resistente al desgaste|résistant à l’usure|resistente all’usura|odporne na ścieranie|resistente ao desgaste|耐磨
glossy finish|glossy finish|Glanzfinish|acabado brillante|finition brillante|finitura lucida|błyszczące wykończenie|acabamento brilhante|亮面
athletic shoes|Athletic shoes|Sportschuhe|Calzado deportivo|Chaussures de sport|Scarpe sportive|Buty sportowe|Calçados esportivos|运动鞋
embroidered|embroidered|bestickt|bordado|brodé|ricamato|haftowane|bordado|刺绣
platform beach sandals|Platform beach sandals|Plateau-Strandsandalen|Sandalias de playa con plataforma|Sandales de plage à plateforme|Sandali da spiaggia con plateau|Sandały plażowe na platformie|Sandálias de praia com plataforma|厚底沙滩凉鞋
studded|studded|mit Nieten|con tachuelas|clouté|con borchie|z ćwiekami|com tachas|铆钉装饰
warm coat|Warm coat|Warmer Mantel|Abrigo cálido|Manteau chaud|Cappotto caldo|Ciepły płaszcz|Casaco quente|保暖外套
pants/shorts|Pants & shorts|Hosen und Shorts|Pantalones y shorts|Pantalons et shorts|Pantaloni e shorts|Spodnie i szorty|Calças e shorts|裤装与短裤
hoodies/sweaters|Hoodies & sweaters|Hoodies und Pullover|Sudaderas y jerséis|Sweats à capuche et pulls|Felpe e maglioni|Bluzy z kapturem i swetry|Moletons e suéteres|连帽衫与毛衣
short sets,short set|Short set|Sommer-Set|Conjunto corto|Ensemble court|Completo corto|Komplet z szortami|Conjunto com shorts|短装套装
other stuff|Other items|Sonstiges|Otros artículos|Autres articles|Altri articoli|Pozostałe produkty|Outros produtos|其他商品
headwear|Headwear|Kopfbedeckung|Gorro o sombrero|Couvre-chef|Copricapo|Nakrycia głowy|Bonés e chapéus|帽饰
accessories|Accessories|Accessoires|Accesorios|Accessoires|Accessori|Akcesoria|Acessórios|配饰
electronics|Electronics|Elektronik|Electrónica|Électronique|Elettronica|Elektronika|Eletrônicos|电子产品
quilted jacket|Quilted jacket|Steppjacke|Chaqueta acolchada|Veste matelassée|Giacca trapuntata|Kurtka pikowana|Jaqueta matelassê|绗缝夹克
puffer jacket,down jacket,down jackets,down coat|Down jacket|Daunenjacke|Plumífero|Doudoune|Piumino|Kurtka puchowa|Jaqueta de plumas|羽绒服
windbreaker,windbreakers|Windbreaker|Windjacke|Cortavientos|Coupe-vent|Giacca a vento|Wiatrówka|Corta-vento|防风夹克
knitted hat,beanie,beanies|Beanie|Strickmütze|Gorro de punto|Bonnet|Berretto in maglia|Czapka dzianinowa|Gorro de tricô|针织帽
bucket hat|Bucket hat|Fischerhut|Sombrero de pescador|Bob|Cappello da pescatore|Kapelusz rybacki|Chapéu bucket|渔夫帽
baseball cap|Baseball cap|Baseballkappe|Gorra de béisbol|Casquette de baseball|Cappellino da baseball|Czapka z daszkiem|Boné de beisebol|棒球帽
long sleeved shirt,long-sleeved shirt,long sleeve shirt|Long-sleeved shirt|Langarmhemd|Camisa de manga larga|Chemise à manches longues|Camicia a maniche lunghe|Koszula z długim rękawem|Camisa de manga longa|长袖衬衫
short sleeved shirt,short sleeve shirt|Short-sleeved shirt|Kurzarmhemd|Camisa de manga corta|Chemise à manches courtes|Camicia a maniche corte|Koszula z krótkim rękawem|Camisa de manga curta|短袖衬衫
longsleeves,longsleeve,long-sleeve t-shirt,long sleeve t-shirt,long-sleeved t-shirt|Long-sleeved T-shirt|Langarmshirt|Camiseta de manga larga|T-shirt à manches longues|Maglietta a maniche lunghe|Koszulka z długim rękawem|Camiseta de manga longa|长袖T恤
hoodies,hoodie,hooded sweatshirt,hoodi|Hoodie|Kapuzenpullover|Sudadera con capucha|Sweat à capuche|Felpa con cappuccio|Bluza z kapturem|Moletom com capuz|连帽衫
sweatshirts,sweatshirt,sweatsirt,sudadera,sudaderas|Sweatshirt|Sweatshirt|Sudadera|Sweat|Felpa|Bluza|Moletom|卫衣
sweaters,sweater,pullover,jumper|Sweater|Pullover|Jersey|Pull|Maglione|Sweter|Suéter|毛衣
t-shirts,t-shirt,t shirts,t shirt,tshirts,tshirt,t-sirt,t-shir,tees,tee,camiseta,camisetas|T-shirt|T-Shirt|Camiseta|T-shirt|Maglietta|Koszulka|Camiseta|T恤
denim jacket|Denim jacket|Jeansjacke|Chaqueta vaquera|Veste en jean|Giacca di jeans|Kurtka dżinsowa|Jaqueta jeans|牛仔夹克
jackets,jacket,cazadora,cazadoras,chaqueta|Jacket|Jacke|Chaqueta|Veste|Giacca|Kurtka|Jaqueta|夹克
cardigans,cardigan|Cardigan|Strickjacke|Cárdigan|Gilet en maille|Cardigan|Kardigan|Cardigã|针织开衫
coats,coat|Coat|Mantel|Abrigo|Manteau|Cappotto|Płaszcz|Casaco|大衣
vests,vest,chaleco|Vest|Weste|Chaleco|Gilet|Gilet|Kamizelka|Colete|背心
shirts,shirt,camisa|Shirt|Hemd|Camisa|Chemise|Camicia|Koszula|Camisa|衬衫
polo shirt,polo shirts,polo|Polo shirt|Poloshirt|Polo|Polo|Polo|Koszulka polo|Camisa polo|Polo衫
football jerseys,football jersey,soccer jersey|Football jersey|Fußballtrikot|Camiseta de fútbol|Maillot de football|Maglia da calcio|Koszulka piłkarska|Camisa de futebol|足球球衣
jerseys,jersey|Jersey|Trikot|Camiseta deportiva|Maillot|Maglia sportiva|Koszulka sportowa|Camisa esportiva|球衣
trousers,pants,pantalones|Pants|Hose|Pantalón|Pantalon|Pantaloni|Spodnie|Calças|长裤
sweatpants,joggers|Sweatpants|Jogginghose|Pantalón de chándal|Pantalon de jogging|Pantaloni da tuta|Spodnie dresowe|Calça de moletom|运动裤
cargo pants,cargo trousers|Cargo pants|Cargohose|Pantalón cargo|Pantalon cargo|Pantaloni cargo|Bojówki|Calça cargo|工装裤
shorts|Shorts|Shorts|Pantalón corto|Short|Shorts|Szorty|Shorts|短裤
jeans,jean|Jeans|Jeans|Vaqueros|Jean|Jeans|Dżinsy|Jeans|牛仔裤
tracksuits,tracksuit|Tracksuit|Trainingsanzug|Chándal|Survêtement|Tuta sportiva|Dres|Agasalho|运动套装
suits,suit,sets,set|Set|Set|Conjunto|Ensemble|Completo|Komplet|Conjunto|套装
underwear|Underwear|Unterwäsche|Ropa interior|Sous-vêtements|Intimo|Bielizna|Roupa íntima|内衣
briefs,boxers,boxer|Underpants|Unterhose|Calzoncillos|Slip|Mutande|Majtki|Cueca|内裤
tights,leggings|Leggings|Leggings|Mallas|Legging|Leggings|Legginsy|Legging|紧身裤
bikini,bikinis|Bikini|Bikini|Bikini|Bikini|Bikini|Bikini|Biquíni|比基尼
dress,dresses|Dress|Kleid|Vestido|Robe|Abito|Sukienka|Vestido|连衣裙
shoes,shoe,zapatos|Shoes|Schuhe|Zapatos|Chaussures|Scarpe|Buty|Calçados|鞋款
sneakers,sneaker,trainers,zapatillas|Sneakers|Sneaker|Zapatillas|Baskets|Sneaker|Sneakersy|Tênis|运动鞋
slides,slide,slippers,slipper|Slippers|Pantoletten|Chanclas|Mules|Ciabatte|Klapki|Chinelos|拖鞋
sandals,sandal|Sandals|Sandalen|Sandalias|Sandales|Sandali|Sandały|Sandálias|凉鞋
boots,boot|Boots|Stiefel|Botas|Bottes|Stivali|Buty z cholewką|Botas|靴子
loafers,loafer|Loafers|Slipper|Mocasines|Mocassins|Mocassini|Mokasyny|Mocassins|乐福鞋
socks,sock|Socks|Socken|Calcetines|Chaussettes|Calze|Skarpety|Meias|袜子
phone case,phone cases,mobile phone case|Phone case|Handyhülle|Funda de móvil|Coque de téléphone|Custodia per telefono|Etui na telefon|Capa de celular|手机壳
shoulder bag,crossbody bag,messenger bag|Shoulder bag|Umhängetasche|Bandolera|Sac à bandoulière|Borsa a tracolla|Torba na ramię|Bolsa tiracolo|斜挎包
tote bag,shopping bag|Tote bag|Tragetasche|Bolso tote|Cabas|Borsa shopper|Torba na zakupy|Bolsa de compras|托特包
bags,bag,bolso,bolsos|Bag|Tasche|Bolso|Sac|Borsa|Torba|Bolsa|包
handbags,handbag,purse|Handbag|Handtasche|Bolso de mano|Sac à main|Borsa a mano|Torebka|Bolsa de mão|手提包
backpack,backpacks|Backpack|Rucksack|Mochila|Sac à dos|Zaino|Plecak|Mochila|双肩包
wallets,wallet,walle,cartera|Wallet|Geldbörse|Cartera|Portefeuille|Portafoglio|Portfel|Carteira|钱包
card holder,cardholder|Card holder|Kartenetui|Tarjetero|Porte-cartes|Portacarte|Etui na karty|Porta-cartões|卡包
belts,belt,cinturón|Belt|Gürtel|Cinturón|Ceinture|Cintura|Pasek|Cinto|腰带
bracelets,bracelet,bangle,brazalete|Bracelet|Armband|Pulsera|Bracelet|Bracciale|Bransoletka|Pulseira|手链
necklaces,necklace|Necklace|Halskette|Collar|Collier|Collana|Naszyjnik|Colar|项链
earrings,earring|Earrings|Ohrringe|Pendientes|Boucles d’oreilles|Orecchini|Kolczyki|Brincos|耳环
rings,ring|Ring|Ring|Anillo|Bague|Anello|Pierścionek|Anel|戒指
watches,watch,reloj|Watch|Armbanduhr|Reloj|Montre|Orologio|Zegarek|Relógio|腕表
scarves,scarf|Scarf|Schal|Bufanda|Écharpe|Sciarpa|Szalik|Cachecol|围巾
hats,hat|Hat|Hut|Sombrero|Chapeau|Cappello|Kapelusz|Chapéu|帽子
caps,cap,gorra|Cap|Kappe|Gorra|Casquette|Cappellino|Czapka z daszkiem|Boné|棒球帽
sunglasses,sunglass|Sunglasses|Sonnenbrille|Gafas de sol|Lunettes de soleil|Occhiali da sole|Okulary przeciwsłoneczne|Óculos de sol|太阳镜
glasses,eyeglasses|Glasses|Brille|Gafas|Lunettes|Occhiali|Okulary|Óculos|眼镜
jewelry,jewellery|Jewelry|Schmuck|Joyas|Bijoux|Gioielli|Biżuteria|Joias|珠宝
perfumes,perfume,fragrance|Perfume|Parfüm|Perfume|Parfum|Profumo|Perfumy|Perfume|香水
gloves,glove|Gloves|Handschuhe|Guantes|Gants|Guanti|Rękawiczki|Luvas|手套
keychain,keyring|Key ring|Schlüsselanhänger|Llavero|Porte-clés|Portachiavi|Brelok|Chaveiro|钥匙扣
earbuds,earphones,headphones|Headphones|Kopfhörer|Auriculares|Écouteurs|Cuffie|Słuchawki|Fones de ouvido|耳机
hairdryer,hair dryer|Hair dryer|Haartrockner|Secador|Sèche-cheveux|Asciugacapelli|Suszarka do włosów|Secador de cabelo|吹风机
speakers,speaker|Speaker|Lautsprecher|Altavoz|Enceinte|Altoparlante|Głośnik|Alto-falante|扬声器
umbrella|Umbrella|Regenschirm|Paraguas|Parapluie|Ombrello|Parasol|Guarda-chuva|雨伞
plush|Plush toy|Plüschtier|Peluche|Peluche|Peluche|Pluszak|Pelúcia|毛绒玩具
mechanical watch|Mechanical watch|Mechanische Uhr|Reloj mecánico|Montre mécanique|Orologio meccanico|Zegarek mechaniczny|Relógio mecânico|机械表
styles,style,estilos|styles|Varianten|variantes|variantes|varianti|warianty|variantes|款式
colors,colours,color,colour,colores|colors|Farben|colores|coloris|colori|kolory|cores|配色
high quality,top quality,best quality|high quality|hochwertig|alta calidad|haute qualité|alta qualità|wysoka jakość|alta qualidade|高品质
high version|high version|höhere Ausführung|versión superior|version supérieure|versione superiore|wersja premium|versão premium|高配版
collection|collection|Kollektion|colección|collection|collezione|kolekcja|coleção|系列
series|series|Serie|serie|série|serie|seria|série|系列
version|version|Ausführung|versión|version|versione|wersja|versão|版本
women’s,women's,womens,women,woman,ladies|women’s|Damen|mujer|femme|donna|damskie|feminino|女款
men’s,men's,mens,men,man|men’s|Herren|hombre|homme|uomo|męskie|masculino|男款
children,kids|kids|Kinder|infantil|enfant|bambini|dziecięce|infantil|儿童
zip up,zip-up|zip-up|mit Reißverschluss|con cremallera|zippé|con zip|z zamkiem|com zíper|拉链款
long-sleeved,long sleeved,long sleeve,long sleeves|long sleeves|Langarm|manga larga|manches longues|maniche lunghe|z długim rękawem|mangas longas|长袖
short-sleeved,short sleeved,short sleeve,short sleeves|short sleeves|Kurzarm|manga corta|manches courtes|maniche corte|z krótkim rękawem|mangas curtas|短袖
limited edition|limited edition|Sonderedition|edición limitada|édition limitée|edizione limitata|edycja limitowana|edição limitada|限量版
cotton|cotton|Baumwolle|algodón|coton|cotone|bawełna|algodão|棉
leather|leather|Leder|piel|cuir|pelle|skóra|couro|皮革
canvas|canvas|Canvas|lona|toile|tela|płótno|lona|帆布
denim|denim|Denim|tejido vaquero|denim|denim|denim|jeans|牛仔布
knitted,knit|knit|Strick|punto|maille|maglia|dzianinowy|de tricô|针织
embroidered|embroidered|bestickt|bordado|brodé|ricamato|haftowany|bordado|刺绣
graphic print,printed|printed|bedruckt|estampado|imprimé|stampato|nadruk graficzny|estampa gráfica|印花
quilted|quilted|gesteppt|acolchado|matelassé|trapuntato|pikowany|matelassê|绗缝
distressed|distressed|Used-Look|efecto desgastado|effet usé|effetto usurato|postarzany|desgastado|做旧
slim fit|slim fit|schmale Passform|corte ajustado|coupe ajustée|vestibilità aderente|dopasowany krój|corte ajustado|修身
wide leg|wide leg|weites Bein|pernera ancha|jambes larges|gamba larga|szeroka nogawka|perna larga|阔腿
wireless|wireless|kabellos|inalámbrico|sans fil|senza fili|bezprzewodowy|sem fio|无线
black|black|Schwarz|negro|noir|nero|czarny|preto|黑色
white|white|Weiß|blanco|blanc|bianco|biały|branco|白色
blue|blue|Blau|azul|bleu|blu|niebieski|azul|蓝色
green|green|Grün|verde|vert|verde|zielony|verde|绿色
red|red|Rot|rojo|rouge|rosso|czerwony|vermelho|红色
pink|pink|Rosa|rosa|rose|rosa|różowy|rosa|粉色
grey,gray|grey|Grau|gris|gris|grigio|szary|cinza|灰色
brown|brown|Braun|marrón|marron|marrone|brązowy|marrom|棕色
gold|gold|Gold|dorado|or|oro|złoty|dourado|金色
silver|silver|Silber|plateado|argent|argento|srebrny|prateado|银色
iphone case|iPhone case|iPhone-Hülle|Funda para iPhone|Coque pour iPhone|Custodia per iPhone|Etui na iPhone|Capa de iPhone|iPhone 手机壳
flip-flops,flip flops|Flip-flops|Zehentrenner|Chanclas|Tongs|Infradito|Japonki|Chinelos de dedo|人字拖
clogs|Clogs|Clogs|Zuecos|Sabots|Zoccoli|Chodaki|Tamancos|包头拖鞋
mules|Mules|Pantoletten|Mules|Mules|Sabot|Klapki mule|Mules|穆勒鞋
high heel,high heels|High heels|Pumps|Zapatos de tacón|Talons hauts|Tacchi alti|Buty na obcasie|Sapatos de salto alto|高跟鞋
ski goggles|Ski goggles|Skibrille|Gafas de esquí|Masque de ski|Maschera da sci|Gogle narciarskie|Óculos de esqui|滑雪镜
waist pack,belt bag|Waist pack|Gürteltasche|Riñonera|Sac banane|Marsupio|Nerka|Pochete|腰包
minibag,mini bag|Mini bag|Minitasche|Minibolso|Mini-sac|Mini borsa|Mała torebka|Minibolsa|迷你包
card case|Card case|Kartenetui|Tarjetero|Porte-cartes|Portacarte|Etui na karty|Porta-cartões|卡包
slacks|Slacks|Stoffhose|Pantalón de vestir|Pantalon habillé|Pantaloni eleganti|Spodnie wizytowe|Calças sociais|休闲西裤
zip jacket|Zip jacket|Reißverschlussjacke|Chaqueta con cremallera|Veste zippée|Giacca con zip|Kurtka na zamek|Jaqueta com zíper|拉链夹克
goggles|Goggles|Schutzbrille|Gafas protectoras|Lunettes de protection|Occhiali protettivi|Gogle|Óculos de proteção|护目镜
mask|Mask|Maske|Máscara|Masque|Maschera|Maska|Máscara|面罩
camping mug|Camping mug|Campingbecher|Taza de camping|Tasse de camping|Tazza da campeggio|Kubek turystyczny|Caneca de camping|露营杯
stainless steel|stainless steel|Edelstahl|acero inoxidable|acier inoxydable|acciaio inossidabile|stal nierdzewna|aço inoxidável|不锈钢
drawstring|drawstring|Kordelzug|cordón ajustable|cordon de serrage|coulisse|sznurek|cordão|抽绳
crew neck,crewneck|crew neck|Rundhals|cuello redondo|col rond|girocollo|okrągły dekolt|gola redonda|圆领
crew neck top,yoga top,top|Top|Oberteil|Top|Haut|Top|Top|Blusa|上衣
tanks,tank top|Tank top|Tanktop|Camiseta de tirantes|Débardeur|Canotta|Top bez rękawów|Regata|吊带背心
new arrival,new arrivals|new arrival|Neuheit|novedad|nouveauté|novità|nowość|novidade|新款
new|new|neu|nuevo|nouveau|nuovo|nowy|novo|新款
classic|classic|klassisch|clásico|classique|classico|klasyczny|clássico|经典款
loose-fitting,loose fitting,loose|loose fit|weite Passform|corte holgado|coupe ample|vestibilità ampia|luźny krój|modelagem ampla|宽松版型
casual|casual|lässig|informal|décontracté|casual|codzienny|casual|休闲
comfortable|comfortable|bequem|cómodo|confortable|comodo|wygodny|confortável|舒适款
design|design|Design|diseño|design|design|wzór|design|设计
new design|new design|neues Design|nuevo diseño|nouveau design|nuovo design|nowy wzór|novo design|新设计
patchwork|patchwork|Patchwork|patchwork|patchwork|patchwork|patchwork|patchwork|拼接
striped|striped|gestreift|a rayas|rayé|a righe|w paski|listrado|条纹
crew|crew|Crew|crew|crew|crew|o okrągłym dekolcie|de gola redonda|圆领
lightweight|lightweight|leicht|ligero|léger|leggero|lekki|leve|轻量
reversible|reversible|wendbar|reversible|réversible|reversibile|dwustronny|reversível|双面
winter|winter|Winter|invierno|hiver|inverno|zimowy|de inverno|冬季
sports|sports|Sport|deporte|sport|sport|sportowy|esportivo|运动
vintage|vintage|Vintage|vintage|vintage|vintage|vintage|vintage|复古
fleece|fleece|Fleece|forro polar|polaire|pile|polar|fleece|摇粒绒
printed,print|print|Druck|estampado|imprimé|stampa|nadruk|estampa|印花
pendant|pendant|Anhänger|colgante|pendentif|ciondolo|zawieszka|pingente|吊坠
jewelled,rhinestone|rhinestone|Strass|pedrería|strass|strass|cyrkonie|strass|水钻
half-zip|half zip|halber Reißverschluss|media cremallera|demi-zip|mezza zip|krótki zamek|meio zíper|半拉链
full zip|full zip|durchgehender Reißverschluss|cremallera completa|zip intégral|zip intera|pełny zamek|zíper inteiro|全拉链
best quality,bese quality|high quality|hochwertig|alta calidad|haute qualité|alta qualità|wysoka jakość|alta qualidade|高品质
styles available|styles available|Varianten verfügbar|variantes disponibles|variantes disponibles|varianti disponibili|dostępne warianty|variantes disponíveis|可选款式
best|best|beste|mejor|meilleur|migliore|najlepszy|melhor|优选
stylish|stylish|modisch|de moda|élégant|alla moda|stylowy|elegante|时尚款
and|and|und|y|et|e|i|e|和
with|with|mit|con|avec|con|z|com|带
wind breaker|Windbreaker|Windjacke|Cortavientos|Coupe-vent|Giacca a vento|Wiatrówka|Corta-vento|防风夹克
hair straighteners,hair straightener,straightener|Hair straightener|Haarglätter|Plancha de pelo|Lisseur|Piastra per capelli|Prostownica|Prancha de cabelo|直发器
ski googles|Ski goggles|Skibrille|Gafas de esquí|Masque de ski|Maschera da sci|Gogle narciarskie|Óculos de esqui|滑雪镜
trainers,trainer,snrakersa|Trainers|Sneaker|Zapatillas|Baskets|Sneakers|Sneakersy|Tênis|运动鞋
headset|Headset|Headset|Auriculares|Casque audio|Cuffie|Zestaw słuchawkowy|Headset|耳机
mobile phone,cell phone|Mobile phone|Mobiltelefon|Teléfono móvil|Téléphone portable|Cellulare|Telefon komórkowy|Celular|手机
phone holder|Phone holder|Handyhalterung|Soporte para móvil|Support de téléphone|Supporto per telefono|Uchwyt na telefon|Suporte para celular|手机支架
car mounted|Car-mounted|fürs Auto|para coche|pour voiture|per auto|samochodowy|para carro|车载
puffers,puffer|Puffer jacket|Steppjacke|Chaqueta acolchada|Doudoune|Piumino|Kurtka puchowa|Jaqueta acolchoada|棉服
sunglasses,sunglass|Sunglasses|Sonnenbrille|Gafas de sol|Lunettes de soleil|Occhiali da sole|Okulary przeciwsłoneczne|Óculos de sol|太阳镜
pulsera|Bracelet|Armband|Pulsera|Bracelet|Bracciale|Bransoletka|Pulseira|手链
vestido|Dress|Kleid|Vestido|Robe|Abito|Sukienka|Vestido|连衣裙
bolsa|Bag|Tasche|Bolso|Sac|Borsa|Torba|Bolsa|包袋
pantalón corto,antalón corto|Shorts|Shorts|Pantalón corto|Short|Pantaloncini|Szorty|Shorts|短裤
gift box|Gift box|Geschenkbox|Caja de regalo|Coffret cadeau|Confezione regalo|Pudełko prezentowe|Caixa de presente|礼盒
duffle bag,duffel bag|Travel bag|Reisetasche|Bolsa de viaje|Sac de voyage|Borsone|Torba podróżna|Bolsa de viagem|旅行包
waist bag|Waist bag|Gürteltasche|Riñonera|Sac banane|Marsupio|Nerka|Pochete|腰包
hand luggage|Hand luggage|Handgepäck|Equipaje de mano|Bagage à main|Bagaglio a mano|Bagaż podręczny|Bagagem de mão|随身行李
duffle,duffel|Travel bag|Reisetasche|Bolsa de viaje|Sac de voyage|Borsone|Torba podróżna|Bolsa de viagem|旅行包
flip-flop,flip flop|Flip-flop|Zehentrenner|Chancla|Tong|Infradito|Japonka|Chinelo de dedo|人字拖
dress shirt|Dress shirt|Oberhemd|Camisa de vestir|Chemise habillée|Camicia elegante|Koszula wizytowa|Camisa social|正装衬衫
training shoes,running shoes|Running shoes|Laufschuhe|Zapatillas de running|Chaussures de course|Scarpe da corsa|Buty do biegania|Tênis de corrida|跑鞋
hooded jacket|Hooded jacket|Kapuzenjacke|Chaqueta con capucha|Veste à capuche|Giacca con cappuccio|Kurtka z kapturem|Jaqueta com capuz|连帽夹克
denim shorts|Denim shorts|Jeansshorts|Pantalones cortos vaqueros|Short en jean|Pantaloncini di jeans|Szorty dżinsowe|Shorts jeans|牛仔短裤
boxer briefs|Boxer briefs|Boxershorts|Bóxers|Boxers|Boxer|Bokserki|Cueca boxer|平角内裤
button down shirt|Button-down shirt|Button-down-Hemd|Camisa con cuello abotonado|Chemise à col boutonné|Camicia con colletto button-down|Koszula z kołnierzykiem na guziki|Camisa com colarinho abotoado|纽扣领衬衫
jacket for men|Men’s jacket|Herrenjacke|Chaqueta de hombre|Veste pour homme|Giacca da uomo|Kurtka męska|Jaqueta masculina|男士夹克
sneaker shoes,shoes sneakers|Sneakers|Sneaker|Zapatillas|Baskets|Sneakers|Sneakersy|Tênis|运动鞋
protective case|Protective case|Schutzhülle|Funda protectora|Coque de protection|Custodia protettiva|Etui ochronne|Capa protetora|保护壳
hair clip|Hair clip|Haarspange|Pinza de pelo|Barrette|Fermaglio per capelli|Spinka do włosów|Presilha de cabelo|发夹
bag decoration|Bag charm|Taschenanhänger|Colgante para bolso|Bijou de sac|Charm per borsa|Zawieszka do torby|Pingente de bolsa|包饰
reflective|reflective|reflektierend|reflectante|réfléchissant|riflettente|odblaskowy|refletivo|反光
unisex|unisex|Unisex|unisex|unisexe|unisex|unisex|unissex|男女通用
waterproof|waterproof|wasserdicht|impermeable|imperméable|impermeabile|wodoodporny|impermeável|防水
hooded|hooded|mit Kapuze|con capucha|à capuche|con cappuccio|z kapturem|com capuz|连帽
clothing,clothes|Clothing|Kleidung|Ropa|Vêtements|Abbigliamento|Odzież|Roupas|服装
shoulder|shoulder|Schulter|hombro|épaule|spalla|ramię|ombro|肩
long socks|Long socks|Lange Socken|Calcetines largos|Chaussettes hautes|Calze lunghe|Długie skarpety|Meias longas|长袜
clog|Clog|Clog|Zueco|Sabot|Zoccolo|Chodak|Tamanco|木屐
cherry|cherry|Kirsche|cereza|cerise|ciliegia|wiśnia|cereja|樱桃
cotton clothes|Cotton clothing|Baumwollkleidung|Ropa de algodón|Vêtements en coton|Abbigliamento in cotone|Odzież bawełniana|Roupa de algodão|棉质服装
running|running|Laufen|running|course|corsa|bieganie|corrida|跑步
style,styles available|Style|Variante|Variante|Variante|Variante|Wariant|Variante|款式
`.trim().split('\n').map(row => row.split('|'));
const protectedNames = ['New Era','New York','New Orleans','New Jersey','New England','Chrome Hearts','Fear of God','Stone Island','New Balance','Stone Roses','Golden State','White Mountaineering','Black Sabbath','Black Scale','Black Diamond','Red Bull','Red Sox','Pink Panther','Blue Jays','Green Bay','Golden Goose','The North Face','Stone Island','Fear of God','Off White','Off-White','White Mountaineering','Canada Goose','New Balance','Palm Angels','Chrome Hearts','Golden Goose','Red Wing','Blue Moon','Blue Version','Nike Air Force','Air Jordan','Air Max','Apple Watch','Apple Watch Series','Polo Ralph Lauren','Polo Bear','Pink Floyd','Black Cat','Black Phantom','Black Opium','Black Orchid','White Fox','Broken Planet','Silver Bullet','Blue Tint','Pure White','Air Force','Purple Brand','Green Goblin','Red Thunder','Blue Chill','Brown Thomas','Stone Cold','Gold Label','Silver Shadow','Gold Collection','Black Label'];

const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function wordPattern(words) {
  return new RegExp('(?<![\\p{L}])(?:' + [...words].sort((a,b) => b.length-a.length).map(escapeRegExp).join('|') + ')(?![\\p{L}])','giu');
}
const brandNames = new Set(protectedNames.map(v => v.toLowerCase()));
const preferredSearchTerm = {
  'puffer jacket':'down jacket', suits:'set', sneakers:'sneaker', trousers:'pants', slides:'slipper',
  'short sleeved shirt':'short sleeve shirt', 'long sleeved shirt':'long sleeve shirt', sweatpants:'jogger'
};
const titleLexicon = new Map();
const reverseLexicon = codes.map(() => new Map());
for (const [sources, ...labels] of titleRows) {
  const aliases = sources.split(',');
  const queryTerm = preferredSearchTerm[aliases[0]] || aliases.find(term => aliases[0] === term+'s') || aliases[0];
  for (const term of aliases) titleLexicon.set(term, labels);
  labels.forEach((label,index) => {
    if (!reverseLexicon[index].has(label.toLowerCase())) reverseLexicon[index].set(label.toLowerCase(),queryTerm);
  });
}
const spanishSearchAliases = new Set(['brazalete','bolsa','cartera','pulsera','vestido','pantalón corto','antalón corto']);
const catalogPatterns = {};
for (const code of catalogLanguages) {
  const lexicon = catalogWords[code];
  // Align variants such as plural spellings and seller typos with the same
  // searchable noun, while retaining compound phrases supplied by the source.
  for (const [sources] of titleRows) {
    const aliases = sources.split(',');
    const known = aliases.find(alias=>lexicon.has(alias));
    if (known) for (const alias of aliases) if(!lexicon.has(alias)) lexicon.set(alias,lexicon.get(known));
  }
  const reverse = reverseLexicon[codes.indexOf(code)];
  for (const [source,label] of lexicon) if(!reverse.has(label.toLowerCase())) reverse.set(label.toLowerCase(),source);
  for (const [sources] of titleRows) {
    const aliases=sources.split(',');
    const queryTerm=preferredSearchTerm[aliases[0]] || aliases.find(term=>aliases[0]===term+'s') || aliases[0];
    // Pick the spelling available in the feed over translated or misspelled aliases.
    const label=lexicon.get(queryTerm);
    if(label && !spanishSearchAliases.has(queryTerm)) reverse.set(label.toLowerCase(),queryTerm);
  }
  for(const source of ['down jacket','hoodie','jacket','sweater','sweatshirt','sunglasses','card holder','standard gift box','running shoes','shoulder bag','high quality','bag','t-shirt','style','styles','color','size']){
    const label=lexicon.get(source);
    if(label) reverse.set(label.toLowerCase(),source);
  }
  catalogPatterns[code]=wordPattern([...lexicon.keys(),...brandNames]);
}
for (const row of terms) {
  row.forEach((term,index) => {
    if(!reverseLexicon[index].has(term.toLowerCase())) reverseLexicon[index].set(term.toLowerCase(),row[0]);
  });
}
const titlePattern = wordPattern([...titleLexicon.keys(),...brandNames]);
const searchPatterns = reverseLexicon.map(dict => wordPattern([...dict.keys(),...brandNames]));
const skuRows = [
  ['标准礼盒|標準禮盒','Standard gift box','Standard-Geschenkbox','Caja de regalo estándar','Coffret cadeau standard','Confezione regalo standard','Standardowe pudełko prezentowe','Caixa de presente padrão','标准礼盒'],
  ['原装礼盒（品质保证，不退不换）','Original gift box (quality guaranteed, no returns or exchanges)','Original-Geschenkbox (Qualitätsgarantie, keine Rückgabe oder Umtausch)','Caja de regalo original (calidad garantizada, sin devoluciones ni cambios)','Coffret cadeau d’origine (qualité garantie, sans retour ni échange)','Confezione regalo originale (qualità garantita, senza resi o cambi)','Oryginalne pudełko prezentowe (gwarancja jakości, bez zwrotów i wymiany)','Caixa de presente original (qualidade garantida, sem devoluções ou trocas)','原装礼盒（品质保证，不退不换）'],
  ['无礼盒|無禮盒','Without a gift box','Ohne Geschenkbox','Sin caja de regalo','Sans coffret cadeau','Senza confezione regalo','Bez pudełka prezentowego','Sem caixa de presente','无礼盒'],
  ['标准尺码|標準尺碼','Standard sizing','Standardgröße','Tallaje estándar','Taille standard','Taglia standard','Standardowa rozmiarówka','Tamanho padrão','标准尺码'],
  ['配色|颜色组合|顏色組合','Color scheme','Farbkombination','Combinación de colores','Coloris','Combinazione di colori','Kolorystyka','Combinação de cores','配色'],
  ['颜色|色号|顏色','Color','Farbe','Color','Couleur','Colore','Kolor','Cor','颜色'],
  ['尺寸|尺码|尺碼|碼數','Size','Größe','Talla','Taille','Taglia','Rozmiar','Tamanho','尺码'],
  ['款式|款型|型号|型號','Style','Variante','Variante','Variante','Variante','Wariant','Variante','款式'],
  ['均码|均碼|通码|通碼','One size','Einheitsgröße','Talla única','Taille unique','Taglia unica','Rozmiar uniwersalny','Tamanho único','均码'],
  ['男款|男士|男式','Men’s','Herren','Hombre','Homme','Uomo','Męski','Masculino','男款'],
  ['女款|女士|女式','Women’s','Damen','Mujer','Femme','Donna','Damski','Feminino','女款'],
  ['浅灰色|淺灰色|浅灰|淺灰','Light gray','Hellgrau','Gris claro','Gris clair','Grigio chiaro','Jasnoszary','Cinza-claro','浅灰色'],
  ['深灰色|深灰','Dark gray','Dunkelgrau','Gris oscuro','Gris foncé','Grigio scuro','Ciemnoszary','Cinza-escuro','深灰色'],
  ['藏青色|藏青|海军蓝|海軍藍','Navy','Marineblau','Azul marino','Bleu marine','Blu navy','Granatowy','Azul-marinho','藏青色'],
  ['米色|米白色|米白','Beige','Beige','Beis','Beige','Beige','Beżowy','Bege','米色'],
  ['卡其色|卡其','Khaki','Khaki','Caqui','Kaki','Cachi','Khaki','Cáqui','卡其色'],
  ['紫色|紫','Purple','Violett','Morado','Violet','Viola','Fioletowy','Roxo','紫色'],
  ['黄色|黃色|黄|黃','Yellow','Gelb','Amarillo','Jaune','Giallo','Żółty','Amarelo','黄色'],
  ['橙色|橘色','Orange','Orange','Naranja','Orange','Arancione','Pomarańczowy','Laranja','橙色'],
  ['黑色|黑','Black','Schwarz','Negro','Noir','Nero','Czarny','Preto','黑色'],
  ['白色|白','White','Weiß','Blanco','Blanc','Bianco','Biały','Branco','白色'],
  ['藍色|蓝色|蓝|藍','Blue','Blau','Azul','Bleu','Blu','Niebieski','Azul','蓝色'],
  ['红色|紅色|红|紅','Red','Rot','Rojo','Rouge','Rosso','Czerwony','Vermelho','红色'],
  ['绿色|綠色|绿|綠','Green','Grün','Verde','Vert','Verde','Zielony','Verde','绿色'],
  ['灰色|灰','Gray','Grau','Gris','Gris','Grigio','Szary','Cinza','灰色'],
  ['棕色|咖啡色|棕','Brown','Braun','Marrón','Marron','Marrone','Brązowy','Marrom','棕色'],
  ['粉红色|粉紅色|粉色|粉','Pink','Rosa','Rosa','Rose','Rosa','Różowy','Rosa','粉色'],
  ['银色|銀色','Silver','Silber','Plateado','Argenté','Argento','Srebrny','Prateado','银色'],
  ['金色','Gold','Gold','Dorado','Doré','Oro','Złoty','Dourado','金色'],
  ['套装|套裝','Set','Set','Conjunto','Ensemble','Completo','Komplet','Conjunto','套装']
];
const skuTerms = new Map();
const skuEnglish = new Map();
for(const [chinese,...labels] of skuRows) {
  for(const code of catalogLanguages) labels.push(catalogWords[code].get(labels[0].toLowerCase()) || labels[0]);
  for(const word of chinese.split('|')) skuTerms.set(word,labels);
  skuEnglish.set(labels[0].toLowerCase(),labels);
}
const skuChinesePattern = new RegExp([...skuTerms.keys()].sort((a,b)=>b.length-a.length).join('|'),'gu');
const skuEnglishPattern = wordPattern(skuEnglish.keys());
const spanishLabel = /^(?:sudaderas?|camisetas?|cazadoras?|chaqueta|camisa|pantalones|zapatos|zapatillas|bolsos?|cartera|cinturón|brazalete|reloj|gorra|chaleco|estilos|colores)$/;
function localName(name,lang='en') {
  const value=String(name??'').trim();
  const index=Math.max(0,codes.indexOf(lang));
  const exact=/^(.*?)([\s#_-]*\d[\d./_-]*)?$/.exec(value);
  if (exact) {
    const category=terms.find(words=>key(words[0])===key(exact[1]));
    if(category) return category[index]+(exact[2]||'');
  }
  let translated = value.replace(catalogPatterns[lang] || titlePattern, match=>{
    const term=match.toLowerCase();
    if(brandNames.has(term) || (index===0 && !spanishLabel.test(term))) return match;
    return catalogWords[lang]?.get(term) || titleLexicon.get(term)?.[index] || match;
  }).replace(/\s+/g,' ');
  if(lang==='pl') {
    translated = translated.replace(/(\d+)\s*(warianty|kolory)\b/giu,(_,count,word)=>{
      const forms=word.toLowerCase()==='kolory'?['kolor','kolory','kolorów']:['wariant','warianty','wariantów'];
      const n=Number(count),plural=n%10>=2&&n%10<=4&&(n%100<12||n%100>14);
      return count+' '+forms[n===1?0:plural?1:2];
    });
  }
  return translated;
}

function localOption(name,lang='en') {
  const value=String(name??'').trim(), index=Math.max(0,codes.indexOf(lang));
  const exact=skuEnglish.get(value.toLowerCase());
  if(exact) return exact[index];
  const numbered = /^(style|colou?r|size)(\s*[-#]?\s*\d+)?$/i.exec(value);
  if(numbered) return skuEnglish.get(numbered[1].toLowerCase().replace('colour','color'))[index]+(numbered[2]||'');
  if(/\p{Script=Han}/u.test(value)){
    if(lang==='zh-CN') return value;
    return value.replace(skuChinesePattern,word=>' '+skuTerms.get(word)[index]+' ').replace(/\s+/g,' ').trim();
  }
  return localName(value.replace(skuEnglishPattern,word=>skuEnglish.get(word.toLowerCase())[index]),lang);
}

function sourceQuery(q,lang='en') {
  const value=String(q??'').trim(), index=Math.max(0,codes.indexOf(lang));
  if(index===0) return value;
  // Numbered category names are used as seller product titles. Keep the
  // source's plural spelling and model separator when searching an exact ID.
  const numbered=/^(.*?)([\s#_-]+\d[\d./_-]*)$/.exec(value);
  if(numbered) {
    const category=terms.find(words=>key(words[index])===key(numbered[1]));
    if(category) return category[0]+numbered[2];
  }
  return value.replace(searchPatterns[index],match=>{
    if(brandNames.has(match.toLowerCase())) return match;
    return reverseLexicon[index].get(match.toLowerCase())||match;
  });
}



Object.assign(copy,westCopy,eastCopy);

const memo=new Map()
const models='models|Modelle|modelos|modèles|modelli|modeli|modelos|款|modellen|modele|modeller|modeller|mallia|μοντέλα|modelů|modell|модела|modelov|modela|種類|종|mẫu|แบบ|model'.split('|')
async function pageNames(names,lang,variant=false){
 const result=new Map(), missing=[]
 for(const s of new Set(names.filter(Boolean))){
  if(variant&&/custom size;? no returns or exchanges for non-quality issues/i.test(s)){
   result.set(s,s.replace(/custom size;? no returns or exchanges for non-quality issues/ig,customSize[codes.indexOf(lang)]));continue
  }
  const cleanName=s.replace(/NBAhorts/gi,'NBA Shorts').replace(/(\d+) models?\b/gi,(_,n)=>n+' '+models[codes.indexOf(lang)])
  const label=variant?localOption(cleanName,lang):localName(cleanName,lang)
  const key=lang+'|'+s
  result.set(s,memo.get(key)||label)
  if(lang==="en"&&!/[一-龥]/.test(s))continue
  if(memo.has(key)||s.length>200)continue
  const residual=label.replace(/\b[A-Z0-9._-]{2,}\b/g,'').replace(/\b[a-zA-Z]+\b/g,x=>brandNames.has(x.toLowerCase())?'':x)
  if((!['zh-CN','ja'].includes(lang)&&/\p{Script=Han}/u.test(label))||(lang!=='en'&&/\b(styles?|colou?rs?|sweaters?|knitted|shorts?|sweatshirts?|jerseys?|shirts?|shoes|accessories|jackets?|pants|hoodie|shades?|shirts?|version|sleeves?|leather|cotton|oversized|loose|embroidery|print|embroidered|sets?|hats?|backpack|sneakers?|watches|socks?|washed|fleece|pattern|unisex|zipper|bags?|puffer|casual|size|black|white|red|blue|pink|green|light|dark|grey|gray)\b/i.test(residual)))missing.push(s)
 }
 let batch='',groups=[]
 for(const n of missing){if(batch.length+n.length>850){groups.push(batch);batch=''}batch+=(batch?'\n':'')+n}
 if(batch)groups.push(batch)
 await Promise.all(groups.slice(0,5).map(async chunk=>{
   try{
    const params=new URLSearchParams({client:'gtx',sl:'auto',tl:lang,dt:'t',q:chunk})
    const res=await fetch('https://translate.googleapis.com/translate_a/single?'+params,{signal:AbortSignal.timeout(2100),cf:{cacheEverything:true,cacheTtl:86400}})
    if(!res.ok)return
    const data=await res.json(),rows=data[0].map(x=>x[0]).join('').trim().split(/\n/),source=chunk.split('\n')
    if(source.length!==rows.length)return
    rows.forEach((v,i)=>{let n=source[i];if(!v.trim()||v.length>290||String(v.match(/\d+/g))!==String(n.match(/\d+/g)))return
     if(memo.size>=3000)memo.delete(memo.keys().next().value)
     memo.set(lang+'|'+n,v.trim());result.set(n,v.trim())})
   }catch{}
 }))
 return result
}
async function translateDetail(d,lang){
 const options=[...d.seller.groups,...d.seller.groups.flatMap(g=>g.values),...d.media.styles]
 const [title,labels]=await Promise.all([pageNames([d.name],lang),pageNames(options.map(v=>v.name),lang,true)])
 for(const v of options)v.translated=labels.get(v.name)
 return title.get(d.name)
}
const customSize=[
'Custom size. Returns or exchanges only for quality issues',
'Sondergröße. Rückgabe oder Umtausch nur bei Qualitätsmängeln',
'Talla personalizada. Devoluciones o cambios solo por defectos de calidad',
'Taille sur mesure. Retours ou échanges uniquement en cas de défaut',
'Taglia su misura. Reso o cambio solo per difetti di qualità',
'Rozmiar na zamówienie. Zwrot lub wymiana tylko w razie wad jakościowych',
'Tamanho personalizado. Troca ou devolução apenas por defeito de qualidade',
'定制尺码，非质量问题不退换',
'Maatwerk. Retour of ruilen alleen bij kwaliteitsgebreken',
'Mărime la comandă. Retur sau schimb doar pentru defecte de calitate',
'Specialstorlek. Retur eller byte endast vid kvalitetsfel',
'Specialstørrelse. Retur eller ombytning kun ved kvalitetsfejl',
'Erikoiskoko. Palautus tai vaihto vain laatuvirheen vuoksi',
'Ειδικό μέγεθος. Επιστροφή ή αλλαγή μόνο για ελαττώματα ποιότητας',
'Velikost na míru. Vrácení či výměna pouze při vadě kvality',
'Egyedi méret. Visszaküldés vagy csere csak minőségi hiba esetén',
'Размер по поръчка. Връщане или замяна само при дефект',
'Veľkosť na mieru. Vrátenie alebo výmena iba pri chybe kvality',
'Veličina po narudžbi. Povrat ili zamjena samo zbog nedostatka kvalitete',
'特注サイズ。品質上の問題がある場合のみ返品・交換可',
'주문 제작 사이즈. 품질 하자 시에만 반품 및 교환 가능',
'Cỡ đặt riêng. Chỉ đổi trả khi có lỗi chất lượng',
'ขนาดสั่งทำ เปลี่ยนหรือคืนได้เฉพาะกรณีมีปัญหาด้านคุณภาพ',
'Ukuran khusus. Pengembalian atau penukaran hanya jika ada cacat kualitas'
]
