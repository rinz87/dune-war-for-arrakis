export type UiLanguage = 'en' | 'ru';

export const UI_LANGUAGE_KEY = 'dwfa.language';

let activeLanguage: UiLanguage | null = null;

const RU: Record<string, string> = {
  'Harkonnen': 'Харконнены',
  'Atreides': 'Атрейдесы',
  'Log': 'Журнал',
  'More': 'Ещё',
  'Setup': 'Подготовка',
  'Vehicles': 'Техника',
  'Actions': 'Действия',
  'Hazards': 'Опасности пустыни',
  'Spice': 'Пряность',
  'End': 'Завершение',
  'Supremacy': 'Превосходство',
  'Prescience': 'Предвидение',
  'Full screen': 'На весь экран',
  'Exit full screen': 'Выйти из полноэкранного режима',
  'Night on Arrakis': 'Ночь на Арракисе',
  'Day theme': 'Дневная тема',
  'Sound': 'Звук',
  'Atmosphere': 'Атмосфера',
  'Harkonnen AI': 'ИИ Харконненов',
  'Advisor (suggest my move)': 'Советник (подсказки ходов)',
  'New game': 'Новая партия',
  'Round 3 demo': 'Демо: 3-й раунд',
  'Export game': 'Экспорт партии',
  'Import game': 'Импорт партии',
  'Named saves': 'Сохранённые партии',
  'Save current game': 'Сохранить текущую партию',
  'Save game': 'Сохранить партию',
  'Load': 'Загрузить',
  'Delete': 'Удалить',
  'Undo last': 'Отменить последнее действие',
  'Nothing yet': 'Пока пусто',
  'Nothing applied yet.': 'Пока ничего не выполнено.',
  'Open the full log': 'Открыть полный журнал',
  'Open the full Harkonnen sheet': 'Открыть планшет Харконненов',
  'Open the full Atreides sheet': 'Открыть планшет Атрейдесов',
  'Settings, saves and new game': 'Настройки, сохранения и новая партия',
  'Settings': 'Настройки',
  'Language': 'Язык',
  'English': 'Английский',
  'Russian': 'Русский',
  'Boards & tracks': 'Игровые поля и шкалы',
  'Your sietches': 'Ваши сиетчи',
  'Harkonnen settlements': 'Поселения Харконненов',
  'Stations, worms & decks': 'Станции, черви и колоды',
  'Your Secret Objective': 'Ваша тайная цель',
  'Round 1': 'Раунд 1',
  'Start Round 1': 'Начать раунд 1',
  'Next': 'Далее',
  'Back': 'Назад',
  'Start a new game': 'Начать новую партию',
  'Try the Round 3 demo': 'Попробовать демо третьего раунда',
  'Mahdi solo companion': 'Помощник для одиночной игры за Махди',
  'Spent': 'Потрачено',
  'no dice yet': 'кубики ещё не использованы',
  'Dice used': 'Использовано кубиков',
  'Desert Power': 'Власть пустыни',
  'not available': 'недоступно',
  'available': 'доступно',
  'Bene Gesserit': 'Бене Гессерит',
  'Reg': 'Обычные',
  'Elite': 'Элитные',
  'Sardaukar': 'Сардаукары',
  'Fedaykin': 'Федайкины',
  'Bashar': 'Башар',
  'Naib': 'Наиб',
  'in the pool': 'в резерве',
  'on the board': 'на поле',
  'regeneration tank': 'бак регенерации',
  'removed from the game': 'удалён из игры',
  'not in play yet': 'ещё не введён в игру',
  'Attack a sietch': 'Атаковать сиетч',
  'Attack a legion': 'Атаковать легион',
  'Move': 'Переместить',
  'Deploy': 'Развернуть войска',
  'Mentat': 'Ментат',
  'House — upgrade units': 'Дом — улучшить отряды',
  'House — place vehicles': 'Дом — разместить технику',
  'No action': 'Нет действия',
  'Save this game': 'Сохранить эту партию',
  'Name': 'Название',
  'Full screen is not available here': 'Полноэкранный режим здесь недоступен',
  'Not a valid saved game file': 'Файл сохранения недействителен',
  'Deleted': 'Удалено',
  'Done': 'Готово',
  'Close rule': 'Закрыть правило',
  "Arrakeen": "Арракин",
  "Arsunt": "Арсунт",
  "Bight of the Cliff": "Утёсный мыс",
  "Broken Land": "Разломанная земля",
  "Carthag": "Кархаг",
  "False Wall East": "Восточная Ложная стена",
  "False Wall South": "Южная Ложная стена",
  "False Wall West": "Западная Ложная стена",
  "Gara Kulon": "Гара-Кулон",
  "Habbanya Ridge": "Хаббанья-Ридж",
  "Hagga Basin": "Бассейн Хагга",
  "Harg Pass": "Перевал Харг",
  "Hobars Gap": "Разлом Хобар",
  "Hole in the Rock": "Дыра в скале",
  "Imperial Basin": "Имперский бассейн",
  "North Pole": "Северный полюс",
  "Pasty Mesa": "Пасти-Меса",
  "Rimwall West": "Западный край стены",
  "Rock Outcroppings": "Скалистые выступы",
  "Sihaya Ridge": "Сихайя-Ридж",
  "The Great Flat": "Великая равнина",
  "Shield Wall": "Щитовая стена",
  "CHOAM": "КОАМ",
  "Corrino Ally": "Союзник Коррино",
  "House Harkonnen": "Дом Харконненов",
  "House Atreides": "Дом Атрейдесов",
  "Fremen Ally": "Союзник фременов",
  "Reinforcements": "Подкрепления",
  "Regeneration Tank": "Бак регенерации",
  "Target Sietch": "Целевой сиетч",
  "Harvesting Sector": "Сектор сбора пряности",
  "Secret Objective": "Тайная цель",
  "Spice Must Flow": "Пряность должна течь",
  "Minor Erg": "Малый эрг",
  "Mountain": "Горы",
  "Mountains": "Горы",
  "Desert": "Пустыня",
  "Plateau": "Плато",
  "Deep Desert": "Глубокая пустыня",
  "Deep desert": "Глубокая пустыня",
  "Settlement": "Поселение",
  "Settlements": "Поселения",
  "Sietches": "Сиетчи",
  "Testing station": "Экологическая станция",
  "Testing stations": "Экологические станции",
  "Sandworm": "Песчаный червь",
  "Sandworms": "Песчаные черви",
  "Wormsign": "След червя",
  "Wormsigns": "Следы червей",
  "Ornithopter": "Орнитоптер",
  "Ornithopters": "Орнитоптеры",
  "Carryall": "Карриол",
  "Carryalls": "Карриолы",
  "Harvester": "Сборщик пряности",
  "Harvesters": "Сборщики пряности",
  "Planning card": "Карта планирования",
  "Planning cards": "Карты планирования",
  "Combat dice": "Боевые кубики",
  "Combat power": "Боевая мощь",
  "Action Resolution": "Разрешение действий",
  "End of the Round": "Конец раунда",
  "Start of the Round": "Начало раунда",
  "Desert Hazards": "Опасности пустыни",
  "Spice Harvesting": "Сбор пряности",
  "Vehicle Placement": "Размещение техники",
  "Leadership": "Лидерство",
  "Strategy": "Стратегия",
  "Deployment": "Размещение войск",
  "House": "Дом",
  "Regulars": "Обычные отряды",
  "Elites": "Элитные отряды",
  "Bashars": "Башары",
  "Naibs": "Наибы",
  "Leaders": "Лидеры",
  "Leader": "Лидер",
  "Special ability": "Особая способность",
  "Special action": "Особое действие",
  "Action die": "Кубик действия",
  "Action dice": "Кубики действий",
  "Reroll": "Перебросить",
  "Reroll rule": "Правило переброса",
  "Attacker": "Атакующий",
  "Defender": "Защитник",
  "Casualties": "Потери",
  "Retreat": "Отступление",
  "Attack": "Атака",
  "Victory": "Победа",
  "Game over": "Игра окончена",
  "Your side (Atreides)": "Ваша сторона (Атрейдесы)",
  "Your dice": "Ваши кубики",
  "No casualties": "Потерь нет",
  "No legal area": "Нет доступных областей",
  "Apply storms": "Применить бури",
  "Resolve": "Разрешить",
  "The spice flowed": "Пряность потекла",
  "Load the Round 3 demo?": "Загрузить демо третьего раунда?",
  "Set up a new game?": "Начать новую партию?",
  "Close": "Закрыть",
  "Regular": "Обычный отряд",
  "Specials": "Особые способности",
  "Swords": "Мечи",
  "Shields": "Щиты",
  "Discards": "Сброс",
  "VS": "ПРОТИВ",
  "Battle": "Бой",
  "Cease the attack": "Прекратить атаку",
  "Take it": "Захватить",
  "them": "их",
  "you": "вы",
  "Atreides dice": "Кубики Атрейдесов",
  "Available": "Доступно",
  "No sietch has room": "В сиетче нет места",
  "No leader special available": "Особая способность лидера недоступна",
  "Leader special": "Способность лидера",
  "Leader specials": "Способности лидеров",
  "Move with leaders": "Перемещение с лидерами",
  "Surprise attack": "Внезапная атака",
  "Play a card": "Сыграть карту",
  "Draw 2 cards": "Взять 2 карты",
  "Coriolis storms": "Бури Кориолиса",
  "Storms": "Бури",
  "No action is possible": "Невозможно выполнить действие",
  "Secret Objective set": "Тайная цель выбрана",
  "Start": "Начать",
  "Set up a new game": "Подготовить новую партию",
  "Step": "Шаг",
  "Setup steps": "Этапы подготовки",
  "Imperium markers": "Маркеры Империума",
  "Named-leader specials": "Особые способности именных лидеров",
  "Named leaders": "Именные лидеры",
  "Sietch": "Сиетч",
  "sietch": "сиетч",
  "desert": "пустыня",
  "deep desert": "глубокая пустыня",
  "Plateau areas": "Области плато",
  "Desert areas without a sietch": "Области пустыни без сиетча",
  "Harvester placed": "Сборщик пряности размещён",
  "Harvester removed": "Сборщик пряности убран",
  "Carryall saves the harvester": "Орнитоптер спасает сборщик пряности",
  "Sietch revealed": "Сиетч обнаружен",
  "Worm": "Песчаный червь",
  "Guild": "Гильдия",
  "Fremen": "Фремены",
  "spice": "пряность",
  "Kwisatz Haderach": "Квисатц Хадерах",
  "Eyes of Ibad": "Глаза Ибада",
  "Mahdi!": "Махди!",
  "Paul Atreides": "Пол Атрейдес",
  "Paul-Muad’Dib": "Пол-Муад’Диб",
  "Lady Jessica": "Леди Джессика",
  "Feyd-Rautha": "Фейд-Раута",
  "Thufir Hawat": "Туфир Хават",
  "Emperor Shaddam IV": "Император Шаддам IV",
  "Troop transport": "Перевозка войск",
  "No die": "Нет кубика",
  "No die ·": "Нет кубика ·",
  "on": "вкл.",
  "off": "выкл.",
  "Advisor": "Советник",
  "Advisor off": "Советник выключен",
  "Save": "Сохранить",
  "Round": "Раунд",
  "Your side": "Ваша сторона",
  "claimed": "заявлено",
  "discard": "сбросить",
  "discarded": "сброшено",
  "pool": "резерв",
  "board": "на поле",
  "removed": "удалён",
  "out": "не в игре",
  "regular": "обычный",
  "elite": "элитный",
  "Apply": "Применить",
  "The spice flowed.": "Пряность потекла.",
  "Spice harvest": "Сбор пряности",
  "Spice harvesting": "Сбор пряности",
  "Desert hazards": "Опасности пустыни",
  "Rule:": "Правило:",
  "Follow-up card": "Дополнительная карта",
  "Card played": "Карта сыграна",
  "Special": "Особый",
  "Beloved Feyd-Rautha": "Любимец Фейд-Рауты",
  "Polar-Cap Factories": "Фабрики Полярной шапки",
  "Carthag, the Former Capital": "Кархаг — бывшая столица",
  "Workhorse of Arrakis": "Рабочая сила Арракиса",
  "Explosive Artillery": "Взрывная артиллерия",
  "Rage Overcame Shaddam IV": "Гнев одолел Шаддама IV",
  "Troop Carriers": "Транспорт войск",
  "Shigawire": "Шигапровод",
  "Reports of Traitors": "Донесения о предателях",
  "Sardaukar Pogrom": "Погром сардаукаров",
  "Spies All Over Arrakis": "Шпионы повсюду на Арракисе",
  "Killers Without Mercy": "Безжалостные убийцы",
  "Sardaukar Disguised": "Переодетые сардаукары",
  "I Decide What Best Serves His Majesty": "Я решаю, что лучше для Его Величества",
  "Seek Out the Mahdi": "Найти Махди",
  "Smugglers": "Контрабандисты",
  "The Voice": "Голос",
  "Tested with the Gom Jabbar": "Испытание Гом Джаббаром",
  "Chatt the Leaper": "Чатт Прыгун",
  "Alam al-Mithal, the World of Similitudes": "Алам аль-Миталь, мир подобий",
  "Usul, the Base of the Pillar": "Усул, основание колонны",
  "Voice from the Outer World": "Голос из внешнего мира",
  "Our Family Atomics": "Атомное оружие нашей семьи",
  "Bill of Particulars": "Перечень обвинений",
  "Shai-Hulud": "Шай-Хулуд",
  "Dust Chasms": "Пылевые расщелины",
  "Jubba Cloaks": "Плащи джубба",
  "Hieregs": "Хьереги",
  "Stillsuits": "Дистикомбы",
  "Thumpers": "Стучалки",
  "Kitab al-Ibar": "Китаб аль-Ибар",
  "Gaius Helen Mohiam": "Гайюс Хелен Мохиам",
  "Beast Rabban": "Зверь Раббан",
  "Baron": "Барон",
  "Aramsham": "Арамшам",
  "Chani": "Чани",
  "Reverend Mother Jessica": "Преподобная мать Джессика",
  "Alia": "Алия",
  "Gurney Halleck": "Гурни Халлек",
  "Wild Maker": "Дикий Создатель",
  "Truthtrance": "Истинное трансовое состояние",
  "Battle Language": "Боевой язык",
  "Family Atomics": "Семейные атомики",
  "Sand Dwellers": "Обитатели песков",
  "Jihad": "Джихад",
  "Dune: War for Arrakis": "Дюна: Война за Арракис",
  "You play the Atreides on your physical board. This app runs the Harkonnen and always shows the one next thing to do.": "Вы играете за Атрейдесов на своём игровом поле. Приложение управляет Харконненами и всегда показывает следующее действие.",
  "Round 3 demo loaded": "Демо третьего раунда загружено",
  "Load the demo": "Загрузить демо",
  "Advisor on — it suggests a move during the action phase": "Советник включён — он подсказывает ход во время фазы действий",
  "Harkonnen turn": "Ход Харконненов",
  "Atreides turn": "Ход Атрейдесов",
  "Nothing to apply": "Нечего применять",
  "Saved": "Сохранено",
  "Atreides surprise attack": "Внезапная атака Атрейдесов",
  "Atreides attack": "Атака Атрейдесов",
  "Terrain": "Местность",
  "Sectors": "Секторы",
  "NEW GAME · STEP 3 OF 6": "НОВАЯ ПАРТИЯ · ШАГ 3 ИЗ 6",
  "NEW GAME · STEP 3 OF 6": "НОВАЯ ПАРТИЯ · ШАГ 3 ИЗ 6",
  "Harkonnen Settlements": "Поселения Харконненов",
  "Place 1 of each type of Harkonnen Starting Deployment token facedown in each of the 6 settlements. Then flip them and replace them with the figures they show, and enter those figures here (Bashar = generic leader).": "Разместите по одному жетону начального размещения Харконненов каждого типа рубашкой вверх в каждом из 6 поселений. Затем переверните жетоны, замените их указанными на них фигурками и внесите эти фигурки сюда (Башар — обычный лидер).",
  "Settlement": "Поселение",
  "Settlements": "Поселения",
  "Regulars": "Обычные отряды",
  "Elites": "Элитные отряды",
  "Sard": "Сардаукары",
  "Bash": "Башары",
  "Enter 6 more settlements to continue.": "Добавьте ещё 6 поселений, чтобы продолжить.",
  "Back": "Назад",
  "Next": "Далее",
  "Spent": "Потрачено",
  "dice not used yet": "кубики ещё не использованы",
  "in the pool · ready": "в резерве · готовы",
  "Open Harkonnen sheet": "Открыть планшет Харконненов",
  "Atreides": "Атрейдесы",
  "Log": "Журнал",
  "Nothing yet": "Пока пусто",
  "More": "Ещё",
  "Settings": "Настройки",
  "Settings · v": "Настройки · v",
};

