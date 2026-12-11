/* ============ EDIT ME: settings, models, notes, social links ============ */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxPdnlDK6GR9RktsCrkW9BBVSUt5IHFUN928BU9xle7fvBFw-dD8gwCBy7NQ4lq5Y0EfA/exec";

const SOCIAL = {
  instagram: "https://www.instagram.com/invites/contact/?utm_content=10y5v4es&srtk=2od0mn8c877b",                
};

const MODELS = [
  
  /*- - - - - - -  - - -  - - -  - - -  - - -  - - -  WEDDING  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

  {
    id: "WED-001",
    name: { en: "Wedding card", ar: "دعوة زفاف عربية بنفسجية" },
    category: "wedding",
    description: { en: "An arabic purple elegant wedding invitation website.", ar: "موقع دعوة زفاف بتصميم عربي أنيق." },
    purpose: { en: "A personalized website for sharing wedding details with guests.", ar: "موقع إلكتروني مخصص لمشاركة تفاصيل حفل الزفاف مع المدعوين." },
    price: "3$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/WeD1.png",
    previewUrl: "https://mohammedhazoouri.github.io/EvnQ-1/",
    featured: true
  },

  {
    id: "WED-002",
    name: { en: "Wedding card", ar: " دعوة زفاف " },
    category: "wedding",
    description: { en: "An Royal wedding invitation website.", ar: "موقع دعوة زفاف بتصميم ملكي." },
    purpose: { en: "A personalized website for sharing wedding details with guests.", ar: "موقع إلكتروني مخصص لمشاركة تفاصيل حفل الزفاف مع المدعوين." },
    price: "3$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/WeD2.png",
    previewUrl: "https://mohammedhazoouri.github.io/EvnQ-3/",
    featured: true
  },

  {
    id: "WED-003",
    name: { en: "Wedding card", ar: " دعوة زفاف " },
    category: "wedding",
    description: { en: "An cute wedding invitation website.", ar: "موقع دعوة زفاف بتصميم لطيف" },
    purpose: { en: "A personalized website for sharing wedding details with guests, Reads in both Arabic and English", ar: "موقع إلكتروني مخصص لمشاركة تفاصيل حفل الزفاف مع المدعوين، يقرا باللغتين العربية والإنجليزية." },
    price: "3$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/WeD3.png",
    previewUrl: "https://evnq6.vercel.app/",
    featured: true
  },
 
    /*- - - - - - -  - - -  - - -  - - -  - - -  - - -  Gradution  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

  {
    id: "GRAD-001",
    name: { en: "Gradution Card", ar: "دعوة حفل تخرج" },
    category: "Gradution",
    description: { en: "A warm, graceful Gradution party invitation.", ar: "دعوة دعوة حفل تخرج راقية." },
    purpose: { en: "Share your Gradution party details in one beautiful link.", ar: "شارك تفاصيل حفل تخرجك في رابط واحد أنيق." },
    price: "4$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/GRAD01.png",
    previewUrl: "https://mohammedhazoouri.github.io/EvnQ-4/",
    featured: false
  },

    /*- - - - - - -  - - -  - - -  - - -  - - -  - - -  birthday  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

  {
    id: "BDY-001",
    name: { en: "Birthday greeting card", ar: "معايدة عيد ميلاد" },
    category: "birthday",
    description: { en: "Wishing Your Bro a happy birthday in engaging and interactive website.", ar: "تهنئة صديقك المقرب بعيد ميلاده عبر موقع إلكتروني تفاعلي وجذاب." },
    purpose: { en: "An interactive website for wishing a friend a happy birthday, showcasing photos and memories you share in a unique way.", ar: "موقع تفاعلي تهنئة بعيد ميلاد صديق يعرض صور وذكريات تجمعكم بطريقة مميزة" },
    price: "2$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/BD01.png",
    previewUrl: "https://mohammedhazoouri.github.io/EvnQ-2/",
    featured: false
  },

  {
    id: "BDY-002",
    name: { en: "Birthday greeting card", ar: "معايدة عيد ميلاد" },
    category: "birthday",
    description: { en: "A playful birthday invitation website.", ar: "حفلة عيد ميلاد عبر موقع الكتروني." },
    purpose: { en: "The website features a birthday party including gifts, a cake, candles, and celebrations.", ar: "يعرض الموقع حفلة عيد ميلاد تتضمن هدايا وقالب كيك وشموع واحتفالات" },
    price: "3$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/BD02.png",
    previewUrl: "https://mohammedhazoouri.github.io/EvnQ-5/",
    featured: false
  },

    /*- - - - - - -  - - -  - - -  - - -  - - -  - - -  Love  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

  {
    id: "Love-001",
    name: { en: "Go on a Date?", ar: "الذهاب في موعد (ديت)؟" },
    category: "Love",
    description: { en: "A website featuring your shared details, concluding with the requested question.", ar: "موقع الكتروني تفاصيلكم المشتركة وفي نهايته السؤال المطلوب" },
    purpose: { en: "A website that displays your messages, memories, and wishes in a unique way, and at the end of the site, presents the desired question in a beautiful and irrefutable manner.", ar: "موقع الكتروني يعرض رسائل وذكرياتكم وامنياتكم بطريقة مميزة وفي نهاية الموقع يعرض السؤال المطلوب بطريقة جميلة وغير قابلة للرفض" },
    price: "4$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/Love01.png",
    previewUrl: "https://evnq4l11.vercel.app/",
    featured: false
  },

      /*- - - - - - -  - - -  - - -  - - -  - - -  - - -  christmas  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

  {
    id: "christmas-001",
    name: { en: "For your lover", ar: "لحبيبك " },
    category: "christmas",
    description: { en: "A website for your lover for Christmas.", ar: "موقع إلكتروني  لحبيبك في الكريسماس" },
    purpose: { en: "A website for your significant other, featuring holiday greetings, gift ideas, a space to share your monthly memories, and other details—perfect for the Christmas season.", ar: "موقع لحبيبك يعرض معايدة وهدية رسائل ومشاركة ذكرياتك في كل شهر وتفاصيل اخرى بمناسبة الكرسمس" },
    price: "4$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/christmas01.png",
    previewUrl: "https://evn1-dec-1.vercel.app/",
    featured: false
  },

  {
    id: "christmas-002",
    name: { en: "For your lover", ar: "لحبيبك " },
    category: "christmas",
    description: { en: "A website for your lover for Christmas.", ar: "موقع إلكتروني  لحبيبك في الكريسماس" },
    purpose: { en: "A website that show some of your memories and heartfelt words for your lover, presented in a charming way for Christmas.", ar: "موقع الكتروني يظهر بعض ذكرياتكم وكلمات من قلبك لحبيبك بطريق لطيفة بالكرسمس" },
    price: "2$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/christmas02.png",
    previewUrl: "https://evnqcri-2.vercel.app",
    featured: false
  },

/*- - - - - - -  - - -  - - -  - - -  - - -  - - -  11/11  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

  {
    id: "11/11-001",
    name: { en: "For your lover", ar: "لحبيبك " },
    category: "11/11",
    description: { en: "A website for your lover for Christmas.", ar: "موقع إلكتروني  لحبيبك في الكريسماس" },
    purpose: { en: "A website for your significant other, featuring holiday greetings, gift ideas, a space to share your monthly memories, and other details—perfect for the Christmas season.", ar: "موقع لحبيبك يعرض معايدة وهدية رسائل ومشاركة ذكرياتك في كل شهر وتفاصيل اخرى بمناسبة الكرسمس" },
    price: "4$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/11-11_01.png",
    previewUrl: "https://evnq1l11.vercel.app/",
    featured: false
  },

  {
    id: "11/11-002",
    name: { en: "For your lover", ar: "لحبيبك " },
    category: "11/11",
    description: { en: "A website for your lover for Christmas.", ar: "موقع إلكتروني  لحبيبك في الكريسماس" },
    purpose: { en: "A website for your significant other, featuring holiday greetings, gift ideas, a space to share your monthly memories, and other details—perfect for the Christmas season.", ar: "موقع لحبيبك يعرض معايدة وهدية رسائل ومشاركة ذكرياتك في كل شهر وتفاصيل اخرى بمناسبة الكرسمس" },
    price: "4$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images/11-11_02.png",
    previewUrl: "https://evnq2l11.vercel.app/",
    featured: false
  },

  {
    id: "11/11-003",
    name: { en: "For your lover", ar: "لحبيبك " },
    category: "11/11",
    description: { en: "A website for your lover for Christmas.", ar: "موقع إلكتروني  لحبيبك في الكريسماس" },
    purpose: { en: "A website for your significant other, featuring holiday greetings, gift ideas, a space to share your monthly memories, and other details—perfect for the Christmas season.", ar: "موقع لحبيبك يعرض معايدة وهدية رسائل ومشاركة ذكرياتك في كل شهر وتفاصيل اخرى بمناسبة الكرسمس" },
    price: "4$",
    duration: { en: "1 Day", ar: "يوم" },
    image: "images//11-11_03.png",
    previewUrl: "https://evnq3l11.vercel.app/",
    featured: false
  }, 

  /*- - - - - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */

];


const NOTES = [
  { en: "All designs can be customized according to your event details.", ar: "جميع النماذج قابلة للتخصيص حسب تفاصيل مناسبتك." },
  { en: "Execution times are estimates and may vary depending on the request.", ar: "مدة التنفيذ المذكورة تقديرية، وقد تختلف حسب تفاصيل الطلب." },
  { en: "Work begins after discussing and confirming the order details.", ar: "يبدأ تنفيذ الطلب بعد التواصل مع العميل وتأكيد التفاصيل." },
  { en: "Colors, text, and images can be adjusted depending on the selected design.", ar: "يمكن طلب تعديلات على الألوان والنصوص والصور حسب إمكانيات النموذج." },
  { en: "All images and details are yours alone, and the link provided is unique to you; no one else will be able to view the contents of the site.", ar: "جميع الصور والتفاصيل خاصة بكم والرابط المستعمل خاص لن يتمكن احد غيركم من رؤية محتويات الموقع" },
  { en: "All design rights are reserved by EvnQ.", ar: "جميع حقوق التصاميم محفوظة لـ EvnQ." },
];
