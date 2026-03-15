export const API = 'https://69a0082c3188b0b1d5378674.mockapi.io/eldos/eeee'

export const CATS = [
  {id:'all',     ky:'Баары',     ru:'Все',      e:'🍽'},
  {id:'burger',  ky:'Бургер',    ru:'Бургер',   e:'🍔'},
  {id:'pizza',   ky:'Пицца',     ru:'Пицца',    e:'🍕'},
  {id:'sushi',   ky:'Суши',      ru:'Суши',     e:'🍣'},
  {id:'kyrgyz',  ky:'Манты',     ru:'Манты',    e:'🥟'},
  {id:'chicken', ky:'Курица',    ru:'Курица',   e:'🍗'},
  {id:'pasta',   ky:'Паста',     ru:'Паста',    e:'🍝'},
  {id:'salad',   ky:'Салат',     ru:'Салат',    e:'🥗'},
  {id:'dessert', ky:'Десерт',    ru:'Десерт',   e:'🍰'},
  {id:'drinks',  ky:'Суусундук', ru:'Напиток',  e:'🥤'},
]

export const RESTS = [
  {id:'r1', name:'Классик Бургер',  cat:'burger',  img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&h=200&fit=crop', rating:4.8, time:'20–30', badge:'−30%', bc:'#ef4444', tags:['Бургер','Фастфуд']},
  {id:'r2', name:'Pizza Roma',       cat:'pizza',   img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=200&fit=crop', rating:4.7, time:'25–35', badge:'Жаңы',  bc:'#16a34a', tags:['Пицца']},
  {id:'r3', name:'Суши Бишкек',      cat:'sushi',   img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&h=200&fit=crop', rating:4.9, time:'30–45', badge:'ТОП',   bc:'#8b5cf6', tags:['Суши']},
  {id:'r4', name:'Лагман Хаус',      cat:'kyrgyz',  img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=200&fit=crop', rating:4.9, time:'15–25', badge:'🔥',    bc:'#f59e0b', tags:['Лагман','Манты']},
  {id:'r5', name:'KFC Бишкек',       cat:'chicken', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&h=200&fit=crop', rating:4.5, time:'25–35', badge:'−30%', bc:'#ef4444', tags:['Курица']},
  {id:'r6', name:'Pasta & More',     cat:'pasta',   img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=200&fit=crop', rating:4.6, time:'20–30', badge:'NEW',   bc:'#16a34a', tags:['Паста']},
  {id:'r7', name:'Sweet Moment',     cat:'dessert', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=200&fit=crop', rating:4.8, time:'10–20', badge:'🎂',    bc:'#8b5cf6', tags:['Десерт']},
  {id:'r8', name:'Aroma Coffee',     cat:'drinks',  img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&h=200&fit=crop', rating:4.7, time:'10–15', badge:'−50%', bc:'#8b5cf6', tags:['Кофе']},
  {id:'r9', name:'Ошпаз Дастархан', cat:'kyrgyz',  img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=200&fit=crop', rating:4.9, time:'20–30', badge:'ТОП',   bc:'#f59e0b', tags:['Манты','Самса']},
]

export const FOODS = [
  // BURGER
  {id:1,  name:'Классик Чизбургер', cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', p:280, w:.4, rest:'Классик Бургер'},
  {id:2,  name:'Двойной Смэш',      cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', p:420, w:.6, rest:'Классик Бургер'},
  {id:3,  name:'BBQ Bacon',         cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop', p:360, w:.5, rest:'Классик Бургер'},
  {id:4,  name:'Куриный Crispy',    cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop', p:290, w:.4, rest:'KFC Бишкек'},
  {id:5,  name:'Острый Бургер',     cat:'burger',  e:'🌶', img:'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop', p:330, w:.5, rest:'Классик Бургер'},
  {id:6,  name:'Рыбный Бургер',     cat:'burger',  e:'🐟', img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop', p:310, w:.4, rest:'KFC Бишкек'},
  // PIZZA
  {id:7,  name:'Маргарита',         cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop', p:350, w:.8, rest:'Pizza Roma'},
  {id:8,  name:'Пепперони Хот',     cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', p:420, w:.9, rest:'Pizza Roma'},
  {id:9,  name:'Четыре Сыра',       cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', p:480, w:.9, rest:'Pizza Roma'},
  {id:10, name:'Барбекю Чикен',     cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop', p:440, w:.9, rest:'Pizza Roma'},
  {id:11, name:'Мясная Макс',       cat:'pizza',   e:'🥩', img:'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=300&fit=crop', p:520, w:1., rest:'Pizza Roma'},
  // SUSHI
  {id:12, name:'Калифорния',        cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1617196034538-9e4a7c2e0d39?w=400&h=300&fit=crop', p:520, w:.5, rest:'Суши Бишкек'},
  {id:13, name:'Филадельфия',       cat:'sushi',   e:'🍱', img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=300&fit=crop', p:580, w:.6, rest:'Суши Бишкек'},
  {id:14, name:'Дракон Ролл',       cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=300&fit=crop', p:620, w:.6, rest:'Суши Бишкек'},
  {id:15, name:'Тунец Сашими',      cat:'sushi',   e:'🐟', img:'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&h=300&fit=crop', p:680, w:.4, rest:'Суши Бишкек'},
  {id:16, name:'Спайси Ролл',       cat:'sushi',   e:'🌶', img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=300&fit=crop', p:540, w:.5, rest:'Суши Бишкек'},
  // KYRGYZ
  {id:17, name:'Лагман Уйгурский',  cat:'kyrgyz',  e:'🍜', img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop', p:280, w:.7, rest:'Лагман Хаус'},
  {id:18, name:'Манты Классик',     cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:240, w:.6, rest:'Ошпаз Дастархан'},
  {id:19, name:'Самса Говядина',    cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1624374053855-39a5a1a41402?w=400&h=300&fit=crop', p:90,  w:.2, rest:'Ошпаз Дастархан'},
  {id:20, name:'Бешбармак',         cat:'kyrgyz',  e:'🥘', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop', p:350, w:.9, rest:'Ошпаз Дастархан'},
  {id:21, name:'Плов',              cat:'kyrgyz',  e:'🍚', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop', p:220, w:.6, rest:'Ошпаз Дастархан'},
  {id:22, name:'Шурпа',             cat:'kyrgyz',  e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop', p:260, w:.8, rest:'Лагман Хаус'},
  // CHICKEN
  {id:23, name:'Крылышки BBQ',      cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop', p:320, w:.6, rest:'KFC Бишкек'},
  {id:24, name:'Куриные Наггетсы',  cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop', p:200, w:.4, rest:'KFC Бишкек'},
  {id:25, name:'Шаурма Куриная',    cat:'chicken', e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop', p:180, w:.4, rest:'KFC Бишкек'},
  {id:26, name:'Цыплёнок Табака',   cat:'chicken', e:'🐓', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop', p:480, w:.8, rest:'KFC Бишкек'},
  // PASTA
  {id:27, name:'Карбонара',         cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop', p:320, w:.5, rest:'Pasta & More'},
  {id:28, name:'Болоньезе',         cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop', p:300, w:.5, rest:'Pasta & More'},
  {id:29, name:'Феттучини Грибы',   cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop', p:340, w:.5, rest:'Pasta & More'},
  // SALAD
  {id:30, name:'Цезарь с Курицей',  cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', p:250, w:.4, rest:'Salad Bar'},
  {id:31, name:'Греческий Салат',   cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop', p:220, w:.4, rest:'Salad Bar'},
  {id:32, name:'ПП Боул',           cat:'salad',   e:'🥙', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', p:300, w:.5, rest:'Salad Bar'},
  // DESSERT
  {id:33, name:'Тирамису',          cat:'dessert', e:'🍰', img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop', p:180, w:.2, rest:'Sweet Moment'},
  {id:34, name:'Чизкейк Нью-Йорк', cat:'dessert', e:'🎂', img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop', p:160, w:.2, rest:'Sweet Moment'},
  {id:35, name:'Шоколадный Фондан', cat:'dessert', e:'🍫', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop', p:200, w:.2, rest:'Sweet Moment'},
  {id:36, name:'Мороженое',         cat:'dessert', e:'🍨', img:'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop', p:120, w:.2, rest:'Sweet Moment'},
  // DRINKS
  {id:37, name:'Кофе Капучино',     cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop', p:130, w:.3, rest:'Aroma Coffee'},
  {id:38, name:'Свежий Сок',        cat:'drinks',  e:'🥤', img:'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=400&h=300&fit=crop', p:120, w:.4, rest:'Aroma Coffee'},
  {id:39, name:'Айран Үй',          cat:'drinks',  e:'🥛', img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop', p:60,  w:.4, rest:'Лагман Хаус'},
  {id:40, name:'Смузи Тропик',      cat:'drinks',  e:'🍹', img:'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop', p:150, w:.4, rest:'Aroma Coffee'},
  {id:41, name:'Латте Карамель',    cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=400&h=300&fit=crop', p:150, w:.3, rest:'Aroma Coffee'},
]

export const ZONES = {
  center:{ky:'Борбор 🏙', ru:'Центр 🏙',   p:100},
  south: {ky:'Түштүк 🌅', ru:'Юг 🌅',      p:120},
  east:  {ky:'Чыгыш 🌄',  ru:'Восток 🌄',  p:150},
  west:  {ky:'Батыш 🌇',  ru:'Запад 🌇',   p:130},
}

export const PROMOS = {
  БЫСТРО10: {d:.10, label:'−10%',           free:false},
  ЖАНЫ20:   {d:.20, label:'−20%',           free:false},
  БЕКЕР:    {d:0,   label:'Бекер жеткирүү', free:true},
  FOODASH20:{d:.20, label:'−20%',           free:false},
}
