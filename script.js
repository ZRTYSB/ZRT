const stage = document.querySelector(".stage");
const envelopeBtn = document.getElementById("envelopeBtn");
const letter = document.getElementById("letter");
const letterSheet = document.getElementById("letterContent");
const hint = document.getElementById("hint");
const archiveBtn = document.getElementById("archiveBtn");
const archivePanel = document.getElementById("archivePanel");
const archiveList = document.getElementById("archiveList");
const petalField = document.getElementById("petalField");
const landing = document.getElementById("landing");
const goLettersBtn = document.getElementById("goLettersBtn");
const countdownGrid = document.getElementById("countdownGrid");
const countdownDone = document.getElementById("countdownDone");
const ambientHearts = document.getElementById("ambientHearts");
const archiveMenu = document.querySelector(".archive-menu");

const STORAGE_KEY = "zehra-letters-v1";
// Türkiye saatiyle 29 Ocak 2027, 00:00
const MEETING_AT = new Date("2027-01-29T00:00:00+03:00");
const DEFAULT_MUSIC = { videoId: "T1bDNsX6_lA", endSec: 64 };
const START_LETTER_ID = "2026-08-25"; // Geç Mektup — varsayılan başlangıç
const NEW_BADGE_LETTER_ID = "2027-01-02"; // yalnızca bu mektupta "Yeni" rozeti
const WON_LETTER_ID = "2026-12-28";
const LETTER_REVEAL_MS = 1250;
const PETAL_CLEANUP_MS = 11000;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SEED_LETTERS = [
  {
    id: "2027-01-02",
    title: "Yeni Yıl",
    date: "2 Ocak 2027",
    dateTime: "2027-01-02",
    music: {
      url: "https://www.youtube.com/watch?v=BkuGka1NNCc",
      videoId: "BkuGka1NNCc",
      endSec: 224, // 3:44
    },
    greeting: "Benim güzel Zehram,",
    body: [
      "Birlikte yeni bir yıla girmenin mutluluğuyla sana bu yılın ilk mektubunu yazıyorum. Geçtiğimiz yılın bana kattığı en güzel şey hiç şüphesiz sendin. Şimdi ise Rabbimden bu yeni yılın bize birbirimize kavuşmayı, hayallerimizi gerçekleştirmeyi ve birlikte bir yuva kurmayı nasip etmesini diliyorum.",
      "Geçenlerde sana sevgiyi, aşkı, özlemi, huzuru ve daha nice duyguyu anlatan birkaç cümle yazmıştım. Aslında bütün o cümlelerin ortak bir noktası vardı: Sen. Hayatımdaki bu güzel duyguların her birinde senden bir parça var. Mutluluğumu düşündüğümde yüzün, huzuru düşündüğümde sesin, geleceğimi düşündüğümde ise seninle kuracağımız yuva geliyor aklıma.",
      "Senin tarafından sevilmek o kadar hoşuma gidiyor ki birtanem. Birbirimize olan sevgimizi hissettiğimiz, birbirimizi özlediğimiz, birlikte geleceğimizin hayalini kurduğumuz her an Rabbime şükrediyorum. Bir insanı çok sevmek güzelmiş ama sevdiğin insan tarafından böylesine sevilmek çok daha güzelmiş.",
      "Nihayet heyecanla beklediğim ocak ayına girdik. İnşallah bu ay içerisinde ailelerimizin tanışması gerçekleşir ve biz de evliliğe doğru güzel bir adım daha atarız. Bu konuda ne kadar sabırsız olduğumu tahmin edebiliyorsundur. Artık bazı şeylerin sadece hayalini kurmak değil, gerçekleştiğine de şahit olmak istiyorum. Seninle evleneceğimiz günü bütün kalbimle bekliyorum.",
      "Bazen düşünüyorum da hayatımızın geri kalanında birbirimize anlatacağımız ne kadar çok şey, birlikte yaşayacağımız ne kadar çok güzellik var. Ben bunların hiçbirine geç kalmak istemiyorum. Seninle geçirebileceğim her günün, her saatin benim için ayrı bir kıymeti var. Belki de bu yüzden zamanın biraz daha hızlı geçmesini, kavuşacağımız günün bir an önce gelmesini istiyorum.",
      "Sabretmenin güzelliğini de biliyorum hayatım ama sabrımın sonunda seninle bir ömür olduğunu düşünmek beni daha da sabırsız yapıyor.",
      "Ben seninle yalnızca aşkı değil, hayatın kendisini yaşamak istiyorum. Mutluluğu bölüşmek, üzüntüyü hafifletmek, yorulduğumuzda birbirimize güç olmak, sevindiğimizde birbirimizin sevincini paylaşmak istiyorum.",
      "Sevgimiz birbirimizi gözetmekte, aşkımız birbirimize her defasında yeniden hayran olmakta, huzurumuz birbirimizin yanında, sabrımız ise kavuşacağımız günün umudunda saklı olsun. Yıllar geçtikçe bütün bu duygularımız daha da güzelleşsin.",
      "Dilerim 2027, birbirimize kavuşmak için gün saydığımız son yıl olur. Dilerim bu yılın bir gününde sana yazacağım mektuba, seni ne kadar özlediğimi anlatarak değil, aynı evde seninle ne kadar mutlu olduğumu anlatarak başlarım.",
      "Rabbim ocak ayını bizim için hayırlı gelişmelerin başlangıcı eylesin. Ailelerimizin tanışmasını, gönüllerinin birbirine ısınmasını ve evliliğimizin önündeki bütün süreçlerin güzellikle ilerlemesini nasip etsin. Bizi birbirimize hayırlı birer eş, birbirimizin gönlüne huzur, ömrüne bereket eylesin.",
      "Biliyor musun benim güzel kelebeğim, ben artık gelecekten çok fazla şey istemiyorum. Seninle sağlıklı, huzurlu, sevgi dolu ve Rabbimin razı olduğu bir ömür bana yeter.",
      "Bir gün bana en güzel duamın ne olduğunu sorarsan, sen derim. En güzel hayalimi sorarsan, seninle yaşlanmak derim. Bütün bir ömürden ne beklediğimi sorarsan da cevabım yine senden başka bir şey olmaz.",
      "Çünkü benim sevgimin de aşkımın da hasretimin de yarınlara dair en güzel ümidimin de bir adı var: Zehra (Şimdilik).",
    ],
    closing: [
      "Seni çok seviyorum benim canımın içi. Hem de her geçen gün, bir önceki günden daha çok.",
      "İnşallah bu yıl birbirimize yalnızca sevgimizi değil, bir ömrü de emanet ettiğimiz yıl olur.",
    ],
    signature: "Sana kavuşacağı günü sabırsızlıkla bekleyen Yusuf'un.",
  },
  {
    id: "2026-12-28",
    title: "Kazanılmış mektup",
    date: "28 Aralık 2026",
    dateTime: "2026-12-28",
    music: {
      url: "https://www.youtube.com/watch?v=hOamnWqm9r0",
      videoId: "hOamnWqm9r0",
      endSec: 223, // 3:43
    },
    greeting: "Benim güzel kelebeğim,",
    body: [
      "Tebrik ederim birtanem! Senin için hazırladığım oyunun sonuna kadar geldin ve son ödülü de kazandın. Ama sanırım bu oyunun asıl talihlisi benim. Çünkü benim kazandığım şey, senin gibi güzel bir insanın sevgisi.",
      "Seni tanıdıkça birbirimiz için ne kadar güzel bir nasip olduğumuzu düşünüyorum. Sanki yıllardır farkında bile olmadığım eksiklikler, sen hayatıma girdikten sonra birer birer yerini buldu. Seninle birlikte kendimin daha güzel bir hâlini tanıdım. Varlığınla hayatıma kattığın güzellikleri anlatmaya bazen kelimelerim yetmiyor.",
      "Bazen seninle ne kadar uyumlu olduğumuzu düşünüyorum. Birbirimize takılmalarımız, birlikte güldüğümüz şeyler, sohbetlerimiz, hayata dair kurduğumuz hayaller… Bütün bunlar bana ne kadar doğru bir insanı sevdiğimi tekrar tekrar hatırlatıyor. Elbette her konuda aynı düşünmüyoruz, bazen birbirimize kızıyoruz, bazen de birbirimizi anlamakta zorlanıyoruz. Ama bütün farklılıklarımıza rağmen seninle ne kadar güzel bir bütün olduğumuza inanıyorum.",
      "Senin yanında kendim olabilmeyi, içimden geldiği gibi konuşabilmeyi, bazen çocuklar gibi eğlenebilmeyi çok seviyorum. Seninle konuşurken zamanın nasıl geçtiğini anlamıyorum. Birlikte geçirdiğimiz güzel anları sonradan hatırlayıp kendi kendime gülümsüyorum. Bir insanın başka bir insanın hayatına bu kadar güzel dokunabilmesi ne kadar kıymetliymiş birtanem.",
      "Sen benim gönlümün en güzel köşesi, yüzümdeki en içten tebessümün sebebisin. Öyle içime işlemişsin ki artık kendimden bahsederken bile seni ayrı düşünemiyorum. Benim en sevdiğim hikâye, içinde ikimizin olduğu hikâye.",
      "Biliyor musun kelebeğim, sana olan sevgimin en güzel taraflarından biri de seni sevmek için özel bir sebebe ihtiyaç duymamam. Bazen hiçbir şey yapmana gerek kalmadan, yalnızca var olduğunu düşünmek bile içimi güzelleştiriyor. Senin mutluluğunla mutlu olmayı, heyecanına ortak olmayı, üzüldüğünde yanında olmayı istiyorum. Hayatın sana getireceği ne varsa seninle paylaşabilmeyi diliyorum.",
      "Bir gün yıllar sonra bugünlerimizi hatırladığımızda, sana hazırladığım bu oyunları, yazdığım mektupları ve birbirimizi mutlu etmek için yaptığımız bütün o küçük şeyleri gülümseyerek konuşalım istiyorum. İnşallah yıllar geçse de birbirimizi heyecanlandırmaktan, birbirimize sürprizler yapmaktan ve birbirimizi yeniden yeniden sevmekten hiç vazgeçmeyiz.",
      "Rabbime seni tanıdığım, seni sevdiğim ve senin tarafından sevildiğim için şükrediyorum. İnşallah birbirimize olan bu sevgimiz ömrümüz boyunca eksilmeden, her geçen gün daha da güzelleşerek devam eder. Rabbim beni senin gönlüne layık, seni de benim ömrüme hayırlı eylesin. Birbirimizin yüzünü güldürdüğümüz, birbirimizin kıymetini bildiğimiz nice güzel yıllarımız olsun.",
      "Bu oyunun sonuna geldin belki ama bizim birlikte yaşayacağımız güzelliklerin daha çok başındayız. Henüz birlikte güleceğimiz nice günümüz, biriktireceğimiz nice hatıramız ve gerçekleşmesini beklediğimiz nice hayalimiz var. Allah nasip ederse hepsini seninle yaşamak istiyorum.",
      {
        text: "Oyunun en büyük ödülünü sen kazanmış olabilirsin ama ben seni kazandığım gün zaten bütün ödülleri kazanmıştım.",
        emphasis: true,
      },
      "İyi ki yollarımız kesişmiş, iyi ki gönlüm seni sevmiş, iyi ki hayatımın en güzel yerinde sen varsın.",
      "Seni çok ama çok seviyorum benim güzel Zehram.",
    ],
    closing: "",
    signature: "Bin farklı hayatım olsa, her birinde yine seni seçecek olan Yusuf'un. ❤️",
  },
  {
    id: "2026-12-26",
    title: "Bir ömür birlikte",
    date: "26 Aralık 2026",
    dateTime: "2026-12-26",
    music: {
      url: "https://www.youtube.com/watch?v=VmVnwm12qpo",
      videoId: "VmVnwm12qpo",
      endSec: 278, // 4:38
    },
    greeting: "Benim güzel Zehram,",
    body: [
      "Neyleyim seninle başlamayan sabahı, neyleyim sana kavuşmayacağım günü? Neyleyim seninle paylaşamadığım mutluluğu, neyleyim içinde senin olmadığın bir geleceği?",
      "Birtanem, ben artık hayatımın bundan sonraki kısmını senden ayrı düşünmek istemiyorum. Ömrümün hangi yaşında, dünyanın hangi köşesinde olursam olayım, yanımda sen ol istiyorum. Geçip giden yıllar yüzümüzde izler bıraksın ama ellerimiz birbirinden hiç ayrılmasın istiyorum. Gençliğimin en güzel sevdası olduğun gibi yaşlılığımın da en güzel yoldaşı olmanı istiyorum.",
      "Benim seninle ilgili hayallerim öyle büyük şeyler de değil aslında. Aynı çatı altında uyanmak, aynı sofrada oturmak, aynı pencerenin önünde yağmuru seyretmek bazen de ıslanmak. Günün bütün yorgunluğunu senin yanında unutmak, bazen hiçbir şey konuşmadan birbirimizin varlığıyla huzur bulmak. Benim zenginliğim de mutluluğum da biraz bunlarda saklı artık.",
      "Seninle geçecek bir ömrün hayali bile, sensiz geçirdiğim nice günden daha güzel geliyor bana.",
      "Şimdi bir yılı daha geride bırakmaya, yeni bir yılın ilk ayına girmeye hazırlanıyoruz. Ocak ayının yaklaşması içimde tarif edemediğim bir heyecan uyandırıyor. İnşallah bu ay içerisinde ailelerimiz bir araya gelir, tanışırlar ve biz de hayalini kurduğumuz geleceğe doğru güzel bir adım daha atarız. Bunun gerçekleşeceği günü öyle bir sabırsızlıkla bekliyorum ki anlatamam sana.",
      "Bazen kendi kendime o günü düşünüyorum. Ailelerimizin aynı sofrada oturduğunu, bizim geleceğimiz hakkında konuştuklarını hayal ediyorum. Belki seninle göz göze geleceğiz, belki birbirimize bakıp hiç konuşmadan gülümseyeceğiz. Aylar boyunca kurduğumuz hayallerin yavaş yavaş gerçeğe dönüşmesine şahit olacağız. Allahım, düşüncesi bile ne kadar güzel…",
      "Sabretmek gerektiğini biliyorum sevdiceğim. Her şeyin bir vakti, her nasibin bir zamanı var. Ama insan böylesine güzel bir geleceği hayal edince sabırsızlanmadan da edemiyor. Benim sabırsızlığım zamana değil, sana olan hasretimden. Bir an evvel seninle kuracağımız hayatın ilk sabahına uyanmak istememden.",
      "Neyleyim senden uzak baharı, çiçekler açsa ne olur? Neyleyim sensiz doğan güneşi, dünyam aydınlansa ne olur? Sen yanımda olmadıktan sonra yollar kısalsa ne olur? Benim bütün yollarım sana çıkmadıktan sonra varacağım yerin ne önemi olur?",
      "Ben Rabbimden yalnızca seni bana nasip etmesini değil, beni de sana güzel bir nasip eylemesini diliyorum. Sana iyi gelen, gönlüne huzur veren, mutluluğunu çoğaltan bir eş olabilmeyi istiyorum. Bir gün dönüp geriye baktığında benimle geçirdiğin yıllar için Rabbine şükretmeni istiyorum. Çünkü ben şimdiden seni tanıdığım güne şükrediyorum.",
      "Dilerim ocak ayı bizim için güzel başlangıçların, hayırlı haberlerin ve dualarımızın karşılık bulduğu bir ay olur. Dilerim bu yıl, birbirimize kavuşmak için gün saydığımız değil, birlikte bir ömrün temelini attığımız yıl olur.",
      "Ben senden önce de nice sabahlara uyandım, nice mevsimler geçirdim, nice yılları geride bıraktım. Ama bundan sonraki yıllarımın hiçbirini senden habersiz, senden uzak, senden mahrum geçirmek istemiyorum.",
      "Ömrümün kaç baharı kaldığını bilmiyorum Zehram. Kaç kış göreceğimi, kaç yaz yaşayacağımı da bilmiyorum. Bildiğim tek şey, Rabbim bana ne kadar ömür nasip etmişse o ömrün içerisinde senin de olmanı bütün kalbimle istediğim.",
      "Varsın yıllar geçsin, varsın saçlarımız ağarsın, varsın gençliğimiz bir hatıraya dönüşsün. Yeter ki ömrüm geçerken sen yanımda ol.",
      "Seni bugünümün mutluluğu, yarınlarımın umudu ve ömrümün en güzel duası olarak seviyorum benim güzel kelebeğim.",
    ],
    closing: [
      "Rabbim bizi birbirimize hayırlı, sevgimizi daim, kavuşmamızı yakın eylesin.",
      "Seni çok seviyorum benim bir tanecik Zehram.",
    ],
    signature: "Ömrünün geri kalanını seninle geçirmek isteyen Yusuf'un.",
  },
  {
    id: "2026-12-20",
    title: "Yeniden Âşık",
    date: "20 Aralık 2026",
    dateTime: "2026-12-20",
    radiant: true,
    music: {
      url: "https://www.youtube.com/watch?v=pueKdhaZMbU",
      videoId: "pueKdhaZMbU",
      endSec: 333, // 5:33
    },
    greeting: "Benim güzel Zehram,",
    body: [
      "Bugün sana seni ne kadar sevdiğimi anlatmak için hangi kelimeleri kullanmam gerektiğini gerçekten bilmiyorum. Bugüne kadar sana o kadar çok mektup yazdım, sevgimi anlatabilmek için o kadar çok cümle kurdum ki artık bazı kelimelerin hissettiklerimin yanında çok küçük kaldığını düşünüyorum. Keşke birkaç dakikalığına kalbimin içinden geçenleri görebilsen de benim sana anlatmakta zorlandığım her şeyi kendin anlayabilsen.",
      "Seninle geçirdiğimiz bu iki gün bana çok güzel geldi birtanem. Aslında zaten bildiğim bir şeyi, yanında geçirdiğim her dakika yeniden fark ettim. Sen tam da benim hayatımda olmasını istediğim kadınsın. Huyun, konuşman, hareketlerin, zekân, düşünme biçimin, olaylara verdiğin tepkiler, kendine has o küçük davranışların… Seni sen yapan ne varsa hepsini ayrı ayrı seviyorum. Bazen sen karşımda bir şeyler anlatırken anlattığın konudan uzaklaşıp seni izlemeye başlıyorum. İçimden, Allah'ım, ben bu kızı ne kadar çok seviyorum, diyorum.",
      "Sana âşık olmak benim için bir kere yaşanmış ve geçmişte kalmış bir şey değilmiş. Sen yanımdayken sana defalarca âşık oluyorum. Bazen bir bakışına, bazen söylediğin bir cümleye, bazen de senin farkında bile olmadığın küçücük bir hareketine. Üstelik bunların hiçbirini beni etkilemek için yapmıyorsun. Sadece kendin oluyorsun ve ben en çok da senin bu hâline âşık oluyorum.",
      "Biliyor musun hayatım, eskiden bir insanın yanında olduğu hâlde onu özlemenin nasıl bir şey olduğunu anlayamazdım. Şimdi sen yanımdayken bile seni özlüyorum. Daha gitmemişken yokluğunu hissediyorum. Seninle geçirdiğim zamanın bitmesini istemiyorum. Bazen keşke saatin kaç olduğunu hiç bilmesek, hiçbir yere yetişmek zorunda olmasak, bugün yarına dönüşmese diyorum. Çünkü seninle geçirdiğim saatler ne kadar fazla olursa olsun, bana hiçbir zaman yeterli gelmiyor.",
      "Bugün İzmir'e dönecek olman içimi çok buruk hissettiriyor. Elbette bunun bir ayrılık olmadığını biliyorum. Yeniden görüşeceğiz, yeniden birbirimize sarılacağız, yine güzel günler geçireceğiz. Sabretmemiz gerektiğini de biliyorum. Ama insanın aklıyla bildiği şeyleri kalbine anlatması her zaman o kadar kolay olmuyormuş. Benim aklım yeniden kavuşacağımızı biliyor ama kalbim bugün gitmeni hiç istemiyor.",
      "Bir gün seni uğurlamak yerine seninle birlikte eve dönmenin nasıl bir his olacağını çok merak ediyorum. Birlikte geçirdiğimiz güzel bir günün sonunda vedalaşmak zorunda kalmamayı, yarın seni görebilmek için başka bir şehre gitmem gerekmemesini, sabah uyandığımda sana günaydın mesajı yazmak yerine yüzüne bakarak günaydın diyebilmeyi çok istiyorum. Belki başkaları için hayatın sıradan ayrıntılarıdır bunlar ama benim bugün en çok hayalini kurduğum şeyler.",
      "Ben seninle sürekli özel günler yaşamak istemiyorum sadece. Seninle sıradan bir salı gününü de yaşamak istiyorum. İşten geldiğimiz yorgun bir akşamı, hiçbir planımızın olmadığı bir pazarı, mutfakta ne yiyeceğimizi düşündüğümüz bir öğleni… Çünkü bu iki günde bir kez daha anladım ki benim mutlu olmak için seninle olağanüstü şeyler yaşamama gerek yok. Sen yanımda olduğunda sıradan bir gün bile benim için yeterince güzel.",
      "Bir de sana teşekkür etmek istiyorum kelebeğim. Hayatıma girdiğin için değil sadece, hayatımda böyle bir sevgiyi yaşayabilmeme vesile olduğun için. Bir insanı bu kadar sevebileceğimi, onun varlığından bu kadar mutlu olabileceğimi bana gösterdiğin için. Seni tanımadan önce de güzel bir hayatım vardı elbette. Ama şimdi o hayatın güzelliklerini seninle paylaşmak istiyorum. Güzel bir haber aldığımda sana anlatmak, güzel bir yer gördüğümde seni de oraya götürmek, geleceğe dair bir şey düşündüğümde seni de o geleceğin içinde görmek istiyorum.",
      "Rabbime seni karşıma çıkardığı için ne kadar şükretsem az. İnşallah birbirimiz için hayırlıyızdır. İnşallah bugün sabretmek zorunda kaldığımız mesafeler, bir gün geriye dönüp birlikte hatırlayacağımız günlerden ibaret olur. Allah bize birbirimizin kıymetini bilerek, sevgimizi eksiltmeden, sağlıkla ve huzurla uzun bir ömür geçirmeyi nasip etsin.",
      "Bugün sana veda ederken üzülüyor olmamın, seninle geçirdiğim bu iki güzel günün önüne geçmesini istemiyorum. Çünkü seni uğurlamanın hüznü ne kadar büyükse, seni hayatımda bulundurmanın mutluluğu ondan çok daha büyük.",
      "Ve sana bugüne kadar belki hiç böyle söylemediğim bir şey söylemek istiyorum:",
      {
        text: "Ben seni yalnızca hayatımın geri kalanında yanımda istediğim için sevmiyorum. Hayatımın geri kalanını düşündüğümde, seninle yaşayacağım en sıradan günleri bile merak edecek kadar seviyorum. Seninle yaşlanma fikrini bile özlüyorum. Henüz yaşamadığımız günlerimizi, henüz biriktirmediğimiz anılarımızı, henüz kurmadığımız yuvamızı özlüyorum.",
        emphasis: true,
      },
      "Şimdi sen İzmir'e döneceksin, ben İstanbul'da kalacağım. Yine telefonlarımızın ekranlarından birbirimize bakacağız, yine kavuşacağımız günü bekleyeceğiz. Ama bir gün inşallah son kez birbirimizi uğurlayacağız ve o günün son uğurlamamız olduğunu bilmenin mutluluğunu yaşayacağız.",
      "İşte ben en çok o günü bekliyorum birtanem.",
      "Seni ne kadar sevdiğimi anlatabilmek için başladığım bu mektubun sonunda yine kelimelerimin yetersiz kaldığını hissediyorum. Belki de bazı sevgileri anlatabilmek için bir mektup değil, koca bir ömür gerekiyordur.",
    ],
    closing: "Allah nasip ederse benim de sana sevgimi anlatabilmek için bir ömrüm olsun, Zehram.",
    closingEmphasis: true,
    signature: "Seni daha gitmeden özleyen, yanında olduğu her dakika sana yeniden âşık olan Yusuf'un. ❤️",
  },
  {
    id: "2026-12-13",
    title: "Değer",
    date: "13 Aralık 2026",
    dateTime: "2026-12-13",
    greeting: "Zehra,",
    body: [
      "Her hafta olduğu gibi bu hafta da sana bir mektup yazmak istedim. Açıkçası bugün içimden uzun uzun bir şeyler yazmak gelmiyor ama bu haftayı da boş geçirmek istemedim.",
      "Son zamanlarda bazı şeyleri daha net görebildiğimi düşünüyorum. Benim hayatımdaki önceliğimin sen olduğunu, aldığım kararlarda ve yaptığım planlarda seni ne kadar önemsediğimi biliyorum. Fakat senin hayatında aynı önceliğe sahip olmadığımı artık daha net hissediyorum. Keşke hissettiklerimin yanlış olduğuna inanabilsem. İnan bana, bu konuda yanılmayı ve senin için de benim seni koyduğum yerde olmayı çok isterdim.",
      "Her konuda aynı düşünmek zorunda olmadığımızı, farklı görüşlere sahip olabileceğimizi düşünüyorum. Bunun birbirimize verdiğimiz değerle ya da gösterdiğimiz ilgiyle ilişkilendirilmemesini isterdim. Umarım zamanla birbirimizi bu konuda daha iyi anlayabiliriz.",
      "Benim sana verdiğim değer ve hayatımda sana ayırdığım yer değişmiş değil. Sadece bir gün senin hayatında da aynı yerde olduğumu hissedebilmeyi isterim.",
      "Bu haftalık mektubum da böyle olsun. Her hafta güzel duygularımızı yazıya döktüğümüz gibi bazen içimizdeki buruklukları da yazalım. Sonuçta bunlar da bizim hikâyemizin bir parçası.",
    ],
    closing: [
      "Umarım önümüzdeki günler ikimiz için de daha güzel geçer.",
      "Allah hakkımızda hayırlısını nasip etsin.",
    ],
    signature: "Yusuf",
  },
  {
    id: "2026-12-06",
    title: "Birtaneciğim",
    date: "6 Aralık 2026",
    dateTime: "2026-12-06",
    music: {
      url: "https://www.youtube.com/watch?v=ZeS7Fjk2sKk",
      videoId: "ZeS7Fjk2sKk",
      endSec: 239, // 3:59
    },
    greeting: "Benim güzel kelebeğim,",
    body: [
      "Son zamanlarda seninle ilgili içimde çok güzel duygular var. Özellikle ailenle tanıştığım günden bu yana sanki ilişkimizde yeni ve daha güzel bir döneme girdik. Sana olan sevgim zaten çok büyüktü ama şimdi aramızdaki bağın daha da kuvvetlendiğini, birbirimize daha çok yakınlaştığımızı hissediyorum. Bu his beni öyle mutlu ediyor ki sana da anlatmak istedim.",
      "Biliyor musun birtanem, seni tanıdığım ilk zamanlarda bir gün birbirimizi bu kadar çok seveceğimizi tahmin edebilir miydim bilmiyorum. Ama bugün geldiğimiz noktada senin hayatımdaki yerini düşündüğümde Rabbime şükürler ediyorum. Bir insanın başka bir insanın hayatında bu kadar güzel bir yer edinebilmesi ne kadar kıymetliymiş. Sen bana bunu yaşatıyorsun.",
      "Son günlerde en çok hoşuma giden şeylerden biri de sana olan sevgimin karşılığını daha güzel hissediyor olmam. Birbirimize olan sevgimizi daha içten yaşayabilmek, birbirimizin hayatındaki yerini daha iyi anlayabilmek beni çok mutlu ediyor. Sana kendimi yakın hissetmek kadar senin de bana yakın olduğunu hissetmek çok güzelmiş hayatım.",
      "Bazen düşünüyorum da seninle henüz yaşayacağımız ne kadar çok şey var. Daha birbirimize anlatacağımız yüzlerce hikâyemiz, birlikte güleceğimiz binlerce anımız, heyecanla bekleyeceğimiz nice güzel günümüz var. Şimdiden bunların birçoğunu merak ediyorum. Mesela yıllar sonra nasıl bir çift olacağız? Yine birbirimize bu kadar düşkün olacak mıyız? Yine birbirimizle çocuklar gibi şakalaşacak mıyız? Gerçi benim seni kızdırıp sonrasında gönlünü almaya çalışacağım konusunda pek şüphem yok.",
      "Canımın içi, ben seninle ilgili güzel şeyler düşündüğümde artık yalnızca hayal kurmuş gibi hissetmiyorum. Sanki yavaş yavaş o hayallerin içinde yaşamaya başlıyoruz. Her geçen gün birbirimizi biraz daha tanıyor, birbirimizin hayatında biraz daha yer ediniyoruz. Acele etmeden, her güzel anımızın kıymetini bilerek ilerlemek istiyorum. Çünkü bir gün geriye dönüp baktığımızda yalnızca vardığımız yerin değil, oraya giderken yaşadıklarımızın da güzelliğini hatırlayalım istiyorum.",
      "Rabbime seni karşıma çıkardığı için şükrediyorum. Dualarımda senin için, benim için ve bizim için güzel şeyler diliyorum. İnşallah birbirimiz için hayırlıyızdır. İnşallah bugün kalbimizde taşıdığımız bu güzel sevgiyi yıllar boyunca koruyabilir, birbirimize her geçen gün daha güzel gelebiliriz. Allah sevgimizi, muhabbetimizi ve birbirimize olan bağlılığımızı daim eylesin.",
      "Bir de sana küçük bir itirafta bulunayım mı sevdiceğim? Senin tarafından sevilmek çok hoşuma gidiyor. Senin için özel olduğumu hissetmek, hayatında güzel bir yere sahip olduğumu bilmek beni tahmin ettiğinden çok daha fazla mutlu ediyor. Umarım ben de sana hayatın boyunca aynı güzellikte hisler yaşatabilirim.",
    ],
    closing: [
      "İyi ki birbirimizi tanımışız, iyi ki birbirimizi sevmişiz ve iyi ki hikâyemizin daha yazılmamış onca güzel sayfası var.",
      "Seni çok seviyorum benim bir tanecik Zehram. Hem bugün yaşadığımız güzelliklerle hem de inşallah yarın yaşayacağımız çok daha güzel günlerin umuduyla…",
    ],
    signature: "Seni sevmeyi de senin tarafından sevilmeyi de çok seven Yusuf'un.",
  },
  {
    id: "2026-11-29",
    title: "Tanışma",
    date: "29 Kasım 2026",
    dateTime: "2026-11-29",
    music: {
      url: "https://www.youtube.com/watch?v=Y_68P2mtfM4",
      videoId: "Y_68P2mtfM4",
      endSec: 205, // 3:25
    },
    greeting: "Benim güzel Zehram,",
    body: [
      "Geçen hafta sana yazdığım mektuplarda ailenle tanışacağım günü ne kadar heyecanla beklediğimi anlatmıştım. Nasıl karşılanacağımı, neler konuşacağımızı, heyecanımı ne kadar belli edeceğimi düşünüp duruyordum. Şimdi ise o günü geride bırakmış olmanın verdiği güzel bir mutlulukla sana bu satırları yazıyorum.",
      "Birtanem, ailenin beni böylesine sıcak ve samimi karşılaması beni gerçekten çok mutlu etti. Tanışmamızın güzel geçmesini çok istiyordum ama insan yaşamadan bazı şeylerin nasıl olacağını kestiremiyor. Onların bana karşı olan güzel yaklaşımları, samimiyetleri ve beni rahat hissettirmeleri benim için çok kıymetliydi. Bir de senin büyüdüğün aileyi yakından tanımış olmak, seni tanıma yolculuğumun ayrı bir güzelliği oldu.",
      "Düşünsene hayatım, 7 Haziran'da birbirimizin hayatına girerken bugünleri yaşayacağımızı bilmiyorduk. Birbirimizi tanımaya çalıştığımız o günlerden, ailelerimizin de hayatımıza dahil olmaya başladığı günlere geldik. Zaman zaman birbirimizi üzdük, anlaşamadık, bazen birbirimizi fazlasıyla yorduk ama bir yandan da çok güzel anılar biriktirdik. Şimdi o anılarımızın arasına benim için çok özel bir gün daha ekledik.",
      "Biliyor musun kelebeğim, dün yaşadıklarımız beni sadece mutlu etmedi, geleceğimize dair içimde çok güzel bir umut da oluşturdu. Elbette yarının bize ne getireceğini bilmiyoruz. Ama ben bugün seninle yürüdüğüm bu yolun sonunda güzel bir yuvamızın olmasını bütün kalbimle istiyorum. Seninle ilgili kurduğum hayallerin birer birer gerçeğe dönüşmesini görmek ne güzel olurdu.",
      "Rabbim hakkımızda hayırlısını nasip etsin birtanem. Eğer birbirimiz için hayırlıysak yolumuzu güzelleştirsin, karşımıza çıkan zorlukları birlikte aşmayı ve birbirimizin kıymetini bilmeyi nasip etsin. İnşallah yıllar sonra bugünleri hatırlarken yüzümüzde kocaman bir gülümseme olur.",
      "Belki bir gün sana dönüp, ailenle ilk tanıştığım günü hatırlatırım. O gün yaşadığım heyecanı, öncesinde kafamda kurduğum onlarca senaryoyu ve sonrasında ne kadar mutlu olduğumu anlatırım. Tabii o zamana kadar en damat olduğumu da kanıtlamış olurum herhalde.",
      "Canımın içi, hayatımda seninle ilgili böyle güzel gelişmeler yaşamak bana tarifsiz bir mutluluk veriyor. Seninle daha yaşayacağımız, heyecanlanacağımız ve birlikte hatırlayacağımız nice güzel günümüz olsun istiyorum.",
    ],
    closing: [
      "İnşallah bu yolun sonu, birbirimize kavuşmak için gün saymadığımız, aynı evde gözlerimizi açtığımız güzel bir hayata çıkar.",
      "İyi ki seni tanımışım, iyi ki hayatıma girmişsin benim bir tanecik Zehram.",
    ],
    signature: "Seni çok seven, bugünlerde biraz daha mutlu ve geleceğinize dair çokça umutlu olan Yusuf'un.",
  },
  {
    id: "2026-11-22",
    title: "Son 6 Gün",
    date: "22 Kasım 2026",
    dateTime: "2026-11-22",
    music: {
      url: "https://www.youtube.com/watch?v=BkuGka1NNCc",
      videoId: "BkuGka1NNCc",
      endSec: 224, // 3:44
    },
    greeting: "Benim bir tanecik Zehram,",
    body: [
      "Bu hafta sana mektup yazarken içimde her zamankinden biraz daha farklı duygular var. Normalde sana bir mektup yazacağım zaman yüzümde bir gülümseme olur. Seni ne kadar sevdiğimi, seninle ilgili kurduğum hayalleri, seni düşündüğümde içimde oluşan o güzel heyecanı anlatmak için sabırsızlanırım. Bugün de seni çok seviyorum. Hatta belki de bu kadar sevdiğim için içimde biriken bazı şeyleri sana anlatmak istiyorum.",
      "Birtanem, bu hafta birbirimizi biraz fazla yorduk galiba. Bazen anlaşamadık, bazen istemeden kırıldık, bazen de birbirimize söylemek istediğimiz şeyleri doğru anlatamadık. Ama bütün bunların içinde benim içime dokunan küçük bir şey var. Sen bana çok değer verdiğini söylüyorsun ve ben buna inanmak istiyorum. Yalnız bazen bu değeri senin davranışlarında, senin hayatındaki yerimde benim sana verdiğim kadar güçlü hissedemiyorum. Belki sevgimizi gösterme şeklimiz farklıdır, belki de ben bazı şeyleri gereğinden fazla önemsiyorumdur. Bilmiyorum. Bildiğim tek şey, sen benim hayatımda öyle kıymetli bir yerdesin ki senin en küçük üzüntünü bile kendime dert edinebiliyorum. Ve içimden bazen, keşke ben de onun gözünde böyle kıymetli olsam, keşke benim kırgınlığım da onun kalbine benimki kadar dokunsa, diyorum. Bunu sana bir sitem olsun diye değil, içimdeki küçücük bir eksikliği bil diye anlatıyorum. Çünkü ben bir gün senin de bana verdiğin değeri, benim sana verdiğim değeri hissettiğim kadar derinden hissedebilmeyi çok istiyorum.",
      "Gelecek hafta ailenle tanışacağım. Bunu düşündükçe içimdeki heyecan hâlâ ilk günkü gibi. Bir yandan günler geçsin istiyorum, bir yandan da o gün geldiğinde nasıl davranacağımı düşünüyorum. Daha birkaç ay önce birbirimizi tanımıyorken şimdi senin ailenin karşısına çıkacak olmam bana inanılmaz geliyor. Seni büyüten, bugün olduğun insan olmanda emeği olan insanlarla tanışacağım. Bu benim için sıradan bir ziyaret değil birtanem. Seninle ilgili ne kadar ciddi ve güzel niyetler taşıdığımın hayatımızdaki en anlamlı adımlarından biri.",
      "Bazen kendi kendime gülüyorum. Acaba annenle baban beni nasıl karşılayacak? İlk konuşmamız nasıl olacak? Heyecanımı belli edecek miyim? Bir de senin o gün bana nasıl bakacağını merak ediyorum. Belki göz göze geldiğimizde gülmemek için kendimizi zor tutacağız. Belki de sen benim heyecanımı fark edip sonrasında günlerce benimle uğraşacaksın. Ama olsun, senin yüzünden yaşadığım bu tatlı heyecana da razıyım. Hem en damat olacağımı söylemiştim, sözümün arkasındayım.",
      "Zehram, bazen 7 Haziran'dan bugüne kadar yaşadıklarımızı düşünüyorum. İlk konuşmalarımızı, birbirimizi tanımaya çalıştığımız günleri, ilk buluşmamızı, birbirimize alışmamızı… Şimdi ise hayatımızın çok daha farklı bir dönemine doğru ilerliyoruz. Bütün bunların içinde en çok hoşuma giden şey, seni tanıdıkça seninle ilgili hayallerimin azalmak yerine çoğalması. Seni hayatımda yalnızca bugün değil, yıllar sonra da görmek istiyorum. Aynı sofrada oturduğumuz, birbirimize günümüzü anlattığımız, bazen saçma sapan şeylere güldüğümüz, bazen de birbirimize sarılıp bütün yorgunluğumuzu unuttuğumuz bir hayat hayal ediyorum.",
      "Biliyor musun kelebeğim, seninle ilgili kurduğum hayallerin çoğu aslında çok sıradan. Ama ben o sıradanlığın içinde senin olmanı seviyorum. Birlikte alışverişe gitmeyi, ne yiyeceğimize karar verememeyi, bazen birbirimize takılmayı, bazen senin huysuzluklarını çekmeyi, bazen de benim seni güldürmek için türlü saçmalıklar yapmamı… İnsan sevdiği kişiyle yalnızca özel günleri değil, hayatın bütün küçük ayrıntılarını paylaşmak istiyormuş. Ben bunu seninle öğrendim.",
      "Bir tanem, seninle ilgili hissettiklerimin en güzel tarafı, hâlâ seni düşünürken heyecanlanıyor olmam. Seni göreceğim günü beklerken içimde oluşan o sabırsızlık, sesini duyduğumda yüzümde beliren gülümseme, seninle ilgili güzel bir gelişme olduğunda yaşadığım mutluluk… Bunların hepsi benim için çok kıymetli. Ve ben bu duyguların yıllar geçse de hayatımızda kalmasını istiyorum.",
      "İnşallah gelecek hafta hepimiz için çok güzel geçer. İnşallah ailenle güzel bir tanışmamız olur. İnşallah bugün heyecanla beklediğimiz bu günleri ileride birlikte hatırlayıp gülümseriz. Belki bir gün kendi evimizde otururken sana dönüp, \"Hatırlıyor musun, ailenle tanışmadan önce ne kadar heyecanlanmıştım?\" derim. Sen de büyük ihtimalle yine benimle dalga geçersin. Ama ben o gün de bugünkü kadar mutlu olmayı isterim.",
      "Sana karşı hissettiğim sevginin ne kadar büyük olduğunu anlatmak için bugüne kadar çok fazla mektup yazdım. Belki daha da yüzlercesini yazacağım. Ama her mektubumda değişmeyen bir şey olacak: Ben seni hayatımda olduğun için, seninle bir gelecek düşünebildiğim için ve seni tanıdığım her yeni günde yeniden sevebildiğim için çok seviyorum.",
      "Rabbim hakkımızda hayırlısını nasip etsin benim güzel sevdiceğim. İnşallah bugün kurduğumuz hayaller, yarın birlikte yaşayacağımız güzel hatıralara dönüşür.",
    ],
    closing: [
      "Seni çok seviyorum benim bir tanecik Zehram.",
      "Gelecek hafta seni göreceğim, aileni tanıyacağım ve seninle güzel bir anımız daha olacak. Şimdiden sabırsızlanıyorum.",
    ],
    signature: "Seni çok seven, seninle ilgili her güzel gelişmede çocuklar gibi sevinen Yusuf'un. ❤️",
  },
  {
    id: "2026-11-15",
    title: "Tanışma Haberi",
    date: "15 Kasım 2026",
    dateTime: "2026-11-15",
    music: {
      url: "https://www.youtube.com/watch?v=ZeS7Fjk2sKk",
      videoId: "ZeS7Fjk2sKk",
      endSec: 239, // 3:59
    },
    greeting: "Benim güzel Zehram,",
    body: [
      "Bu ayın sonunu düşündükçe içimde neler olup bittiğini bir bilsen… Bir yandan günler bir an önce geçsin istiyorum, bir yandan da o gün geldiğinde nasıl davranacağımı, ne söyleyeceğimi, heyecanımı ne kadar belli edeceğimi düşünüyorum. Hatta bazen kendi kendime gülüyorum. Seninle saatlerce konuşabilen, sana söyleyecek sözü hiç bitmeyen ben, ailenle tanışacağım günü düşününce şimdiden söyleyeceğim cümleleri kafamda prova ediyorum.",
      "Garip değil mi birtanem? Seni tanımadan önce varlığından bile haberdar olmadığım insanlar, bugün benim için böylesine önemli bir hâle geldi. Annenin, babanın karşısına çıkacak olmak beni heyecanlandırıyor. Çünkü onlar benim için yalnızca tanışacağım insanlar değil. Onlar benim bu kadar sevdiğim, hayatımda bu kadar kıymetli bir yere koyduğum kadının ailesi. Senin büyüdüğün evin, çocukluğunun, bugün olduğun insanın bir parçası olan insanlarla tanışacağım. Bunu düşündüğümde bile yüzümde bir gülümseme oluşuyor.",
      "Senden saklayacak değilim, biraz da geriliyorum. Acaba nasıl karşılanacağım, hakkımda ne düşünecekler, kendimi doğru anlatabilecek miyim? İlk birkaç dakika nasıl geçecek? Bunların hepsi aklımdan geçiyor. Belki normalde hiç düşünmeyeceğim ayrıntıları bile düşünüyorum. Ama bu gerginliğin sebebi korkmam değil hayatım. Ben bu tanışmanın güzel geçmesini gerçekten çok istiyorum. Çünkü seninle ilgili hiçbir şeyi gelişigüzel yaşamıyorum. Hele ki ailelerimizin de dâhil olmaya başladığı böyle bir dönemi…",
      "Bir de işin en güzel tarafı var. Bütün bu heyecanın arasında öyle mutluyum ki! Bazen durup kendi kendime soruyorum: Gerçekten bu noktaya geldik mi biz? 7 Haziran'da başlayan konuşmalarımız bizi buraya mı getirdi? O günlerde seninle konuşabilmek için heyecanlanan ben, şimdi ailenle tanışmak için gün sayıyorum. Üstelik bu kez heyecanım yalnızca seni görecek olmaktan kaynaklanmıyor. Senin hayatında biraz daha yakından yer alacak olmanın mutluluğunu da yaşıyorum.",
      "Hatırlıyor musun bilmiyorum, ilk zamanlarımızda içimden hep dualar ediyordum. Anlaşabilecek miyiz, birbirimizi sevecek miyiz, acaba her şey güzel ilerleyecek mi diye… Şimdi dönüp baktığımda o günlerde kurduğum bazı hayallerin yavaş yavaş gerçeğe dönüşüyor olması beni çok duygulandırıyor. Rabbime şükrediyorum. İnşallah bundan sonrası da ikimiz için hayırlı ve güzel olur.",
      "Biliyor musun kelebeğim, bazen seninle ilgili öyle bir heyecana kapılıyorum ki kendimi durduramıyorum. Daha ayın sonu gelmeden o günü defalarca yaşadım kafamda. Kapıdan girişimi, ilk selamlaşmamızı, oturup sohbet etmemizi… Hatta senin bana bakıp heyecanımı anlayacağını düşünüyorum. Muhtemelen sonrasında benimle biraz dalga da geçersin. Ama geç bakalım, senin yüzünden bu hâldeyim zaten. ❤️",
      "Şaka bir yana canımın içi, benim için bu tanışmanın anlamı çok büyük. Çünkü ben seni hayatımın gelip geçici bir dönemine sığdırmıyorum. Seni sevdiğimi söylerken ne kadar ciddi olduğumu sen biliyorsun. Seninle ilgili niyetimin, kurduğum hayallerin ve sana duyduğum sevginin ne kadar gerçek olduğunu da biliyorsun. Şimdi bunların hayatımızda karşılık bulmaya başlaması beni hem heyecanlandırıyor hem de tarifsiz bir şekilde mutlu ediyor.",
      "Bir şey daha var sana söylemek istediğim. Ben ailenle tanışırken kendimi olduğumdan farklı göstermeye çalışmak istemiyorum. Beni olduğum gibi tanısınlar istiyorum. Elbette kusurlarım var, eksiklerim var, bazen gereğinden fazla heyecanlanıyorum, bazen de söylemek istediğim şeyleri tam olarak anlatamıyorum. Ama bir konuda içim çok rahat: Kızlarını ne kadar sevdiğimi ve ona karşı ne kadar güzel niyetler taşıdığımı biliyorum. Umarım zamanla onlar da bunu görürler. Bir de en damat ben olacağım.",
      "Zehram, seninle ilgili en çok hoşuma giden şeylerden biri de bu aslında. Bana daha önce yaşamadığım heyecanlar yaşatıyorsun. Seni ilk göreceğim günü beklemek başka güzeldi, sana yeniden kavuşacağım günü beklemek başka… Şimdi ise bambaşka bir heyecanın içindeyim. Her defasında seni sevmenin yeni bir tarafıyla karşılaşıyorum. Ve inan bana, bu duyguların hiçbirinden vazgeçmek istemiyorum.",
      "Bu ayın sonunda nasıl bir gün geçireceğimizi henüz bilmiyorum. Belki düşündüğümden çok daha rahat olacağım, belki heyecandan bazı cümleleri birbirine karıştıracağım. Ama o günün sonunda sana dönüp gülümseyebilmek, seninle bu güzel adımı da yaşamış olmak bana çok iyi gelecek.",
      "Birtanem, sana olan sevgimi anlatmak için bugüne kadar çok fazla cümle kurdum. Bu kez senden tek bir şey bilmeni istiyorum: Ben seninle ilgili yaşadığımız her güzel gelişmeye, sanki hayatımın en güzel haberiymiş gibi seviniyorum. Çünkü gerçekten öyle hissediyorum. Seninle geleceğe dair konuşabilmek bile beni mutlu ederken, şimdi o geleceğe doğru somut bir adım atacak olmak beni yerimde duramaz hâle getiriyor.",
      "Ayın sonu bir an önce gelsin istiyorum bebeğim. Hem seni göreyim, hem aileni tanıyayım, hem de yıllar sonra inşallah birlikte gülümseyerek hatırlayacağımız bir günümüz daha olsun.",
      "Allah hakkımızda hayırlısını nasip etsin benim güzel sevdiceğim. Eğer nasibimiz birbirimizsek, bugün içimizde taşıdığımız bu heyecanı bir gün aynı yuvanın içinde, çok daha güzel mutluluklarla hatırlayalım.",
    ],
    closing: [
      "Seni çok seviyorum Zehram. Hem de bu satırları yazarken yüzümde oluşan gülümsemeyi sana gösterebilmeyi isteyecek kadar.",
      "Seninle yaşayacaklarımız için çok heyecanlıyım, benim bir tanecik kelebeğim.",
    ],
    signature: "Seni çok seven Yusuf'un. ❤️",
  },
  {
    id: "2026-11-05",
    title: "Yusufça Sevmek",
    date: "5 Kasım 2026",
    dateTime: "2026-11-05",
    music: {
      url: "https://www.youtube.com/watch?v=ot1UxWuSbpk",
      videoId: "ot1UxWuSbpk",
      endSec: 270, // 4:30
    },
    greeting: "Hayatımın anlamı, birtanecik sevdiğim…",
    body: [
      "Bazen düşünüyorum da sevgi dediğimiz şey, iki insanın birbirini sevdiğini söylemesinden çok daha fazlası. Hatta belki de sevginin en güzel tarafı, söylenen sözlerden ziyade insanın davranışlarında saklı.",
      "Sevmek, zor zamanlarda kapıyı çekip gitmek değil, o zorluğun içinden el ele geçmeye çalışmaktır. Her şey yolundayken yanında olmak değil, işler yolunda gitmediğinde de aynı yerde durabilmektir. Sevgi, yalnızca güzel günleri paylaşmak değil, güzel olmayan günlerde de birbirine güzel gelebilmektir.",
      "Sevmek, karşındaki insanı kendine benzetmeye çalışmak değil, onun senden farklı yanlarını da sevebilmektir. Onu kendi doğrularına göre değiştirmek değil, olduğu insanı tanımak, anlamak ve bütün hâliyle kabul etmektir. Çünkü insan sevdiği kişiyi kusursuz olduğu için değil, bütün kusurlarına, farklılıklarına ve kendine has yanlarına rağmen değil, tam da onlarla birlikte sever.",
      "Sevmek, her anlaşmazlıkta vazgeçmeyi düşünmek değil, bazen kendi haklılığından vazgeçip birbirini anlamayı seçmektir. Her tartışmayı kazanmak değil, tartışmanın sonunda birbirimizi kaybetmemiş olmayı önemsemektir. Birbirimizin kalbini kırdıktan sonra haklı çıkmanın hiçbir anlamı olmadığını bilmektir.",
      "Sevmek, yalnızca güzel sözler söylemek değil, o sözleri söylerken bile karşındakinin kalbini düşünmektir. Bir cümlenin onu nasıl hissettireceğini hesaba katmak, en mutlu olduğu anda bile incinme ihtimalini önemsemektir. Bazen söyleyecek çok şeyin varken susmayı, bazen de susmak yerine sarılıp her şeyi anlatmayı bilmektir.",
      "Sevmek, bir insanın hayatına girmek kadar o hayatta kalabilmek için de emek vermektir. Onun hayallerini kendi hayallerin kadar önemsemek, mutluluğunu kendi mutluluğundan ayrı görmemek, düştüğünde elinden tutmak ama yürüyebileceğine de inanmasını sağlamaktır.",
      "Ve biliyor musun hayatım, ben seni tam olarak böyle seviyorum. Birbirimizi hiç üzmediğimiz, hiç anlaşmazlık yaşamadığımız bir hayatın mümkün olduğunu düşünmüyorum. Ama ne yaşarsak yaşayalım birbirimizin kalbini ve bu ilişkinin kıymetini unutmadığımız bir hayat istiyorum. Birbirimizi değiştirmeye çalışmadan birlikte büyüdüğümüz, hayallerimize ortak olduğumuz, bazen çocuklar gibi güldüğümüz, bazen de hiçbir şey konuşmadan birbirimize sarılmanın yettiği bir hayat…",
      "Ben seninle sadece bugünü değil, henüz yaşamadığımız bütün yarınları da istiyorum. Birlikte vereceğimiz kararları, kuracağımız düzeni, küçük mutluluklarımızı, uzun sohbetlerimizi, sıradan günlerimizi… Yıllar geçse de sana bakarken içimden gelen o güzel hissin eksilmemesini istiyorum.",
      "Sana verebileceğim en güzel söz, her şeyin hep mükemmel olacağı değil. Seni anlamaya çalışmaktan, sana özen göstermekten, birlikte kurduğumuz bu güzel şeye emek vermekten vazgeçmeyeceğim.",
      "Bu mektupta sevgimi sana biraz daha detaylandırmaya çalıştım. Bir tanem mektubumu tam dört gün boyunca parça parça yazdım. En doğru cümleleri bulabilmek için. Sen benim her şeyimsin. Umarım sende benim sana hissettiğim gibi bir sevgi hissediyorsundur. Ama kabul etki ben seni daha çok seviyorum benim bir tanecik Zehram.",
      "İyi ki hayatımdasın bebeğim. İyi ki yollarımız kesişmiş, iyi ki seni tanımışım. Ben seninle aynı yolda yürümeyi, o yolun her hâlini seninle yaşamayı çok istiyorum.",
    ],
    closing: "Seni çok seviyorum, canımın içi.",
    signature: "Yusuf",
  },
  {
    id: "2026-10-23",
    title: "Kavuşma",
    date: "23 Ekim 2026",
    dateTime: "2026-10-23",
    // Bu saatten önce menüde görünmez (Türkiye saati)
    availableFrom: "2026-10-23T09:30:00+03:00",
    music: {
      url: "https://www.youtube.com/watch?v=yaWe_qnyYvA",
      videoId: "yaWe_qnyYvA",
      endSec: 288, // 4:48
    },
    greeting: "Benim güzel Zehram,",
    body: [
      "Birtanem, şu an sana bunları yazarken yarın yanında olacağımı düşünüyorum. Günlerdir içimde biriken özlemin sonunda sana sarılabileceğim. Sesini telefondan duymak yerine yanı başımda duyacağım, yüzünü ekrandan görmek yerine karşımda göreceğim. Belki sana kavuştuğumda anlatmak istediğim onca şeyi unutacağım. Belki de sana öyle bir sarılacağım ki günlerdir içimde tuttuğum ne varsa o sarılmanın içine sığacak.",
      "Zehram, ben seni gerçekten çok seviyorum. Bazen bunu sana nasıl anlatacağımı bilmiyorum. Sana seni çok sevdiğimi söylüyorum ama içimdeki şeyin yalnızca bu üç kelimeden ibaret olmadığını biliyorum. Keşke bir anlığına kalbimin içini sana gösterebilsem. Benim seni düşünürken nasıl gülümsediğimi, senden bahsederken içimin nasıl kıpır kıpır olduğunu, seninle geçireceğim küçücük bir zamanın bile benim için nasıl bir anlam taşıdığını görebilsen. Belki o zaman sana neden doyamadığımı, neden her görüşmemizden sonra yeniden özlediğimi anlardın.",
      "İnsan birini bu kadar severken onunla ilgili ne çok şey hayal ediyormuş, biliyor musun? Bazen öyle büyük şeyler bile değil. Seninle yan yana oturmak, sana bir şey anlatırken yüzüne bakmak, durduk yere gülüşüne şahit olmak, bir gün hiçbir yere yetişme telaşımız olmadan birlikte vakit geçirmek. Bunları düşündüğümde bile mutlu oluyorum. Çünkü hayalimdeki güzel şeylerin içinde sen varsın. Bir yere gitmekten, bir şey yapmaktan daha çok, bunları seninle yaşıyor olmak heyecanlandırıyor beni. Benim için mesele yalnızca güzel günler geçirmek değil; o günlerin içinde seninle birlikte olmak.",
      "Bir de seni özlemenin garip bir tarafı var birtanem. İnsan uzaktayken kavuşacağı anı düşünüyor ya, ben bazen o anı bile özlüyorum. Sana doğru geldiğim yolu, seni ilk gördüğüm anı, yüzündeki ifadeyi, birbirimize kavuştuğumuzda yaşayacağımız o birkaç saniyeyi… Yarın bunların hepsi gerçekten yaşanacak ve ben şu an bile o anı düşününce heyecanlanıyorum. Belki sana bunları okuduktan sonra neden böyle baktığımı sorarsın. Belki de hiçbir şey sormazsın. Ama ben sana bakarken içimden geçenleri keşke bilebilsen.",
      "Seninle tanışmış olmamın, seni seviyor olmamın benim için ne kadar büyük bir şey olduğunu bazen kendime bile anlatamıyorum. Hayatımda ilk defa bir insana duyduğum özlemi günler sayarak, kavuşacağımız anı düşünerek, söyleyeceğim sözleri kafamda kurarak yaşıyorum. Ve bütün bunların içinde en güzeli şu: Ben yalnızca sana kavuşmayı beklemiyorum; seninle daha yaşayacağımız onca şeyin hayalini de kuruyorum. Daha birlikte güleceğimiz, birbirimize anlatacağımız, yıllar sonra hatırlayıp yine gülümseyeceğimiz ne çok anımız olsun istiyorum.",
      "Birtanem , yarın sana geldiğimde belki bu mektuptaki hiçbir cümleyi hatırlamayacağım. Çünkü karşımda sen olacaksın. Ben de büyük ihtimalle seni seyretmekle sesini dinlemekle meşgul olacağım. Ama sen şunu bil istiyorum: Ben buraya yalnızca seni özlediğim için gelmiyorum. Ben seni sevdiğim için, seninle geçirdiğim zamanı hayatımın en kıymetli anlarından biri olarak gördüğüm için, seninle yaşadığım şeyin benim için ne kadar gerçek ve güzel olduğunu her geçen gün biraz daha anladığım için geliyorum.",
      "Sana kavuşacağım için çok mutluyum canımın içi. Şu an tek istediğim şey yarının gelmesi ve sonunda seni görebilmek. Belki o an sana yalnızca “Çok özledim seni” diyeceğim. Ama o cümlenin içinde kaç gündür seni düşündüğümü, seni ne kadar çok sevdiğimi ve şu an yanında olabilmek için ne kadar heyecanlandığımı sen bil istiyorum.",
      "Yarın geliyorum birtanem. Bu kez seni uzaktan özlemek yerine, sana sarılıp biraz da öyle seveyim.",
    ],
    closing: [
      "Seni çok seviyorum benim güzel Zehram. Hem de sana bazen anlatabildiğimden çok daha fazla.",
      "Not: Bu mektup ben İzmire indiğimde yayına geçecek.",
    ],
    signature: "Yusuf",
  },
  {
    id: "2026-10-18",
    title: "Güzel Kelebeğim",
    date: "18 Ekim 2026",
    dateTime: "2026-10-18",
    music: {
      url: "https://www.youtube.com/watch?v=A33z9eomcr0",
      videoId: "A33z9eomcr0",
      endSec: 237, // 3:57
    },
    greeting: "Canımın içi, benim güzel sevdiceğim…",
    body: [
      "Hayatım, bazen bir insanı ne kadar çok sevdiğini bilmekle ona bu sevgiyi gerektiği gibi hissettirebilmek arasında bir fark oluyor. Ben seni ne kadar sevdiğimi, benim için ne kadar kıymetli olduğunu biliyorum. Ama biliyorum ki senin de bunu yalnızca benim içimde var olan bir duygu olarak değil, hayatının içinde her zaman hissedebildiğin bir şey olarak yaşaman gerekiyor.",
      "Dün yaşadıklarını düşündükçe aklım sende kalıyor birtanem. Gözündeki ağrının sol koluna kadar vurduğunu biliyorum. O an yanında olup seninle ilgilenmem, nasıl olduğunu takip etmem, kendini yalnız hissetmemen için elimden geleni yapmam gerekirdi. Bazen insanın en çok ihtiyaç duyduğu şey büyük sözler ya da çözümler değil, sevdiği insanın yanında olduğunu bilmek oluyor. Ben senin böyle zamanlarında kendini yalnız hissetmeni istemiyorum hayatım. Çünkü senin canının yanması da üzülmen de benim için önemli. Senin iyi olman, kendini güvende ve değerli hissetmen benim için sıradan şeyler değil.",
      "Birtanem, sana olan sevgim yalnızca güzel günlerde, keyfimiz yerindeyken ya da birbirimize güzel sözler söylerken var olan bir şey değil. Ben seni hayatımın her hâlinde istiyorum. İyi olduğun günlerde sevincini paylaşmak, zorlandığın günlerde yükünü hafifletmek, kendini kötü hissettiğinde yanında olduğunu sana hissettirmek istiyorum. Senin hayatında yalnızca seni güldüren biri değil, ihtiyaç duyduğunda güvenle yaslanabileceğin insan da olmak istiyorum.",
      "Aramızda bazı şeylerin eskisi kadar kolay hissettirmediğinin, bazı duyguların ve güvenin zaman zaman incinebildiğinin farkındayım. Bunu birkaç güzel cümleyle geçiştirmek ya da sana her şeyin hemen düzeleceğini söylemek istemiyorum. Çünkü senin bana duyduğun güven benim için çok kıymetli. Eğer bu güvenin bir kısmını eksilttiysem onu yeniden kazanmanın benim sorumluluğum olduğunu biliyorum. Belki bunun için zamana ihtiyacımız olacak, belki aynı şeyi defalarca davranışlarımla göstermem gerekecek. Ben bundan kaçmak istemiyorum. Sana verdiğim değeri yalnızca anlatmak değil, sana yaşatmak istiyorum. Bir gün geriye dönüp baktığında, kırılan yerlerin gerçekten onarıldığını ve sevgimin sözde kalmadığını hissetmeni istiyorum.",
      "Seni çok seviyorum benim güzel kelebeğim. Bunu yalnızca şu an aramız limoni olduğu için söylemiyorum. Sen benim hayatımda olduğun için, seni tanıdığım için, seninle bir gelecek hayal edebildiğim için seviyorum. Senin gülüşünü, sesini, bana kendini anlatışını, bazen küçücük bir şeyle bile günümü güzelleştirişini. Seni sen yapan şeyleri seviyorum. Ve bütün bunların yanında, sana karşı daha dikkatli olmayı, seni daha iyi anlamayı ve sevgimi sana daha doğru hissettirmeyi de istiyorum.",
      "Ben senin kalbinde güzel bir yerim olsun istiyorum hayatım. Sadece beni sevdiğin için değil, bana güvendiğin, ihtiyaç duyduğunda yanında bulduğun ve kendini benimle huzurlu hissettiğin için de. Bunun bir anda olmayacağını biliyorum ama sana bunu hissettirmekten vazgeçmeyeceğim.",
      "İyi ki hayatımdasın canımın içi. Senin benim için ne kadar kıymetli olduğunu bazen kelimelerle anlatmak yetmiyor. Umarım bundan sonra bunu sana daha çok davranışlarımla gösterebilirim. Çünkü sen benim için yalnızca çok sevdiğim kadın değil, sevgisine özen göstermek ve kalbini incitmemek için daha iyisini öğrenmek istediğim insansın.",
    ],
    closing: "Seni çok seviyorum birtanem. Hem bugün hem de birlikte yaşayacağımız bütün yarınlarda 🩵",
    signature: "Yusuf",
  },
  {
    id: "2026-10-11",
    title: "Yanındayım",
    date: "11 Ekim 2026",
    dateTime: "2026-10-11",
    music: {
      url: "https://youtu.be/oKJqORouB8w",
      videoId: "oKJqORouB8w",
      endSec: 225, // 3:45
    },
    greeting: "Hayatımın anlamı, birtanecik sevdiğim…",
    body: [
      "Öncelikle şunu bilmeni istiyorum hayatım, bugün konuştuklarımızın seni bu kadar üzmesini ben de istemezdim. Seni kırmak, kendini değersiz hissetmene sebep olmak ya da sana senden uzaklaşmak istediğimi düşündürmek benim isteyeceğim en son şeylerden biri. Çünkü ben senden uzaklaşmak istediğimi söylemedim. Ben, bazı şeyler yüzünden kendimi senden uzaklaştırılıyormuş gibi hissettiğimi anlatmaya çalıştım. Belki bunu anlatırken kendimi doğru ifade edemedim, belki ikimiz de birbirimizi anlamakta zorlandık ama içimde olan şey senin düşündüğün gibi senden vazgeçmek değildi.",
      "İzmir'e gelmek için sana müsait olup olmadığını sorduğumda aslında seninle görüşmeyi istiyordum. Seni görmek, seninle vakit geçirmek, biraz olsun yanında olmak istiyordum. Sana bunu sorarken senden gelecek cevabı da önemsiyordum. Çünkü insan sevdiği kişiyi görmek istediğinde yalnızca bir plan yapmıyor, o kişinin de kendisini görmek isteyip istemediğini merak ediyor. Ben de senin beni görmek istediğini hissetmek istedim. Bana “bakarız” dediğinde ne düşüneceğimi bilemedim. Belki senin aklında bambaşka şeyler vardı, belki beni kendimi mecbur hissetmekten korumaya çalışıyordun. Ama ben o an senin beni görmek isteyip istemediğini anlayamadım. Sonra da bunu sana kendi kırgınlığımın içinden anlatmaya çalıştım.",
      "Ben seninle bir şeyleri zorla yaşamak istemiyorum. Beni görmek zorundaymışsın, benim için bir şey yapmak zorundaymışsın ya da sırf söz verdin diye bir planı gerçekleştirmek zorundaymışsın gibi hissetmeni de istemem. Benim istediğim şey bunların mecburiyetten değil, ikimizin de içinden gelerek olması. Senin de benimle görüşmek istemen, benimle vakit geçirmekten mutlu olman, bazen senin de beni görmek için heveslenmen. Bunlar benim için kıymetli. Çünkü ben senin hayatında yalnızca yerine getirilmesi gereken bir sözün ya da yapılması gereken bir planın parçası olmak istemiyorum. Senin kendi isteğinle yanında tuttuğun, varlığına sevindiğin insan olmak istiyorum. Tıpkı benim seni kendi hayatımda istediğim gibi.",
      "Defalarca kez söylediğim gibi herhangi bir şey seni sevmediğim ya da senden vazgeçebileceğim anlamına gelmiyor. Tam tersine, sen benim için önemli olduğundan bu kadar çok takılıyorum sözlerine. Herhangi biriyle aramda böyle bir şey yaşasam belki üzerinde bu kadar durmam. Ama söz konusu sen olduğunda bazı şeyler içime dokunuyor. Çünkü ben seninle aramızdaki bağı önemsiyorum. Seninle geçirdiğim zamanı, yaptığımız planları, konuşmalarımızı, birbirimize anlattığımız küçücük şeyleri bile önemsiyorum. Seni hayatımda öylesine bulunan biri olarak görmüyorum ki seninle ilgili hissettiklerim de öylesine olsun.",
      "Bugün seni üzdüğüm için gerçekten üzgünüm. Özellikle de sözlerimin sende benden uzaklaşıyormuşum gibi bir his bırakmasına üzüldüm. Çünkü benim anlatmaya çalıştığım şey bu değildi. Ben seninle arama mesafe koymak değil, aramızdaki mesafenin neden oluştuğunu anlamak istiyorum. Aramızda mesafe oluştu derken telefonu kapatmaktan bahsediyorum. Bunu dert edinip aramıza bir mesafe koymaktan bahsetmiyorum.",
      "Seni seviyorum Zehram. Bunu yalnızca güzel günlerimizde değil, birbirimizi anlamakta zorlandığımız zamanlarda da bilmeni istiyorum. Benim için değerin bir tartışmayla, yanlış anlaşılmayla ya da bir kırgınlıkla değişemez. Sen benim hayatımda çok özel bir yere sahipsin.",
      "Ben seninle güzel günler yaşamak istiyorum. Birlikte planlar yapmak, birbirimizi görmek için heyecanlanmak, sıradan bir günü bile güzel bir anıya çevirmek istiyorum. Bazen senin bana, bazen benim sana koşarak geldiğimiz; ikimizin de kendini sevildiği kadar istendiğini de hissettiği bir ilişkimiz olsun istiyorum. Çünkü benim hayalim yalnızca birbirimizi sevmemiz değil, bu sevgiyi birbirimize hissettirebilmemiz.",
      "Seni çok seviyorum, canımın içi. Bugün yaşadığımız kırgınlığın sana olan sevgimi değiştirmediğini, senden uzaklaşmak istemediğimi ve aslında seninle aramızdaki şeyin daha güzel olmasını istediğimi bu mektupta tekrar tekrar dile getirmeye çalıştım.",
      "Her ne olursa olsun hiçbir şeyi tek başına çözmek zorunda değilsin. Her ne olursa olsun her zaman senin yanındayım. Buna inanmıyorsun şuan için farkındayım. Zamanla anlarsın.",
      "Son olarak misafirlerin suyunu yemeğini veriyorum demek benim için çok ayıp bir şey. Misafir dediğin evine gelen kişi hoş karşılanır , ikramda bulunulur vs. Bunun aksini yaptığını düşünmüyorum ama dediğim gibi ben bunu senden duymayı hiç beklemezdim.",
    ],
    closing: "Seni çok seviyorum, birtanem.",
    signature: "Yusuf",
  },
  {
    id: "2026-09-15",
    title: "100. Gün",
    date: "15 Eylül 2026",
    dateTime: "2026-09-15",
    music: {
      url: "https://www.youtube.com/watch?v=BkuGka1NNCc",
      videoId: "BkuGka1NNCc",
      endSec: 224, // 3:44
    },
    greeting: "Sevdiceğim ;",
    body: [
      "Bugün 100. günümüz. Hayatımın şuan için en güzel 100 günü. Bir süredir mektuplarım nerde diye soruyorsun. Mektupların bende hayatımın anlamı.",
      "Dün ve bugün çok yoğun bir süreçteydim. sana bunu anlatmak için çok sabırsızlanıyorum. Ama şimdi konumu bu değil.",
      "Seni ilk gördüğüm andan itibaren inşallah diye dua ettim. İnşallah anlaşırız. İnşallah beni sever. İnşallah benden hoşlanır vs. vs. Bugün çok şükür rabbim dualarımı kabul etmiş ve 100 gündür bir tanemle geçmiş.",
      "Sen benim için çok özelsin. Seni çok seviyorum. İyiki hayatımın bu 100 günü senle geçti. Her anı harika her anı çok güzeldi. Eğer hayırlısı ise rabbim ortak bir hayat yaşamamızı nasip etsin. Bu 100 günde anladığın en önemli şey. Seni ne kadar çok sevdiğim.",
    ],
    closing: "Seni çok seviyorum sevdiceğim.",
    signature: "Yusuf",
  },
  {
    id: "2026-09-10",
    title: "Telafi",
    date: "10 Eylül 2026",
    dateTime: "2026-09-10",
    music: {
      url: "https://www.youtube.com/watch?v=BkuGka1NNCc",
      videoId: "BkuGka1NNCc",
      endSec: 224, // 3:44
    },
    greeting: "Benim biricik sevdiğim.",
    body: [
      "Normalde mektuplarımda serzenişte bulunmam ama bu hafta beni biraz fazla üzdün. Ama çok şükür şuan için aramız çok iyi.",
      "Yarın annenin sonucunu öğreneceksin. Bu süreçte ilk süreçte yaptığımı asla tekrar etmeden çok bişeyden anlamasam da elimden geldiğince yanında olmaya çalıştım.İnşallah rabbim hayırlı haberler almayı nasip eder.",
      "Canımın içi , herşeyim insan her türlü hata yapabilir. Genelde de bunların dönüşü olur. Ama benimkinin pek dönüşü yok gibi. Zamanı geri alamıyorum. Ama bilmeni isterim ki , senle sadece iki anımın olmamasını istemezdim. Biride annenin ameliyat günü.Bazen mantıklı olayım derken saçmalıyorum. Hayatımın anlamı sen bana senden bazı şeyleri beklemiyorum dediğinde için sıkılıyor. Ama hak veriyorum. Ama ne olursa olsun yanında olavağımı bil.",
      "Canımın içi inşallah bununda üstesinde beraber geliriz. Seni her zaman çok sevdim ve seveceğim.",
    ],
    closing: "",
    signature: "Yusuf",
  },
  {
    id: "2026-09-03",
    title: "Huysuz ZRT",
    date: "3 Eylül 2026",
    dateTime: "2026-09-03",
    music: {
      url: "https://www.youtube.com/watch?v=BkuGka1NNCc",
      videoId: "BkuGka1NNCc",
      endSec: 224, // 3:44
    },
    greeting: "Hayatım,",
    body: [
      "Bu hafta birbirimizi kırdığımız , yanlış anladığımız ve birbirimizi istemeden üzdüğümüz zamanlar oldu.",
      "Ben kendi adıma  seni yeterince dinlemeden, kendimi anlatmaya fazla odaklandığımın farkındayım. Bazen haklı çıkmaya çalışırken senin ne hissettiğini ikinci plana attıyorum.",
      "Bu gerçekten doğru değil ama ben bizim için bir gelecek planı yapmaya çalışıyorum. Malesef ki bu pek kolay olmuyor.",
      "Seni kırmayı hiç istemiyorum. Ama bundan daha fazla ne istemiyorsun dersen. Senin benden  uzaklaşman derim.",
      "Ben seninle herşeyi aşabileceğimi düşünüyorum. her ne kadar kabul etmesende ben sırtımı sana dayamak senden güç alabileceğimi bilmek istiyorum",
      "Ben senden asla mükemmel olmanı beklemiyorum. Sende benden bunu beklemiyorsun. Ama bu hafta bir konuda eminim ki biz uzaklaşınca kavga ediyoruz.Ama ne olursa olsun",
    ],
    closing: [
      "Seni çook seviyorum.",
      "Bu hiçbir zaman değişmeyecek.",
    ],
    signature: "Yusuf",
  },
  {
    id: "2026-08-25",
    title: "Geç Mektup",
    date: "25 Ağustos 2026",
    dateTime: "2026-08-25",
    music: {
      url: "https://www.youtube.com/watch?v=BkuGka1NNCc",
      videoId: "BkuGka1NNCc",
      endSec: 224, // 3:44
    },
    greeting: "Zehra’m,",
    body: [
      "Bu mektubu sana geç yazıyorum. Sebebi izmirde olmam ama keşke önceden yazsaydım. Hayatımın anlamı seninle konuşmaya başladığımız günden itibaren bugüne kadar olan süreci hayal bile edemezdim.",
      "Seni tanıdıkça sadece sevdiğim bir insanı değil , hayatımda gerçekten olsun dediğim ve istediğin biri olduğuna eminim. Seninle konuştuğum dinlediğim ve sadece gözlerine baktığım zamanlar benim için çok kıymetli.",
      "İzmirde sana söylediğim gibi. Ben hayatımı paylaşabileceğim bir yol arkadaşımı bulmuş gibi hissediyorum.",
      "Daha yolun çok başındayız. Önümüzde inşallah çok güzel zamanlarımız olacak.",
      "7 Hazirandan bugüne kadar birgün bile aklımdan çıkmadın",
      "İyiki seni tanımışım.",
      "İyiki hayatımdasın.",
    ],
    closing: "Seni çok seviyorum.",
    signature: "Yusuf",
  },
  {
    id: "2026-08-15",
    title: "Son 6 Gün",
    date: "15 Ağustos 2026",
    dateTime: "2026-08-15",
    music: {
      url: "https://www.youtube.com/watch?v=WZemo2VoD4k",
      videoId: "WZemo2VoD4k",
      endSec: 265, // 4:25
    },
    greeting: "Zehra'm,",
    body: [
      "İzmir'e gelmeme altı gün kaldı.",
      "Ve sanırım bu sefer ilk gelişimden daha farklı bir heyecan var içimde. Çünkü artık seni ilk defa görmeye gitmiyorum. Seni tanıyorum, seni özlüyorum ve şimdi ikinci kez yanına geliyorum.",
      "Gerçi sen bana \"Seni görünce tanımam belki.\" diyorsun ya...",
      "Sen hiç merak etme, ben seni görünce tanırım. 😂",
      "Hatta sen beni tanımasan bile ben seni tanırım. O kadarını da kendime güveniyorum artık. Hem zaten seni ilk gördüğümde de tanımıştım. Şimdi aradan geçen bunca konuşmadan, bunca zamandan sonra seni tanımamam mümkün mü?",
      "7 Haziran'dan bugüne kadar düşündüğümde, aslında ne kadar çok şey yaşadığımızı fark ediyorum.",
      "Bir insanla konuşmaya başladık ve fark etmeden birbirimizin günlük hayatının içine girdik. Sonra konuşmalar uzadı, geceler uzadı, birbirimize anlatacak şeyler hiç bitmedi. Bir noktadan sonra gün içerisinde yaşadığım bir şeyi sana anlatmak istemeye, senin ne düşündüğünü merak etmeye başladım.",
      "Sonra seni gördüm.",
      "Ve bütün o konuşmaların karşısında gerçek bir Zehra vardı.",
      "İlk buluşmadan sonra da benim için bir şey değişti. Seni sadece konuştuğum bir insan olarak değil, gerçekten hayatımda görmek istediğim bir kadın olarak görmeye başladım.",
      "Şimdi ikinci kez İzmir'e gelirken bunu çok daha net hissediyorum.",
      "Seni görmek için gün sayıyorum.",
      "Seninle birkaç gün geçirmek, yine saatlerce konuşmak, birlikte bir yerlere gitmek, yemek yemek, yürümek, gülmek... Bunların hiçbirinin benim için küçük bir anlamı yok.",
      "Ben seninle vakit geçirmekten gerçekten çok büyük bir mutluluk duyuyorum.",
      "Hatta bazen sadece seninle konuşmuş olmak bile günümü güzelleştiriyor.",
      "Bunu özellikle söylemek istiyorum çünkü benim için senin hayatımdaki yerin artık normal bir yer değil.",
      "Aklımda herkesin girebildiği bir bölüm var.",
      "Bir de senin için ayrılmış, kimsenin yerini alamayacağı, sadece sana ait bir yer var.",
      "Sen tam olarak oradasın.",
      "Aklımın en derininde, kendime bile her zaman anlatamadığım bir yerde.",
      "Oraya seni ben koydum.",
      "Ve oradaki yerini de başka hiçbir şeyle doldurmak istemiyorum.",
      "Belki sana bazen bunu yeterince belli edemiyorum. Belki bazı şeyleri söylerken istediğim kadar düzgün ifade edemiyorum. Ama sana karşı hissettiğim şeyin ne kadar büyüdüğünü ben kendi içimde çok net görüyorum.",
      "Çünkü seni düşünmediğim bir gün neredeyse yok.",
      "Bir şey olduğunda sana anlatmak istiyorum.",
      "Bir şey gördüğümde senin ne diyeceğini düşünüyorum.",
      "Bir yere gittiğimde sen olsan ne yapardın diye aklımdan geçiriyorum.",
      "Ve bazen hiçbir sebep yokken sadece seni özlüyorum.",
      "Bütün bunların benim için ne anlama geldiğini artık biliyorum.",
      "Ben seni çok seviyorum.",
      "Ayrıca seninle geçirdiğim hiçbir zamandan pişman değilim.",
      "Her şeyin çok güzel olduğu zamanlarımız da oldu, ikimizin de birbirini anlamakta zorlandığı zamanlarımız da. Bazen birbirimizi kırdık, bazen saçma sapan şeylerin içinde kaldık.",
      "Ama bugün dönüp baktığımda bazı durumların haricinde hiçbirine \"Keşke yaşanmasaydı.\" demiyorum.",
      "Çünkü bütün bunların içerisinde seni tanıdım.",
      "Seni biraz daha anladım.",
      "Kendimi de biraz daha tanıdım.",
      "Ve bütün bunların sonunda sevgim sana karşı asla eksilmedi.",
      "Tam tersine.",
      "Daha da büyüdü.",
      "Şimdi geleceği düşündüğümde de seni orada görmek bana çok normal geliyor.",
      "Hatta bazen kendimi yakalıyorum; daha ortada hiçbir şey yokken bile seninle ileride nasıl bir hayatımız olur diye düşünüyorum.",
      "Birlikte yaşayacağımız evi, beraber kahvaltı etmeyi, gün sonunda birbirimize günümüzü anlatmayı...",
      "Ama benim asıl istediğim bunların kendisi değil.",
      "Ben hayatın kendisini seninle paylaşmak istiyorum.",
      "İyi bir günüm olduğunda da sen ol.",
      "Canım bir şey istediğinde de sen ol.",
      "Bir yere gitmek istediğimde de sen ol.",
      "Yıllar sonra bile başıma gelen saçma bir şeyi ilk sana anlatmak isteyeyim.",
      "Benim için gelecek fikrinin güzel tarafı bu.",
      "İçinde sen olması.",
      "Ve galiba bu yüzden İzmir'e ikinci kez geliyor olmak benim için sadece birkaç gün birlikte vakit geçirmek değil.",
      "Ben o birkaç günü çok önemsiyorum.",
      "Çünkü seni özledim.",
      "Seni görmek istiyorum.",
      "Yüzüne bakmak, yanında oturmak ve yine saatlerce konuşmak istiyorum.",
      "Altı gün sonra bunların hepsi gerçek olacak.",
      "Ve sen o gün beni görüp \"Bu kimdi ya?\" falan dersen gerçekten çok gülerim.",
      "Ama ben seni görünce kesin tanırım.",
      "Hem de hiç düşünmeden.",
      "Çünkü sen artık benim için sadece yüzünü bildiğim biri değilsin.",
      "Sen benim zihnimin en derininde kendine ait bir yeri olan kadınsın.",
      "Ve senin yerinin başka biriyle doldurulması gibi bir ihtimal de yok.",
      "Ben seni çok seviyorum Zehra.",
      "Bazen bunu tek bir cümleyle anlatmaya çalışıyorum ama yetmiyor.",
      "O yüzden bugün sadece şunu bilmeni istiyorum:",
      "7 Haziran'dan bugüne hayatımda seninle ilgili biriken ne varsa, hepsinin toplamı benim için çok değerli.",
      "Konuşmalarımız, gecelerimiz, ilk buluşmamız, birlikte geçirdiğimiz zamanlar, seni özlediğim günler, seni düşündüğüm anlar...",
      "Hepsi.",
      "Ve şimdi ikinci kez yanına geliyorum.",
      "Bu defa seni tanımaya değil.",
      "Seni özlemiş olarak geliyorum.",
    ],
    closing: [
      "Altı gün sonra görüşürüz güzelim.",
      "Ve merak etme...",
      "Ben seni tanırım. ❤️",
    ],
    signature: "Yusuf",
  },
  {
    id: "2026-08-09",
    title: "İkinci Ayımız <3",
    date: "9 Ağustos 2026",
    dateTime: "2026-08-09",
    music: {
      url: "https://www.youtube.com/watch?v=cEXdef-P-IY",
      videoId: "cEXdef-P-IY",
      endSec: 245, // 4:05
    },
    greeting: "Zehra,",
    body: [
      "Sana bu kez seni ne kadar sevdiğimi anlatmaya çalışmak yerine, sende sevdiğim şeyleri anlatmak istiyorum.",
      "Çünkü bazen bir insanı sevmenin sebebi tek bir şey olmuyor. Bir bakışı, bir cümlesi, bir düşüncesi, bir tepkisi, hatta bazen hiçbir şey yapmadan sadece hayatında oluşu bile insanın içinde bir yere dokunuyor.",
      "Sende benim için böyle olan çok fazla şey var.",
      "Mesela sen bir şey anlatırken konuyu anlatış biçimini seviyorum. Bir şeyi gerçekten önemsediğinde sesindeki değişikliği seviyorum. Bir konu hakkında düşünürken o kendine has ciddiyetini seviyorum. Bir şey hoşuna gittiğinde bunu belli edişini seviyorum. Bazen hiç farkında olmadan yaptığın küçük şeyleri bile seviyorum.",
      "Belki sen bunların çoğunu kendinde fark etmiyorsun.",
      "Ben fark ediyorum.",
      "Ve galiba seni tanımanın benim için en güzel taraflarından biri de bu. Seni sadece herkesin gördüğü hâlinle değil, zaman içerisinde fark ettiğim küçük ayrıntılarınla tanımak.",
      "Bir insanın güzelliğinin sadece yüzünde olmadığını sen bana çok güzel gösterdin.",
      "Seninle konuşurken bazen bir konudan diğerine geçiyoruz ve konuşmanın nereye gittiğini ikimiz de bilmiyoruz. Ama ben o anları seviyorum. Çünkü seninle konuşmanın güzel tarafı, her zaman önemli bir şey konuşmamız değil. Seninle konuşuyor olmam.",
      "Bazen telefonu kapatmak istemediğimiz o geceleri düşünüyorum.",
      "Aslında ortada olağanüstü bir şey yok. İki insan konuşuyor. Sonra birimiz yoruluyor, sesi yavaşlıyor, cümleler azalıyor. Ama ben o anlarda bile kendimi çok huzurlu hissediyorum.",
      "Bir insanın sesini duymanın insana bu kadar iyi gelebileceğini bilmiyordum.",
      "Şimdi biliyorum.",
      "Seninle ilgili sevdiğim başka bir şey de şu:",
      'Sen benim hayatıma girdiğinden beri bazı şeylere bakışım değişti. Gün içerisinde başıma gelen bir şeyi yaşarken, "Bunu Zehra\'ya anlatsam ne derdi?" diye düşündüğüm oluyor. Bir şey gördüğümde "Bunu kesin ona göndermeliyim." dediğim oluyor.',
      "Yani sen sadece konuştuğum biri olmadın.",
      "Düşüncelerimin arasına girdin.",
      "Ve bunu nasıl yaptığını bile anlamadım.",
      "Belki de seni benim için bu kadar özel yapan şeylerden biri de bu. Seni düşündüğümde içimde yalnızca özlemek olmuyor; sana anlatmak istediğim şeyler, birlikte yapmak istediğim şeyler, paylaşmak istediğim anlar geliyor aklıma.",
      "Sana baktığımda sadece sevdiğim bir kadını görmüyorum. Aynı zamanda yanında kendim olabildiğim, saatlerce konuşabildiğim, merak ettiğim, öğrenmek istediğim ve hayatını gerçekten önemsemeye başladığım bir insan görüyorum.",
      "Ben seni değiştirmek istemiyorum.",
      "Seni kendime benzetmek de istemiyorum.",
      "Senin Zehra olmanı seviyorum.",
      "Kendi düşüncelerinle, kendi karakterinle, kendi hayallerinle, kendi doğrularınla...",
      'Hatta belki seni sevmenin en güzel taraflarından biri de bu. Seni tanıdıkça, "Benim istediğim insan tam olarak böyle olmalı." diye bir kalıba sokmak yerine, sen olduğun için seni sevmeyi öğreniyorum.',
      "Zehra, bazen seni düşünürken geleceğin çok uzak bir şey olmadığını hissediyorum.",
      "Çünkü benim aklımdaki gelecek, büyük ve gösterişli şeylerden oluşmuyor.",
      "Birlikte geçirilen sıradan sabahlar geliyor aklıma.",
      "Aynı masada oturup kahvaltı etmek, gün içerisinde birbirimize küçük şeyler anlatmak, akşam eve geldiğimizde birbirimizin gününü sormak, yorulduğumuzda yan yana sessizce oturmak...",
      "Bir gün seninle yaşlanmayı düşündüğümde beni mutlu eden şey tam olarak bunlar.",
      "Yıllar geçmesine rağmen sana gün içerisinde başıma gelen saçma bir şeyi anlatmak istemek.",
      "Birlikte güldüğümüz şeyleri yıllar sonra bile hatırlamak.",
      "Bir yere gittiğimizde yine birbirimize dönüp fikir sormak.",
      "Ve bütün bunların arasında, hayatın içinde birbirimizin en yakını olmak.",
      "Ben aslında böyle bir ömür istiyorum.",
      "İçinde sen olan, seninle anlam kazanan bir hayat.",
      "Bugün sana bunları yazarken içimden geçen en basit şey ise şu:",
      "Seni hayatımda çok özel bir yere koydum Zehra.",
      "Seni özlediğimde bunu bütün kalbimle hissediyorum. Seni gördüğümde içimde oluşan mutluluğu tarif etmekte zorlanıyorum. Sesini duyduğumda günümün değiştiğini fark ediyorum.",
      "Ve bütün bunların arasında sana karşı hissettiğim şey her geçen gün biraz daha derinleşiyor.",
      "Belki sana her şeyi her zaman istediğim kadar güzel anlatamıyorum.",
      "Ama sana verdiğim değerin ne kadar büyük olduğunu bilmeni istiyorum.",
      "Çünkü sen benim için yalnızca güzel günlerimde hatırladığım biri değilsin.",
      "Hayatımın içinde yerini çoktan almış, varlığına alıştığım ve yokluğunu hissettiğim insansın.",
      "Seni seviyorum Zehra.",
      "Sana karşı hissettiğim şeyin en güzel tarafı da, bunu her gün yeniden hissetmem.",
      "Bazen bir mesajında, bazen sesinde, bazen bir bakışında, bazen de seni özlediğimi fark ettiğim o küçücük anda...",
      "Ve sanırım sana söylemek istediğim son şey şu:",
      "Ben hayatımın güzel taraflarını seninle paylaşmak istiyorum.",
      "Sevincimi, heyecanımı, hayallerimi, sıradan günlerimi...",
      "Birlikte biriktireceğimiz anıları düşünüyorum.",
      'Ve bütün bunların içinde en çok da, yıllar sonra bugünleri hatırlayıp "İyi ki birbirimizi bulmuşuz." diyebilmeyi istiyorum.',
      "İyi ki varsın Zehra.",
      "İyi ki hayatımdasın.",
    ],
    closing: "Seni çok seviyorum.",
    signature: "Yusuf",
  },
  {
    id: "2026-08-02",
    title: "56. Gün",
    date: "2 Ağustos 2026",
    dateTime: "2026-08-02",
    music: { videoId: "B9IyTw2lWco", endSec: 144 }, // 2:24
    greeting: "Canım Zehra,",
    body: [
      "Bazen düşünüyorum da…",
      "Hayatımın sadece elli altı günü değişmedi. Hayatıma bambaşka bir insan girdi.",
      "Daha birkaç ay önce birbirimizin varlığından bile habersizdik. Şimdi ise gün içinde yaşadığım en küçük şeyi bile sana anlatmak istiyorum. Güzel bir şey olduğunda ilk sen aklıma geliyorsun, canımı sıkan bir şey olduğunda yine seninle paylaşmak istiyorum. Farkında olmadan hayatımın en doğal parçası hâline geldin.",
      "Mesafeler var, kilometreler var… Ama buna rağmen elli altı gündür neredeyse tek bir gün bile geçmedi ki seni düşünmeyeyim. Bazen sabah gözümü açınca, bazen uzun bir yolculukta, bazen gece uyumadan hemen önce… Günün mutlaka bir yerinde aklım senden geçiyor.",
      "İnsan her gün aynı kişiyi düşünüyorsa, bunun adı artık alışkanlık değil; gönülden değer vermektir.",
      "Seninle konuşurken zamanın nasıl geçtiğini anlamıyorum. Bazen saatlerce konuşuyoruz, bazen birkaç dakika… Ama süre hiçbir zaman önemli olmuyor. Çünkü bana iyi gelen şey konuşmanın uzunluğu değil, konuştuğum kişinin sen olman.",
      'İlk kez yüz yüze geldiğimiz günü düşündükçe hâlâ gülümsüyorum. O gün sadece seni görmedim; yazışmaların arkasındaki insanı tanıdım. Gözlerine bakınca, sesini karşımda duyunca, yürüyüşünü izleyince içimde tek bir düşünce oluştu: "İyi ki bu yola çıkmışım."',
      "O günden sonra seni sadece daha çok tanımak istemedim. Hayatımın içinde daha fazla görmek istedim.",
      "Ben seni bugünün heyecanıyla sevmiyorum. Ben seni geleceği düşünerek seviyorum.",
      "Bir gün aynı sofrada kahvaltı etmeyi, akşam eve döndüğümde kapıyı senin açmanı, yorgun geçen bir günün sonunda aynı salonda oturup hiçbir şey konuşmadan bile huzur bulmayı hayal ediyorum. Çünkü bana göre mutluluk büyük olaylarda değil, aynı hayatı paylaşabildiğin doğru insanın yanında saklı.",
      "Elbette her ilişkide olduğu gibi biz de bazen kırılıyoruz. Bazen yanlış anlıyoruz, bazen yanlış anlaşılıyoruz. Ama dikkat ettin mi? Günü küs bitiremiyoruz. İçimiz rahat etmiyor. Bu bile bana, birbirimizin hayatındaki yerimizi anlatmaya yetiyor.",
      "Ben kusursuz biri değilim. Sen de değilsin. Belki daha çok hata yapacağız. Belki yine canımızı sıkan günler olacak. Ama benim inandığım şey şu: İki insan birbirini gerçekten seviyorsa, sorunlar onları birbirinden uzaklaştırmak yerine birbirini daha iyi anlamaya vesile olmalı.",
      "Sana bir şeyi de bütün samimiyetimle söylemek istiyorum.",
      'Bazen "Herkes herkesten vazgeçebilir." diyorsun. Bu cümleyi her duyduğumda içimde bir boşluk oluşuyor. Çünkü ben aramızdaki ilişkiye hiçbir zaman böyle bakmadım.',
      "Benim için bir ilişki, denemek için girilen bir yol değil. Ben bir yola çıkacaksam, o yolu gerçekten yürümek için çıkarım. Daha en başından dönüş ihtimalini düşünerek adım atmam. Elbette hayatın ne getireceğini kimse bilemez ama benim sana olan hislerimin negatif olacağına inanmıyorum.",
      "Benim karakterimde bir yola ya girilir ya da girilmez. Eğer girdiysem, ilk zorlukta vazgeçmek benim dünyamda yoktur. Ben emek vermeye, anlamaya, sabretmeye ve birlikte yürümeye inanırım.",
      "Belki bu yüzden seni hayatımda sıradan biri olarak göremiyorum.",
      "Sana baktığımda sadece bugünü değil, yarını da düşünüyorum.",
      "Ve bunu sana bir yük olsun diye değil, sana verdiğim değerin büyüklüğünü bil diye söylüyorum.",
      "İyi ki hayatıma girdin.",
      "İyi ki seni tanıdım.",
      "İyi ki yollarımız kesişti.",
      'Umarım yıllar sonra dönüp bugüne baktığımızda, "İyi ki o gün birbirimizden vazgeçmemişiz." diyebilen iki insan oluruz.',
    ],
    closing: [
      "Seni çok seviyorum, Zehra.",
      "Ve Allah nasip ederse, bu sevgiyi sadece bugünde değil, bir ömürde yaşamak istiyorum.",
    ],
    signature: "Seni çok Seven Yusuf Salih",
  },
  {
    id: "2026-07-25",
    title: "İlk Mektup",
    date: "25 Temmuz 2026",
    dateTime: "2026-07-25",
    music: { videoId: "T1bDNsX6_lA", endSec: 64 }, // 1:04
    greeting: "Zehram,",
    body: [
      "Bu mektubu yazarken fark ettim ki sana olan sevgimi birkaç cümleyle anlatmak hiç kolay değil. Çünkü ben seni sadece güzel anlarımız için sevmedim. Seni, birlikte güldüğümüz kadar tartıştığımız, birbirimizi anlamaya çalışırken bazen yorulduğumuz ama yine de birbirimizden vazgeçmek istemediğimiz için de sevdim.",
      "Sen hayatıma girdiğinden beri birçok şeye farklı bakmaya başladım. Senin düşünme şeklin, değerlerine bağlı oluşun, işine olan emeğin ve en önemlisi karakterin bana her geçen gün seni biraz daha tanıma isteği verdi. Bazen aynı noktaya farklı yerlerden baktık, bazen birbirimizi kırdık. Ama hiçbir zaman içimdeki \"iyi ki seni tanımışım\" düşüncesi değişmedi.",
      "Konuşmalarımıza dönüp baktığımda en çok dikkatimi çeken şey şu oldu: Aslında ikimiz de aynı şeyi istiyormuşuz. Birbirimizi kaybetmemek. Bazen bunu yanlış cümlelerle anlattık, bazen kırgınlıklarımız sevgimizin önüne geçti. Ama ne zaman birimiz üzülse, diğerimiz o kırgınlığı onarmaya çalıştı. Belki de sevginin en gerçek hâli tam olarak budur.",
      "Seni tarif edebilecek en doğru kelime belki de şu: Şansım . Hayatıma iyi ki dokundun. İyi ki seni tanıdım, iyi ki kalbimde sana ait bir yer oluştu. Bunun için her zaman Allah'a şükredeceğim. Eğer bu hayatta bana \"En gerçek hissettiğin duygu neydi?\" diye sorarlarsa, hiç düşünmeden \"Zehra'yı sevmek.\" derim.",
      "Ben geleceği düşündüğümde yanımda sadece sevdiğim bir kadını değil, birlikte güçleneceğim, birbirimizi tamamlayacağımız, iyi günde de zor günde de omuz omuza duracağımız bir hayat arkadaşı görüyorum. Seninle kurduğum hayaller; gösterişli oldukları için değil, içinde sen olduğun için güzel geliyor bana.",
      "Belki her zaman doğru cümleyi kuramadım, belki seni istemeden kırdığım anlar oldu. Bunun pişmanlığını hep taşıdım. Ama şunu bilmeni isterim ki sana duyduğum sevgi hiçbir zaman anlık bir heves olmadı. Seni tanıdıkça büyüyen, sana saygı duydukça derinleşen ve seni kaybetme ihtimalini düşündükçe kıymetini daha çok anladığım bir sevgi oldu.",
      "İyi ki yollarımız kesişti. Hayat beni nereye götürürse götürsün, kalbimde her zaman sana ayrılmış çok özel bir yer olacak. Ve eğer bir gün dönüp bu mektubu tekrar okursan, bil ki burada yazan her kelime, seni gerçekten seven bir kalbin en samimi hisleridir.",
    ],
    closing: "Seni çok seviyorum.",
    signature: "Seni çok Seven Yusuf Salih",
  },
];

