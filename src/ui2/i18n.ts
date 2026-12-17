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
  "New game · step": "Новая партия · шаг",
  "Lay out the main board and The Spice Must Flow board. Put the 3": "Разложите основное игровое поле и поле «Пряность должна течь». Разместите 3",
  "(CHOAM, Spacing Guild, Landsraad) on the": "(КОАМ, Космическая гильдия, Ландсраад) в",
  " (CHOAM, Spacing Guild, Landsraad) on the": " (КОАМ, Космическая гильдия, Ландсраад) в",
  " and set the 8 Harkonnen action dice": " и положите рядом 8 кубиков действий Харконненов",
  " beside it.": " рядом с ним.",
  "Place the": "Разместите",
  " and the 3": " и 3",
  " on 0 of the prescience track.": " на отметке 0 шкалы предвидения.",
  "In each of the 8 marked sietches place": "В каждом из 8 отмеченных сиетчей разместите",
  ":": ":",
  "The Harkonnen starting units are entered. ✓": "Начальные отряды Харконненов внесены. ✓",
  "Place 1 of each type of Harkonnen": "Разместите по одному жетону каждого типа начального размещения Харконненов",
  " facedown in each of the": " рубашкой вверх в каждом из",
  " settlements. Then ": " поселений. Затем ",
  "flip them and replace them with the figures they show": "переверните жетоны и замените их указанными на них фигурками",
  ", and enter": " и внесите",
  " those figures here (Bashar = generic leader).": " эти фигурки сюда (Башар — обычный лидер).",
  "Place the 6": "Разместите 6 жетонов",
  " tokens facedown on their marked areas:": " рубашкой вверх на отмеченных областях:",
  "Shuffle the": "Перемешайте",
  " into a facedown pool. Set up the planning decks (House": " и положите их рубашкой вверх в общий резерв. Подготовьте колоды планирования (Дом",
  " + Corrino Ally for the AI), the prescience deck and the 8 solo Tactical cards, and leave room for the Harkonnen": " + Союзник Коррино для ИИ), колоду предвидения и 8 одиночных тактических карт. Оставьте место для колоды",
  "reinforcements deck": "подкреплений",
  "Harkonnen named leaders in play from the start:": "Именные лидеры Харконненов, участвующие с начала игры:",
  "Shuffle the 6": "Перемешайте 6 карт",
  " cards, draw 1 and keep it hidden. Enter its 3 target": " , возьмите 1 и держите её в секрете. Внесите 3 целевых",
  " scores — you win at the end of a round when every prescience marker has reached its target.": " значения — вы победите в конце раунда, когда каждый маркер предвидения достигнет своей цели.",
  "The board is set.": "Игровое поле подготовлено.",
  " draws the Harkonnen's harvesting sector and target sietch, places their vehicles and adds 2 cards to their reinforcements deck.": " определяет сектор сбора пряности и целевой сиетч Харконненов, размещает их технику и добавляет 2 карты в колоду подкреплений.",
  "Then you draw": "Затем возьмите",
  " planning card and reveal": " карту планирования и откройте",
  " prescience cards": " карты предвидения",
  "Each round: vehicles → actions (you go first, then the Harkonnen roll one die, in turn) → hazards → spice → end.": "Каждый раунд: техника → действия (сначала вы, затем Харконнены бросают по одному кубику по очереди) → опасности → пряность → завершение.",
  "Next →": "Далее →",
  "← Back": "← Назад",
  "Enter all 3 target scores to continue.": "Введите все 3 целевых значения, чтобы продолжить.",
  "Flip every wormsign on the physical board": "Переверните все жетоны следов червя на физическом игровом поле",
  "No wormsigns to discard or place.": "Нет жетонов следов червя для сброса или размещения.",
  "Apply wormsigns →": "Применить следы червя →",
  "Resolve signs →": "Разрешить следы →",
  "Continue to storms →": "Перейти к бурям →",
  "Signs resolved → storms": "Следы разрешены → бури",
  "Signs resolved": "Следы разрешены",
  "No change.": "Без изменений.",
  "Legion wiped out": "Легион уничтожен",
  "clear the area.": "уберите фигурки с области.",
  "Each legion's storm is rolled once per round — continue when the table matches.": "Для каждого легиона буря разыгрывается один раз за раунд — продолжайте, когда изменения на столе внесены.",
  "No Harkonnen legions are exposed to storms.": "Ни один легион Харконненов не попал под бурю.",
  "Tactical cards (faceup):": "Тактические карты (лицом вверх):",
  "Start-of-round cards:": "Карты в начале раунда:",
  "The Harkonnen march on the target all round.": "Весь раунд Харконнены движутся к этой цели.",
  "No vehicles this round.": "В этом раунде техники нет.",
  "Flip the": "Переверните",
  " facedown token": " жетон, лежащий рубашкой вверх",
  " facedown tokens": " жетона, лежащих рубашкой вверх",
  " — enter what": " — внесите, что",
  " they show (units and/or a Bashar). The markers shuffle back into the pool. Needed when a": " на них изображено (отряды и/или Башар). Жетоны возвращаются в общий резерв. Это требуется, когда",
  "Planning card requires it, e.g. a Legion that must contain a Sardaukar.": "карта планирования требует этого, например, легион должен содержать сардаукара.",
  "Reveal tokens": "Открыть жетоны",
  "Reveal": "Открыть",
  "Cancel": "Отмена",
  "Sard": "Сард.",
  "Bash": "Баш.",
  "Whole legion": "Весь легион",
  "Part of it": "Часть легиона",
  "Pick at least 1 unit — leaders can't move alone.": "Выберите хотя бы 1 отряд — лидеры не могут перемещаться одни.",
  "— which card did you draw? —": "— какую карту вы вытянули? —",
  "No effect → Reinforcements": "Без эффекта → в колоду подкреплений",
  "Card": "Карта",
  "of": "из",
  "draw from": "возьмите из колоды",
  "this draw": "этот добор",
  "Done — card resolved": "Готово — карта разыграна",
  "Done moving": "Перемещение завершено",
  "Choose one.": "Выберите один вариант.",
  "Special resolved": "Особое действие выполнено",
  "— which card? —": "— какая карта? —",
  "Resolve this one on the table — nothing to tap on the board.": "Разыграйте эту карту на столе — на игровом поле ничего отмечать не нужно.",
  "Card resolved": "Карта разыграна",
  "Target sietch": "Целевой сиетч",
  "No legions here.": "Здесь нет легионов.",
  "Not deep desert: a Burrowing worm is a false alarm here.": "Это не глубокая пустыня: здесь подземный червь считается ложной тревогой.",
  "After rolling, edit the Harkonnen legion below to remove the casualties.": "После броска измените состав легиона Харконненов ниже, чтобы убрать потери.",
  "Make these changes on the table:": "Внесите следующие изменения на игровом столе:",
  "Desert Power — attack with this sandworm": "Власть пустыни — атаковать этим песчаным червём",
  "Skip": "Пропустить",
  "← Other legion": "← Другой легион",
  "Naib (generic)": "Наиб (обычный)",
  "Spend the die showing the leader's result (or a House die). The card is then spent until next round.": "Потратьте кубик с результатом лидера (или кубик Дома). Карта будет недоступна до следующего раунда.",
  "— false alarm.": "— ложная тревога.",
  "— tap the area → “Sandworm appears”.": "— нажмите на область → «Появляется песчаный червь».",
  "— counts only in deep desert.": "— учитывается только в глубокой пустыне.",
  "At most 4 signs become worms; discard the rest.": "Не более 4 следов превращаются в червей; остальные сбросьте.",
  "1 facedown Atreides Deployment token and 1 Naib": "1 жетон размещения Атрейдесов рубашкой вверх и 1 наиб",
  "Sietch rank tokens stay facedown — the app shows a rank as “?” until it's revealed.": "Жетоны ранга сиетча остаются рубашкой вверх — приложение показывает ранг как «?» до его раскрытия.",
  "Settings · v1.23.0": "Настройки · v1.23.0",
  "Your turn · Atreides": "Ваш ход · Атрейдесы",
  "Take 1 action —": "Выполните 1 действие —",
  "The Harkonnen roll after you.": "После вас Харконнены бросают кубик.",
  "Your dice are spent — take Desert Power or pass to the Harkonnen.": "Ваши кубики закончились — используйте Власть пустыни или передайте ход Харконненам.",
  "Actions done →": "Действия завершены →",
  "Take your action": "Выполнить действие",
  "Done on the table →": "Действие выполнено на столе →",
  "Pass →": "Пропустить →",
  "Bene Gesserit token": "Жетон Бене Гессерит",
  " — you hold ": " — у вас ",
  ". Before your first action you may": ". Перед первым действием вы можете",
  " place 1 on your dashboard, on the result with the fewest of your dice: an extra die": " разместить 1 жетон на своём планшете на результате, которого у вас меньше всего: это даст дополнительный кубик",
  " this round. ": " в этом раунде. ",
  "Place Bene Gesserit token": "Разместить жетон Бене Гессерит",
  "What did you do on the table? Desert Power takes your turn but spends no die.": "Какое действие вы выполнили на столе? «Власть пустыни» занимает ход, но не расходует кубик.",
  "Pick what your die does —": "Выберите действие для кубика —",
  "A House result counts as any of these. The Harkonnen roll once you're done.": "Результат «Дом» подходит для любого из этих действий. После вашего хода Харконнены бросают кубик.",
  "Strategy · 2 different legions": "Стратегия · 2 разных легиона",
  "Leadership · 2 legions with a Leader": "Лидерство · 2 легиона с лидером",
  "Strategy · 1 legion": "Стратегия · 1 легион",
  "Leadership · legion with a Leader": "Лидерство · легион с лидером",
  "Deployment · token + Naib on a sietch": "Размещение · жетон и наиб в сиетче",
  "Draw 2 Planning cards (same deck or 1 from each — choose before drawing)": "Возьмите 2 карты планирования (из одной колоды или по одной из каждой — выберите до добора)",
  "Matching die (or House) · a leader card": "Подходящий кубик (или «Дом») · карта лидера",
  "Any die · Planning card": "Любой кубик · карта планирования",
  "No die · 1 available": "Без кубика · доступно 1",
  "No action dice left": "Кубики действий закончились",
  "No legion can move": "Нет легиона, который может переместиться",
  "No legion with a Leader can move": "Нет легиона с лидером, который может переместиться",
  "Nothing in reach": "Нет доступных целей",
  "No legion with a Leader in reach": "Нет доступного легиона с лидером",
  "Other — just spend a die": "Другое — просто потратить кубик",
  "Strategy: move 2 legions": "Стратегия: переместить 2 легиона",
  "Leadership: move 2 legions with a Leader": "Лидерство: переместить 2 легиона с лидером",
  "Strategy: 1 legion": "Стратегия: 1 легион",
  "Play 1 more Planning card": "Сыграть ещё 1 карту планирования",
  "Play a Planning card": "Сыграть карту планирования",
  "Free — no die for this one.": "Бесплатно — кубик не расходуется.",
  "Spends 1 die of any result.": "Расходуется 1 кубик с любым результатом.",
  "Atreides card": "Карта Атрейдесов",
  "Round 3 at a glance": "Раунд 3 вкратце",
  "This round at a glance": "Текущий раунд",
  "Target": "Цель",
  "Harvesting": "Сбор пряности",
  "0 held · 1 on your dashboard": "0 в запасе · 1 на вашем планшете",
  "1 on your dashboard": "1 на вашем планшете",
  "5 of 5 left (Bene Gesserit included)": "Осталось 5 из 5 (включая Бене Гессерит)",
  "6 of 6 dice · 2 cards": "6 из 6 кубиков · 2 карты",
  "5 of 5 dice · BG placed": "5 из 5 кубиков · жетон БГ размещён",
  "6 of 6 left": "Осталось 6 из 6",
  "2 cards": "2 карты",
  "the sector of": "сектор",
  "Harkonnen reserve": "Резерв Харконненов",
  "Dice used −1": "Использовано кубиков −1",
  "Dice used +1": "Использовано кубиков +1",
  "Atreides dice used −1": "Использовано кубиков Атрейдесов −1",
  "Atreides dice used +1": "Использовано кубиков Атрейдесов +1",
  "spent this round": "потрачен в этом раунде",
  "on the board · ready": "на поле · готов",
  "in the pool · ready": "в резерве · готов",
  "available ·": "доступно ·",
  "Show the task panel": "Показать панель задач",
  "Hide the task panel": "Скрыть панель задач",
  "Fold to the turn strip": "Свернуть до панели хода",
  "Current step": "Текущий шаг",
  "The special can": "Особое действие может",
  "Then, play 1 Planning card": "Затем сыграйте 1 карту планирования",
  "Atreides action": "Действие Атрейдесов",
  "Atreides pass": "Атрейдесы пропускают ход",
  "Resolved on the table (1 die) — Harkonnen turn": "Выполнено на столе (1 кубик) — ход Харконненов",
  "Resolved on the table (no die) — Harkonnen turn": "Выполнено на столе (без кубика) — ход Харконненов",
  "Bene Gesserit token placed": "Жетон Бене Гессерит размещён",
  "An extra action die this round": "Дополнительный кубик действия в этом раунде",
};