export function translateUiText(text: string, language: UiLanguage): string {
  if (language === 'en') return text;
  return RU[text] ?? text;
}

export function getUiLanguage(): UiLanguage {
  if (activeLanguage) return activeLanguage;
  try {
    const saved = localStorage.getItem(UI_LANGUAGE_KEY);
    if (saved === 'en' || saved === 'ru') {
      activeLanguage = saved;
      return saved;
    }
    const forced = new URLSearchParams(window.location.search).get('lang');
    if (forced === 'en' || forced === 'ru') {
      activeLanguage = forced;
      try { localStorage.setItem(UI_LANGUAGE_KEY, forced); } catch { /* Storage unavailable. */ }
      return forced;
    }
  } catch {
    // Continue with the in-memory default.
  }
  activeLanguage = 'en';
  return activeLanguage;
}

export function setUiLanguage(language: UiLanguage): void {
  // Switch immediately without a page reload; this also works when storage is blocked.
  activeLanguage = language;
  try { localStorage.setItem(UI_LANGUAGE_KEY, language); } catch { /* Storage unavailable. */ }
  document.documentElement.lang = language;
  const root = document.getElementById('root');
  if (root) applyUiTranslations(root, language);
}

const originalNodes = new WeakMap<Node, string>();
const translatedNodes = new WeakMap<Node, { source: string; output: string }>();

