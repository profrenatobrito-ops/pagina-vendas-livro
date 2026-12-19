// Site translations and language picker.
// To edit a text, change it in every language below. Keys match data-i18n="..." in index.html.

const LANGS = [
  { code: "en",    name: "English",          html: "en",         paddle: "en" },
  { code: "pt",    name: "Português",        html: "pt-BR",      paddle: "pt" },
  { code: "es",    name: "Español",          html: "es",         paddle: "es" },
  { code: "zh",    name: "简体中文",          html: "zh-Hans",    paddle: "zh-Hans" },
  { code: "zh-hk", name: "繁體中文（香港）",   html: "zh-Hant-HK", paddle: "zh-Hans" },
  { code: "hi",    name: "हिन्दी",            html: "hi",         paddle: "en" },
  { code: "fr",    name: "Français",         html: "fr",         paddle: "fr" }
];

const T = {
  en: {
    parabolaLabel: "Safety Parabola",
    parabolaCap: "Every trajectory launched with the same speed stays inside the Safety Parabola.",
    comingSoon: "Coming soon",
    availableFrom: "Available from {date}",
    a0: "Renato Brito is a Brazilian physics teacher from Fortaleza, a city in the state of Ceará, in northeastern Brazil.",
    place: "Fortaleza, Ceará, Brazil",
    moreAuthor: "More about the author →",
    backBook: "← Back to the book",
    authorRole: "Physics teacher, author and publisher",
    a3: "Today he shares his way of teaching physics through his books and on YouTube, Instagram and TikTok.",
    langLabel: "Language",
    h1: "Master Kinematics and Newton's Laws",
    sub: "General Kinematics / Newton's Laws",
    lead: "An innovative approach to dynamics in inertial and non-inertial frames, with more than 330 problems, over 220 of them fully solved. No calculus required.",
    priceSmall: "Digital edition (in English) · lifetime access",
    buy: "Buy now",
    note: "Secure checkout by Paddle. Taxes calculated for your country.",
    printLink: "Prefer paper? Get the printed edition ↓",
    insideH2: "What's inside",
    c1: "proposed problems on General Kinematics and Newton's Laws.",
    c2: "problems with complete, detailed solutions.",
    c3n: "0",
    c3: "calculus needed. Clear, elegant solutions from first principles.",
    whyH2: "Why this book",
    w1: "Dynamics in inertial and non-inertial frames, with and without friction, in rectilinear and curvilinear motion.",
    w2: "Einstein's Equivalence Principle explained step by step, as a powerful tool for hard dynamics problems.",
    w3: "The Safety Parabola: a simple tool for maximum and minimum problems in projectile motion.",
    w4: "Problems with geometric constraints, the kind that appear in Physics Olympiads and top entrance exams.",
    howH2: "How you read it",
    s1b: "Buy here.",
    s1: "Pay securely with card, Apple Pay, Google Pay or PayPal.",
    s2b: "Get the app.",
    s2: "Install the reader app on your iPhone or Android phone.",
    s3b: "Sign in with your email.",
    s3: "Use the same email as your purchase. You get a code, no password. Download the book and read it offline.",
    printH2: "Prefer a printed copy?",
    printP: "The paperback edition (in English) is sold on Amazon and will soon be available in bookstores worldwide through IngramSpark.",
    printAmazon: "Buy the paperback on Amazon",
    printIngram: "Buy the paperback (IngramSpark)",
    vol2Tag: "Coming soon",
    vol2H: "Mechanics, Volume 2",
    vol2P: "The next volume of the series is on its way. Follow Renato on social media to be the first to know when it launches.",
    followH2: "Learn with Renato Brito",
    followP: "Free physics videos on the YouTube channel \"Física com Renato Brito\", plus tips and problems on Instagram and TikTok.",
    authorH2: "About the author",
    a1: "Renato Brito has taught Physics since 1994 to students preparing for Brazil's hardest entrance exams, such as ITA (Technological Institute of Aeronautics) and IME (Military Engineering Institute), and for national and international Physics Olympiads. He entered ITA in 1992 and graduated in electronics engineering in 1997.",
    a2: "In 2005 he founded VestSeller Publisher to raise the level of exact-science books for these exams.",
    finalH2: "Start solving like an olympian"
  },

  pt: {
    parabolaLabel: "Parábola de Segurança",
    parabolaCap: "Todas as trajetórias lançadas com a mesma velocidade ficam dentro da Parábola de Segurança.",
    comingSoon: "Em breve",
    availableFrom: "Disponível a partir de {date}",
    a0: "Renato Brito é professor de Física brasileiro, de Fortaleza, capital do Ceará, no Nordeste do Brasil.",
    place: "Fortaleza, Ceará, Brasil",
    moreAuthor: "Mais sobre o autor →",
    backBook: "← Voltar ao livro",
    authorRole: "Professor de Física, autor e editor",
    a3: "Hoje ele compartilha seu jeito de ensinar Física nos livros e no YouTube, Instagram e TikTok.",
    langLabel: "Idioma",
    h1: "Domine a Cinemática e as Leis de Newton",
    sub: "Cinemática Geral / Leis de Newton",
    lead: "Uma abordagem inovadora da dinâmica em referenciais inerciais e não inerciais, com mais de 330 problemas, mais de 220 deles totalmente resolvidos. Não exige cálculo.",
    priceSmall: "Edição digital (em inglês) · acesso vitalício",
    buy: "Comprar agora",
    note: "Pagamento seguro pela Paddle. Impostos calculados para o seu país.",
    printLink: "Prefere papel? Veja a edição impressa ↓",
    insideH2: "O que tem no livro",
    c1: "problemas propostos de Cinemática Geral e Leis de Newton.",
    c2: "problemas com resolução completa e detalhada.",
    c3n: "0",
    c3: "cálculo necessário. Resoluções claras e elegantes, a partir dos princípios básicos.",
    whyH2: "Por que este livro",
    w1: "Dinâmica em referenciais inerciais e não inerciais, com e sem atrito, em movimentos retilíneos e curvilíneos.",
    w2: "O Princípio da Equivalência de Einstein explicado passo a passo, como ferramenta poderosa para problemas difíceis de dinâmica.",
    w3: "A Parábola de Segurança: uma ferramenta simples para problemas de máximos e mínimos em lançamento de projéteis.",
    w4: "Problemas com vínculos geométricos, do tipo que aparece nas Olimpíadas de Física e nos vestibulares mais difíceis.",
    howH2: "Como você lê",
    s1b: "Compre aqui.",
    s1: "Pague com segurança com cartão, Apple Pay, Google Pay ou PayPal.",
    s2b: "Baixe o app.",
    s2: "Instale o app leitor no seu iPhone ou Android.",
    s3b: "Entre com seu e-mail.",
    s3: "Use o mesmo e-mail da compra. Você recebe um código, sem senha. Baixe o livro e leia sem internet.",
    printH2: "Prefere o livro impresso?",
    printP: "A edição impressa (em inglês) é vendida na Amazon e em breve estará em livrarias do mundo todo pela IngramSpark.",
    printAmazon: "Comprar o impresso na Amazon",
    printIngram: "Comprar o impresso (IngramSpark)",
    vol2Tag: "Em breve",
    vol2H: "Mecânica, Volume 2",
    vol2P: "O próximo volume da série está a caminho. Siga o Renato nas redes sociais para saber primeiro quando for lançado.",
    followH2: "Aprenda com Renato Brito",
    followP: "Vídeos de física grátis no canal do YouTube \"Física com Renato Brito\", além de dicas e problemas no Instagram e no TikTok.",
    authorH2: "Sobre o autor",
    a1: "Renato Brito ensina Física desde 1994 a alunos que se preparam para os vestibulares mais difíceis do Brasil, como ITA (Instituto Tecnológico de Aeronáutica) e IME (Instituto Militar de Engenharia), e para Olimpíadas de Física nacionais e internacionais. Entrou no ITA em 1992 e se formou em engenharia eletrônica em 1997.",
    a2: "Em 2005 fundou a Editora VestSeller para elevar o nível dos livros de ciências exatas para esses exames.",
    finalH2: "Comece a resolver como um olímpico"
  },

  es: {
    parabolaLabel: "Parábola de Seguridad",
    parabolaCap: "Todas las trayectorias lanzadas con la misma rapidez quedan dentro de la Parábola de Seguridad.",
    comingSoon: "Próximamente",
    availableFrom: "Disponible a partir del {date}",
    a0: "Renato Brito es un profesor de Física brasileño, de Fortaleza, ciudad del estado de Ceará, en el noreste de Brasil.",
    place: "Fortaleza, Ceará, Brasil",
    moreAuthor: "Más sobre el autor →",
    backBook: "← Volver al libro",
    authorRole: "Profesor de Física, autor y editor",
    a3: "Hoy comparte su forma de enseñar Física en sus libros y en YouTube, Instagram y TikTok.",
    langLabel: "Idioma",
    h1: "Domina la Cinemática y las Leyes de Newton",
    sub: "Cinemática General / Leyes de Newton",
    lead: "Un enfoque innovador de la dinámica en sistemas de referencia inerciales y no inerciales, con más de 330 problemas, más de 220 de ellos completamente resueltos. No requiere cálculo.",
    priceSmall: "Edición digital (en inglés) · acceso de por vida",
    buy: "Comprar ahora",
    note: "Pago seguro con Paddle. Impuestos calculados para tu país.",
    printLink: "¿Prefieres papel? Mira la edición impresa ↓",
    insideH2: "Qué incluye",
    c1: "problemas propuestos de Cinemática General y Leyes de Newton.",
    c2: "problemas con soluciones completas y detalladas.",
    c3n: "0",
    c3: "cálculo necesario. Soluciones claras y elegantes desde los primeros principios.",
    whyH2: "Por qué este libro",
    w1: "Dinámica en sistemas inerciales y no inerciales, con y sin rozamiento, en movimiento rectilíneo y curvilíneo.",
    w2: "El Principio de Equivalencia de Einstein explicado paso a paso, como una herramienta poderosa para problemas difíciles de dinámica.",
    w3: "La Parábola de Seguridad: una herramienta sencilla para problemas de máximos y mínimos en el lanzamiento de proyectiles.",
    w4: "Problemas con vínculos geométricos, del tipo que aparece en las Olimpiadas de Física y en los exámenes de admisión más exigentes.",
    howH2: "Cómo lo lees",
    s1b: "Compra aquí.",
    s1: "Paga de forma segura con tarjeta, Apple Pay, Google Pay o PayPal.",
    s2b: "Descarga la app.",
    s2: "Instala la app de lectura en tu iPhone o Android.",
    s3b: "Inicia sesión con tu correo.",
    s3: "Usa el mismo correo de la compra. Recibes un código, sin contraseña. Descarga el libro y léelo sin conexión.",
    printH2: "¿Prefieres el libro impreso?",
    printP: "La edición impresa (en inglés) se vende en Amazon y pronto estará en librerías de todo el mundo a través de IngramSpark.",
    printAmazon: "Comprar el impreso en Amazon",
    printIngram: "Comprar el impreso (IngramSpark)",
    vol2Tag: "Próximamente",
    vol2H: "Mecánica, Volumen 2",
    vol2P: "El próximo volumen de la serie está en camino. Sigue a Renato en redes sociales para enterarte primero del lanzamiento.",
    followH2: "Aprende con Renato Brito",
    followP: "Videos de física gratis en el canal de YouTube \"Física com Renato Brito\", además de consejos y problemas en Instagram y TikTok.",
    authorH2: "Sobre el autor",
    a1: "Renato Brito enseña Física desde 1994 a estudiantes que se preparan para los exámenes de admisión más difíciles de Brasil, como el ITA (Instituto Tecnológico de Aeronáutica) y el IME (Instituto Militar de Ingeniería), y para Olimpiadas de Física nacionales e internacionales. Ingresó al ITA en 1992 y se graduó en ingeniería electrónica en 1997.",
    a2: "En 2005 fundó la Editorial VestSeller para elevar el nivel de los libros de ciencias exactas para estos exámenes.",
    finalH2: "Empieza a resolver como un olímpico"
  },

  zh: {
    parabolaLabel: "安全抛物线",
    parabolaCap: "以相同速率抛出的所有轨迹都位于安全抛物线之内。",
    comingSoon: "即将开售",
    availableFrom: "{date} 起开售",
    a0: "Renato Brito 是一位巴西物理教师，来自巴西东北部塞阿拉州的福塔莱萨市。",
    place: "巴西 · 塞阿拉州 · 福塔莱萨",
    moreAuthor: "了解更多作者信息 →",
    backBook: "← 返回本书",
    authorRole: "物理教师、作者与出版人",
    a3: "如今，他通过自己的书籍以及 YouTube、Instagram 和 TikTok 分享他的物理教学方法。",
    langLabel: "语言",
    h1: "掌握运动学与牛顿定律",
    sub: "一般运动学 / 牛顿定律",
    lead: "以创新的方法讲解惯性系与非惯性系中的动力学，收录 330 多道题目，其中 220 多道附有完整解答。无需微积分。",
    priceSmall: "电子版（英文）· 永久阅读",
    buy: "立即购买",
    note: "由 Paddle 提供安全支付，税费按您所在的国家/地区计算。",
    printLink: "想要纸质书？查看印刷版 ↓",
    insideH2: "书中内容",
    c1: "道一般运动学与牛顿定律练习题。",
    c2: "道题目附有完整、详细的解答。",
    c3n: "无需微积分",
    c3: "从基本原理出发，解答清晰而优雅。",
    whyH2: "为什么选择这本书",
    w1: "惯性系与非惯性系中的动力学，包括有摩擦与无摩擦、直线运动与曲线运动。",
    w2: "逐步讲解爱因斯坦等效原理，把它作为解决动力学难题的有力工具。",
    w3: "安全抛物线：解决抛体运动最大值与最小值问题的简便工具。",
    w4: "含几何约束的题目，正是物理奥林匹克竞赛和顶尖入学考试中常见的类型。",
    howH2: "如何阅读",
    s1b: "在此购买。",
    s1: "可使用银行卡、Apple Pay、Google Pay 或 PayPal 安全付款。",
    s2b: "下载应用。",
    s2: "在 iPhone 或 Android 手机上安装阅读应用。",
    s3b: "用邮箱登录。",
    s3: "使用购买时的邮箱，您会收到验证码，无需密码。下载本书后可离线阅读。",
    printH2: "想要纸质书？",
    printP: "纸质版（英文）已在亚马逊销售，并将很快通过 IngramSpark 进入全球书店。",
    printAmazon: "在亚马逊购买纸质书",
    printIngram: "购买纸质书（IngramSpark）",
    vol2Tag: "即将推出",
    vol2H: "力学 第二卷",
    vol2P: "本系列的下一卷正在筹备中。关注 Renato 的社交媒体，第一时间获取发布消息。",
    followH2: "跟 Renato Brito 学物理",
    followP: "在 YouTube 频道“Física com Renato Brito”观看免费物理视频，并在 Instagram 和 TikTok 获取解题技巧与题目。",
    authorH2: "关于作者",
    a1: "Renato Brito 自 1994 年起教授物理，他的学生备考巴西最难的入学考试，如 ITA（航空技术学院）和 IME（军事工程学院），以及国内和国际物理奥林匹克竞赛。他于 1992 年考入 ITA，1997 年获得电子工程学位。",
    a2: "2005 年，他创办了 VestSeller 出版社，致力于提升这些考试所用理科书籍的水平。",
    finalH2: "像奥赛选手一样解题"
  },

  "zh-hk": {
    parabolaLabel: "安全拋物線",
    parabolaCap: "以相同速率拋出的所有軌跡都位於安全拋物線之內。",
    comingSoon: "即將發售",
    availableFrom: "{date} 起發售",
    a0: "Renato Brito 是一位巴西物理老師，來自巴西東北部塞阿拉州的福塔雷薩市。",
    place: "巴西 · 塞阿拉州 · 福塔雷薩",
    moreAuthor: "了解更多作者資料 →",
    backBook: "← 返回本書",
    authorRole: "物理老師、作者及出版人",
    a3: "現在，他透過自己的著作及 YouTube、Instagram 和 TikTok 分享他的物理教學方法。",
    langLabel: "語言",
    h1: "掌握運動學與牛頓定律",
    sub: "一般運動學 / 牛頓定律",
    lead: "以創新方法講解慣性參考系與非慣性參考系中的動力學，收錄超過 330 道題目，其中逾 220 道附完整解答。無需微積分。",
    priceSmall: "電子版（英文）· 終身閱讀",
    buy: "立即購買",
    note: "由 Paddle 提供安全付款，稅項按你所在的國家/地區計算。",
    printLink: "想要印刷版？請看下方 ↓",
    insideH2: "書中內容",
    c1: "道一般運動學與牛頓定律練習題。",
    c2: "道題目附完整詳細解答。",
    c3n: "無需微積分",
    c3: "從基本原理出發，解答清晰優雅。",
    whyH2: "為何選擇這本書",
    w1: "慣性與非慣性參考系中的動力學，包括有摩擦與無摩擦、直線與曲線運動。",
    w2: "逐步講解愛因斯坦等效原理，作為解決動力學難題的有力工具。",
    w3: "安全拋物線：解決拋射運動最大值與最小值問題的簡便工具。",
    w4: "含幾何約束的題目，正是物理奧林匹克競賽和頂尖入學試中常見的類型。",
    howH2: "如何閱讀",
    s1b: "在此購買。",
    s1: "可使用信用卡、Apple Pay、Google Pay 或 PayPal 安全付款。",
    s2b: "下載應用程式。",
    s2: "在 iPhone 或 Android 手機安裝閱讀程式。",
    s3b: "以電郵登入。",
    s3: "使用購買時的電郵，你會收到驗證碼，無需密碼。下載本書後可離線閱讀。",
    printH2: "想要印刷版？",
    printP: "印刷版（英文）已在 Amazon 發售，並將很快透過 IngramSpark 在全球書店上架。",
    printAmazon: "在 Amazon 購買印刷版",
    printIngram: "購買印刷版（IngramSpark）",
    vol2Tag: "即將推出",
    vol2H: "力學 第二冊",
    vol2P: "本系列下一冊正在籌備中。追蹤 Renato 的社交媒體，第一時間收到推出消息。",
    followH2: "跟 Renato Brito 學物理",
    followP: "在 YouTube 頻道「Física com Renato Brito」觀看免費物理影片，並在 Instagram 和 TikTok 獲取解題技巧與題目。",
    authorH2: "關於作者",
    a1: "Renato Brito 自 1994 年起教授物理，他的學生備考巴西最難的入學試，如 ITA（航空技術學院）和 IME（軍事工程學院），以及本地和國際物理奧林匹克競賽。他於 1992 年考入 ITA，1997 年取得電子工程學位。",
    a2: "2005 年，他創辦 VestSeller 出版社，致力提升這些考試所用理科書籍的水平。",
    finalH2: "像奧賽選手一樣解題"
  },

  hi: {
    parabolaLabel: "सेफ्टी पैराबोला",
    parabolaCap: "समान चाल से फेंके गए सभी प्रक्षेप-पथ सेफ्टी पैराबोला के भीतर रहते हैं।",
    comingSoon: "जल्द उपलब्ध",
    availableFrom: "{date} से उपलब्ध",
    a0: "Renato Brito ब्राज़ील के भौतिकी शिक्षक हैं, जो पूर्वोत्तर ब्राज़ील के सेआरा राज्य के शहर फ़ोर्टालेज़ा से हैं।",
    place: "फ़ोर्टालेज़ा, सेआरा, ब्राज़ील",
    moreAuthor: "लेखक के बारे में और जानें →",
    backBook: "← पुस्तक पर वापस जाएँ",
    authorRole: "भौतिकी शिक्षक, लेखक और प्रकाशक",
    a3: "आज वे अपनी पुस्तकों और YouTube, Instagram व TikTok के ज़रिए भौतिकी पढ़ाने का अपना तरीका साझा करते हैं।",
    langLabel: "भाषा",
    h1: "किनेमैटिक्स और न्यूटन के नियमों में महारत हासिल करें",
    sub: "सामान्य किनेमैटिक्स / न्यूटन के नियम",
    lead: "जड़त्वीय और अजड़त्वीय निर्देश तंत्रों में गतिकी को समझने का एक नया तरीका, 330 से अधिक प्रश्नों के साथ, जिनमें से 220 से अधिक के पूरे हल दिए गए हैं। कैलकुलस की ज़रूरत नहीं।",
    priceSmall: "डिजिटल संस्करण (अंग्रेज़ी में) · आजीवन एक्सेस",
    buy: "अभी खरीदें",
    note: "Paddle द्वारा सुरक्षित भुगतान। टैक्स आपके देश के अनुसार जोड़ा जाता है।",
    printLink: "छपी किताब चाहिए? नीचे देखें ↓",
    insideH2: "पुस्तक में क्या है",
    c1: "सामान्य किनेमैटिक्स और न्यूटन के नियमों पर अभ्यास प्रश्न।",
    c2: "प्रश्नों के पूरे, विस्तृत हल।",
    c3n: "कैलकुलस नहीं",
    c3: "मूल सिद्धांतों से स्पष्ट और सुंदर हल।",
    whyH2: "यह पुस्तक क्यों",
    w1: "जड़त्वीय और अजड़त्वीय निर्देश तंत्रों में गतिकी, घर्षण सहित और रहित, सरल रेखीय और वक्र गति में।",
    w2: "आइंस्टीन का तुल्यता सिद्धांत, कदम-दर-कदम समझाया गया, कठिन गतिकी प्रश्नों के लिए एक शक्तिशाली उपकरण के रूप में।",
    w3: "सेफ्टी पैराबोला: प्रक्षेप्य गति में अधिकतम और न्यूनतम वाले प्रश्नों के लिए एक सरल उपकरण।",
    w4: "ज्यामितीय बंधनों वाले प्रश्न, जैसे फ़िज़िक्स ओलंपियाड और शीर्ष प्रवेश परीक्षाओं में आते हैं।",
    howH2: "कैसे पढ़ें",
    s1b: "यहाँ खरीदें।",
    s1: "कार्ड, Apple Pay, Google Pay या PayPal से सुरक्षित भुगतान करें।",
    s2b: "ऐप इंस्टॉल करें।",
    s2: "अपने iPhone या Android फ़ोन पर रीडर ऐप इंस्टॉल करें।",
    s3b: "अपने ईमेल से साइन इन करें।",
    s3: "खरीद वाले ईमेल का ही उपयोग करें। आपको एक कोड मिलेगा, पासवर्ड की ज़रूरत नहीं। पुस्तक डाउनलोड करें और ऑफ़लाइन पढ़ें।",
    printH2: "छपी हुई किताब चाहिए?",
    printP: "पेपरबैक संस्करण (अंग्रेज़ी में) Amazon पर उपलब्ध है और जल्द ही IngramSpark के ज़रिए दुनिया भर की किताबों की दुकानों में मिलेगा।",
    printAmazon: "Amazon पर पेपरबैक खरीदें",
    printIngram: "पेपरबैक खरीदें (IngramSpark)",
    vol2Tag: "जल्द आ रहा है",
    vol2H: "मैकेनिक्स, खंड 2",
    vol2P: "इस श्रृंखला का अगला खंड तैयार हो रहा है। लॉन्च की खबर सबसे पहले पाने के लिए सोशल मीडिया पर Renato को फ़ॉलो करें।",
    followH2: "Renato Brito के साथ सीखें",
    followP: "YouTube चैनल \"Física com Renato Brito\" पर मुफ़्त भौतिकी वीडियो, और Instagram व TikTok पर टिप्स और प्रश्न।",
    authorH2: "लेखक के बारे में",
    a1: "Renato Brito 1994 से भौतिकी पढ़ा रहे हैं। उनके छात्र ब्राज़ील की सबसे कठिन प्रवेश परीक्षाओं, जैसे ITA (वैमानिकी प्रौद्योगिकी संस्थान) और IME (सैन्य इंजीनियरिंग संस्थान), तथा राष्ट्रीय और अंतरराष्ट्रीय फ़िज़िक्स ओलंपियाड की तैयारी करते हैं। उन्होंने 1992 में ITA में प्रवेश लिया और 1997 में इलेक्ट्रॉनिक्स इंजीनियरिंग में स्नातक किया।",
    a2: "2005 में उन्होंने इन परीक्षाओं के लिए विज्ञान की पुस्तकों का स्तर ऊँचा करने के लिए VestSeller प्रकाशन की स्थापना की।",
    finalH2: "ओलंपियाड विजेता की तरह प्रश्न हल करना शुरू करें"
  },

  fr: {
    parabolaLabel: "Parabole de sûreté",
    parabolaCap: "Toutes les trajectoires lancées à la même vitesse restent à l'intérieur de la parabole de sûreté.",
    comingSoon: "Bientôt disponible",
    availableFrom: "Disponible à partir du {date}",
    a0: "Renato Brito est un professeur de physique brésilien, originaire de Fortaleza, ville de l'État du Ceará, dans le nord-est du Brésil.",
    place: "Fortaleza, Ceará, Brésil",
    moreAuthor: "En savoir plus sur l'auteur →",
    backBook: "← Retour au livre",
    authorRole: "Professeur de physique, auteur et éditeur",
    a3: "Aujourd'hui, il partage sa façon d'enseigner la physique dans ses livres et sur YouTube, Instagram et TikTok.",
    langLabel: "Langue",
    h1: "Maîtrisez la cinématique et les lois de Newton",
    sub: "Cinématique générale / Lois de Newton",
    lead: "Une approche innovante de la dynamique dans les référentiels galiléens et non galiléens, avec plus de 330 problèmes, dont plus de 220 entièrement résolus. Aucun calcul différentiel requis.",
    priceSmall: "Édition numérique (en anglais) · accès à vie",
    buy: "Acheter maintenant",
    note: "Paiement sécurisé par Paddle. Taxes calculées selon votre pays.",
    printLink: "Vous préférez le papier ? Voir l'édition imprimée ↓",
    insideH2: "Au programme",
    c1: "problèmes proposés de cinématique générale et de lois de Newton.",
    c2: "problèmes avec des solutions complètes et détaillées.",
    c3n: "0",
    c3: "calcul différentiel nécessaire. Des solutions claires et élégantes, à partir des principes fondamentaux.",
    whyH2: "Pourquoi ce livre",
    w1: "La dynamique dans les référentiels galiléens et non galiléens, avec et sans frottement, en mouvement rectiligne et curviligne.",
    w2: "Le principe d'équivalence d'Einstein expliqué pas à pas, comme un outil puissant pour les problèmes de dynamique difficiles.",
    w3: "La parabole de sûreté : un outil simple pour les problèmes de maximum et de minimum en balistique.",
    w4: "Des problèmes avec contraintes géométriques, comme ceux des Olympiades de physique et des concours les plus sélectifs.",
    howH2: "Comment le lire",
    s1b: "Achetez ici.",
    s1: "Payez en toute sécurité par carte, Apple Pay, Google Pay ou PayPal.",
    s2b: "Installez l'application.",
    s2: "Installez l'application de lecture sur votre iPhone ou Android.",
    s3b: "Connectez-vous avec votre e-mail.",
    s3: "Utilisez le même e-mail que pour l'achat. Vous recevez un code, sans mot de passe. Téléchargez le livre et lisez-le hors ligne.",
    printH2: "Vous préférez la version papier ?",
    printP: "L'édition imprimée (en anglais) est vendue sur Amazon et sera bientôt disponible dans les librairies du monde entier via IngramSpark.",
    printAmazon: "Acheter la version papier sur Amazon",
    printIngram: "Acheter la version papier (IngramSpark)",
    vol2Tag: "Bientôt disponible",
    vol2H: "Mécanique, Volume 2",
    vol2P: "Le prochain volume de la série est en préparation. Suivez Renato sur les réseaux sociaux pour être le premier informé de sa sortie.",
    followH2: "Apprenez avec Renato Brito",
    followP: "Des vidéos de physique gratuites sur la chaîne YouTube « Física com Renato Brito », ainsi que des astuces et des problèmes sur Instagram et TikTok.",
    authorH2: "À propos de l'auteur",
    a1: "Renato Brito enseigne la physique depuis 1994 à des élèves qui préparent les concours les plus difficiles du Brésil, comme l'ITA (Institut technologique de l'aéronautique) et l'IME (Institut militaire d'ingénierie), ainsi que les Olympiades de physique nationales et internationales. Il est entré à l'ITA en 1992 et a obtenu son diplôme d'ingénieur en électronique en 1997.",
    a2: "En 2005, il a fondé les éditions VestSeller pour élever le niveau des livres de sciences exactes destinés à ces concours.",
    finalH2: "Commencez à résoudre comme un olympien"
  }
};

