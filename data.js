// priceUSD — демонстрационные цены в долларах США.
/* Каталог: меняйте статус на available или sold только после подтверждения. */
const artworks = [
    { id: 1, priceUSD: 1200, title: { ru: 'Кузнец', kg: 'Темир уста', en: 'The Blacksmith' }, year: 2026, size: '90 × 70', category: 'portrait', status: 'unconfirmed', featured: true },
    { id: 2, priceUSD: 1800, title: { ru: '«Ак Кеме» — портрет Чингиза Айтматова', kg: '«Ак кеме» — Чыңгыз Айтматовдун портрети', en: 'The White Ship — Portrait of Chingiz Aitmatov' }, year: 2015, size: '90 × 130', category: 'portrait', status: 'unconfirmed', featured: true },
    { id: 3, priceUSD: 1500, title: { ru: 'Борьба', kg: 'Күрөш', en: 'The Wrestling' }, year: 2020, size: '90 × 120', category: 'historical', status: 'unconfirmed' },
    { id: 4, priceUSD: 1100, title: { ru: 'Тишина перед бурей', kg: 'Бороон алдындагы тынчтык', en: 'The Calm Before the Storm' }, year: 2025, size: '60 × 130', category: 'painting', status: 'unconfirmed' },
    { id: 5, priceUSD: 950, title: { ru: 'Портрет О. Кутманалиева', kg: 'О. Кутманалиевдин портрети', en: 'Portrait of O. Kutmanaliev' }, year: 2017, size: '65 × 90', category: 'portrait', status: 'unconfirmed' },
    { id: 6, priceUSD: 1700, title: { ru: 'Жамбы атуу', kg: 'Жамбы атуу', en: 'Jamby Atyu' }, year: 2022, size: '90 × 130', category: 'historical', status: 'unconfirmed', featured: true },
    { id: 7, priceUSD: 2200, title: { ru: '«Аманат» — портрет Ж. Абдрахманова', kg: '«Аманат» — Ж. Абдрахмановдун портрети', en: 'Amanat — Portrait of J. Abdrakhmanov' }, year: 2024, size: '110 × 150', category: 'portrait', status: 'unconfirmed' },
    { id: 8, priceUSD: 1000, title: { ru: 'Читающий', kg: 'Китеп окуган адам', en: 'The Reader' }, year: 2018, size: '90 × 90', category: 'portrait', status: 'unconfirmed' }
];

const exhibitions = [
    { year: 2024, city: ['Бишкек', 'Бишкек', 'Bishkek'], name: ['«Жети Аке»', '«Жети Аке»', 'Jeti Ake'] },
    { year: 2023, city: ['Каракол', 'Каракол', 'Karakol'], name: ['«Жети Аке»', '«Жети Аке»', 'Jeti Ake'] },
    { year: 2020, city: ['Бишкек', 'Бишкек', 'Bishkek'], name: ['Персональная выставка, Национальный музей', 'Жеке көргөзмө, Улуттук музей', 'Solo exhibition, National Museum'] },
    { year: 2018, city: ['Калкан, Турция', 'Калкан, Түркия', 'Kalkan, Türkiye'], name: ['Персональная выставка в Доме культуры', 'Маданият үйүндөгү жеке көргөзмө', 'Solo exhibition at the Cultural Centre'] },
    { year: 2017, city: ['Эр-Рияд', 'Эр-Рияд', 'Riyadh'], name: ['Персональная выставка', 'Жеке көргөзмө', 'Solo exhibition'] },
    { year: 2016, city: ['Дели', 'Дели', 'Delhi'], name: ['«Ганди»', '«Ганди»', 'Gandhi'] },
    { year: 2015, city: ['Бишкек', 'Бишкек', 'Bishkek'], name: ['Персональная выставка', 'Жеке көргөзмө', 'Solo exhibition'] },
    { year: 2012, city: ['Каракол', 'Каракол', 'Karakol'], name: ['Персональная выставка', 'Жеке көргөзмө', 'Solo exhibition'] },
    { year: 2010, city: ['Бишкек', 'Бишкек', 'Bishkek'], name: ['«Мавлют»', '«Мавлют»', 'Mavlut'] },
    { year: 2009, city: ['Стамбул', 'Стамбул', 'Istanbul'], name: ['«Священные реликвии»', '«Ыйык мурастар»', 'Sacred Relics'] }
];

const artist = {
    email: 'abazapiev@gmail.com',
    instagram: 'https://www.instagram.com/abaz_paints/',
    whatsapp: 'https://wa.me/996553400684',
    phone: '+996 553 400 684'
};
