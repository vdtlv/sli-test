// Each entry provides a title, guidance, a live example and optional variants.
function library(paths,icon){
 Object.assign(paths,{
  brand:'M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',
  columns:'M3 4h18v16H3zM9 4v16M15 4v16',
  radius:'M4 20V10a6 6 0 0 1 6-6h10M4 4h.1M20 20h.1',
  depth:'M7 7h14v14H7zM4 16H3V3h13v1',
  icons:'M3 3h7v7H3zM21 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 14l4 7H3zM15 17h6m-3-3v6',
  select:'M3 5h18v14H3zM7 12h4m3-1 2 2 2-2',
  date:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m4 0h2M7 17h2',
  radio:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  switches:'M8 6h8a6 6 0 1 1 0 12H8A6 6 0 1 1 8 6M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  group:'M3 4h18v6H3zM3 14h8v6H3zM15 14h6v6h-6z',
  section:'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4',
  steps:'M5 4h1m-1 8h1m-1 8h1M11 4h9m-9 8h9m-9 8h9',
  validation:'M12 3 2 21h20zM12 10v4m0 3v.2',
  actions:'M3 4h18v16H3zM3 13h18m-6 3h3',
  modal:'M2 5h20v14H2zM6 9h5m5 5h2',
  close:'M5 5l14 14M5 19 19 5', trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  edit:'M4 16 17 3l4 4-13 13-5 1zM14 6l4 4',down:'M6 9l6 6 6-6'
 })
 paths.tooltip=paths.info
 const field=(title,control,hint='')=>`<label class="field">${title}${control}${hint?'<small>'+hint+'</small>':''}</label>`
 const titleField=field('Название продукта *','<input required placeholder="Введите название">')
 const productType=field('Тип продукта',selectWrap('<select><option>ДСЖ</option><option>НСЖ</option><option>ИСЖ</option></select>'))
 const dateField=field('Дата начала действия','<input type="date" value="2026-12-01">')
 const tip=`<button class="hint" aria-label="О коде продукта" aria-expanded="false">${icon('info')}</button><span class="popover" role="tooltip">Уникальный код помогает отличить продукты с похожими названиями.</span>`
 const code=field('Код продукта','<input value="ДСЖ-016" readonly>','Код доступен только для чтения')
 const validation=`<form class="validate" novalidate>${field('Ставка, % *','<input type="number" value="105" min="0" max="100" step="any" required aria-invalid="true" aria-describedby="feedback">')}<small id="feedback" role="status">Укажите ставку от 0 до 100 %</small><button class="primary">Проверить</button></form>`
 const options=['Основные сведения','Условия','Проверка']
 const typography=[['H1',28,36],['H2',24,32],['H3',20,28],['H4',18,24],['Body L',16,20],['Body M',14,20],['Body S',12,16],['Label M',14,20],['Label S',12,16],['Button L',16,20],['Button M',14,20]]
 const swatches={
  'Текст':{'Основной':'13181B','Вторичный':'596976','Подсказка':'657480','Неактивный':'95A4B0'},
  'Поверхности':{'Фон':'F7F9FB','Карточка':'FFFFFF','Основная':'F2F5F8','Вторичная':'E8EEF2'},
  'Акцент':{'Бренд':'109C84','Наведение':'12AF95','Нажатие':'0F8A76','Кнопка':'087966'},
  'Состояния':{'Успех':'109C84','Информация':'166DC4','Внимание':'FA5F05','Ошибка':'FF293E'},
  'Границы':{'Обычная':'95A4B0','Наведение':'596976','Фокус':'087966','Ошибка':'B82438'}
 }
 const chip=(c,title='')=>`<button class="swatch" style="--sw:#${c}" data-color="#${c}" title="Скопировать #${c}" aria-label="${title} #${c}">${title?'<span>'+title+'</span><small>#'+c+'</small>':''}</button>`
 const logo=(file,w,h)=>`<a class="asset" href="${file}.svg" download><img src="${file}.svg" alt="СберСтрахование жизни" width="${w}"><small>SVG · ${w} × ${h} px</small></a>`
 const disabled='<label><input type="checkbox" disabled>Недоступно</label>'
 const primary='<button class="primary" data-msg="Продукт создан">'+icon('plus')+'Создать</button>'
 const save='<button class="secondary" data-load>Сохранить</button>'
 const cancel='<button class="link" data-msg="Создание отменено">Отмена</button>'
 const sets={
  buttons:['Кнопки','Основное действие выделено цветом. Нажмите «Сохранить», чтобы увидеть состояние загрузки.',primary+save+cancel,
   '<div class="stack">'+[32,40,48].map(n=>`<div class="demo-line" style="--height:${n}px"><small>${n} px</small>${primary}${save}</div>`).join('')+
   `<div class="demo-line"><button class="danger" data-confirm>Удалить</button><button class="secondary" aria-label="Редактировать" data-msg="Демо редактирования">${icon('edit')}</button><button class="primary" disabled>Создать</button></div></div>`],
  fields:['Поля ввода','Высота поля 40 px. Название остаётся над значением, подсказка объясняет формат ввода.',titleField,
   field('Срок, месяцев','<input type="number" min="1" value="12">')+field('Ставка, %','<input type="number" min="0" max="100" placeholder="От 0 до 100">')+field('Страховая сумма, ₽','<input type="number" min="0" step="0.01" value="100000">')+field('Описание','<textarea placeholder="Условия страхования"></textarea>')+code+field('Версия','<input disabled value="1.0">')+field('Код программы','<input aria-invalid="true" pattern="[A-Z]{3}" maxlength="3" value="A1">','Укажите три заглавные латинские буквы')+field('Тариф','<input disabled placeholder="Загружаем тарифы…">')],
  select:['Выпадающие списки','Для короткого списка используйте выбор из вариантов. В длинном справочнике добавьте поиск.',productType,
   field('Валюта','<input list="currencies" placeholder="Начните вводить название"><datalist id="currencies"><option>Российский рубль</option><option>Китайский юань</option><option>Казахстанский тенге</option></datalist>')+field('Программа',selectWrap('<select disabled><option>Сначала выберите продукт</option></select>'))],
  date:['Выбор даты','Календарь использует системный формат даты. Условие выбора указывайте под полем.',dateField,field('Дата окончания','<input type="date" min="2026-12-01">','Не раньше 1 декабря 2026 года')],
  choice:['Чекбоксы','Разрешают несколько независимых условий. Необязательные услуги по умолчанию выключены.','<label><input type="checkbox" checked>Групповой полис</label><label><input type="checkbox">Рассрочка</label>',disabled+'<label><input type="checkbox" disabled checked>Выбрано</label>'],
  radio:['Радиокнопки','Используйте для взаимоисключающих вариантов. Для сложного выбора добавляйте описание на карточку.', '<fieldset><legend>Период оплаты</legend><label><input type="radio" name="period" checked>Единовременно</label><label><input type="radio" name="period">Ежемесячно</label></fieldset>',
   ['Индивидуальный','Групповой'].map((name,i)=>`<label class="pick"><input type="radio" name="policy" ${i?'':'checked'}><span>${name}<small>${i?'Несколько застрахованных':'Один застрахованный'}</small></span></label>`).join('')+'<label><input type="radio" disabled>Недоступно</label>'],
  switches:['Переключатели','Включайте настройку одним действием. Зависимые поля появляются рядом.', '<label><input type="checkbox" role="switch" checked>Автопродление</label>',
   '<label><input type="checkbox" role="switch" disabled>Недоступно</label>'],
  tooltip:['Подсказки','Поясните редкое понятие. Обязательные требования оставляйте видимыми.','<div class="hint-wrap">Код продукта '+tip+'</div>'],
  group:['Группа полей','В одну строку объединяйте связанные короткие значения. На узком экране поля идут друг за другом.',productType+dateField],
  section:['Секция формы','Раскрывайте дополнительные поля, когда они нужны для выбранного условия.',
   '<div class="stack"><b>Условия оформления</b><label><input type="checkbox" role="switch" data-reveal>Индивидуальный тариф</label><div hidden>'+field('Ставка, %','<input type="number" min="0" max="100" value="5">')+'</div></div>'],
  steps:['Навигация по разделам','Переход между разделами сохраняет введённые значения.',
   '<div class="stack"><div class="stepbar">'+options.map((s,i)=>`<button aria-pressed="${i===0}">${i+1}. ${s}</button>`).join('')+'</div><div>'+titleField+'</div><div hidden>'+productType+'</div><output hidden></output></div>'],
  validation:['Валидация','Укажите причину ошибки рядом с полем. Для примера исправьте ставку и нажмите «Проверить».',validation],
  actions:['Панель действий','Отделяйте переход вперёд от выхода из формы.', '<button class="link" data-confirm>Выйти</button>'+save+'<button class="primary" data-msg="Переход к следующему разделу">Далее '+icon('right')+'</button>'],
  modal:['Модальное окно','Запросите подтверждение перед потерей данных. Сначала объясните последствия.', '<button class="secondary" data-confirm>Выйти без сохранения</button>'],
  brand:['Бренд','Оригинальные SVG СберСтрахования жизни. Нажмите на нужную версию, чтобы скачать её. Сохраняйте пропорции логотипа.',logo('logo',277,38),logo('logo-compact',187,56)],
  colors:['Палитра','Цвета светлой темы. Нажмите на образец для копирования HEX. Для белого текста на кнопках используем более тёмный акцент.',
   ['109C84','087966','13181B','F2F5F8','166DC4','FF293E'].map(c=>chip(c)).join(''),
   Object.entries(swatches).map(([name,list])=>'<div class="palette"><b>'+name+'</b>'+Object.entries(list).map(([label,c])=>chip(c,label)).join('')+'</div>').join('')],
  type:['Типографика','SB Sans Display Regular и SemiBold. При отсутствии шрифта используется Arial. Размер и интерлиньяж указаны в пикселях.', '<strong>Аа Бб Вв</strong> Фабрика продуктов',
   typography.map(([name,n,h])=>`<div class="spec"><small>${name} · ${n}/${h}</small><span style="font-size:${n}px;line-height:${h}px;font-weight:${name.startsWith('Body')?400:600}">Страхование жизни</span></div>`).join('')],
  columns:['Сетка','12 колонок на ширине 1440 px. Внешние поля 32 px, межколонник 24 px. Схема масштабируется.', '<div class="columns">'+Array.from({length:12},(_,i)=>'<i>'+(i+1)+'</i>').join('')+'</div>'],
  sizes:['Отступы','Базовый шаг 4 px. Подпись отстоит от поля на 8 px, секции разделяет 32 px.',[4,8,12,16,20,24,32,40,48,64].map(n=>`<div class="size"><b style="width:${n}px"></b>${n}</div>`).join('')],
  radius:['Скругления','Радиус кнопки составляет четверть высоты. Для статусов используйте полное скругление.',[4,8,10,12,16,24,999].map(n=>`<div class="tile" style="border-radius:${n}px">${n}</div>`).join('')],
  depth:['Тени','Тени отделяют всплывающие элементы от основного содержимого.', ['Список','Подсказка','Диалог'].map((n,i)=>`<div class="shadow" style="box-shadow:var(--shadow${i})">${n}</div>`).join('')],
  icons:['Иконки','Размеры 16, 20 и 24 px. Толщина линии 1,8 единицы на сетке 24 × 24.', ['search','date','edit','trash','plus','check','info','close'].map(icon).join(''),
   [16,20,24].map(n=>`<div class="demo-line" style="--icon:${n}px"><small>${n} px</small>${['search','date','edit','check','close'].map(icon).join('')}</div>`).join('')]
 }
 return sets
}
