export type Tier = "S" | "A" | "B" | "C"

export type Stand = {
  name: string
  part: string
  tier: Tier
  type: "Ближний бой" | "Дальний бой" | "Утилита"
  description: string
}

export const tiers: Tier[] = ["S", "A", "B", "C"]

export const stands: Stand[] = [
  { name: "Made in Heaven", part: "Часть 6", tier: "S", type: "Ближний бой", description: "Невероятная скорость и ускорение времени. Эволюция Whitesnake через C-Moon." },
  { name: "Gold Experience Requiem", part: "Часть 5", tier: "S", type: "Ближний бой", description: "Возвращает действия к нулю. Получается из Gold Experience с помощью Requiem Arrow." },
  { name: "The World Over Heaven", part: "Часть 3 / ОВА", tier: "S", type: "Ближний бой", description: "Остановка времени и перезапись реальности. Одна из сильнейших эволюций." },
  { name: "Star Platinum: The World", part: "Часть 4", tier: "A", type: "Ближний бой", description: "Остановка времени с мощными комбо. Эволюция Star Platinum." },
  { name: "The World", part: "Часть 3", tier: "A", type: "Ближний бой", description: "Классика: остановка времени, ножи и сильные удары." },
  { name: "King Crimson", part: "Часть 5", tier: "A", type: "Ближний бой", description: "Стирание времени и Epitaph позволяют уклоняться от атак." },
  { name: "D4C", part: "Часть 7", tier: "A", type: "Утилита", description: "Перемещение между мирами и клоны. Требует Corpse Parts." },
  { name: "Tusk Act 4", part: "Часть 7", tier: "A", type: "Дальний бой", description: "Бесконечное вращение — финальная форма Tusk." },
  { name: "Crazy Diamond", part: "Часть 4", tier: "B", type: "Ближний бой", description: "Лечение союзников и восстановление объектов." },
  { name: "Killer Queen", part: "Часть 4", tier: "B", type: "Дальний бой", description: "Бомбы и Sheer Heart Attack. Эволюция — Bites the Dust." },
  { name: "Whitesnake", part: "Часть 6", tier: "B", type: "Утилита", description: "Кража дисков и иллюзии. Первая ступень к Made in Heaven." },
  { name: "Magician's Red", part: "Часть 3", tier: "B", type: "Дальний бой", description: "Огненные атаки с поджогом и хорошим уроном по площади." },
  { name: "Silver Chariot", part: "Часть 3", tier: "B", type: "Ближний бой", description: "Быстрые удары рапирой и высокая мобильность." },
  { name: "Stone Free", part: "Часть 6", tier: "C", type: "Утилита", description: "Нити для захвата и перемещения. Отлично для новичков." },
  { name: "Purple Haze", part: "Часть 5", tier: "C", type: "Ближний бой", description: "Ядовитый вирус наносит урон со временем." },
  { name: "Hermit Purple", part: "Часть 3", tier: "C", type: "Утилита", description: "Лозы и Хамон. Слабый урон, но полезная утилита." },
]

export type Item = {
  name: string
  rarity: "Обычный" | "Редкий" | "Легендарный"
  use: string
}

export const items: Item[] = [
  { name: "Mysterious Arrow", rarity: "Обычный", use: "Даёт случайный стенд. Главный предмет для старта." },
  { name: "Rokakaka", rarity: "Обычный", use: "Сбрасывает стенд, чтобы попробовать получить новый." },
  { name: "Lucky Arrow", rarity: "Редкий", use: "Гарантированный стенд со случайным шайни-шансом." },
  { name: "Requiem Arrow", rarity: "Легендарный", use: "Эволюционирует Gold Experience и Silver Chariot." },
  { name: "Dio's Diary", rarity: "Легендарный", use: "Нужен для The World Over Heaven и Made in Heaven." },
  { name: "Steel Ball", rarity: "Редкий", use: "Используется для изучения Spin и квестов Части 7." },
  { name: "Corpse Part", rarity: "Легендарный", use: "Нужен для D4C и эволюции Tusk." },
  { name: "Stone Mask", rarity: "Редкий", use: "Превращает в вампира. Альтернатива стенду." },
]

export const steps = [
  { title: "Пройди туториал", text: "Выполни первые квесты у NPC, чтобы получить деньги и опыт." },
  { title: "Собирай предметы", text: "Предметы спавнятся по карте каждые несколько минут. Ищи стрелы и Rokakaka." },
  { title: "Получи стенд", text: "Используй Mysterious Arrow. Не понравился стенд — сбрось его через Rokakaka." },
  { title: "Прокачивайся", text: "Выполняй квесты и побеждай NPC, чтобы открыть новые способности." },
  { title: "Престиж", text: "На 35 уровне сделай Престиж — это откроет эволюции и бонусы." },
]

export const faq = [
  { q: "Какой стенд лучший для новичка?", a: "Stone Free, Crazy Diamond и Magician's Red — простые в освоении и удобны для квестов." },
  { q: "Как получить шайни стенд?", a: "Шайни выпадает с небольшим шансом из любой стрелы. Lucky Arrow даёт повышенный шанс." },
  { q: "Что такое Престиж?", a: "Сброс уровня после 35-го. Даёт доступ к эволюциям стендов и увеличивает шанс шайни." },
  { q: "Можно ли иметь два стиля?", a: "Да: можно совмещать стенд со стилем боя, например Spin или Хамон, в зависимости от сборки." },
]