const LANG_KEY = "vsb_lang";
let currentLang = "en";

function langInfo(code) { return LANGS.find(l => l.code === code) || LANGS[0]; }

function setLang(code, remember) {
  if (!T[code]) code = "en";
  currentLang = code;
  const dict = T[code];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = dict[key] != null ? dict[key] : T.en[key];
  });
  document.documentElement.lang = langInfo(code).html;
  const sel = document.getElementById("langSelect");
  if (sel) sel.value = code;
  // The "English" panic button shows on every language except English.
  document.getElementById("panicEn").hidden = (code === "en");
  if (remember) { try { localStorage.setItem(LANG_KEY, code); } catch (e) {} }
  document.dispatchEvent(new Event("langchange"));
}

function closePicker() { document.getElementById("langPicker").hidden = true; }

function initI18n() {
  const sel = document.getElementById("langSelect");
  const picker = document.getElementById("langPicker");
  const list = document.getElementById("langPickerList");
  LANGS.forEach(l => {
    const o = document.createElement("option");
    o.value = l.code; o.textContent = l.name; sel.appendChild(o);
    const b = document.createElement("button");
    b.type = "button"; b.lang = l.html; b.textContent = l.name;
    b.addEventListener("click", () => { setLang(l.code, true); closePicker(); });
    list.appendChild(b);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !picker.hidden) { setLang("en", true); closePicker(); } });
  sel.addEventListener("change", () => setLang(sel.value, true));
  document.getElementById("panicEn").addEventListener("click", () => setLang("en", true));

  // ?lang=pt in the link chooses the language directly (handy for ads and posts).
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}

  if (fromUrl && T[fromUrl.toLowerCase()]) {
    setLang(fromUrl.toLowerCase(), true);
  } else if (saved && T[saved]) {
    setLang(saved, false);
  } else {
    setLang("en", false);
    picker.hidden = false; // first visit: ask the language right at the entrance
  }
}

document.addEventListener("DOMContentLoaded", initI18n);
