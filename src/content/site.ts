/**
 * ============================================================
 *  LİMON RUHU — YARI YÖNETİM SİSTEMİ (içerik dosyası)
 * ============================================================
 *  Sitenin TÜM içeriği buradan düzenlenir. Kod bilmene gerek yok:
 *  tırnak " " içindeki yazıları değiştir, kaydet, Vercel'e gönder.
 *  Düzen: Asperox.com.tr taslağı + Limon Ruhu yeşil kimliği.
 * ------------------------------------------------------------
 */

export const site = {
  /** Marka & firma bilgileri */
  brand: {
    name: "Limon Ruhu",
    tagline: "Detaylı Temizlik İlacı",
    slogan: "Leke mi? Dert etme.",
    company: "Nexa Kimya", // ESKİ ADI: Anakim — yeni adı Nexa Kimya
    domain: "limonruhu.com.tr",
    yearsBadge: "40 Yıllık Formül",
  },

  /** İletişim bilgileri */
  contact: {
    hotline: "+90 531 766 58 81", // Tüketici Danışma Hattı
    phone: "+90 531 766 58 81",
    email: "info@limonruhu.com.tr",
    instagram: "https://www.instagram.com/limonruhu.com.tr/",
    youtube: "https://www.youtube.com/watch?v=yrCY5XB8OxU",
    companyLegal: "Nexa Kimya Sanayi ve Ticaret Limited Şirketi",
    addressLine: "Orta Mah. Kavaklar Cad. No: 15 Adapazarı / Sakarya",
  },

  /** Üst menü (navigasyon) */
  nav: [
    { label: "Nerede Kullanılır", href: "/nerede-kullanilir" },
    { label: "İletişim", href: "/iletisim" },
    { label: "Blog", href: "/blog" },
  ],

  /** "Satın Al" butonu hedefi (site içi talep formu) */
  satinAl: {
    label: "Satın Al",
    href: "/talep",
  },

  /**
   * Satın alma talep formu.
   * Gelen talepler /api/talep adresine gider ve TALEP_WEBHOOK_URL
   * env değişkeni tanımlıysa oraya iletilir.
   */
  talep: {
    title: "Satın Alma Talebi",
    subtitle: "Formu doldurun, ekibimiz en kısa sürede sizinle iletişime geçsin.",
    intro: "Hangi üründen kaç adet istediğinizi seçin; fiyat ve teslimat detaylarını telefonla netleştirelim.",
    urunler: [
      {
        ad: "Detaylı Temizleyici",
        aciklama: "Yağ, kir ve leke çözücü",
        gorsel: "/images/urun-detayli-temizleyici.png",
      },
      {
        ad: "Banyo Temizleyici",
        aciklama: "Kireç ve pas çözücü",
        gorsel: "/images/urun-banyo-temizleyici.png",
      },
    ],
    talepTipleri: [
      "Bireysel kullanım",
      "Bayilik veya toptan alım",
      "Kurumsal kullanım",
    ],
    kvkkMetni: "Verilerimin kullanılmasını kabul ediyorum.",
    basarili: {
      baslik: "Talebiniz Alındı",
      metin: "En kısa sürede sizinle iletişime geçeceğiz. Acil durumlar için Tüketici Danışma Hattımızı arayabilirsiniz.",
    },
  },

  /** Perakende satın alma & iş ortaklığı sunumu (PDF) */
  sunum: {
    label: "Sunum",
    href: "/sunum/limon-ruhu-sunum.pdf",
    fileName: "limon-ruhu-sunum.pdf",
  },

  /** Tanıtım videosu */
  video: {
    youtubeId: "yrCY5XB8OxU",
    title: "Limon Ruhu — Leke Mi? Dert Etme",
  },

  /** HERO — Asperox tarzı banner slider (1+ slide) */
  heroSlides: [
    {
      eyebrow: "Antibakteriyel • Çok Yüzeyli • Patentli Formül",
      titleTop: "Leke mi?",
      titleBottom: "Dert etme.",
      text: "Halıdan koltuğa, banyodan araç içine en inatçı lekelere tek çözüm.",
      cta: "Satın Al",
      ctaHref: "", // boş = Satın Al (pazaryeri) linkine gider
      image: "/images/urun-detayli-temizleyici.png",
    },
    {
      eyebrow: "Tek Üründe Detaylı Temizlik",
      titleTop: "Limon Ruhu",
      titleBottom: "Gücü Elinizde",
      text: "Antibakteriyel formül, ferah limon kokusu, kusursuz hijyen.",
      cta: "Nerede Kullanılır?",
      ctaHref: "/nerede-kullanilir",
      image: "/images/urun-banyo-temizleyici.png",
    },
  ],

  /** Ürün (şimdilik TEK ürün) */
  product: {
    name: "Limon Ruhu Detaylı Temizlik İlacı",
    shortDesc: "Patentli, antibakteriyel, çok yüzeyli detaylı temizlik ilacı.",
    longDesc:
      "Limon Ruhu; halı, koltuk, kumaş, deri, banyo yüzeyleri, beyaz eşya, PVC ve araç içi gibi pek çok yüzeyde kullanılabilen patentli detaylı temizlik ilacıdır. Yüksek performanslı özel formülü inatçı leke ve kirleri çözer; antibakteriyel içeriğiyle yüksek hijyen sağlar ve ardında ferah bir limon kokusu bırakır.",
    image: "/images/urun-detayli-temizleyici.png",
    rating: 4.9,
    reviewCount: 318,
  },

  /** Yuvarlak kategori ikonları (Asperox'taki ikon şeridi) */
  categories: [
    { icon: "rug", title: "Halı & Koltuk" },
    { icon: "bath", title: "Banyo & Kireç" },
    { icon: "car", title: "Araç İçi" },
    { icon: "fridge", title: "Beyaz Eşya" },
    { icon: "shirt", title: "Kumaş & Deri" },
    { icon: "shield", title: "Antibakteriyel" },
  ],

  /** Kullanım alanları (detay kartları) */
  useCases: [
    { icon: "rug", title: "Halı & Koltuk", text: "Çay, kahve, kola, şarap ve yağ lekelerini kökünden çıkarır." },
    { icon: "bath", title: "Banyo & Kireç", text: "Duşakabin, klozet, lavabo ve armatürdeki kireci söküp parlatır." },
    { icon: "car", title: "Araç İçi", text: "Torpido, koltuk, tavan ve jantlarda detaylı temizlik." },
    { icon: "fridge", title: "Beyaz Eşya & PVC", text: "Buzdolabı, fırın ve PVC yüzeylerde leke ve kir bırakmaz." },
    { icon: "shirt", title: "Kumaş & Deri", text: "Yaka, kol ve ter lekelerine makineden önce doğrudan uygula." },
    { icon: "shield", title: "Antibakteriyel", text: "Temizlerken yüksek hijyen sağlar, ferah limon kokusu bırakır." },
  ],

  /** Nasıl kullanılır */
  howToUse: [
    { step: 1, title: "Püskürt", text: "Lekeli yüzeye 10-15 cm mesafeden Limon Ruhu'nu uygula." },
    { step: 2, title: "Bekle", text: "İnatçı lekelerde 1-2 dakika beklet, formülün çözmesine izin ver." },
    { step: 3, title: "Sil / Durula", text: "Nemli bezle sil veya bol suyla durula. Leke gitti!" },
  ],

  /** Öne çıkan özellikler */
  features: [
    "Patentli detaylı temizlik formülü",
    "Antibakteriyel — yüksek hijyen",
    "Çok yüzeyli: halı, banyo, araç, beyaz eşya",
    "İnatçı leke & kireç çözücü",
    "Ferah limon kokusu",
    "Yerli üretim — Nexa Kimya güvencesi",
  ],

  /** Müşteri yorumları (ÖRNEK) */
  reviews: [
    { name: "Ayşe K.", rating: 5, date: "2 hafta önce", text: "Halıdaki şarap lekesi gözümün önünde çıktı. Başka temizlik ürünü almıyorum artık." },
    { name: "Mehmet D.", rating: 5, date: "1 ay önce", text: "Aracın iç temizliğinde harika. Torpido ve koltuklar ilk günkü gibi oldu." },
    { name: "Zeynep T.", rating: 4, date: "3 hafta önce", text: "Banyodaki kireç için aldım, armatürler parladı. Kokusu da ferah." },
    { name: "Hasan Y.", rating: 5, date: "2 ay önce", text: "5 litreyi aldım, çok uzun ömürlü. Fiyat/performans bir numara." },
  ],

  /** Sık sorulan sorular */
  faq: [
    { q: "Hangi yüzeylerde kullanılır?", a: "Halı, koltuk, kumaş, deri, banyo yüzeyleri, armatür, beyaz eşya, PVC ve araç içi gibi pek çok yüzeyde güvenle kullanılır." },
    { q: "Renkli kumaşlarda renk atması yapar mı?", a: "Hassas ve renkli kumaşlarda önce görünmeyen küçük bir alanda test etmeniz önerilir." },
    { q: "Antibakteriyel mi?", a: "Evet. Limon Ruhu antibakteriyel içeriğiyle temizlerken yüzeyde yüksek hijyen sağlar." },
    { q: "Nereden satın alabilirim?", a: "Sayfanın üstündeki 'Satın Al' butonuna tıklayarak talep formumuzu doldurabilirsiniz. Ekibimiz fiyat ve teslimat için sizinle iletişime geçer." },
  ],

  /**
   * Blog yazıları. Her yazının `content` alanı blok dizisidir:
   *  { type: "p", text }      → paragraf
   *  { type: "h2", text }     → ara başlık
   *  { type: "ul", items: [] }→ madde listesi
   *  { type: "ol", items: [] }→ numaralı liste
   *  { type: "tip", text }    → vurgulu ipucu kutusu
   * Yeni yazı eklemek için aynı kalıpta yeni bir nesne ekle.
   */
  blog: [
    {
      slug: "hali-lekesi-nasil-cikar",
      title: "Halı Lekesi Nasıl Çıkar? Şarap, Kahve ve Yağ İçin Adım Adım Rehber",
      excerpt: "Halıya dökülen şarap, kahve ve yağ lekelerini kalıcı hâle gelmeden çıkarmanın püf noktaları ve adım adım yöntemler.",
      date: "10 Haziran 2026",
      dateISO: "2026-06-10",
      readTime: "5 dk okuma",
      cover: "/images/blog/blog-hali-lekesi.jpg",
      content: [
        { type: "p", text: "Halıya dökülen bir kadeh şarap ya da fincan kahve, ilk anda küçük bir kaza gibi görünse de hızlı davranmazsanız kalıcı bir leke bırakabilir. İyi haber: çoğu halı lekesi, doğru yöntem ve doğru ürünle dakikalar içinde çıkar. Bu rehberde en sık karşılaşılan şarap, kahve ve yağ lekelerini adım adım nasıl çıkaracağınızı anlatıyoruz." },
        { type: "h2", text: "Altın Kural: Hızlı ve Doğru Müdahale" },
        { type: "p", text: "Leke ne kadar tazeyse o kadar kolay çıkar. Ama acele ederken yapılan en büyük hata lekeyi ovalamaktır. Ovalamak lekeyi halı liflerinin derinine işler ve alanı genişletir." },
        { type: "ul", items: [
          "Lekeyi ovalamayın, bastırarak (tamponlayarak) emdirin.",
          "Her zaman lekenin dışından içine doğru çalışın; böylece leke dağılmaz.",
          "Beyaz/açık renk bir bez kullanın ki bezin boyası halıya geçmesin.",
          "Sıcak su yerine ılık su tercih edin; bazı lekeler sıcakta sabitlenir.",
        ] },
        { type: "h2", text: "Şarap Lekesi" },
        { type: "ol", items: [
          "Dökülen şarabın fazlasını kuru bir kâğıt havlu veya bezle, bastırarak emdirin.",
          "Lekeli alana Limon Ruhu püskürtün ve 1-2 dakika bekletin.",
          "Nemli, temiz bir bezle dıştan içe doğru tamponlayarak lekeyi alın.",
          "Gerekirse işlemi tekrarlayın, ardından alanı ılık suyla durulayıp kurulayın.",
        ] },
        { type: "tip", text: "Kuru kırmızı şarap lekeleri için: önce lekeyi ılık suyla nemlendirin, sonra Limon Ruhu uygulayın. Beklemiş lekeler birkaç tekrar gerektirebilir." },
        { type: "h2", text: "Kahve ve Çay Lekesi" },
        { type: "p", text: "Kahve ve çay, tanen içerdiği için halıda sarımsı-kahverengi iz bırakır. Limon Ruhu'nun formülü bu pigmentleri çözmede etkilidir." },
        { type: "ol", items: [
          "Fazla sıvıyı emdirin, asla yaymayın.",
          "Limon Ruhu püskürtüp kısa süre bekletin.",
          "Temiz nemli bezle tamponlayın; leke açıldıkça bezin temiz yüzünü kullanın.",
          "Durulayın ve havlandırmamak için iyice kurulayın.",
        ] },
        { type: "h2", text: "Yağ ve Gres Lekesi" },
        { type: "p", text: "Yağ lekeleri suyla çıkmaz çünkü yağ suyu iter. Burada yağ çözücü bir temizleyici şart." },
        { type: "ol", items: [
          "Lekenin üzerine ince bir kat karbonat serpip birkaç dakika bekleyin (fazla yağı emer), sonra süpürün.",
          "Limon Ruhu püskürtüp 2-3 dakika bekletin.",
          "Nemli bezle tamponlayarak çözünen yağı alın.",
          "Tamamen çıkana kadar tekrarlayın ve durulayın.",
        ] },
        { type: "tip", text: "Hangi leke olursa olsun, yeni bir yöntemi önce halının görünmeyen bir köşesinde deneyin. Renkli ve hassas halılarda bu adımı atlamayın." },
        { type: "h2", text: "Özetle" },
        { type: "p", text: "Halı lekelerinde başarının sırrı üç kelimede: hızlı davran, ovalama, doğru ürün kullan. Limon Ruhu'nun çok yüzeyli formülü; şarap, kahve ve yağ gibi farklı leke türlerini tek üründe çözerek işinizi kolaylaştırır." },
      ],
    },
    {
      slug: "banyo-kireci-temizligi",
      title: "Banyo Kirecinden Kurtulmanın Yolu: Duşakabin ve Armatür Rehberi",
      excerpt: "Duşakabin camındaki lekeler, armatürdeki matlaşma ve fayans derzindeki kireç için pratik, adım adım temizlik yöntemleri.",
      date: "2 Haziran 2026",
      dateISO: "2026-06-02",
      readTime: "4 dk okuma",
      cover: "/images/blog/blog-banyo-kireci.jpg",
      content: [
        { type: "p", text: "Suyun sertliği yükseldikçe banyoda kireç birikmesi kaçınılmaz olur. Duşakabin camındaki beyaz lekeler, armatürlerdeki matlaşma ve derzlerdeki kararma; hem görüntüyü bozar hem de zamanla sökülmesi zorlaşır. Düzenli ve doğru temizlikle banyonuzu ilk günkü parlaklığına döndürebilirsiniz." },
        { type: "h2", text: "Kireç Neden Oluşur?" },
        { type: "p", text: "Kireç, sudaki kalsiyum ve magnezyum minerallerinin yüzeyde kuruyup birikmesidir. Özellikle damlaların kuruduğu duş camı, batarya çıkışı ve lavabo kenarı gibi noktalarda hızla görünür hâle gelir." },
        { type: "h2", text: "Duşakabin Camı" },
        { type: "ol", items: [
          "Cam yüzeyi önce ılık suyla ıslatın.",
          "Limon Ruhu püskürtüp 2-3 dakika bekletin; formülün kireci çözmesine izin verin.",
          "Yumuşak bir sünger veya mikrofiber bezle silin.",
          "Bol suyla durulayıp cam çektirmeyle (çekpas) kurulayın; böylece leke kalmaz.",
        ] },
        { type: "tip", text: "Duştan sonra camı her seferinde çektirmeyle kurularsanız kireç birikmesi büyük ölçüde önlenir. Haftada bir Limon Ruhu ile bakım yeterli olur." },
        { type: "h2", text: "Armatür ve Bataryalar" },
        { type: "p", text: "Krom armatürler kireçten matlaşır. Aşındırıcı süngerler yüzeyi çizdiği için kullanmayın." },
        { type: "ol", items: [
          "Armatöre doğrudan Limon Ruhu püskürtün.",
          "İnatçı noktalarda ürünü emdirdiğiniz bir bezi musluğun etrafına sarıp birkaç dakika bekletin.",
          "Yumuşak bezle ovalayın, durulayın ve kuru bezle parlatın.",
        ] },
        { type: "h2", text: "Fayans ve Derz Araları" },
        { type: "ul", items: [
          "Derzlerdeki kararma için Limon Ruhu püskürtüp eski bir diş fırçasıyla nazikçe fırçalayın.",
          "Fayans yüzeyinde püskürt-bekle-sil yöntemi yeterlidir.",
          "Temizlik sonrası banyoyu havalandırın; nem azaldıkça kireç ve küf yavaşlar.",
        ] },
        { type: "h2", text: "Özetle" },
        { type: "p", text: "Banyo kirecinde mücadelenin yarısı önlem, yarısı düzenli bakımdır. Limon Ruhu'nun antibakteriyel ve kireç çözücü formülüyle haftalık kısa bir bakım, banyonuzu sürekli parlak ve hijyenik tutar." },
      ],
    },
    {
      slug: "arac-ici-detayli-temizlik",
      title: "Araç İçi Detaylı Temizlik: Torpido, Koltuk ve Tavan İpuçları",
      excerpt: "Aracınızın iç mekânını profesyonel sonuç alacak şekilde adım adım nasıl temizlersiniz? Torpido, döşeme ve tavan için pratik rehber.",
      date: "25 Mayıs 2026",
      dateISO: "2026-05-25",
      readTime: "5 dk okuma",
      cover: "/images/blog/blog-arac-ici.jpg",
      content: [
        { type: "p", text: "Araç içi, gün boyu toz, ter, yiyecek ve dış kirle temas eden kapalı bir alandır. Düzenli detaylı temizlik hem hijyen hem de aracın değeri için önemlidir. Doğru sırayla ilerlerseniz, oto yıkamaya gitmeden evde profesyonele yakın sonuç alabilirsiniz." },
        { type: "h2", text: "Doğru Sıra: Yukarıdan Aşağıya" },
        { type: "p", text: "Temizliğe tavandan başlayıp zemine inmek, aşağı düşen tozu iki kez temizlememenizi sağlar. Önce eşyaları boşaltın ve paspasları çıkarın." },
        { type: "ol", items: [
          "Tavan döşemesi",
          "Torpido, konsol ve kapı içleri",
          "Koltuklar (kumaş veya deri)",
          "Zemin ve paspaslar",
        ] },
        { type: "h2", text: "Torpido ve Plastik Yüzeyler" },
        { type: "ul", items: [
          "Limon Ruhu'nu doğrudan yüzeye değil, mikrofiber beze püskürtün; elektroniklere sıvı kaçmasını önler.",
          "Havalandırma ızgaraları ve dikişler için ürün emdirilmiş bir fırça kullanın.",
          "Parlak iz kalmaması için ardından kuru bezle silin.",
        ] },
        { type: "h2", text: "Koltuklar" },
        { type: "p", text: "Kumaş koltuklarda ter, kahve ve yiyecek lekeleri en sık görülen sorundur." },
        { type: "ol", items: [
          "Lekeli bölgeye Limon Ruhu püskürtüp kısa süre bekletin.",
          "Nemli mikrofiber bezle tamponlayarak lekeyi alın (ovalamayın).",
          "Deri koltuklarda önce görünmeyen bir noktada test edin, sonra silip kuru bezle parlatın.",
        ] },
        { type: "tip", text: "Kumaş döşemeyi aşırı ıslatmayın; fazla nem koku ve küfe yol açar. İnce kat uygulayıp iyi havalandırın." },
        { type: "h2", text: "Zemin ve Paspaslar" },
        { type: "ul", items: [
          "Paspasları çıkarıp silkeleyin, ardından Limon Ruhu ile fırçalayıp durulayın ve gölgede kurutun.",
          "Araç zeminini önce iyice süpürün/elektrikli süpürgeden geçirin, sonra lekeli noktalara müdahale edin.",
        ] },
        { type: "h2", text: "Özetle" },
        { type: "p", text: "Araç içi temizliğinin sırrı doğru sıra ve kontrollü nem kullanımıdır. Limon Ruhu, torpidodan koltuğa, paspastan tavana kadar tek üründe çözüm sunarak araç bakımını basit bir rutine dönüştürür." },
      ],
    },
  ],

  footer: {
    about: "Limon Ruhu, Nexa Kimya güvencesiyle üretilen patentli, antibakteriyel detaylı temizlik ilacıdır. Tek üründe çok yüzeyli temizlik.",
    copyright: "© " + new Date().getFullYear() + " Limon Ruhu | Nexa Kimya. Tüm hakları saklıdır.",
  },
};

export type Site = typeof site;