let isOpen = false;
let isAnimating = false;
let ytPlayer = null;
let musicStarted = false;
let musicStopped = false;
let musicWanted = false;
let musicWatchTimer = null;
let ignoreEndedUntil = 0;
let letterRevealTimer = null;
let petalCleanupTimer = null;
let letters = [];
let activeLetterId = START_LETTER_ID;
let archiveOpen = false;

const PETAL_PALETTE = [
  ["#d7e8fb", "#7eafdf", "#3f74b5"],
  ["#c9dff7", "#6a9fd6", "#355f9c"],
  ["#e3f0fc", "#8fb8e4", "#4a7cbc"],
  ["#b9d4f0", "#5d92cb", "#2f5a94"],
  ["#cfe3f8", "#74a6d8", "#3a6aa8"],
];

const HEART_PALETTE = [
  ["#ffd0d8", "#e86b7f", "#b83d55"],
  ["#ffc4cf", "#df5f78", "#a8324c"],
  ["#f6c2dc", "#d86a9d", "#a63d6f"],
  ["#c9d9f5", "#7f9fd6", "#4b6eae"],
];

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createPetalSvg(colors) {
  const [hi, mid, deep] = colors;
  const id = `p${Math.random().toString(36).slice(2, 8)}`;
  return `
    <svg viewBox="0 0 48 68" aria-hidden="true">
      <defs>
        <linearGradient id="${id}" x1="18%" y1="8%" x2="82%" y2="92%">
          <stop offset="0%" stop-color="${hi}" />
          <stop offset="48%" stop-color="${mid}" />
          <stop offset="100%" stop-color="${deep}" />
        </linearGradient>
      </defs>
      <path
        fill="url(#${id})"
        d="M24.2 2.4C18.6 10.8 8.4 21.6 7.2 36.2c-1.1 13.4 7.8 24.8 17 28.6 9.2-3.8 18.1-15.2 17-28.6C40 21.6 29.8 10.8 24.2 2.4Z"
      />
      <path
        fill="rgba(255,255,255,0.34)"
        d="M18.4 14.2c-2.8 6.2-5.8 13.4-5.4 21.2 0.3 5.4 2.7 10.1 5.9 13.4-4.8-5.6-7.6-13.6-6.8-22.2 0.5-5.4 2.8-9.8 6.3-12.4Z"
      />
      <path
        fill="none"
        stroke="rgba(28,55,98,0.22)"
        stroke-width="1.1"
        d="M24.2 8.5c0 12.5-1.2 24.8-1.2 37.2"
      />
    </svg>
  `;
}