export function applyUiTranslations(root: ParentNode, language: UiLanguage): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const current = node.nodeValue;
    if (current == null) continue;
    const previous = translatedNodes.get(node);
    const source = previous && current === previous.output ? previous.source : current;
    originalNodes.set(node, source);
    const trimmed = source.trim();
    const translated = language === 'ru' ? translateUiText(trimmed, language) : trimmed;
    const output = translated === trimmed ? source : source.replace(trimmed, translated);
    if (output !== current) node.nodeValue = output;
    if (output !== source) translatedNodes.set(node, { source, output });
    else translatedNodes.delete(node);
  }
  root.querySelectorAll?.('[aria-label], [title], [placeholder]').forEach((el) => {
    for (const attr of ['aria-label', 'title', 'placeholder']) {
      const current = el.getAttribute(attr);
      if (current === null) continue;
      const marker = 'data-i18n-source-' + attr;
      const source = el.getAttribute(marker) ?? current;
      if (language === 'ru') {
        const translated = translateUiText(source, language);
        if (translated !== source) {
          if (el.getAttribute(marker) !== source) el.setAttribute(marker, source);
          if (current !== translated) el.setAttribute(attr, translated);
        }
      } else if (el.hasAttribute(marker)) {
        el.setAttribute(attr, source);
        el.removeAttribute(marker);
      }
    }
  });
}

export function observeUiTranslations(root: HTMLElement): () => void {
  const update = () => {
    try {
      applyUiTranslations(root, getUiLanguage());
    } catch (error) {
      console.error('Russian translation failed:', error);
      let panel = root.querySelector<HTMLElement>('[data-i18n-error]');
      if (!panel) {
        panel = document.createElement('section');
        panel.dataset.i18nError = 'true';
        panel.style.cssText = 'margin:16px;padding:18px;border:2px solid #8b1f30;border-radius:12px;background:#fff;color:#2b2117;font:14px system-ui;white-space:pre-wrap';
        root.prepend(panel);
      }
      panel.textContent = 'Ошибка русской локализации: ' + String(error instanceof Error ? error.stack || error.message : error);
    }
  };
  update();
  const observer = new MutationObserver(update);
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder'] });
  return () => observer.disconnect();
}