export function translateUiText(text: string, language: UiLanguage): string {
  if (language === 'en') return text;

  // JSX often splits a sentence around <b>/<strong> tags, leaving spaces
  // at the beginning or end of individual text nodes. Translate the trimmed
  // text and preserve the original spacing.
  const leading = text.match(/^\s*/)?.[0] ?? '';
  const trailing = text.match(/\s*$/)?.[0] ?? '';
  const core = text.slice(leading.length, text.length - trailing.length || undefined);
  const exact = RU[text] ?? RU[core];
  if (exact != null) return leading + exact + trailing;

  // Dynamic turn prompts include dice counts and optional clauses.
  let match = core.match(/^Take 1 action — (\d+) of (\d+) dice left(?: \(Bene Gesserit included\))?\. The Harkonnen roll after you\.$/i);
  if (match) return leading + `Выполните 1 действие — осталось ${match[1]} из ${match[2]} кубиков. После вас бросают кубик Харконнены.` + trailing;
  match = core.match(/^Pick what your die does — (\d+) of (\d+) left\. A House result counts as any of these\. The Harkonnen roll once you're done\.$/i);
  if (match) return leading + `Выберите действие для кубика — осталось ${match[1]} из ${match[2]}. Результат «Дом» подходит для любого действия. После вашего хода бросают кубик Харконнены.` + trailing;
  match = core.match(/^(\d+) dice left$/i);
  if (match) return leading + `осталось кубиков: ${match[1]}` + trailing;
  match = core.match(/^New game · step (\d+) of (\d+)$/i);
  if (match) return leading + `Новая партия · шаг ${match[1]} из ${match[2]}` + trailing;

  return text;
}

export function getUiLanguage(): UiLanguage {
  if (activeLanguage) return activeLanguage;
  try {
    // An explicit URL choice must override a stale saved preference.
    const forced = new URLSearchParams(window.location.search).get('lang');
    if (forced === 'en' || forced === 'ru') {
      activeLanguage = forced;
      try { localStorage.setItem(UI_LANGUAGE_KEY, forced); } catch { /* Storage unavailable. */ }
      return forced;
    }
    const saved = localStorage.getItem(UI_LANGUAGE_KEY);
    if (saved === 'en' || saved === 'ru') {
      activeLanguage = saved;
      return saved;
    }
  } catch {
    // Continue with the in-memory default.
  }
  activeLanguage = 'en';
  return activeLanguage;
}

export function setUiLanguage(language: UiLanguage): void {
  try { localStorage.setItem(UI_LANGUAGE_KEY, language); } catch { /* Storage unavailable. */ }
  document.documentElement.lang = language;
  // Reload so React-controlled controls and all setup text use the selected language.
  const url = new URL(window.location.href);
  url.searchParams.set('lang', language);
  window.location.assign(url.toString());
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
