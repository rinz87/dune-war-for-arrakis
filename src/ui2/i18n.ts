export type UiLanguage = 'en' | 'ru';

export const UI_LANGUAGE_KEY = 'dwfa.language';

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
  "Leadership": "Лидерство",
  "Strategy": "Стратегия",
  "Deployment": "Размещение войск",
  "House": "Дом",
  "Regulars": "Обычные отряды",
  "Elites": "Элитные отряды",
  "Regular": "Обычный отряд",
  "Specials": "Особые способности",
  "Swords": "Мечи",
  "Shields": "Щиты",
  "Discards": "Сброс",
  "Close": "Закрыть",
  "VS": "ПРОТИВ",
  "Battle": "Бой",
  "Cease the attack": "Прекратить атаку",
  "Take it": "Захватить",
  "them": "их",
  "you": "вы",
  "Your side (Atreides)": "Ваша сторона (Атрейдесы)",
  "Your dice": "Ваши кубики",
  "Dice used": "Использовано кубиков",
  "Atreides dice": "Кубики Атрейдесов",
  "Available": "Доступно",
  "available": "доступно",
  "No casualties": "Потерь нет",
  "No action": "Нет действия",
  "No legal area": "Нет доступных областей",
  "No sietch has room": "В сиетче нет места",
  "No leader special available": "Особая способность лидера недоступна",
  "Leader special": "Способность лидера",
  "Leader specials": "Способности лидеров",
  "Move with leaders": "Перемещение с лидерами",
  "Surprise attack": "Внезапная атака",
  "Attack": "Атаковать",
  "Deploy": "Развернуть войска",
  "Play a card": "Сыграть карту",
  "Draw 2 cards": "Взять 2 карты",
  "Apply storms": "Применить бури",
  "Resolve": "Разрешить",
  "Coriolis storms": "Бури Кориолиса",
  "Storms": "Бури",
  "No action is possible": "Невозможно выполнить действие",
  "Secret Objective": "Тайная цель",
  "Secret Objective set": "Тайная цель выбрана",
  "Game over": "Игра окончена",
  "Start": "Начать",
  "Start a new game": "Начать новую партию",
  "Set up a new game": "Подготовить новую партию",
  "Try the Round 3 demo": "Попробовать демо третьего раунда",
  "Next": "Далее",
  "Back": "Назад",
  "Step": "Шаг",
  "Setup steps": "Этапы подготовки",
  "Boards & tracks": "Игровые поля и шкалы",
  "Your sietches": "Ваши сиетчи",
  "Harkonnen settlements": "Поселения Харконненов",
  "Stations, worms & decks": "Станции, черви и колоды",
  "Imperium markers": "Маркеры Империума",
  "Named-leader specials": "Особые способности именных лидеров",
  "Named leaders": "Именные лидеры",
  "Leaders": "Лидеры",
  "Sietch": "Сиетч",
  "sietch": "сиетч",
  "Desert": "Пустыня",
  "desert": "пустыня",
  "Deep desert": "Глубокая пустыня",
  "deep desert": "глубокая пустыня",
  "Plateau": "Плато",
  "Plateau areas": "Области плато",
  "Desert areas without a sietch": "Области пустыни без сиетча",
  "Harvester": "Сборщик пряности",
  "Harvester placed": "Сборщик пряности размещён",
  "Harvester removed": "Сборщик пряности убран",
  "Carryall": "Орнитоптер-перевозчик",
  "Carryall saves the harvester": "Орнитоптер спасает сборщик пряности",
  "Sietch revealed": "Сиетч обнаружен",
  "Worm": "Песчаный червь",
  "Wormsign": "След червя",
  "Elite": "Элитный отряд",
  "Sardaukar": "Сардаукары",
  "Fedaykin": "Федайкины",
  "Bashars": "Башары",
  "Bashar": "Башар",
  "Naib": "Наиб",
  "Mentat": "Ментат",
  "CHOAM": "КОАМ",
  "Guild": "Гильдия",
  "Bene Gesserit": "Бене Гессерит",
  "Fremen": "Фремены",
  "Spice": "Пряность",
  "spice": "пряность",
  "Desert Power": "Власть пустыни",
  "Supremacy": "Превосходство",
  "Prescience": "Предвидение",
  "Kwisatz Haderach": "Квисатц Хадерах",
  "Eyes of Ibad": "Глаза Ибада",
  "Mahdi!": "Махди!",
  "Paul Atreides": "Пол Атрейдес",
  "Paul-Muad’Dib": "Пол-Муад’Диб",
  "Lady Jessica": "Леди Джессика",
  "Feyd-Rautha": "Фейд-Раута",
  "Thufir Hawat": "Туфир Хават",
  "Emperor Shaddam IV": "Император Шаддам IV",
  "Atreides": "Атрейдесы",
  "Harkonnen": "Харконнены",
  "House Atreides": "Дом Атрейдесов",
  "House Harkonnen": "Дом Харконненов",
  "Move": "Переместить",
  "Attack a sietch": "Атаковать сиетч",
  "Attack a legion": "Атаковать легион",
  "Troop transport": "Перевозка войск",
  "No die": "Нет кубика",
  "No die ·": "Нет кубика ·",
  "Full screen": "На весь экран",
  "Exit full screen": "Выйти из полноэкранного режима",
  "Night on Arrakis": "Ночь на Арракисе",
  "Day theme": "Дневная тема",
  "Sound": "Звук",
  "Atmosphere": "Атмосфера",
  "on": "вкл.",
  "off": "выкл.",
  "Advisor": "Советник",
  "Advisor off": "Советник выключен",
  "Settings": "Настройки",
  "More": "Ещё",
  "Log": "Журнал",
  "Undo last": "Отменить последнее действие",
  "Nothing applied yet.": "Пока ничего не выполнено.",
  "Open the full log": "Открыть полный журнал",
  "Save": "Сохранить",
  "Save this game": "Сохранить партию",
  "Save current game": "Сохранить текущую партию",
  "Load": "Загрузить",
  "Delete": "Удалить",
  "Deleted": "Удалено",
  "Done": "Готово",
  "Name": "Название",
  "Export game": "Экспорт партии",
  "Import game": "Импорт партии",
  "Not a valid saved game file": "Недействительный файл сохранения",
  "Round": "Раунд",
  "Round 1": "Раунд 1",
  "Round 3 demo": "Демо: 3-й раунд",
  "Start Round 1": "Начать раунд 1",
  "Your Secret Objective": "Ваша тайная цель",
  "Your side": "Ваша сторона",
  "claimed": "заявлено",
  "discard": "сбросить",
  "discarded": "сброшено",
  "in the pool": "в резерве",
  "on the board": "на поле",
  "regeneration tank": "бак регенерации",
  "removed from the game": "удалён из игры",
  "not in play yet": "ещё не введён в игру",
  "pool": "резерв",
  "board": "на поле",
  "removed": "удалён",
  "out": "не в игре",
  "regular": "обычный",
  "elite": "элитный",
  "Apply": "Применить",
  "The spice flowed": "Пряность потекла",
  "The spice flowed.": "Пряность потекла.",
  "Spice harvest": "Сбор пряности",
  "Spice harvesting": "Сбор пряности",
  "Desert hazards": "Опасности пустыни",
  "Vehicles": "Техника",
  "Actions": "Действия",
  "End": "Завершение",
  "Hazards": "Опасности пустыни",
  "Setup": "Подготовка",
  "Full screen is not available here": "Полноэкранный режим здесь недоступен",
  "Close rule": "Закрыть правило",
  "Rule:": "Правило:",
  "Follow-up card": "Дополнительная карта",
  "Card played": "Карта сыграна",
  "Special": "Особый",
};

export function translateUiText(text: string, language: UiLanguage): string {
  if (language === 'en') return text;
  return RU[text] ?? text;
}

export function getUiLanguage(): UiLanguage {
  try {
    return localStorage.getItem(UI_LANGUAGE_KEY) === 'ru' ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

export function setUiLanguage(language: UiLanguage): void {
  try {
    localStorage.setItem(UI_LANGUAGE_KEY, language);
  } catch {
    // Storage may be unavailable in private browsing.
  }
  document.documentElement.lang = language;
  window.location.reload();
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
          el.setAttribute(marker, source);
          el.setAttribute(attr, translated);
        }
      } else if (el.hasAttribute(marker)) {
        el.setAttribute(attr, source);
        el.removeAttribute(marker);
      }
    }
  });
}

export function observeUiTranslations(root: HTMLElement): () => void {
  const update = () => applyUiTranslations(root, getUiLanguage());
  update();
  const observer = new MutationObserver(update);
  observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder'] });
  return () => observer.disconnect();
}