function createHeartSvg(colors) {
  const [hi, mid, deep] = colors;
  const id = `h${Math.random().toString(36).slice(2, 8)}`;
  return `
    <svg viewBox="0 0 48 44" aria-hidden="true">
      <defs>
        <linearGradient id="${id}" x1="20%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stop-color="${hi}" />
          <stop offset="46%" stop-color="${mid}" />
          <stop offset="100%" stop-color="${deep}" />
        </linearGradient>
      </defs>
      <path
        fill="url(#${id})"
        d="M24 41.2C10.4 31.2 2.8 23.1 2.8 14.6 2.8 8.1 7.8 3.4 14 3.4c3.7 0 7.1 1.8 10 4.6 2.9-2.8 6.3-4.6 10-4.6 6.2 0 11.2 4.7 11.2 11.2 0 8.5-7.6 16.6-21.2 26.6Z"
      />
      <path
        fill="rgba(255,255,255,0.32)"
        d="M14.6 8.2c-2.9 0.4-5.1 2.7-5.1 5.6 0 1.4 0.4 2.7 1.1 3.8 0.3-4.2 2.8-7.4 6.4-8.8-0.8-0.4-1.6-0.6-2.4-0.6Z"
      />
    </svg>
  `;
}

function clearPetals() {
  window.clearTimeout(petalCleanupTimer);
  if (!petalField) return;
  petalField.classList.remove("is-active");
  petalField.innerHTML = "";
}

