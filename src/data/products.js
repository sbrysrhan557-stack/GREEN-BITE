// ملف بيانات المنيو القابل للتعديل بسهولة: عدّل الأسماء، الأسعار، الوصف، الصور، أو التوفر مباشرة من هنا
export const PRODUCTS = [
  // ================= البرجر =================
  {
    id: 'brg-1',
    name: 'جرين بايت سماش المميز',
    description:
      'شريحتان من اللحم البقري الصافي المشوي على الجريل، جبنة شيدر معتّقة، بصل مكرمل، خس طازج، مخلل، وصوص أيولي الأعشاب الخاص في خبز البريوش المحمص.',
    price: 185,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    category: 'burgers',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'brg-2',
    name: 'برجر ترافل سويس مشروم',
    description:
      'قطعة لحم بقري مشوية على الفحم مغطاة بالمشروم البري السوتيه، جبنة سويسرية ذائبة، بصل مقرمش، ومايونيز الترافل بالثوم المشوي.',
    price: 205,
    image:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    category: 'burgers',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'brg-3',
    name: 'سموكي باربكيو بيف بيكون',
    description:
      'برجر لحم بقري مشوي، شرائح بيكون بقري مدخن، جبنة شيدر، حلقات بصل ذهبية مقرمشة، وصوص الباربكيو المدخن الغني.',
    price: 215,
    image:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
    category: 'burgers',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'brg-4',
    name: 'هالبينو بيبر جاك كرانش',
    description:
      'قطعة لحم عصارية مع جبنة بيبر جاك الذائبة، شرائح الهالبينو الطازجة، رقائق التورتيلا المقرمشة، وكريمة الشيبوتلي المدخنة.',
    price: 190,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    category: 'burgers',
    isPopular: false,
    isAvailable: true,
  },

  // ================= البيتزا =================
  {
    id: 'piz-1',
    name: 'بيتزا مارغريتا الإيطالية',
    description:
      'عجينة مخمّرة 48 ساعة، صلصة طماطم سان مارزانو، موتزاريلا طازجة، أوراق ريحان أخضر، ورشة زيت زيتون بكر ممتاز.',
    price: 165,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    category: 'pizza',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'piz-2',
    name: 'بيبروني بقري مقرمش وعسل حار',
    description:
      'شرائح بيبروني بقري مقرمشة فوق صلصة الطماطم الغنية والموتزاريلا مع لمسة خفيفة من العسل الطبيعي المتبّل.',
    price: 210,
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    category: 'pizza',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'piz-3',
    name: 'بيتزا تشيكن رانش المدخنة',
    description:
      'صدور دجاج مشوية متبلة بالأعشاب، بصل أحمر، فلفل ألوان مشوي، جبنة جودا مدخنة، موتزاريلا، وصوص الرانش الكريمي.',
    price: 220,
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    category: 'pizza',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'piz-4',
    name: 'بيتزا الأربعة أجبان والبيستو',
    description:
      'مزيج فاخر من الموتزاريلا والبارميزان المعتّق والجورجونزولا والبروفولون مع لمسات من صوص البيستو الأخضر الطازج.',
    price: 200,
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    category: 'pizza',
    isPopular: false,
    isAvailable: true,
  },

  // ================= الساندوتشات =================
  {
    id: 'snd-1',
    name: 'تشاباتا دجاج مشوي بالبيستو',
    description:
      'خبز تشاباتا دافئ محشو بصدور الدجاج المشوية على الفحم، موتزاريلا طازجة، طماطم مجففة، جرجير، وصوص البيستو.',
    price: 155,
    image:
      'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
    category: 'sandwiches',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'snd-2',
    name: 'فيلي ستيك ريب آي ساب',
    description:
      'شرائح رفيعة من ستيك الريب آي المشوي مع البصل المكرمل، الفلفل الأخضر السوتيه، وجبنة البروفولون الذائبة في خبز محمص بالزبدة.',
    price: 195,
    image:
      'https://images.unsplash.com/photo-1619096252214-ef06c45683e3?auto=format&fit=crop&w=800&q=80',
    category: 'sandwiches',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'snd-3',
    name: 'ناشفيل تشيكن كريسبي بريوش',
    description:
      'دجاج مقرمش متبل باللبن الرايب ومغطى بزبدة الفلفل الحار الدافئة مع كول سلو كريمي وخيار مخلل في خبز البريوش.',
    price: 165,
    image:
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
    category: 'sandwiches',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'snd-4',
    name: 'راب حلوم مشوي وأفوكادو',
    description:
      'شرائح جبنة حلوم مشوية ذهبية، أفوكادو طازج، طماطم، شرائح خيار، وصوص الزبادي بالنعناع داخل خبز التورتيلا الدافئ.',
    price: 145,
    image:
      'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    category: 'sandwiches',
    isPopular: false,
    isAvailable: true,
  },

  // ================= الدجاج =================
  {
    id: 'chk-1',
    name: 'نصف دجاجة مشوية بالأعشاب',
    description:
      'نصف دجاجة متبلة لمدة 24 ساعة بالروزماري والليمون والثوم، مشوية على اللهب وتُقدّم مع بطاطس بالثوم والأعشاب.',
    price: 235,
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
    category: 'chicken',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'chk-2',
    name: 'تندرز دجاج مقرمش (5 قطع)',
    description:
      'شرائح صدور دجاج طازجة مقرمشة ومقلية للون الذهبي، تُقدّم مع صوص الهاني ماسترد وصوص الباربيكيو المدخن.',
    price: 160,
    image:
      'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    category: 'chicken',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'chk-3',
    name: 'طبق دجاج مشوي بالليمون والفلفل',
    description:
      'قطعتان من فيليه الدجاج المشوي مع تتبيلة الفلفل الأسود المجروش وزبدة الليمون، يُقدّم مع خضار سوتيه طازج.',
    price: 195,
    image:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    category: 'chicken',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'chk-4',
    name: 'أجنحة دجاج هاني سيراتشا (8 قطع)',
    description:
      'أجنحة دجاج مقرمشة مغطاة بصوص العسل الطبيعي والثوم المشوي والسيراتشا الحارة مع رشة سمسم محمص.',
    price: 150,
    image:
      'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80',
    category: 'chicken',
    isPopular: true,
    isAvailable: true,
  },

  // ================= المقبلات =================
  {
    id: 'app-1',
    name: 'بطاطس ترافل وبارميزان',
    description:
      'بطاطس مقرمشة بقشرها مطهوة على مرحلتين ومقلّبة بزيت الترافل الأبيض وجبنة البارميزان المعتقة والبقدونس الطازج.',
    price: 85,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    category: 'appetizers',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'app-2',
    name: 'أصابع موتزاريلا مقرمشة (6 قطع)',
    description:
      'أصابع جبنة موتزاريلا مغطاة بالبانكو المقرمش ومقلية للون الذهبي، تُقدّم مع صلصة المارينارا الدافئة.',
    price: 95,
    image:
      'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&w=800&q=80',
    category: 'appetizers',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'app-3',
    name: 'بطاطس شيدر وهالبينو لودد',
    description:
      'بطاطس ذهبية مغطاة بصوص الجبنة الشيدر الدافئ، قطع البيكون البقري المقرمش، شرائح الهالبينو، والساور كريم.',
    price: 115,
    image:
      'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    category: 'appetizers',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'app-4',
    name: 'ديناميت شريمب مقرمش',
    description:
      'جمبري مقرمش بعجينة التمبورا مغطى بصوص الديناميت الكريمي الحار والليمون فوق شرائح الخس والسمسم المحمص.',
    price: 145,
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    category: 'appetizers',
    isPopular: true,
    isAvailable: true,
  },

  // ================= الحلويات =================
  {
    id: 'des-1',
    name: 'فوندان الشوكولاتة البلجيكية الدافئ',
    description:
      'كيك الشوكولاتة الداكنة الفاخرة بقلب سائل غني، مرشوش بالكاكاو ويُقدّم مع كريمة الفانيليا.',
    price: 110,
    image:
      'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80',
    category: 'desserts',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'des-2',
    name: 'تشيز كيك سان سيباستيان بالفستق',
    description:
      'تشيز كيك مخبوز بقوام كريمي ناعم مغطى بصوص الفستق المحمص الفاخر ورشة فستق مجروش.',
    price: 125,
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    category: 'desserts',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'des-3',
    name: 'تيراميسو الإسبريسو الكلاسيكي',
    description:
      'طبقات بسكويت السافوياردي المشرب بالإسبريسو الطازج مع كريمة الماسكاربوني الغنية وبودرة الكاكاو الهولندي.',
    price: 105,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    category: 'desserts',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'des-4',
    name: 'كوكيز اللوتس والكراميل المملح',
    description:
      'كوكيز مخبوز طازج بقطع الشوكولاتة مغطى بكريمة اللوتس وصوص الكراميل المملح الدافئ.',
    price: 115,
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    category: 'desserts',
    isPopular: false,
    isAvailable: false,
  },

  // ================= المشروبات =================
  {
    id: 'drk-1',
    name: 'موهيتو نعناع وليمون طازج',
    description:
      'أوراق نعناع طازجة مهروسة مع عصير الليمون الأخضر والصودا المثلجة وقطع الثلج المجروش.',
    price: 65,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    category: 'drinks',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'drk-2',
    name: 'آيس ماتشا فانيليا لاتيه',
    description:
      'شاي الماتشا الأخضر الفاخر مخفوق مع الحليب البارد وشراب الفانيليا الطبيعي.',
    price: 80,
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=80',
    category: 'drinks',
    isPopular: true,
    isAvailable: true,
  },
  {
    id: 'drk-3',
    name: 'عصير برتقال طازج معصور',
    description:
      'عصير برتقال طبيعي 100% معصور طازجاً بدون أي سكر مضاف أو مواد حافظة.',
    price: 55,
    image:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    category: 'drinks',
    isPopular: false,
    isAvailable: true,
  },
  {
    id: 'drk-4',
    name: 'كولر مانجو وباشن فروت',
    description:
      'بيوريه المانجو الطبيعي مخفوق مع الباشن فروت المنعش وعصير الليمون والمياه الفوارة.',
    price: 75,
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    category: 'drinks',
    isPopular: false,
    isAvailable: true,
  },
];