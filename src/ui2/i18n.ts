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

const translatedNodes = new WeakMap<Node, string>();

export function applyUiTranslations(root: ParentNode, language: UiLanguage): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const current = node.nodeValue;
    if (current == null) continue;
    if (translatedNodes.get(node) === current) continue;
    const trimmed = current.trim();
    const translated = translateUiText(trimmed, language);
    const next = translated === trimmed ? current : current.replace(trimmed, translated);
    if (next !== current) { node.nodeValue = next; translatedNodes.set(node, next); }
  }
}

export function observeUiTranslations(root: HTMLElement): () => void {
  const update = () => applyUiTranslations(root, getUiLanguage());
  update();
  const observer = new MutationObserver(update);
  observer.observe(root, { subtree: true, childList: true, characterData: true });
  return () => observer.disconnect();
}