function spawnPetalRain() {
  if (!petalField || prefersReducedMotion) return;

  clearPetals();
  petalField.classList.add("is-active");

  const mobile = window.matchMedia("(max-width: 640px)").matches;
  const count = mobile ? 18 : 26;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const isHeart = Math.random() < 0.34;
    const piece = document.createElement("span");
    piece.className = `fall-piece fall-${isHeart ? "heart" : "petal"}`;
    piece.innerHTML = isHeart
      ? createHeartSvg(pick(HEART_PALETTE))
      : createPetalSvg(pick(PETAL_PALETTE));

    // En az 2x daha büyük yaprak / kalp
    const size = isHeart
      ? rand(mobile ? 30 : 36, mobile ? 52 : 64)
      : rand(mobile ? 34 : 40, mobile ? 68 : 82);

    piece.style.setProperty("--x", `${rand(6, 94)}%`);
    piece.style.setProperty("--size", `${size}px`);
    piece.style.setProperty("--delay", `${rand(0, 1.8)}s`);
    piece.style.setProperty("--duration", `${rand(mobile ? 6.4 : 6.8, mobile ? 9.2 : 10)}s`);
    piece.style.setProperty("--sway", `${rand(-22, 22)}px`);
    piece.style.setProperty("--drift", `${rand(-48, 48)}px`);
    piece.style.setProperty("--spin", `${rand(-140, 140)}deg`);
    piece.style.setProperty("--rot", `${rand(-28, 28)}deg`);
    piece.style.setProperty("--scale", `${rand(0.9, 1.12)}`);
    fragment.appendChild(piece);
  }

  petalField.appendChild(fragment);

  petalCleanupTimer = window.setTimeout(() => {
    clearPetals();
  }, PETAL_CLEANUP_MS);
}

function loadLetters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      letters = structuredClone(SEED_LETTERS);
      letters.sort((a, b) => String(b.dateTime).localeCompare(String(a.dateTime)));
      activeLetterId = START_LETTER_ID;
      saveLetters();
      return;
    }

    const parsed = JSON.parse(raw);
    const stored = Array.isArray(parsed.letters) ? parsed.letters : [];
    const byId = new Map(stored.map((item) => [item.id, item]));

    // Seed mektupları her zaman kaynak olsun (metin + müzik güncel kalsın)
    letters = SEED_LETTERS.map((seed) => {
      const existing = byId.get(seed.id);
      return existing ? { ...existing, ...seed } : structuredClone(seed);
    });

    // Seed dışında sonradan eklenen mektupları da tut
    for (const item of stored) {
      if (!letters.some((letterItem) => letterItem.id === item.id)) {
        letters.push(item);
      }
    }

    letters.sort((a, b) => String(b.dateTime).localeCompare(String(a.dateTime)));

    // Her girişte Geç Mektup'tan başla
    activeLetterId = letters.some((item) => item.id === START_LETTER_ID)
      ? START_LETTER_ID
      : letters[0]?.id || START_LETTER_ID;
    saveLetters();
  } catch (_) {
    letters = structuredClone(SEED_LETTERS);
    letters.sort((a, b) => String(b.dateTime).localeCompare(String(a.dateTime)));
    activeLetterId = START_LETTER_ID;
  }
}

function saveLetters() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        activeId: activeLetterId,
        letters,
      })
    );
  } catch (_) {
    /* private mode / quota */
  }
}

function hasWonMillionaire() {
  return getMillionaireBest() >= 20;
}

function isLetterAvailable(item) {
  if (!item?.availableFrom) return true;
  return Date.now() >= Date.parse(item.availableFrom);
}

function getVisibleLetters() {
  return letters.filter(isLetterAvailable);
}

function getActiveLetter() {
  const visible = getVisibleLetters();
  return (
    visible.find((item) => item.id === activeLetterId) ||
    visible.find((item) => item.id === START_LETTER_ID) ||
    visible[0] ||
    SEED_LETTERS.find((item) => item.id === START_LETTER_ID) ||
    SEED_LETTERS[0]
  );
}

function scheduleLetterUnlocks() {
  for (const item of letters) {
    if (!item.availableFrom) continue;
    const delay = Date.parse(item.availableFrom) - Date.now();
    if (delay > 0 && delay < 2 ** 31 - 1) {
      window.setTimeout(renderArchiveList, delay + 500);
    }
  }
}

// Uyku/arka plandan dönen cihazlarda zamanlayıcı kaçabilir
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) renderArchiveList();
});

function isNewArchiveLetter(item) {
  return item.id === NEW_BADGE_LETTER_ID;
}

function getMusicConfig() {
  const current = getActiveLetter();
  const music = current?.music;
  if (!music) return null;

  const videoId = extractYouTubeId(music.url) || extractYouTubeId(music.videoId);
  if (!videoId) return null;

  return {
    videoId,
    endSec: Number(music.endSec) || DEFAULT_MUSIC.endSec,
  };
}

function extractYouTubeId(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";

  // Düz video id
  if (/^[\w-]{11}$/.test(raw)) return raw;

  try {
    const url = new URL(raw);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }
    const fromQuery = url.searchParams.get("v");
    if (fromQuery) return fromQuery;
    const parts = url.pathname.split("/").filter(Boolean);
    const embedIndex = parts.findIndex((part) => part === "embed" || part === "shorts");
    if (embedIndex >= 0 && parts[embedIndex + 1]) return parts[embedIndex + 1];
  } catch (_) {
    /* ignore */
  }

  const match = raw.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return match?.[1] || "";
}

function setLetterContent({
  date = "25 Temmuz 2026",
  dateTime = "2026-07-25",
  greeting = "Zehram,",
  body = [],
  closing = "Seni çok seviyorum.",
  signature = "Seni çok Seven Yusuf Salih",
  closingEmphasis = false,
} = {}) {
  const sheet = document.getElementById("letterContent");
  if (!sheet) return;

  const paragraphs = (Array.isArray(body) ? body : [body])
    .map((item) => {
      const text = typeof item === "string" ? item : item?.text;
      if (!text) return "";
      const emphasis = typeof item === "object" && item?.emphasis;
      return `<p${emphasis ? ' class="letter-emphasis"' : ""}>${escapeHtml(text)}</p>`;
    })
    .join("");

  const closingLines = (Array.isArray(closing) ? closing : [closing])
    .filter(Boolean)
    .map((line) => escapeHtml(line))
    .join("<br />");

  sheet.innerHTML = `
    <time class="letter-date" datetime="${escapeHtml(dateTime)}">${escapeHtml(date)}</time>
    <p class="letter-greeting">${escapeHtml(greeting)}</p>
    ${paragraphs}
    <p class="letter-closing${closingEmphasis ? " letter-emphasis" : ""}">
      ${closingLines}<br />
      <span class="signature">${escapeHtml(signature)}</span>
    </p>
  `;
}

function renderActiveLetter() {
  const current = getActiveLetter();
  if (!current) return;
  setLetterContent(current);
  const radiant = Boolean(current.radiant);
  document.getElementById("letter")?.classList.toggle("is-radiant", radiant);
  document.body.classList.toggle("letter-radiant", radiant);
  renderArchiveList();
}

function renderArchiveList() {
  if (!archiveList) return;

  archiveList.innerHTML = getVisibleLetters()
    .map((item) => {
      const isActive = item.id === activeLetterId;
      const isNew = isNewArchiveLetter(item);
      return `
        <li>
          <button
            type="button"
            class="archive-item${isActive ? " is-active" : ""}${isNew ? " is-new" : ""}${item.radiant ? " is-radiant" : ""}"
            data-letter-id="${escapeHtml(item.id)}"
            aria-current="${isActive ? "true" : "false"}"
          >
            <span class="archive-item-top">
              <span class="archive-item-title">${escapeHtml(item.title || item.date)}</span>
              ${isNew ? '<span class="archive-badge">Yeni</span>' : ""}
            </span>
            <span class="archive-item-date">${escapeHtml(item.date)}</span>
          </button>
        </li>
      `;
    })
    .join("");
}

function setArchiveOpen(open) {
  archiveOpen = open;
  document.body.classList.toggle("archive-open", open);
  archiveBtn?.setAttribute("aria-expanded", String(open));
  archivePanel?.setAttribute("aria-hidden", String(!open));
}

function selectLetter(id) {
  if (!getVisibleLetters().some((item) => item.id === id)) return;

  const changed = id !== activeLetterId;
  activeLetterId = id;
  saveLetters();
  renderActiveLetter();
  setArchiveOpen(false);

  if (letterSheet) {
    letterSheet.scrollTop = 0;
  }

  if (!isOpen) {
    setOpen(true);
    return;
  }

  if (changed) {
    playLetterMusic();
  }
}

function setOpen(open) {
  if (isAnimating || open === isOpen) return;

  isAnimating = true;
  isOpen = open;
  stage.classList.toggle("is-open", open);
  envelopeBtn.setAttribute("aria-expanded", String(open));
  envelopeBtn.setAttribute("aria-label", open ? "Zarfı kapat" : "Zarfı aç");
  letter.setAttribute("aria-hidden", String(!open));
  hint.textContent = open ? "" : "Zarfı açmak için dokun";

  window.clearTimeout(letterRevealTimer);

  if (open) {
    if (letterSheet) {
      letterSheet.scrollTop = 0;
    }

    stage.classList.remove("is-letter-ready");
    spawnPetalRain();
    playLetterMusic();

    const revealDelay = prefersReducedMotion ? 0 : LETTER_REVEAL_MS;
    letterRevealTimer = window.setTimeout(() => {
      stage.classList.add("is-letter-ready");
    }, revealDelay);

    window.setTimeout(() => {
      isAnimating = false;
    }, prefersReducedMotion ? 50 : 650);
    return;
  }

  stage.classList.remove("is-letter-ready");
  setArchiveOpen(false);
  pauseMusic();
  clearPetals();

  window.setTimeout(() => {
    isAnimating = false;
  }, 700);
}

envelopeBtn.addEventListener("click", (event) => {
  if (event.target.closest(".archive-menu") || event.target.closest("#archivePanel")) {
    return;
  }

  if (isOpen) {
    if (!event.target.closest(".letter-sheet")) {
      setOpen(false);
    }
    return;
  }

  setOpen(true);
});

letterSheet.addEventListener("click", (event) => {
  event.stopPropagation();
});

archiveBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  setArchiveOpen(!archiveOpen);
});

archiveList?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-letter-id]");
  if (!button) return;
  event.stopPropagation();
  selectLetter(button.getAttribute("data-letter-id"));
});

document.addEventListener("pointerdown", (event) => {
  if (archiveOpen && !event.target.closest(".archive-menu")) {
    setArchiveOpen(false);
  }

  if (!isOpen || isAnimating) return;
  if (event.target.closest(".letter-sheet")) return;
  if (event.target.closest(".archive-menu")) return;
  setOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (archiveOpen) {
      setArchiveOpen(false);
      return;
    }
    if (isOpen) {
      setOpen(false);
    }
  }
});

function clearMusicWatch() {
  if (musicWatchTimer) {
    window.clearInterval(musicWatchTimer);
    musicWatchTimer = null;
  }
}

function pauseMusic() {
  musicWanted = false;
  musicStarted = false;
  destroyMusicPlayer();
}

function stopMusic() {
  musicWanted = false;
  musicStopped = true;
  destroyMusicPlayer();
}

function watchMusicProgress() {
  if (musicWatchTimer || musicStopped || !ytPlayer || !isOpen) return;

  musicWatchTimer = window.setInterval(() => {
    try {
      const config = getMusicConfig();
      if (!config) {
        stopMusic();
        return;
      }
      const { endSec } = config;
      const current = ytPlayer.getCurrentTime?.() ?? 0;
      if (current >= endSec) {
        stopMusic();
      }
    } catch (_) {
      /* ignore */
    }
  }, 250);
}

function forcePlayMusic() {
  if (!ytPlayer || !isOpen || musicStopped) return;

  try {
    ytPlayer.unMute?.();
    ytPlayer.setVolume?.(100);
    ytPlayer.playVideo();
  } catch (_) {
    /* ignore */
  }
}

function destroyMusicPlayer() {
  clearMusicWatch();

  if (ytPlayer) {
    try {
      ytPlayer.destroy?.();
    } catch (_) {
      /* ignore */
    }
    ytPlayer = null;
  }

  const mount = document.querySelector(".music-embed");
  if (mount) {
    mount.innerHTML = '<div id="youtube-player"></div>';
  }
}

function playLetterMusic() {
  const config = getMusicConfig();
  if (!config) {
    pauseMusic();
    return;
  }

  musicWanted = true;
  musicStopped = false;
  musicStarted = false;
  ignoreEndedUntil = Date.now() + 2000;

  if (!window.YT || !window.YT.Player) {
    return;
  }

  const { videoId, endSec } = config;

  destroyMusicPlayer();

  ytPlayer = new YT.Player("youtube-player", {
    width: 320,
    height: 180,
    videoId,
    playerVars: {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      start: 0,
      end: endSec,
    },
    events: {
      onReady(event) {
        try {
          event.target.unMute();
          event.target.setVolume(100);
          event.target.playVideo();
        } catch (_) {
          /* ignore */
        }

        // Ses engellenirse mute -> play -> unmute
        window.setTimeout(() => {
          if (!musicWanted || musicStopped || !isOpen || !ytPlayer) return;
          try {
            if (ytPlayer.getPlayerState?.() !== 1) {
              ytPlayer.mute?.();
              ytPlayer.playVideo?.();
              window.setTimeout(() => {
                if (!musicWanted || musicStopped || !isOpen) return;
                forcePlayMusic();
              }, 400);
            }
          } catch (_) {
            /* ignore */
          }
        }, 500);
      },
      onStateChange: onPlayerStateChange,
    },
  });
}

function onPlayerStateChange(event) {
  // 1 = PLAYING
  if (event.data === 1) {
    musicStarted = true;
    try {
      ytPlayer.unMute?.();
      ytPlayer.setVolume?.(100);
    } catch (_) {
      /* ignore */
    }
    watchMusicProgress();
  }

  // 0 = ENDED
  if (event.data === 0) {
    if (Date.now() < ignoreEndedUntil) return;
    stopMusic();
  }
}

window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
  if (musicWanted && isOpen) {
    playLetterMusic();
  }
};

document.addEventListener("pointerdown", () => {
  if (isOpen && !musicStopped) forcePlayMusic();
});

document.addEventListener("keydown", () => {
  if (isOpen && !musicStopped) forcePlayMusic();
});

window.setLetterContent = setLetterContent;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const AMBIENT_HEART_PALETTE = [
  ["#e3f0fc", "#8fb8e4", "#4a7cbc"],
  ["#d7e8fb", "#7eafdf", "#3f74b5"],
  ["#cfe3f8", "#74a6d8", "#3a6aa8"],
  ["#c9d9f5", "#7f9fd6", "#4b6eae"],
  ["#eaf4ff", "#a6c8ec", "#5d8fcc"],
];
const AMBIENT_HEART_MAX = 16;

let countdownTimer = null;
let heartbeatTimer = null;
let ambientHeartTimer = null;

const BPM_MIN = 60;
const BPM_MAX = 100;
// Bu süreden uzakken sakin kalır; yaklaştıkça BPM yükselir
const BPM_HORIZON_MS = 21 * 24 * 60 * 60 * 1000;

function pad2(value) {
  return String(value).padStart(2, "0");
}

function getCountdownDiff() {
  return MEETING_AT.getTime() - Date.now();
}

function getMeetingBpm(diff = getCountdownDiff()) {
  if (diff <= 0) return BPM_MAX;
  const proximity = 1 - Math.min(Math.max(diff / BPM_HORIZON_MS, 0), 1);
  // Son günlerde daha belirgin yükselsin
  const eased = proximity * proximity;
  return Math.round(BPM_MIN + (BPM_MAX - BPM_MIN) * eased);
}

function stopCountdownHeartbeat() {
  window.clearTimeout(heartbeatTimer);
  heartbeatTimer = null;
}

function beatCountdownHeart(bpm) {
  const heartbeat = document.getElementById("countdownHeartbeat");
  if (!heartbeat) return;

  const safeBpm = Math.min(Math.max(bpm || BPM_MIN, BPM_MIN), BPM_MAX);
  const intervalMs = 60000 / safeBpm;
  const animMs = Math.max(280, Math.min(intervalMs * 0.82, intervalMs - 40));

  heartbeat.style.setProperty("--ecg-duration", `${animMs}ms`);
  const bpmLabel = document.getElementById("ecgBpm");
  if (bpmLabel) bpmLabel.textContent = `${safeBpm} BPM`;

  if (prefersReducedMotion) return;

  heartbeat.classList.remove("is-beating");
  void heartbeat.offsetWidth;
  heartbeat.classList.add("is-beating");
}

function scheduleCountdownHeartbeat() {
  stopCountdownHeartbeat();
  if (!countdownGrid || countdownGrid.hidden || prefersReducedMotion) {
    const bpm = getMeetingBpm();
    const bpmLabel = document.getElementById("ecgBpm");
    if (bpmLabel) bpmLabel.textContent = `${bpm} BPM`;
    return;
  }

  const tick = () => {
    const diff = getCountdownDiff();
    if (diff <= 0) {
      stopCountdownHeartbeat();
      return;
    }

    const bpm = getMeetingBpm(diff);
    beatCountdownHeart(bpm);
    heartbeatTimer = window.setTimeout(tick, 60000 / bpm);
  };

  tick();
}

function updateCountdown() {
  if (!countdownGrid) return;

  const diff = getCountdownDiff();

  if (diff <= 0) {
    countdownGrid.hidden = true;
    if (countdownDone) countdownDone.hidden = false;
    window.clearInterval(countdownTimer);
    countdownTimer = null;
    stopCountdownHeartbeat();
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const values = {
    days: String(Math.floor(totalSeconds / 86400)),
    hours: pad2(Math.floor((totalSeconds % 86400) / 3600)),
    minutes: pad2(Math.floor((totalSeconds % 3600) / 60)),
    seconds: pad2(totalSeconds % 60),
  };

  for (const [unit, value] of Object.entries(values)) {
    const el = countdownGrid.querySelector(`[data-unit="${unit}"]`);
    if (el && el.textContent !== value) el.textContent = value;
  }

  // BPM etiketini saniye güncellemesinde de taze tut
  const bpmLabel = document.getElementById("ecgBpm");
  if (bpmLabel) bpmLabel.textContent = `${getMeetingBpm(diff)} BPM`;
}

function spawnAmbientHeart() {
  if (!ambientHearts || document.hidden) return;
  if (ambientHearts.childElementCount >= AMBIENT_HEART_MAX) return;

  const mobile = window.matchMedia("(max-width: 640px)").matches;
  const heart = document.createElement("span");
  heart.className = "ambient-heart";
  heart.innerHTML = createHeartSvg(pick(AMBIENT_HEART_PALETTE));
  heart.style.setProperty("--x", `${rand(2, 98)}%`);
  heart.style.setProperty("--size", `${rand(mobile ? 14 : 16, mobile ? 30 : 38)}px`);
  heart.style.setProperty("--duration", `${rand(10, 17)}s`);
  heart.style.setProperty("--sway", `${rand(-40, 40)}px`);
  heart.style.setProperty("--rot", `${rand(-18, 18)}deg`);
  heart.style.setProperty("--alpha", `${rand(0.45, 0.85)}`);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
  ambientHearts.appendChild(heart);
}

function startAmbientHearts() {
  if (!ambientHearts || prefersReducedMotion || ambientHeartTimer) return;

  for (let i = 0; i < 4; i += 1) {
    window.setTimeout(spawnAmbientHeart, i * 600);
  }

  const mobile = window.matchMedia("(max-width: 640px)").matches;
  ambientHeartTimer = window.setInterval(spawnAmbientHeart, mobile ? 1300 : 950);
}

let landingHideTimer = null;

function hideLanding() {
  if (!landing) return;
  landing.setAttribute("aria-hidden", "true");
  window.clearTimeout(landingHideTimer);
  landingHideTimer = window.setTimeout(() => {
    landing.hidden = true;
  }, prefersReducedMotion ? 0 : 600);
}

function closeLetterNow() {
  setArchiveOpen(false);
  if (!isOpen) return;
  isAnimating = false;
  setOpen(false);
}

function goToLetters() {
  document.body.classList.remove("is-landing", "is-game", "is-millionaire", "is-deal");
  if (game) game.hidden = true;
  if (archiveMenu) archiveMenu.hidden = false;
  if (stage) stage.hidden = false;
  hideLanding();

  window.setTimeout(() => envelopeBtn?.focus({ preventScroll: true }), 50);
}

function openWonLetter() {
  if (!hasWonMillionaire()) {
    goToLetters();
    return;
  }
  goToLetters();
  selectLetter(WON_LETTER_ID);
}

function goToLanding() {
  closeLetterNow();
  window.clearTimeout(landingHideTimer);
  document.body.classList.remove("is-game", "is-millionaire", "is-deal");
  document.body.classList.add("is-landing");
  if (game) game.hidden = true;
  if (archiveMenu) archiveMenu.hidden = true;
  if (stage) stage.hidden = true;
  if (landing) {
    landing.hidden = false;
    landing.removeAttribute("aria-hidden");
  }
}

function goToGame() {
  closeLetterNow();
  document.body.classList.remove("is-landing");
  document.body.classList.add("is-game");
  if (archiveMenu) archiveMenu.hidden = true;
  if (stage) stage.hidden = true;
  if (game) game.hidden = false;
  hideLanding();
  showGameMenu();
}

// ---------- Oyun ----------

const game = document.getElementById("game");
const gameCard = document.getElementById("gameCard");
const GAME_DATA_URL = "oyun.json";
const GAME_BEST_KEY = "zehra-game-best-v1";

let gameData = null;
let gameState = null;
let letterData = null;
let letterState = null;
let millionaireData = null;
let millionaireState = null;
let millionaireRevealTimer = null;
let dealData = null;
let dealState = null;
let dealRevealTimer = null;
let todData = null;
let todState = null;

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeQuestion(raw, index) {
  const options = Array.isArray(raw?.options) ? raw.options.map(String) : [];
  const answer = String(raw?.answer ?? "");
  if (!raw?.question || options.length < 2 || !options.includes(answer)) {
    console.warn(`oyun.json: ${index + 1}. soru atlandı (soru metni, en az 2 seçenek ve seçeneklerden biriyle birebir aynı "answer" gerekli).`, raw);
    return null;
  }
  return {
    question: String(raw.question),
    options,
    answer,
    points: Math.max(0, Number(raw.points) || 0),
    note: raw.note ? String(raw.note) : "",
    wrongNotes: raw.wrongNotes && typeof raw.wrongNotes === "object" ? raw.wrongNotes : {},
  };
}

async function loadGameData() {
  if (gameData) return gameData;

  const response = await fetch(GAME_DATA_URL, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const raw = await response.json();

  const questions = (Array.isArray(raw.questions) ? raw.questions : [])
    .map(normalizeQuestion)
    .filter(Boolean);
  if (!questions.length) throw new Error("Geçerli soru bulunamadı");

  const results = (Array.isArray(raw.results) ? raw.results : [])
    .map((item) => ({ ...item, minPercent: Number(item.minPercent) || 0 }))
    .sort((a, b) => b.minPercent - a.minPercent);

  gameData = {
    title: raw.title || "Oyun",
    description: raw.description || "",
    shuffleOptions: raw.shuffleOptions !== false,
    shuffleQuestions: Boolean(raw.shuffleQuestions),
    questions,
    results,
    maxScore: questions.reduce((sum, item) => sum + item.points, 0),
  };
  return gameData;
}

function getBestScore() {
  const value = Number(localStorage.getItem(GAME_BEST_KEY));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function saveBestScore(score) {
  try {
    localStorage.setItem(GAME_BEST_KEY, String(score));
  } catch (_) {
    /* private mode / quota */
  }
}

function setGameCardWide(wide) {
  gameCard?.classList.toggle("is-wide", Boolean(wide));
}

function setMillionaireTheme(on) {
  document.body.classList.toggle("is-millionaire", Boolean(on));
  gameCard?.classList.toggle("is-millionaire", Boolean(on));
}

function setDealTheme(on) {
  document.body.classList.toggle("is-deal", Boolean(on));
  gameCard?.classList.toggle("is-deal", Boolean(on));
}

function setTodTheme(on) {
  gameCard?.classList.toggle("is-tod", Boolean(on));
}

function showGameMenu() {
  if (!gameCard) return;
  window.clearTimeout(millionaireRevealTimer);
  window.clearTimeout(dealRevealTimer);
  gameState = null;
  letterState = null;
  millionaireState = null;
  dealState = null;
  todState = null;
  setMillionaireTheme(false);
  setDealTheme(false);
  setTodTheme(false);
  setGameCardWide(false);
  gameCard.innerHTML = `
    <p class="landing-eyebrow">Oyunlar</p>
    <h2 class="game-title">Hangisini oynayalım?</h2>
    <p class="game-text">Yirmi Durak, Var mısın Yok musun, Doğruluk mu Cesaret mi, A'dan Z'ye ve mektup soruları.</p>
    <button class="landing-btn" type="button" data-game-action="menu-millionaire">Yirmi Durak</button>
    <button class="landing-btn" type="button" data-game-action="menu-deal">Var mısın Yok musun</button>
    <button class="landing-btn" type="button" data-game-action="menu-tod">Doğruluk mu Cesaret mi</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu-letters">A'dan Z'ye</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu-quiz">Bizi ne kadar tanıyorsun?</button>
  `;
}

async function showGameIntro() {
  if (!gameCard) return;
  setGameCardWide(false);
  gameCard.innerHTML = '<p class="game-status">Sorular yükleniyor…</p>';

  let data;
  try {
    data = await loadGameData();
  } catch (error) {
    console.error(error);
    gameCard.innerHTML = `
      <p class="landing-eyebrow">Oyun</p>
      <h2 class="game-title">Sorular yüklenemedi</h2>
      <p class="game-text">
        <code>oyun.json</code> dosyası okunamadı. Sayfa doğrudan dosyadan (file://) açıldıysa
        tarayıcı JSON okumayı engeller; siteyi bir sunucu üzerinden açmayı dene.
      </p>
      <button class="landing-btn" type="button" data-game-action="retry">Tekrar dene</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    `;
    return;
  }

  const best = getBestScore();
  gameCard.innerHTML = `
    <p class="landing-eyebrow">Oyun</p>
    <h2 class="game-title">${escapeHtml(data.title)}</h2>
    ${data.description ? `<p class="game-text">${escapeHtml(data.description)}</p>` : ""}
    <div class="game-stats">
      <div class="game-stat">
        <span class="game-stat-value">${data.questions.length}</span>
        <span class="game-stat-name">Soru</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${data.maxScore}</span>
        <span class="game-stat-name">Toplam puan</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${best || "—"}</span>
        <span class="game-stat-name">En iyi skor</span>
      </div>
    </div>
    <button class="landing-btn" type="button" data-game-action="start">Başla</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
  `;
}

function startGame() {
  if (!gameData) return;
  const ordered = gameData.shuffleQuestions ? shuffle(gameData.questions) : gameData.questions;

  gameState = {
    questions: ordered.map((item) => ({
      ...item,
      options: gameData.shuffleOptions ? shuffle(item.options) : item.options,
    })),
    index: 0,
    score: 0,
    correctCount: 0,
    answered: false,
  };
  renderGameQuestion();
}

function renderGameQuestion() {
  if (!gameCard || !gameState) return;
  const { questions, index, score } = gameState;
  const current = questions[index];
  const progress = (index / questions.length) * 100;

  gameCard.innerHTML = `
    <div class="game-head">
      <span>Soru ${index + 1} / ${questions.length}</span>
      <span>Puan: <strong>${score}</strong></span>
    </div>
    <div class="game-progress" aria-hidden="true">
      <span style="width: ${progress}%"></span>
    </div>
    <span class="game-points">+${current.points} puan</span>
    <h2 class="game-question">${escapeHtml(current.question)}</h2>
    <div class="game-options">
      ${current.options
        .map(
          (option, optionIndex) => `
            <button class="game-option" type="button" data-option-index="${optionIndex}">
              ${escapeHtml(option)}
            </button>
          `
        )
        .join("")}
    </div>
    <div class="game-feedback" id="gameFeedback"></div>
  `;
  gameState.answered = false;
}

function answerGameQuestion(optionIndex) {
  if (!gameState || gameState.answered) return;
  gameState.answered = true;

  const current = gameState.questions[gameState.index];
  const chosen = current.options[optionIndex];
  const isCorrect = chosen === current.answer;

  if (isCorrect) {
    gameState.score += current.points;
    gameState.correctCount += 1;
  }

  gameCard.querySelectorAll(".game-option").forEach((button) => {
    const option = current.options[Number(button.dataset.optionIndex)];
    button.disabled = true;
    if (option === current.answer) button.classList.add("is-correct");
    else if (option === chosen) button.classList.add("is-wrong");
  });

  const scoreEl = gameCard.querySelector(".game-head strong");
  if (scoreEl) scoreEl.textContent = String(gameState.score);

  const wrongNote = isCorrect ? "" : String(current.wrongNotes[chosen] || "");
  const isLast = gameState.index >= gameState.questions.length - 1;
  const feedback = gameCard.querySelector("#gameFeedback");
  if (feedback) {
    feedback.innerHTML = `
      <p class="game-verdict ${isCorrect ? "is-correct" : "is-wrong"}">
        ${isCorrect ? `Doğru! +${current.points} puan` : `Yanlış. Doğru cevap: ${escapeHtml(current.answer)}`}
      </p>
      ${wrongNote ? `<p class="game-note">${escapeHtml(wrongNote)}</p>` : ""}
      ${current.note ? `<p class="game-note">${escapeHtml(current.note)}</p>` : ""}
      <button class="landing-btn" type="button" data-game-action="next">
        ${isLast ? "Sonucu gör" : "Sonraki soru"}
      </button>
    `;
    feedback.querySelector("button")?.focus({ preventScroll: true });
  }
}

function nextGameQuestion() {
  if (!gameState) return;
  if (gameState.index >= gameState.questions.length - 1) {
    renderGameResult();
    return;
  }
  gameState.index += 1;
  renderGameQuestion();
}

function renderGameResult() {
  if (!gameCard || !gameState || !gameData) return;
  const { score, correctCount, questions } = gameState;
  const max = gameData.maxScore;
  const percent = max > 0 ? Math.round((score / max) * 100) : 0;
  const result = gameData.results.find((item) => percent >= item.minPercent);

  const previousBest = getBestScore();
  const isNewBest = score > previousBest;
  if (isNewBest) saveBestScore(score);

  gameCard.innerHTML = `
    <p class="landing-eyebrow">Sonuç</p>
    <p class="game-score">${score}<small> / ${max}</small></p>
    <p class="game-text">${correctCount} / ${questions.length} doğru · %${percent}</p>
    ${isNewBest && score > 0 ? '<span class="archive-badge game-best-badge">Yeni rekor</span>' : ""}
    ${result?.title ? `<h2 class="game-title">${escapeHtml(result.title)}</h2>` : ""}
    ${result?.message ? `<p class="game-text">${escapeHtml(result.message)}</p>` : ""}
    <button class="landing-btn" type="button" data-game-action="start">Tekrar oyna</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="letters">Mektuplara git</button>
  `;

  if (percent >= 60) spawnPetalRain();
}

// ---------- A'dan Z'ye ----------

const LETTER_DATA_URL = "harfler.json";
const LETTER_BEST_KEY = "zehra-az-best-v2";

function foldTr(value) {
  return String(value)
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.?!]+$/g, "")
    .toLocaleLowerCase("tr-TR");
}

function letterCaption(letter) {
  if (letter === "I") return "Noktasız I";
  if (letter === "İ") return "Noktalı İ";
  if (letter === "Ğ") return "Yumuşak ge";
  return "";
}

function normalizeLetter(raw, index) {
  const letter = String(raw?.letter ?? "").trim();
  const answers = (Array.isArray(raw?.answers) ? raw.answers : [])
    .map((item) => String(item).trim())
    .filter(Boolean);
  const shared = Boolean(raw?.shared);
  if (!letter || (!raw?.question && !shared)) {
    console.warn(`harfler.json: ${index + 1}. harf atlandı.`, raw);
    return null;
  }
  if (!shared && !answers.length) {
    console.warn(`harfler.json: ${letter} için cevap yok, bu tur geçilecek.`, raw);
  }
  return {
    letter,
    question: String(raw?.question || ""),
    answers,
    shared,
    note: raw?.note ? String(raw.note) : "",
    unwritten: !shared && !answers.length,
  };
}

async function loadLetterData() {
  if (letterData) return letterData;

  const response = await fetch(LETTER_DATA_URL, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const raw = await response.json();
  const letters = (Array.isArray(raw.letters) ? raw.letters : [])
    .map(normalizeLetter)
    .filter(Boolean);
  if (!letters.length) throw new Error("Geçerli harf bulunamadı");

  letterData = {
    title: raw.title || "A'dan Z'ye",
    description: raw.description || "",
    letters,
  };
  return letterData;
}

function getAzBest() {
  const value = Number(localStorage.getItem(LETTER_BEST_KEY));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function saveAzBest(score) {
  try {
    localStorage.setItem(LETTER_BEST_KEY, String(score));
  } catch (_) {
    /* private mode / quota */
  }
}

function renderAzScore(score, extraClass = "") {
  return `
    <div class="az-scores is-solo ${extraClass}">
      <div class="az-score is-zehra is-turn">
        <span class="az-score-value">${score}</span>
        <span class="az-score-name">Zehra</span>
      </div>
    </div>
  `;
}

function renderAzBoard(letters, marks, currentIndex, center = null) {
  const count = Math.max(letters.length, 1);
  const beads = letters
    .map((item, index) => {
      const turn = -Math.PI / 2 + (index / count) * Math.PI * 2;
      const x = (50 + Math.cos(turn) * 39).toFixed(2);
      const y = (50 + Math.sin(turn) * 39).toFixed(2);
      const mark = marks[index];
      const classes = ["az-letter"];
      if (index === currentIndex) classes.push("is-current");
      if (mark === "zehra") classes.push("is-zehra");
      else if (mark === "shared") classes.push("is-shared");
      else if (mark === "miss") classes.push("is-miss");
      return `<span class="${classes.join(" ")}" style="left:${x}%;top:${y}%">${escapeHtml(item.letter)}</span>`;
    })
    .join("");
  const caption = center?.caption
    ? `<p class="az-hint">${escapeHtml(center.caption)}</p>`
    : "";
  const middle = center?.letter
    ? `<div class="az-ring-center">
        <p class="az-ring-letter ${center.className || ""}">${escapeHtml(center.letter)}</p>
        ${caption}
      </div>`
    : `<span class="az-ring-dot"></span>`;

  return `
    <div class="az-ring is-zehra" aria-hidden="true">
      <svg class="az-ring-line" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="39" />
      </svg>
      ${beads}
      ${middle}
    </div>
  `;
}

async function showLetterIntro() {
  if (!gameCard) return;
  letterState = null;
  setGameCardWide(true);
  gameCard.innerHTML = '<p class="game-status">Harfler yükleniyor…</p>';

  let data;
  try {
    data = await loadLetterData();
  } catch (error) {
    console.error(error);
    gameCard.innerHTML = `
      <p class="landing-eyebrow">A'dan Z'ye</p>
      <h2 class="game-title">Harfler yüklenemedi</h2>
      <p class="game-text">
        <code>harfler.json</code> okunamadı. Sayfa doğrudan dosyadan açıldıysa
        siteyi bir sunucu üzerinden açmayı dene.
      </p>
      <button class="landing-btn" type="button" data-game-action="letter-retry">Tekrar dene</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    `;
    return;
  }

  const best = getAzBest();
  gameCard.innerHTML = `
    <p class="landing-eyebrow">Bilgi yarışması</p>
    <h2 class="game-title">${escapeHtml(data.title)}</h2>
    <p class="game-text">${escapeHtml(data.description)}</p>
    <div class="game-stats">
      <div class="game-stat">
        <span class="game-stat-value">${data.letters.length}</span>
        <span class="game-stat-name">Harf</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">Yok</span>
        <span class="game-stat-name">Süre</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${best || "—"}</span>
        <span class="game-stat-name">Toplam rekor</span>
      </div>
    </div>
    <button class="landing-btn" type="button" data-game-action="letter-start">Başla</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
  `;
}

function startLetterGame() {
  if (!letterData) return;
  letterState = {
    index: 0,
    score: 0,
    marks: Array(letterData.letters.length).fill(null),
    reveal: null,
  };
  renderLetterRound();
}

function renderLetterRound() {
  if (!gameCard || !letterState || !letterData) return;
  const { letters } = letterData;
  const state = letterState;
  const current = letters[state.index];
  if (!current) {
    renderLetterResult();
    return;
  }

  setGameCardWide(true);
  const caption = letterCaption(current.letter);
  const score = renderAzScore(state.score);

  if (state.reveal) {
    const shared = Boolean(state.reveal.shared);
    const correct = Boolean(state.reveal.correct);
    const heroClass = shared ? "is-shared" : correct ? "is-zehra" : "is-miss";
    const board = renderAzBoard(letters, state.marks, state.index, {
      letter: current.letter,
      className: heroClass,
      caption,
    });
    const verdict = shared ? "Bu tur senin." : correct ? "Buldun." : "Bu harf açıkta kaldı.";
    const answerHtml = current.answers[0]
      ? `<p class="game-text">Doğru cevap: ${escapeHtml(current.answers[0])}</p>`
      : "";

    gameCard.innerHTML = `
      ${score}
      ${board}
      <h2 class="game-question">${escapeHtml(current.question)}</h2>
      <p class="game-verdict ${correct ? "is-correct" : "is-wrong"}">${verdict}</p>
      ${answerHtml}
      ${current.note ? `<p class="game-note">${escapeHtml(current.note)}</p>` : ""}
      <button class="landing-btn" type="button" data-game-action="letter-next">
        ${state.index >= letters.length - 1 ? "Sonucu gör" : "Sonraki harf"}
      </button>
    `;
    return;
  }

  if (current.unwritten) {
    const board = renderAzBoard(letters, state.marks, state.index, {
      letter: current.letter,
      className: "is-zehra",
    });
    gameCard.innerHTML = `
      ${score}
      ${board}
      <h2 class="game-question">Bu harfin sorusu henüz yok.</h2>
      <p class="game-text">Bu harfi geçebilirsin.</p>
      <button class="landing-btn" type="button" data-game-action="letter-next">Sonraki harf</button>
    `;
    return;
  }

  if (current.shared) {
    const board = renderAzBoard(letters, state.marks, state.index, {
      letter: current.letter,
      className: "is-shared",
      caption,
    });
    gameCard.innerHTML = `
      ${score}
      ${board}
      <h2 class="game-question">${escapeHtml(current.question)}</h2>
      <button class="landing-btn" type="button" data-game-action="letter-shared">Puanı al</button>
    `;
    return;
  }

  const board = renderAzBoard(letters, state.marks, state.index, {
    letter: current.letter,
    className: "is-zehra",
    caption,
  });
  gameCard.innerHTML = `
    ${score}
    ${board}
    <h2 class="game-question">${escapeHtml(current.question)}</h2>
    <form data-letter-form>
      <input
        class="az-input"
        id="letterAnswer"
        name="answer"
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
        spellcheck="false"
        enterkeyhint="done"
        placeholder="${escapeHtml(current.letter)} ile başlayan cevap"
        aria-label="Cevap"
      />
      <p class="az-error" id="letterError" role="alert"></p>
      <div class="az-actions">
        <button class="landing-btn" type="submit">Cevapla</button>
        <button class="landing-btn landing-btn-alt" type="button" data-game-action="letter-pass">Pas</button>
      </div>
    </form>
  `;
  const field = document.getElementById("letterAnswer");
  field?.focus({ preventScroll: true });
  field?.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion ? "auto" : "smooth" });
}

function submitLetterAnswer() {
  if (!letterState || !letterData || letterState.reveal) return;
  const current = letterData.letters[letterState.index];
  if (!current || current.shared || current.unwritten) return;

  const input = document.getElementById("letterAnswer");
  const error = document.getElementById("letterError");
  const value = foldTr(input?.value || "");
  if (!value) {
    if (error) error.textContent = "Bir cevap yaz.";
    return;
  }

  const correct = current.answers.some((answer) => foldTr(answer) === value);
  if (correct) {
    letterState.score += 1;
    letterState.marks[letterState.index] = "zehra";
    letterState.reveal = { correct: true };
    renderLetterRound();
    return;
  }

  if (!value.startsWith(foldTr(current.letter))) {
    if (error) error.textContent = `Cevap ${current.letter} harfiyle başlamalı. Bir daha dene.`;
    input?.focus({ preventScroll: true });
    return;
  }

  letterState.marks[letterState.index] = "miss";
  letterState.reveal = { correct: false };
  renderLetterRound();
}

function passLetter() {
  if (!letterState || !letterData || letterState.reveal) return;
  const current = letterData.letters[letterState.index];
  if (!current || current.shared || current.unwritten) return;

  letterState.marks[letterState.index] = "miss";
  letterState.reveal = { correct: false };
  renderLetterRound();
}

function claimSharedLetter() {
  if (!letterState || !letterData || letterState.reveal) return;
  const current = letterData.letters[letterState.index];
  if (!current?.shared) return;
  letterState.score += 1;
  letterState.marks[letterState.index] = "shared";
  letterState.reveal = { correct: true, shared: true };
  renderLetterRound();
}

function nextLetter() {
  if (!letterState || !letterData) return;
  const current = letterData.letters[letterState.index];
  if (current?.unwritten && letterState.marks[letterState.index] == null) {
    letterState.marks[letterState.index] = "empty";
  }
  letterState.reveal = null;
  letterState.index += 1;
  if (letterState.index >= letterData.letters.length) {
    renderLetterResult();
    return;
  }
  renderLetterRound();
}

function renderLetterResult() {
  if (!gameCard || !letterState || !letterData) return;
  const { letters } = letterData;
  const { score, marks } = letterState;
  const total = letters.length;
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  let title = "Bir daha";
  let message = "Cevaplar sende. İstersen bir tur daha.";
  if (percent >= 90) {
    title = "Mükemmel";
    message = "Aşkımızı çok iyi biliyorsun.";
  } else if (percent >= 60) {
    title = "Çok iyi";
    message = "Çoğunu bildin. Birkaç harf kaçmış.";
  } else if (percent >= 30) {
    title = "Fena değil";
    message = "Bir kısmı duruyor. İstersen bir tur daha.";
  }

  const previousBest = getAzBest();
  const isNewBest = score > previousBest;
  if (isNewBest && score > 0) saveAzBest(score);

  setGameCardWide(true);
  gameCard.innerHTML = `
    <p class="landing-eyebrow">A'dan Z'ye</p>
    ${renderAzScore(score, "az-scores-final")}
    ${renderAzBoard(letters, marks, -1)}
    <p class="az-legend">Kırmızı olanlar doğru</p>
    <p class="game-text">${score} / ${total} doğru</p>
    ${isNewBest && score > 0 ? '<span class="archive-badge game-best-badge">Yeni rekor</span>' : ""}
    <h2 class="game-title">${escapeHtml(title)}</h2>
    <p class="game-text">${escapeHtml(message)}</p>
    <button class="landing-btn" type="button" data-game-action="menu-letters">Tekrar oyna</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="letters">Mektuplara git</button>
  `;

  if (percent >= 60) spawnPetalRain();
}

// ---------- Yirmi Durak ----------

const MILLIONAIRE_DATA_URL = "durak.json";
const MILLIONAIRE_BEST_KEY = "zehra-durak-best-v1";
const MILLIONAIRE_PLAYS_KEY = "zehra-durak-plays-v1";
const MILLIONAIRE_LETTERS = ["A", "B", "C", "D"];

function formatPrize(value) {
  const text = String(value ?? "").trim();
  return text || millionaireData?.emptyPrize || "Henüz yok";
}

function prizeForCount(count) {
  if (!millionaireData || count < 1) return formatPrize("");
  return formatPrize(millionaireData.prizes[count - 1]);
}

function normalizeMillionaireQuestion(raw, index) {
  const options = Array.isArray(raw?.options) ? raw.options.map(String) : [];
  const answer = String(raw?.answer ?? "");
  if (!raw?.question || options.length !== 4 || !options.includes(answer)) {
    console.warn(`durak.json: ${index + 1}. soru atlandı.`, raw);
    return null;
  }
  return {
    question: String(raw.question),
    options,
    answer,
    phone: raw.phone ? String(raw.phone) : "Bu soruda Yusuf da biraz düşünüyor.",
    wrongNotes: raw.wrongNotes && typeof raw.wrongNotes === "object" ? raw.wrongNotes : {},
  };
}

async function loadMillionaireData() {
  if (millionaireData) return millionaireData;

  const response = await fetch(MILLIONAIRE_DATA_URL, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const raw = await response.json();
  const questions = (Array.isArray(raw.questions) ? raw.questions : [])
    .map(normalizeMillionaireQuestion)
    .filter(Boolean);
  if (questions.length < 1) throw new Error("Geçerli soru bulunamadı");

  const prizes = (Array.isArray(raw.prizes) ? raw.prizes : [])
    .map((item) => String(item || "").trim())
    .filter(Boolean);
  while (prizes.length < questions.length) {
    prizes.push(`${prizes.length + 1}. durak`);
  }

  millionaireData = {
    title: raw.title || "Yirmi Durak",
    subtitle: raw.subtitle || "",
    description: raw.description || "",
    emptyPrize: raw.emptyPrize ? String(raw.emptyPrize) : "Henüz yok",
    questions,
    prizes: prizes.slice(0, questions.length),
    safeHavens: (Array.isArray(raw.safeHavens) ? raw.safeHavens : [5, 10, 15])
      .map((item) => Number(item))
      .filter((item) => item > 0),
    results: Array.isArray(raw.results) ? raw.results : [],
  };
  return millionaireData;
}

function getMillionaireBest() {
  const value = Number(localStorage.getItem(MILLIONAIRE_BEST_KEY));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function saveMillionaireBest(prize) {
  try {
    localStorage.setItem(MILLIONAIRE_BEST_KEY, String(prize));
  } catch (_) {
    /* private mode / quota */
  }
}

function getMillionairePlays() {
  try {
    const raw = localStorage.getItem(MILLIONAIRE_PLAYS_KEY);
    if (raw === null) {
      localStorage.setItem(MILLIONAIRE_PLAYS_KEY, "1");
      return 1;
    }
    const value = Number(raw);
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch (_) {
    return 1;
  }
}

function consumeMillionairePlay() {
  const left = getMillionairePlays();
  if (left < 1) return false;
  try {
    localStorage.setItem(MILLIONAIRE_PLAYS_KEY, String(left - 1));
  } catch (_) {
    /* private mode / quota */
  }
  return true;
}

function millionaireSafeCount(completedCount) {
  if (!millionaireData) return 0;
  const havens = [...millionaireData.safeHavens].sort((a, b) => a - b);
  let safe = 0;
  for (const haven of havens) {
    if (completedCount >= haven) safe = haven;
  }
  return safe;
}

function millionaireResultCopy(reached) {
  const list = [...(millionaireData?.results || [])].sort(
    (a, b) => Number(b.minQuestion) - Number(a.minQuestion)
  );
  return list.find((item) => reached >= Number(item.minQuestion || 0)) || {};
}

async function showMillionaireIntro() {
  if (!gameCard) return;
  window.clearTimeout(millionaireRevealTimer);
  millionaireState = null;
  setMillionaireTheme(true);
  setGameCardWide(true);
  gameCard.innerHTML = '<p class="game-status">Yarışma hazırlanıyor…</p>';

  let data;
  try {
    data = await loadMillionaireData();
  } catch (error) {
    console.error(error);
    gameCard.innerHTML = `
      <div class="mil-intro">
        <p class="landing-eyebrow">Yirmi Durak</p>
        <h2 class="game-title">Sorular yüklenemedi</h2>
        <p class="game-text">
          <code>durak.json</code> okunamadı. Sayfa doğrudan dosyadan açıldıysa
          siteyi bir sunucu üzerinden açmayı dene.
        </p>
        <button class="landing-btn" type="button" data-game-action="mil-retry">Tekrar dene</button>
        <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
      </div>
    `;
    return;
  }

  const best = getMillionaireBest();
  const playsLeft = getMillionairePlays();
  gameCard.innerHTML = `
    <div class="mil-intro">
      <div class="mil-logo" aria-hidden="true">?</div>
      <p class="landing-eyebrow">${escapeHtml(data.subtitle || "Yarışma")}</p>
      <h2 class="game-title">${escapeHtml(data.title)}</h2>
      <p class="game-text">${escapeHtml(data.description)}</p>
      <div class="game-stats">
        <div class="game-stat">
          <span class="game-stat-value">${data.questions.length}</span>
          <span class="game-stat-name">Soru</span>
        </div>
        <div class="game-stat">
          <span class="game-stat-value">${playsLeft}</span>
          <span class="game-stat-name">Oynama hakkı</span>
        </div>
        <div class="game-stat">
          <span class="game-stat-value mil-best-prize">${best ? escapeHtml(prizeForCount(best)) : "—"}</span>
          <span class="game-stat-name">En iyi ödül</span>
        </div>
      </div>
      ${
        playsLeft > 0
          ? '<button class="landing-btn" type="button" data-game-action="mil-start">Yarışmaya başla</button>'
          : '<p class="game-text">Bu oyunu bir kez oynama hakkın vardı. Hakkın kullanıldı.</p>'
      }
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    </div>
  `;
}

function startMillionaire() {
  if (!millionaireData) return;
  if (!consumeMillionairePlay()) {
    showMillionaireIntro();
    return;
  }
  window.clearTimeout(millionaireRevealTimer);
  millionaireState = {
    questions: millionaireData.questions.map((item) => ({
      ...item,
      options: shuffle(item.options),
    })),
    index: 0,
    selected: null,
    locked: false,
    revealed: false,
    hidden: [],
    audience: null,
    phone: "",
    lifelines: { fifty: true, audience: true, phone: true },
    ladderOpen: false,
  };
  renderMillionaire();
}

function currentMillionaireQuestion() {
  return millionaireState?.questions[millionaireState.index] || null;
}

function renderMillionaireLadder() {
  if (!millionaireData || !millionaireState) return "";
  const { prizes, safeHavens } = millionaireData;
  const current = millionaireState.index;
  return `
    <aside class="mil-ladder ${millionaireState.ladderOpen ? "is-open" : ""}" aria-label="Ödüller">
      <p class="mil-ladder-title">Ödüller</p>
      ${prizes
        .map((prize, index) => {
          const number = index + 1;
          const classes = ["mil-rung"];
          if (safeHavens.includes(number)) classes.push("is-safe");
          if (index < current) classes.push("is-done");
          if (index === current) classes.push("is-current");
          return `<div class="${classes.join(" ")}"><span>${number}</span><span>${escapeHtml(formatPrize(prize))}</span></div>`;
        })
        .reverse()
        .join("")}
    </aside>
  `;
}

function renderMillionaire() {
  if (!gameCard || !millionaireState || !millionaireData) return;
  const current = currentMillionaireQuestion();
  if (!current) {
    renderMillionaireResult("won");
    return;
  }

  const prize = prizeForCount(millionaireState.index + 1);
  const earnedCount = millionaireState.index;
  const earned = earnedCount > 0 ? prizeForCount(earnedCount) : "";
  const letters = MILLIONAIRE_LETTERS;
  const locked = millionaireState.locked;
  const revealed = millionaireState.revealed;

  const optionsHtml = current.options
    .map((option, optionIndex) => {
      const gone = millionaireState.hidden.includes(option);
      const classes = ["mil-option"];
      if (gone) classes.push("is-gone");
      if (millionaireState.selected === option) classes.push("is-selected");
      if (revealed && option === current.answer) classes.push("is-correct");
      if (revealed && millionaireState.selected === option && option !== current.answer) {
        classes.push("is-wrong");
      }
      return `
        <button
          class="${classes.join(" ")}"
          type="button"
          data-mil-option="${optionIndex}"
          ${gone || locked ? "disabled" : ""}
        >
          <span class="mil-letter">${letters[optionIndex]}:</span>
          <span>${escapeHtml(option)}</span>
        </button>
      `;
    })
    .join("");

  const audienceHtml = millionaireState.audience
    ? `<div class="mil-audience" aria-label="Seyirci jokeri">
        ${current.options
          .map((option, optionIndex) => {
            const value = millionaireState.hidden.includes(option)
              ? 0
              : millionaireState.audience[option] || 0;
            return `
              <div class="mil-bar">
                <div class="mil-bar-track"><span class="mil-bar-fill" style="height:${value}%"></span></div>
                <span>${letters[optionIndex]} · %${value}</span>
              </div>
            `;
          })
          .join("")}
      </div>`
    : "";

  let status = "Bir şık seç.";
  if (millionaireState.selected && !locked) status = "Son kararın mı?";
  if (locked && !revealed) status = "Cevap kontrol ediliyor…";
  if (revealed && millionaireState.selected === current.answer) status = "Doğru cevap.";
  if (revealed && millionaireState.selected !== current.answer) {
    status = `Yanlış. Doğru cevap: ${current.answer}`;
  }

  const confirmHtml =
    millionaireState.selected && !locked
      ? `<div class="mil-confirm">
          <button class="landing-btn" type="button" data-game-action="mil-lock">Son kararım</button>
          <button class="landing-btn landing-btn-alt" type="button" data-game-action="mil-change">Şıkkı değiştir</button>
        </div>`
      : "";

  const nextHtml = revealed
    ? `<div class="mil-confirm">
        <button class="landing-btn" type="button" data-game-action="mil-next">
          ${
            millionaireState.selected === current.answer
              ? millionaireState.index >= millionaireState.questions.length - 1
                ? "Son ödülü gör"
                : "Sonraki soru"
              : "Sonucu gör"
          }
        </button>
      </div>`
    : "";

  gameCard.innerHTML = `
    <div class="mil-layout">
      <div>
        <div class="mil-top">
          <div class="mil-prize-now">
            Soru ${millionaireState.index + 1} / ${millionaireState.questions.length}
            <strong>${escapeHtml(prize)}</strong>
            <span>Güvenli ödül: ${escapeHtml(prizeForCount(millionaireSafeCount(millionaireState.index)))}</span>
          </div>
          <div class="mil-lifelines">
            <button class="mil-life" type="button" data-game-action="mil-fifty" ${
              millionaireState.lifelines.fifty && !locked ? "" : "disabled"
            }>50:50</button>
            <button class="mil-life" type="button" data-game-action="mil-audience" ${
              millionaireState.lifelines.audience && !locked ? "" : "disabled"
            }>Seyirci</button>
            <button class="mil-life" type="button" data-game-action="mil-phone" ${
              millionaireState.lifelines.phone && !locked ? "" : "disabled"
            }>Telefon</button>
            <button class="mil-life mil-ladder-toggle" type="button" data-game-action="mil-ladder">Ödüller</button>
          </div>
        </div>
        <div class="mil-question-box">
          <span class="mil-q-index">Soru ${millionaireState.index + 1}</span>
          <h2 class="game-question">${escapeHtml(current.question)}</h2>
        </div>
        <div class="mil-options">${optionsHtml}</div>
        ${audienceHtml}
        ${millionaireState.phone ? `<p class="mil-phone">Yusuf: ${escapeHtml(millionaireState.phone)}</p>` : ""}
        <p class="mil-status">${escapeHtml(status)}</p>
        ${confirmHtml}
        ${nextHtml}
        ${
          !locked
            ? `<div class="mil-walk">
                <button class="landing-btn landing-btn-alt" type="button" data-game-action="mil-walk">
                  Çekil${earned ? ` · ${escapeHtml(earned)}` : ""}
                </button>
              </div>`
            : ""
        }
      </div>
      ${renderMillionaireLadder()}
    </div>
  `;
}

function selectMillionaireOption(optionIndex) {
  if (!millionaireState || millionaireState.locked) return;
  const current = currentMillionaireQuestion();
  const option = current?.options[optionIndex];
  if (!option || millionaireState.hidden.includes(option)) return;
  millionaireState.selected = option;
  renderMillionaire();
}

function lockMillionaireAnswer() {
  if (!millionaireState || !millionaireState.selected || millionaireState.locked) return;
  millionaireState.locked = true;
  renderMillionaire();
  const wait = prefersReducedMotion ? 180 : 1100;
  millionaireRevealTimer = window.setTimeout(() => {
    if (!millionaireState) return;
    millionaireState.revealed = true;
    renderMillionaire();
  }, wait);
}

function nextMillionaireStep() {
  if (!millionaireState || !millionaireData || !millionaireState.revealed) return;
  const current = currentMillionaireQuestion();
  const correct = millionaireState.selected === current.answer;
  if (!correct) {
    renderMillionaireResult("lost");
    return;
  }
  if (millionaireState.index >= millionaireState.questions.length - 1) {
    renderMillionaireResult("won");
    return;
  }
  millionaireState.index += 1;
  millionaireState.selected = null;
  millionaireState.locked = false;
  millionaireState.revealed = false;
  millionaireState.hidden = [];
  millionaireState.audience = null;
  millionaireState.phone = "";
  renderMillionaire();
}

function useMillionaireFifty() {
  if (!millionaireState || millionaireState.locked || !millionaireState.lifelines.fifty) return;
  const current = currentMillionaireQuestion();
  const wrong = current.options.filter(
    (option) => option !== current.answer && !millionaireState.hidden.includes(option)
  );
  millionaireState.hidden = shuffle(wrong).slice(0, 2);
  if (millionaireState.hidden.includes(millionaireState.selected)) {
    millionaireState.selected = null;
  }
  millionaireState.lifelines.fifty = false;
  renderMillionaire();
}

function useMillionaireAudience() {
  if (!millionaireState || millionaireState.locked || !millionaireState.lifelines.audience) return;
  const current = currentMillionaireQuestion();
  const remaining = current.options.filter((option) => !millionaireState.hidden.includes(option));
  const weights = remaining.map((option) => {
    if (option === current.answer) return 48 + Math.floor(Math.random() * 28);
    return 8 + Math.floor(Math.random() * 18);
  });
  const total = weights.reduce((sum, item) => sum + item, 0) || 1;
  const votes = {};
  let used = 0;
  remaining.forEach((option, index) => {
    const value =
      index === remaining.length - 1 ? Math.max(0, 100 - used) : Math.round((weights[index] / total) * 100);
    votes[option] = Math.max(0, value);
    used += votes[option];
  });
  millionaireState.audience = votes;
  millionaireState.lifelines.audience = false;
  renderMillionaire();
}

function useMillionairePhone() {
  if (!millionaireState || millionaireState.locked || !millionaireState.lifelines.phone) return;
  const current = currentMillionaireQuestion();
  millionaireState.phone = current.phone;
  millionaireState.lifelines.phone = false;
  renderMillionaire();
}

function walkMillionaire() {
  if (!millionaireState || millionaireState.locked) return;
  renderMillionaireResult("walked");
}

function renderMillionaireResult(kind) {
  if (!gameCard || !millionaireState || !millionaireData) return;
  window.clearTimeout(millionaireRevealTimer);

  const completed =
    kind === "won"
      ? millionaireState.questions.length
      : kind === "walked"
        ? millionaireState.index
        : millionaireState.index;
  const prizeCount =
    kind === "won"
      ? millionaireState.questions.length
      : kind === "walked"
        ? completed
        : millionaireSafeCount(completed);
  const prize = prizeForCount(prizeCount);
  const copy = millionaireResultCopy(kind === "won" ? 20 : completed);
  const previousBest = getMillionaireBest();
  const isNewBest = prizeCount > previousBest;
  if (isNewBest && prizeCount > 0) saveMillionaireBest(prizeCount);

  const title =
    kind === "won"
      ? copy.title || "Son durağa geldin"
      : kind === "walked"
        ? "Çekildin"
        : copy.title || "Yarışma bitti";
  const message =
    kind === "walked"
      ? prizeCount > 0
        ? `Kazandığın ödülle ayrıldın: ${prize}.`
        : "Bu turda henüz bir ödül kazanılmadı."
      : kind === "lost"
        ? prizeCount > 0
          ? `Yanlış cevap. Güvenli ödülün: ${prize}.`
          : "Yanlış cevap. Bu turda güvenli ödül yoktu."
        : copy.message || "";

  setMillionaireTheme(true);
  setGameCardWide(true);
  gameCard.innerHTML = `
    <div class="mil-intro">
      <div class="mil-logo" aria-hidden="true">${kind === "won" ? "★" : "?"}</div>
      <p class="landing-eyebrow">Sonuç</p>
      <p class="game-score mil-result-prize">${escapeHtml(prize)}</p>
      ${isNewBest && prizeCount > 0 ? '<span class="archive-badge game-best-badge">Yeni rekor</span>' : ""}
      <h2 class="game-title">${escapeHtml(title)}</h2>
      <p class="game-text">${escapeHtml(message)}</p>
      ${
        kind === "won"
          ? '<button class="landing-btn" type="button" data-game-action="won-letter">Kazanılmış mektubu aç</button>'
          : ""
      }
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="letters">Mektuplara git</button>
    </div>
  `;

  if (kind === "won" || prizeCount >= 10) spawnPetalRain();
  millionaireState = null;
}

// ---------- Var mısın Yok musun ----------

const DEAL_DATA_URL = "kutu.json";
const DEAL_CONTENT_URL = "kutu-sorular.json";
const DEAL_BEST_KEY = "zehra-kutu-best-v1";

function normalizeDealPrize(raw, index) {
  const name = String(raw?.name || raw || "").trim();
  const value = Number(raw?.value);
  if (!name) {
    console.warn(`kutu-sorular.json: ${index + 1}. ödül atlandı.`, raw);
    return null;
  }
  return {
    name,
    value: Number.isFinite(value) && value > 0 ? value : index + 1,
  };
}

function normalizeDealQuestion(raw, index) {
  const options = Array.isArray(raw?.options) ? raw.options.map(String) : [];
  const answer = String(raw?.answer ?? "");
  if (!raw?.question || options.length < 2 || !options.includes(answer)) {
    console.warn(`kutu-sorular.json: ${index + 1}. soru atlandı.`, raw);
    return null;
  }
  return {
    question: String(raw.question),
    options,
    answer,
  };
}

async function loadDealData() {
  if (dealData) return dealData;

  const [metaResponse, contentResponse] = await Promise.all([
    fetch(DEAL_DATA_URL, { cache: "no-cache" }),
    fetch(DEAL_CONTENT_URL, { cache: "no-cache" }),
  ]);
  if (!metaResponse.ok) throw new Error(`HTTP ${metaResponse.status}`);
  if (!contentResponse.ok) throw new Error(`HTTP ${contentResponse.status}`);
  const raw = await metaResponse.json();
  const content = await contentResponse.json();
  const prizes = (Array.isArray(content.prizes) ? content.prizes : [])
    .map(normalizeDealPrize)
    .filter(Boolean);
  if (prizes.length < 4) throw new Error("Yeterli ödül bulunamadı");

  const questions = (Array.isArray(content.questions) ? content.questions : [])
    .map(normalizeDealQuestion)
    .filter(Boolean);
  if (!questions.length) throw new Error("Geçerli soru bulunamadı");

  dealData = {
    title: raw.title || "Var mısın Yok musun",
    subtitle: raw.subtitle || "",
    description: raw.description || "",
    prizes,
    questions,
    results: raw.results && typeof raw.results === "object" ? raw.results : {},
  };
  return dealData;
}

function getDealBest() {
  try {
    const raw = JSON.parse(localStorage.getItem(DEAL_BEST_KEY) || "null");
    if (!raw || typeof raw !== "object") return null;
    const value = Number(raw.value);
    const name = String(raw.name || "").trim();
    if (!name || !Number.isFinite(value) || value < 1) return null;
    return { name, value };
  } catch (_) {
    return null;
  }
}

function saveDealBest(prize) {
  if (!prize?.name) return false;
  const best = getDealBest();
  if (best && best.value >= prize.value) return false;
  try {
    localStorage.setItem(DEAL_BEST_KEY, JSON.stringify({ name: prize.name, value: prize.value }));
  } catch (_) {
    /* private mode / quota */
  }
  return true;
}

function dealHeldBox() {
  return dealState?.boxes.find((box) => box.held) || null;
}

function dealClosedBoxes() {
  return (dealState?.boxes || []).filter((box) => !box.opened);
}

function dealPlayableBoxes() {
  return (dealState?.boxes || []).filter((box) => !box.held && !box.opened);
}

async function showDealIntro() {
  if (!gameCard) return;
  window.clearTimeout(dealRevealTimer);
  dealState = null;
  dealData = null;
  setMillionaireTheme(false);
  setDealTheme(true);
  setGameCardWide(false);
  gameCard.innerHTML = '<p class="game-status">Kutular hazırlanıyor…</p>';

  let data;
  try {
    data = await loadDealData();
  } catch (error) {
    console.error(error);
    gameCard.innerHTML = `
      <div class="deal-intro">
        <p class="landing-eyebrow">Var mısın Yok musun</p>
        <h2 class="game-title">Oyun yüklenemedi</h2>
        <p class="game-text">
          <code>kutu.json</code> veya <code>kutu-sorular.json</code> okunamadı.
          Sayfa doğrudan dosyadan açıldıysa siteyi bir sunucu üzerinden açmayı dene.
        </p>
        <button class="landing-btn" type="button" data-game-action="deal-retry">Tekrar dene</button>
        <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
      </div>
    `;
    return;
  }

  gameCard.innerHTML = `
    <div class="deal-intro">
      <div class="deal-logo" aria-hidden="true">16</div>
      <p class="landing-eyebrow">${escapeHtml(data.subtitle || "Yarışma")}</p>
      <h2 class="game-title">${escapeHtml(data.title)}</h2>
      <p class="game-text">${escapeHtml(data.description)}</p>
      <div class="game-stats">
        <div class="game-stat">
          <span class="game-stat-value">${data.prizes.length}</span>
          <span class="game-stat-name">Kutu</span>
        </div>
        <div class="game-stat">
          <span class="game-stat-value">${data.questions.length}</span>
          <span class="game-stat-name">Soru</span>
        </div>
      </div>
      <button class="landing-btn" type="button" data-game-action="deal-start">Kutuları seç</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    </div>
  `;
}

function startDealGame() {
  if (!dealData) {
    showDealIntro();
    return;
  }
  setDealTheme(true);
  setGameCardWide(false);
  window.clearTimeout(dealRevealTimer);
  const shuffledPrizes = shuffle(dealData.prizes);
  const shuffledQuestions = shuffle(dealData.questions);
  dealState = {
    boxes: shuffledPrizes.map((prize, index) => ({
      number: index + 1,
      prize,
      question: shuffledQuestions[index % shuffledQuestions.length],
      opened: false,
      held: false,
      won: false,
      lost: false,
    })),
    phase: "pick",
    activeIndex: null,
    selected: null,
    answered: false,
    passed: false,
    offer: null,
    boardOpen: false,
  };
  renderDealGame();
}

function currentDealBox() {
  if (!dealState || dealState.activeIndex === null) return null;
  return dealState.boxes[dealState.activeIndex] || null;
}

function dealWonPrizes() {
  return (dealState?.boxes || []).filter((box) => box.won && !box.held);
}

function dealAnswerCorrect() {
  const box = currentDealBox();
  return Boolean(box && !dealState?.passed && dealState?.selected === box.question?.answer);
}

function renderDealGame() {
  if (!gameCard || !dealState || !dealData) return;

  const held = dealHeldBox();
  const closedCount = dealClosedBoxes().length;
  const active = currentDealBox();
  const question = active?.question;

  let heading = "Kendi kutunu seç";
  let detail = "Seçtiğin kutu oyun boyunca seninle kalır.";
  if (dealState.phase === "open") {
    heading = "Bir kutu seç";
    detail = "Kutuya basınca soru gelecek.";
  } else if (dealState.phase === "question") {
    heading = active ? `${active.number}. kutu` : "Soru";
    detail = "Doğru bilirsen ödül kazanırsın.";
  } else if (dealState.phase === "feedback") {
    heading = active ? `${active.number}. kutu` : "Soru";
    detail = dealAnswerCorrect()
      ? "Doğru cevap."
      : dealState.passed
        ? "Pas geçtin."
        : "Yanlış cevap.";
  } else if (dealState.phase === "offer") {
    heading = "Ödül senin";
    detail = dealPlayableBoxes().length
      ? "Ödülü alabilir veya diğer kutulara devam edebilirsin."
      : "Diğer kutular bitti. Son karar için devam et.";
  } else if (dealState.phase === "final") {
    heading = "Son karar";
    detail = "Kazandığın ödülü alabilir veya kendi kutuna gidebilirsin.";
  }

  const boxesHtml = dealState.boxes
    .map((box, index) => {
      const classes = ["deal-box"];
      if (box.held) classes.push("is-held");
      if (box.opened) classes.push("is-open");
      if (box.lost) classes.push("is-lost");
      if (dealState.activeIndex === index && (dealState.phase === "question" || dealState.phase === "feedback")) {
        classes.push("is-revealing");
      }
      const canPick = dealState.phase === "pick";
      const canOpen = dealState.phase === "open" && !box.held && !box.opened;
      const showPrize = box.opened && (box.held || box.won);
      return `
        <button
          class="${classes.join(" ")}"
          type="button"
          data-deal-box="${index}"
          ${canPick || canOpen ? "" : "disabled"}
        >
          <span class="deal-box-number">${box.held && !box.opened ? "★" : box.number}</span>
          <span class="deal-box-prize">${
            showPrize
              ? "Kazandın"
              : box.lost
                ? "Kayıp"
                : box.held
                  ? "Senin kutun"
                  : "Kapalı"
          }</span>
        </button>
      `;
    })
    .join("");

  let status = "Bir kutu seç.";
  if (dealState.phase === "open") status = "Soru için kapalı bir kutuya bas.";
  if (dealState.phase === "question") status = "Bir şık seç.";
  if (dealState.phase === "feedback" && active) {
    status = dealAnswerCorrect()
      ? "Doğru. Ödülünü kazandın."
      : `${dealState.passed ? "Pas." : "Yanlış."} Kaybettiğin ödül: ${active.prize.name}`;
  }
  if (dealState.phase === "offer" || dealState.phase === "final") status = "Karar senin.";

  const questionHtml =
    (dealState.phase === "question" || dealState.phase === "feedback") && question
      ? `<div class="deal-question">
          <p>${active.number}. kutunun sorusu</p>
          <h3>${escapeHtml(question.question)}</h3>
          <div class="deal-options">
            ${question.options
              .map((option, optionIndex) => {
                const classes = ["deal-option"];
                if (dealState.answered && option === question.answer) classes.push("is-correct");
                if (
                  dealState.answered &&
                  !dealState.passed &&
                  dealState.selected === option &&
                  option !== question.answer
                ) {
                  classes.push("is-wrong");
                }
                return `
                  <button
                    class="${classes.join(" ")}"
                    type="button"
                    data-deal-option="${optionIndex}"
                    ${dealState.answered ? "disabled" : ""}
                  >${escapeHtml(option)}</button>
                `;
              })
              .join("")}
          </div>
          ${
            dealState.answered
              ? `<p class="deal-feedback">${escapeHtml(status)}</p>
                 ${
                   dealAnswerCorrect()
                     ? ""
                     : `<span class="deal-lost-prize">Kaybettiğin ödül: ${escapeHtml(active.prize.name)}</span>`
                 }
                 <div class="deal-actions">
                   <button class="landing-btn" type="button" data-game-action="deal-continue">
                     ${dealAnswerCorrect() ? "Ödülü gör" : "Devam et"}
                   </button>
                 </div>`
              : `<div class="deal-pass">
                   <button class="landing-btn landing-btn-alt" type="button" data-game-action="deal-pass">Pas</button>
                 </div>`
          }
        </div>`
      : "";

  const canContinue = dealPlayableBoxes().length > 0;
  const offerHtml =
    dealState.phase === "offer" && dealState.offer
      ? `<div class="deal-offer">
          <p>Soruyu bildin ve bu ödülü kazandın.</p>
          <strong>${escapeHtml(dealState.offer.name)}</strong>
          <p>${
            canContinue
              ? "İstersen ödülü al, istemezsen diğer kutuları oynamaya devam et."
              : "Diğer kutular bitti. Son kararı birazdan vereceksin."
          }</p>
          <div class="deal-actions">
            <button class="landing-btn" type="button" data-game-action="deal-yes">Ödülü al</button>
            <button class="landing-btn landing-btn-alt" type="button" data-game-action="deal-no">
              ${canContinue ? "Devam et" : "Son karara geç"}
            </button>
          </div>
        </div>`
      : "";

  const wonPrizes = dealWonPrizes();
  const finalHtml =
    dealState.phase === "final"
      ? `<div class="deal-offer">
          <p>Diğer kutular bitti. Kazandığın ödüller duruyor.</p>
          <strong>${held ? `${held.number}. kutu sende` : "Kendi kutun"}</strong>
          <p>Ya kazandığın bir ödülü al, ya da kendi kutuna git.</p>
          <div class="deal-final-list">
            ${wonPrizes
              .map(
                (box) => `
                  <button class="landing-btn" type="button" data-deal-won="${box.number}">
                    ${escapeHtml(box.prize.name)} ödülünü al
                  </button>
                `
              )
              .join("")}
          </div>
          <div class="deal-actions">
            <button class="landing-btn landing-btn-alt" type="button" data-game-action="deal-box">Kutumdakine git</button>
          </div>
        </div>`
      : "";

  gameCard.innerHTML = `
    <div class="deal-layout">
      <div>
        <div class="deal-top">
          <div class="deal-now">
            ${escapeHtml(heading)}
            <strong>${held ? `${held.number}. kutu sende` : "Henüz kutu seçilmedi"}</strong>
            <span>${escapeHtml(detail)} · ${closedCount} kutu kapalı</span>
          </div>
        </div>
        ${
          held
            ? `<div class="deal-held"><p>Senin kutun</p><strong>${held.number}</strong></div>`
            : ""
        }
        <div class="deal-grid">${boxesHtml}</div>
        <p class="deal-status">${escapeHtml(status)}</p>
        ${questionHtml}
        ${offerHtml}
        ${finalHtml}
      </div>
    </div>
  `;
}

function pickDealBox(index) {
  if (!dealState) return;
  const box = dealState.boxes[index];
  if (!box) return;

  if (dealState.phase === "pick") {
    dealState.boxes.forEach((item) => {
      item.held = false;
    });
    box.held = true;
    dealState.phase = "open";
    renderDealGame();
    return;
  }

  if (dealState.phase !== "open" || box.held || box.opened) return;
  dealState.activeIndex = index;
  dealState.selected = null;
  dealState.answered = false;
  dealState.passed = false;
  dealState.phase = "question";
  box.question = {
    ...box.question,
    options: shuffle(box.question.options),
  };
  renderDealGame();
}

function answerDealQuestion(optionIndex) {
  if (!dealState || dealState.phase !== "question" || dealState.answered) return;
  const box = currentDealBox();
  const option = box?.question?.options[optionIndex];
  if (!option) return;
  dealState.selected = option;
  dealState.answered = true;
  dealState.passed = false;
  dealState.phase = "feedback";
  renderDealGame();
}

function passDealQuestion() {
  if (!dealState || dealState.phase !== "question" || dealState.answered) return;
  dealState.selected = null;
  dealState.answered = true;
  dealState.passed = true;
  dealState.phase = "feedback";
  renderDealGame();
}

function goToDealFinalOrNext() {
  dealState.activeIndex = null;
  dealState.selected = null;
  dealState.answered = false;
  dealState.passed = false;
  dealState.offer = null;
  if (dealPlayableBoxes().length) {
    dealState.phase = "open";
    renderDealGame();
    return;
  }
  if (dealWonPrizes().length) {
    dealState.phase = "final";
    renderDealGame();
    return;
  }
  finishDealWithBox(dealHeldBox()?.prize || null, "fallback");
}

function continueDealAfterAnswer() {
  if (!dealState || dealState.phase !== "feedback") return;
  const box = currentDealBox();
  if (!box) return;
  box.opened = true;

  if (dealAnswerCorrect()) {
    box.won = true;
    box.lost = false;
    dealState.offer = box.prize;
    dealState.phase = "offer";
    renderDealGame();
    return;
  }

  box.won = false;
  box.lost = true;
  goToDealFinalOrNext();
}

function heldPrizeOrNull() {
  return dealHeldBox()?.prize || null;
}

function acceptDealOffer() {
  if (!dealState || dealState.phase !== "offer" || !dealState.offer) return;
  const held = dealHeldBox();
  if (held) held.opened = true;
  dealState.boxes.forEach((box) => {
    if (!box.held) box.opened = true;
  });
  renderDealResult("deal", dealState.offer, held?.prize || null);
}

function rejectDealOffer() {
  if (!dealState || dealState.phase !== "offer") return;
  goToDealFinalOrNext();
}

function chooseDealBoxPrize() {
  if (!dealState || (dealState.phase !== "offer" && dealState.phase !== "final")) return;
  finishDealWithBox(heldPrizeOrNull());
}

function takeDealWonPrize(boxNumber) {
  if (!dealState || dealState.phase !== "final") return;
  const box = dealState.boxes.find((item) => item.number === boxNumber && item.won && !item.held);
  if (!box) return;
  const held = dealHeldBox();
  if (held) held.opened = true;
  renderDealResult("finalPrize", box.prize, held?.prize || null);
}

function finishDealWithBox(prize, forcedKind) {
  if (!dealState) return;
  dealState.boxes.forEach((box) => {
    box.opened = true;
    if (box.held) box.won = true;
  });
  const topValue = Math.max(...dealData.prizes.map((item) => item.value));
  let kind = forcedKind || "boxLow";
  if (!forcedKind) {
    if (prize && prize.value >= topValue) kind = "top";
    else if (prize && prize.value >= 10) kind = "boxHigh";
  }
  renderDealResult(kind, prize, prize);
}

function renderDealResult(kind, prize, boxPrize) {
  if (!gameCard || !dealData) return;
  const copy = dealData.results[kind] || {};
  const wonPrize = prize || { name: "Henüz yok", value: 0 };
  const isNewBest = saveDealBest(wonPrize);
  const title = copy.title || "Oyun bitti";
  let message = copy.message || "";
  if ((kind === "deal" || kind === "finalPrize") && boxPrize) {
    message = `${message} Senin kutunda ${boxPrize.name} vardı.`;
  }

  gameCard.innerHTML = `
    <div class="deal-result">
      <div class="deal-logo" aria-hidden="true">${kind === "top" ? "★" : "16"}</div>
      <p class="landing-eyebrow">Sonuç</p>
      <p class="game-score deal-result-prize">${escapeHtml(wonPrize.name)}</p>
      ${isNewBest ? '<span class="archive-badge game-best-badge">Yeni rekor</span>' : ""}
      <h2 class="game-title">${escapeHtml(title)}</h2>
      <p class="game-text">${escapeHtml(message)}</p>
      <button class="landing-btn" type="button" data-game-action="deal-start">Bir daha oyna</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="letters">Mektuplara git</button>
    </div>
  `;

  if (kind === "top" || wonPrize.value >= 12) spawnPetalRain();
  dealState = null;
}

// ---------- Doğruluk mu Cesaret mi ----------

const TOD_DATA_URL = "dogruluk.json";
const TOD_BEST_KEY = "zehra-tod-best-v1";

function normalizeTodCard(raw, index, kind) {
  const prompt = String(raw?.prompt || raw || "").trim();
  if (!prompt) {
    console.warn(`dogruluk.json: ${index + 1}. ${kind} kartı atlandı.`, raw);
    return null;
  }
  return {
    prompt,
    note: String(raw?.note || "").trim(),
  };
}

async function loadTodData() {
  if (todData) return todData;

  const response = await fetch(TOD_DATA_URL, { cache: "no-cache" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const raw = await response.json();
  const truths = (Array.isArray(raw.truths) ? raw.truths : [])
    .map((item, index) => normalizeTodCard(item, index, "doğruluk"))
    .filter(Boolean);
  const dares = (Array.isArray(raw.dares) ? raw.dares : [])
    .map((item, index) => normalizeTodCard(item, index, "cesaret"))
    .filter(Boolean);
  if (truths.length < 4 || dares.length < 4) throw new Error("Yeterli kart bulunamadı");

  const rounds = Math.max(4, Math.min(12, Number(raw.rounds) || 8));
  todData = {
    title: raw.title || "Doğruluk mu Cesaret mi",
    subtitle: raw.subtitle || "",
    description: raw.description || "",
    rounds: Math.min(rounds, truths.length, dares.length),
    maxPasses: Math.max(0, Number(raw.maxPasses) || 2),
    truths,
    dares,
    results: Array.isArray(raw.results) ? raw.results : [],
  };
  return todData;
}

function getTodBest() {
  const value = Number(localStorage.getItem(TOD_BEST_KEY));
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function saveTodBest(score) {
  const best = getTodBest();
  if (score <= best) return false;
  try {
    localStorage.setItem(TOD_BEST_KEY, String(score));
  } catch (_) {
    /* private mode / quota */
  }
  return true;
}

function todRemaining(kind) {
  if (!todState || !todData) return [];
  const used = kind === "truth" ? todState.usedTruths : todState.usedDares;
  const deck = kind === "truth" ? todData.truths : todData.dares;
  return deck.filter((_, index) => !used.includes(index));
}

function drawTodCard(kind) {
  if (!todState || !todData) return;
  const used = kind === "truth" ? todState.usedTruths : todState.usedDares;
  const deck = kind === "truth" ? todData.truths : todData.dares;
  const available = deck
    .map((card, index) => ({ card, index }))
    .filter((item) => !used.includes(item.index));
  if (!available.length) {
    renderTodGame();
    return;
  }
  const pick = available[Math.floor(Math.random() * available.length)];
  used.push(pick.index);
  todState.kind = kind;
  todState.card = pick.card;
  todState.answer = "";
  todState.phase = kind === "truth" ? "truth" : "dare";
  renderTodGame();
}

async function showTodIntro() {
  if (!gameCard) return;
  todState = null;
  todData = null;
  setMillionaireTheme(false);
  setDealTheme(false);
  setTodTheme(true);
  setGameCardWide(false);
  gameCard.innerHTML = '<p class="game-status">Kartlar hazırlanıyor…</p>';

  let data;
  try {
    data = await loadTodData();
  } catch (error) {
    console.error(error);
    gameCard.innerHTML = `
      <p class="landing-eyebrow">Doğruluk mu Cesaret mi</p>
      <h2 class="game-title">Oyun yüklenemedi</h2>
      <p class="game-text">
        <code>dogruluk.json</code> okunamadı. Sayfa doğrudan dosyadan açıldıysa
        siteyi bir sunucu üzerinden açmayı dene.
      </p>
      <button class="landing-btn" type="button" data-game-action="tod-retry">Tekrar dene</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    `;
    return;
  }

  const best = getTodBest();
  gameCard.innerHTML = `
    <div class="tod-logo" aria-hidden="true">?</div>
    <p class="landing-eyebrow">${escapeHtml(data.subtitle || "Oyun")}</p>
    <h2 class="game-title">${escapeHtml(data.title)}</h2>
    <p class="game-text">${escapeHtml(data.description)}</p>
    <div class="game-stats">
      <div class="game-stat">
        <span class="game-stat-value">${data.rounds}</span>
        <span class="game-stat-name">Tur</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${data.maxPasses}</span>
        <span class="game-stat-name">Pas</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${best || "—"}</span>
        <span class="game-stat-name">En iyi skor</span>
      </div>
    </div>
    <button class="landing-btn" type="button" data-game-action="tod-start">Kartları aç</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
  `;
}

function startTodGame() {
  if (!todData) {
    showTodIntro();
    return;
  }
  setTodTheme(true);
  todState = {
    round: 1,
    truthsDone: 0,
    daresDone: 0,
    passesLeft: todData.maxPasses,
    usedTruths: [],
    usedDares: [],
    phase: "choose",
    kind: null,
    card: null,
    answer: "",
  };
  renderTodGame();
}

function renderTodGame() {
  if (!gameCard || !todState || !todData) return;

  if (todState.phase === "choose") {
    const canTruth = todRemaining("truth").length > 0;
    const canDare = todRemaining("dare").length > 0;
    gameCard.innerHTML = `
      <p class="tod-progress">Tur ${todState.round} / ${todData.rounds}</p>
      <h2 class="game-title">Doğruluk mu, cesaret mi?</h2>
      <p class="game-text">Bir kart seç. Pas hakkın: ${todState.passesLeft}</p>
      <div class="tod-choices">
        <button class="tod-pick is-truth" type="button" data-game-action="tod-truth" ${canTruth ? "" : "disabled"}>
          <span>Doğruluk</span>
          <small>İçinden geleni yaz</small>
        </button>
        <button class="tod-pick is-dare" type="button" data-game-action="tod-dare" ${canDare ? "" : "disabled"}>
          <span>Cesaret</span>
          <small>Küçük bir görev yap</small>
        </button>
      </div>
      <button class="landing-btn landing-btn-alt tod-random" type="button" data-game-action="tod-random">Rastgele kart</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    `;
    return;
  }

  const card = todState.card;
  if (!card) {
    todState.phase = "choose";
    renderTodGame();
    return;
  }

  if (todState.phase === "truth") {
    gameCard.innerHTML = `
      <p class="tod-progress">Tur ${todState.round} / ${todData.rounds}</p>
      <article class="tod-card is-truth">
        <p class="tod-kind">Doğruluk</p>
        <h2 class="game-question">${escapeHtml(card.prompt)}</h2>
      </article>
      <form data-tod-form>
        <textarea
          class="tod-input"
          id="todAnswer"
          name="answer"
          rows="3"
          maxlength="280"
          placeholder="Cevabını yaz"
          aria-label="Cevabın"
        ></textarea>
        <p class="az-error" id="todError" role="alert"></p>
        <button class="landing-btn" type="submit">Cevabımı yazdım</button>
      </form>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="tod-pass" ${
        todState.passesLeft > 0 ? "" : "disabled"
      }>Pas</button>
    `;
    document.getElementById("todAnswer")?.focus({ preventScroll: true });
    return;
  }

  if (todState.phase === "dare") {
    gameCard.innerHTML = `
      <p class="tod-progress">Tur ${todState.round} / ${todData.rounds}</p>
      <article class="tod-card is-dare">
        <p class="tod-kind">Cesaret</p>
        <h2 class="game-question">${escapeHtml(card.prompt)}</h2>
      </article>
      <button class="landing-btn" type="button" data-game-action="tod-done">Yaptım</button>
      <button class="landing-btn landing-btn-alt" type="button" data-game-action="tod-pass" ${
        todState.passesLeft > 0 ? "" : "disabled"
      }>Pas</button>
    `;
    return;
  }

  if (todState.phase === "note") {
    const isTruth = todState.kind === "truth";
    gameCard.innerHTML = `
      <p class="tod-progress">Tur ${todState.round} / ${todData.rounds}</p>
      <article class="tod-card ${isTruth ? "is-truth" : "is-dare"}">
        <p class="tod-kind">${isTruth ? "Doğruluk" : "Cesaret"}</p>
        <h2 class="game-question">${escapeHtml(card.prompt)}</h2>
        ${
          isTruth && todState.answer
            ? `<p class="tod-answer">${escapeHtml(todState.answer)}</p>`
            : ""
        }
        ${card.note ? `<p class="game-note">${escapeHtml(card.note)}</p>` : ""}
      </article>
      <button class="landing-btn" type="button" data-game-action="tod-next">
        ${todState.round >= todData.rounds ? "Sonucu gör" : "Sonraki tur"}
      </button>
    `;
  }
}

function submitTodAnswer() {
  if (!todState || todState.phase !== "truth") return;
  const input = document.getElementById("todAnswer");
  const error = document.getElementById("todError");
  const answer = String(input?.value || "").trim();
  if (answer.length < 2) {
    if (error) error.textContent = "Kısa da olsa bir cevap yaz.";
    input?.focus({ preventScroll: true });
    return;
  }
  todState.answer = answer;
  todState.truthsDone += 1;
  todState.phase = "note";
  renderTodGame();
}

function completeTodDare() {
  if (!todState || todState.phase !== "dare") return;
  todState.daresDone += 1;
  todState.phase = "note";
  renderTodGame();
}

function passTodCard() {
  if (!todState || (todState.phase !== "truth" && todState.phase !== "dare")) return;
  if (todState.passesLeft < 1) return;
  todState.passesLeft -= 1;
  todState.card = null;
  todState.kind = null;
  todState.answer = "";
  todState.phase = "choose";
  renderTodGame();
}

function nextTodRound() {
  if (!todState || !todData || todState.phase !== "note") return;
  if (todState.round >= todData.rounds) {
    finishTodGame();
    return;
  }
  todState.round += 1;
  todState.card = null;
  todState.kind = null;
  todState.answer = "";
  todState.phase = "choose";
  renderTodGame();
}

function pickTodResult() {
  const results = todData?.results || [];
  const dares = todState?.daresDone || 0;
  const truths = todState?.truthsDone || 0;
  if (dares >= 6) {
    return results.find((item) => Number(item.minDares) >= 6) || results[0];
  }
  if (truths >= 6) {
    return results.find((item) => Number(item.minTruths) >= 6) || results[0];
  }
  return (
    results.find((item) => Number(item.minDares) === 0 && item.minTruths == null) || {
      title: "Oyun bitti",
      message: "Kartları açtığın için teşekkürler.",
    }
  );
}

function finishTodGame() {
  if (!gameCard || !todState || !todData) return;
  const score = todState.truthsDone + todState.daresDone;
  const isNewBest = saveTodBest(score);
  const copy = pickTodResult();
  gameCard.innerHTML = `
    <div class="tod-logo" aria-hidden="true">${score}</div>
    <p class="landing-eyebrow">Sonuç</p>
    <p class="game-score">${score}<small> / ${todData.rounds}</small></p>
    ${isNewBest ? '<span class="archive-badge game-best-badge">Yeni rekor</span>' : ""}
    <h2 class="game-title">${escapeHtml(copy.title || "Oyun bitti")}</h2>
    <p class="game-text">${escapeHtml(copy.message || "")}</p>
    <div class="game-stats">
      <div class="game-stat">
        <span class="game-stat-value">${todState.truthsDone}</span>
        <span class="game-stat-name">Doğruluk</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${todState.daresDone}</span>
        <span class="game-stat-name">Cesaret</span>
      </div>
      <div class="game-stat">
        <span class="game-stat-value">${todData.maxPasses - todState.passesLeft}</span>
        <span class="game-stat-name">Pas</span>
      </div>
    </div>
    <button class="landing-btn" type="button" data-game-action="tod-start">Bir daha oyna</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="menu">Oyunlara dön</button>
    <button class="landing-btn landing-btn-alt" type="button" data-game-action="letters">Mektuplara git</button>
  `;
  if (score >= todData.rounds) spawnPetalRain();
  todState = null;
}

gameCard?.addEventListener("click", (event) => {
  const milOption = event.target.closest("[data-mil-option]");
  if (milOption) {
    selectMillionaireOption(Number(milOption.dataset.milOption));
    return;
  }

  const dealBox = event.target.closest("[data-deal-box]");
  if (dealBox) {
    pickDealBox(Number(dealBox.dataset.dealBox));
    return;
  }

  const dealWon = event.target.closest("[data-deal-won]");
  if (dealWon) {
    takeDealWonPrize(Number(dealWon.dataset.dealWon));
    return;
  }

  const dealOption = event.target.closest("[data-deal-option]");
  if (dealOption) {
    answerDealQuestion(Number(dealOption.dataset.dealOption));
    return;
  }

  const option = event.target.closest("[data-option-index]");
  if (option) {
    answerGameQuestion(Number(option.dataset.optionIndex));
    return;
  }

  const actionEl = event.target.closest("[data-game-action]");
  const action = actionEl?.dataset.gameAction;
  if (action === "start") startGame();
  else if (action === "next") nextGameQuestion();
  else if (action === "retry") showGameIntro();
  else if (action === "letters") goToLetters();
  else if (action === "won-letter") openWonLetter();
  else if (action === "menu") showGameMenu();
  else if (action === "menu-quiz") showGameIntro();
  else if (action === "menu-letters" || action === "letter-retry") showLetterIntro();
  else if (action === "letter-start") startLetterGame();
  else if (action === "letter-pass") passLetter();
  else if (action === "letter-next") nextLetter();
  else if (action === "letter-shared") claimSharedLetter();
  else if (action === "menu-millionaire" || action === "mil-retry") showMillionaireIntro();
  else if (action === "menu-deal" || action === "deal-retry") showDealIntro();
  else if (action === "menu-tod" || action === "tod-retry") showTodIntro();
  else if (action === "tod-start") startTodGame();
  else if (action === "tod-truth") drawTodCard("truth");
  else if (action === "tod-dare") drawTodCard("dare");
  else if (action === "tod-random") {
    const canTruth = todRemaining("truth").length > 0;
    const canDare = todRemaining("dare").length > 0;
    if (canTruth && canDare) drawTodCard(Math.random() < 0.5 ? "truth" : "dare");
    else if (canTruth) drawTodCard("truth");
    else if (canDare) drawTodCard("dare");
  }
  else if (action === "tod-done") completeTodDare();
  else if (action === "tod-pass") passTodCard();
  else if (action === "tod-next") nextTodRound();
  else if (action === "deal-start") startDealGame();
  else if (action === "deal-yes") acceptDealOffer();
  else if (action === "deal-no") rejectDealOffer();
  else if (action === "deal-box") chooseDealBoxPrize();
  else if (action === "deal-continue") continueDealAfterAnswer();
  else if (action === "deal-pass") passDealQuestion();
  else if (action === "mil-start") startMillionaire();
  else if (action === "mil-lock") lockMillionaireAnswer();
  else if (action === "mil-change") {
    if (millionaireState && !millionaireState.locked) {
      millionaireState.selected = null;
      renderMillionaire();
    }
  } else if (action === "mil-next") nextMillionaireStep();
  else if (action === "mil-fifty") useMillionaireFifty();
  else if (action === "mil-audience") useMillionaireAudience();
  else if (action === "mil-phone") useMillionairePhone();
  else if (action === "mil-walk") walkMillionaire();
  else if (action === "mil-ladder" && millionaireState) {
    millionaireState.ladderOpen = !millionaireState.ladderOpen;
    renderMillionaire();
  }
});

gameCard?.addEventListener("submit", (event) => {
  if (event.target?.matches?.("[data-letter-form]")) {
    event.preventDefault();
    submitLetterAnswer();
    return;
  }
  if (event.target?.matches?.("[data-tod-form]")) {
    event.preventDefault();
    submitTodAnswer();
  }
});

goLettersBtn?.addEventListener("click", goToLetters);
document.getElementById("goGameBtn")?.addEventListener("click", goToGame);
document.getElementById("lettersGameBtn")?.addEventListener("click", goToGame);
document.getElementById("gameHomeBtn")?.addEventListener("click", goToLanding);
document.getElementById("gameLettersBtn")?.addEventListener("click", goToLetters);

loadLetters();
renderActiveLetter();
scheduleLetterUnlocks();
updateCountdown();
countdownTimer = window.setInterval(updateCountdown, 1000);
scheduleCountdownHeartbeat();
startAmbientHearts();
