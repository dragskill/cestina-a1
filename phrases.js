/* Each topic has reusable phrases followed by a short original dialogue. */
window.CZECH_PHRASES = `
# Приветствия и вежливость
P|Dobrý den.|Добрый день.
P|Dobrý večer.|Добрый вечер.
P|Ahoj!|Привет! / Пока! (неформально)
P|Jak se máte?|Как у вас дела?
P|Děkuju. / Díky.|Спасибо. / Спасибо! (неформально)
P|Není zač.|Не за что.
P|Promiňte. / Promiň.|Извините. / Извини.
P|Mějte se hezky. / Měj se hezky.|Всего доброго. / Хорошего дня! (на «ты»)
P|Na shledanou.|До свидания.
@ Короткая встреча
A|Dobrý den! Jak se máte?|Добрый день! Как у вас дела?
B|Dobře, děkuju. A vy?|Хорошо, спасибо. А у вас?
A|Taky dobře. Mějte se hezky!|Тоже хорошо. Всего доброго!
B|Vy taky. Na shledanou!|Вам тоже. До свидания!

# Когда не понял
P|Nerozumím.|Я не понимаю.
P|Mluvím jen trochu česky.|Я немного говорю по-чешски.
P|Můžete to říct pomaleji, prosím?|Можете сказать это медленнее?
P|Můžete to zopakovat?|Можете повторить?
P|Můžete mi to napsat?|Можете мне это написать?
P|Co to znamená?|Что это значит?
P|Jak se to řekne česky?|Как это сказать по-чешски?
@ Попросить повторить
A|Promiňte, nerozumím. Můžete to zopakovat?|Извините, не понимаю. Можете повторить?
B|Jasně. Schůzka je v úterý v deset.|Конечно. Встреча во вторник в десять.
A|V úterý v deset? Rozumím, děkuju.|Во вторник в десять? Понимаю, спасибо.

# Работа и смены
P|Co mám dělat jako první?|Что мне сделать в первую очередь?
P|Můžete mi ukázat, jak se to dělá?|Можете показать, как это делается?
P|Kdy mi začíná směna?|Когда у меня начинается смена?
P|Kdy máme pauzu?|Когда у нас перерыв?
P|Je to takhle správně?|Так правильно?
P|Mám hotovo.|Я закончил(а).
P|Dnes přijdu později.|Сегодня я приду позже.
P|Můžeme si vyměnit směnu?|Можем поменяться сменами?
@ Первый день
A|Dobrý den, dnes jsem tu poprvé. Co mám dělat jako první?|Добрый день, я здесь впервые. Что мне сделать сначала?
B|Nejdřív vám ukážu, kde jsou věci.|Сначала покажу, где лежат вещи.
A|Děkuju. A kdy máme pauzu?|Спасибо. А когда у нас перерыв?
B|V jedenáct.|В одиннадцать.

# Поиск работы
P|Volám kvůli nabídce práce.|Я звоню по поводу вакансии.
P|Je ta nabídka ještě aktuální?|Эта вакансия ещё актуальна?
P|Mám zkušenosti s prací ve skladu.|У меня есть опыт работы на складе.
P|Kdy můžu nastoupit?|Когда я могу приступить к работе?
P|Mám poslat životopis?|Мне отправить резюме?
P|Můžu přijít na pohovor v pátek?|Могу прийти на собеседование в пятницу?
@ Звонок по вакансии
A|Dobrý den, volám kvůli nabídce práce. Je ještě aktuální?|Добрый день, звоню по поводу вакансии. Она ещё актуальна?
B|Ano. Můžete nám poslat životopis?|Да. Можете прислать нам резюме?
A|Ano, pošlu ho dnes. Na jaký e-mail?|Да, отправлю сегодня. На какой адрес?

# Магазин и касса
P|Kde najdu mléko?|Где найти молоко?
P|Kolik to stojí?|Сколько это стоит?
P|Je to ve slevě?|Это со скидкой?
P|Kartou, prosím. / Hotově, prosím.|Картой, пожалуйста. / Наличными, пожалуйста.
P|Potřebujete tašku?|Вам нужен пакет?
P|Účtenku, prosím.|Чек, пожалуйста.
P|To je všechno, děkuju.|Это всё, спасибо.
@ На кассе
A|Dobrý den. Potřebujete tašku?|Добрый день. Вам нужен пакет?
B|Ne, děkuju.|Нет, спасибо.
A|Kartou, nebo hotově?|Картой или наличными?
B|Kartou, prosím. A účtenku, prosím.|Картой, пожалуйста. И чек, пожалуйста.

# Одежда и возврат
P|Můžu si to vyzkoušet?|Можно примерить?
P|Máte větší velikost?|Есть размер побольше?
P|Kde jsou kabinky?|Где примерочные?
P|Je mi to malé. / Je mi to velké.|Мне это мало. / Мне это велико.
P|Můžu to vyměnit?|Можно это обменять?
P|Chtěl bych to vrátit. / Chtěla bych to vrátit.|Я хотел бы / хотела бы это вернуть.
P|Mám účtenku.|У меня есть чек.
@ Найти размер
A|Promiňte, máte tyhle boty ve velikosti čtyřicet?|Извините, у вас есть эти ботинки сорокового размера?
B|Ano. Chcete si je vyzkoušet?|Да. Хотите примерить?
A|Ano, prosím.|Да, пожалуйста.

# Кафе и ресторан
P|Dám si kávu, prosím.|Мне кофе, пожалуйста.
P|Máte něco bez masa?|У вас есть что-нибудь без мяса?
P|Co doporučujete?|Что вы рекомендуете?
P|Tady, nebo s sebou?|Здесь или с собой?
P|S sebou, prosím.|С собой, пожалуйста.
P|Můžeme platit zvlášť?|Можно заплатить по отдельности?
P|Zaplatím, prosím.|Счёт, пожалуйста.
@ Заказать кофе
A|Dobrý den, co si dáte?|Добрый день, что будете?
B|Dám si kávu a něco sladkého, prosím.|Мне кофе и что-нибудь сладкое, пожалуйста.
A|Tady, nebo s sebou?|Здесь или с собой?
B|Tady, děkuju.|Здесь, спасибо.

# Банк и банкомат
P|Chci si založit účet.|Я хочу открыть счёт.
P|Jaké doklady potřebuju?|Какие документы мне нужны?
P|Potřebuju se objednat?|Мне нужно записаться?
P|Kde je nejbližší bankomat?|Где ближайший банкомат?
P|Je za to nějaký poplatek?|За это есть комиссия?
P|Potřebuju zablokovat kartu.|Мне нужно заблокировать карту.
P|Potřebuju změnit telefonní číslo.|Мне нужно сменить номер телефона.
@ Открыть счёт
A|Dobrý den, chci si založit účet. Potřebuju se objednat?|Добрый день, хочу открыть счёт. Мне нужно записаться?
B|Můžeme vám nabídnout termín zítra.|Можем предложить вам время на завтра.
A|Dobře. Jaké doklady si mám přinést?|Хорошо. Какие документы мне взять с собой?

# Дорога и город
P|Promiňte, kde je nádraží?|Извините, где вокзал?
P|Jak se dostanu do centra?|Как добраться до центра?
P|Je to odsud daleko?|Это далеко отсюда?
P|Jděte rovně a pak doleva.|Идите прямо, а потом налево.
P|Je to na pravé straně.|Это с правой стороны.
P|Můžete mi to ukázat na mapě?|Можете показать это на карте?
@ Найти остановку
A|Promiňte, kde je nejbližší zastávka?|Извините, где ближайшая остановка?
B|Jděte rovně. Zastávka je za rohem.|Идите прямо. Остановка за углом.
A|Moc děkuju!|Большое спасибо!

# Транспорт и вокзал
P|Kde si koupím jízdenku?|Где купить билет?
P|Jede tahle tramvaj do centra?|Этот трамвай идёт в центр?
P|Kde mám vystoupit?|Где мне выйти?
P|Musím přestoupit?|Мне нужно пересесть?
P|Z kterého nástupiště jede vlak?|С какой платформы отправляется поезд?
P|Má vlak zpoždění?|Поезд опаздывает?
P|Jednu jízdenku do Brna, prosím.|Один билет до Брно, пожалуйста.
@ Спросить о пересадке
A|Promiňte, jede tahle tramvaj na nádraží?|Извините, этот трамвай едет до вокзала?
B|Ne. Na další zastávce přestupte na dvojku.|Нет. На следующей остановке пересядьте на второй маршрут.
A|Dobře, děkuju.|Хорошо, спасибо.

# Жильё и соседи
P|Je ten byt ještě volný?|Квартира ещё свободна?
P|Kolik je nájem?|Сколько стоит аренда?
P|Jsou energie v ceně?|Коммунальные расходы входят в цену?
P|Kdy se můžu přijít podívat?|Когда можно прийти посмотреть?
P|Nefunguje topení.|Отопление не работает.
P|Můžete poslat někoho na opravu?|Можете прислать кого-нибудь починить?
P|Můžete prosím ztišit hudbu?|Можете сделать музыку потише?
@ Договориться о просмотре
A|Dobrý den, je ten byt ještě volný?|Добрый день, квартира ещё свободна?
B|Ano. Můžete přijít zítra v pět?|Да. Можете прийти завтра в пять?
A|Ano. Pošlete mi prosím adresu?|Да. Пришлите мне, пожалуйста, адрес.

# Почта и посылки
P|Chci poslat balík.|Я хочу отправить посылку.
P|Jdu si vyzvednout zásilku.|Я пришёл / пришла забрать отправление.
P|Mám kód k vyzvednutí.|У меня есть код для получения.
P|Potřebuju občanský průkaz?|Мне нужно удостоверение личности?
P|Kolik stojí poštovné?|Сколько стоит пересылка?
P|Kde mám napsat adresu?|Где написать адрес?
@ Получить посылку
A|Dobrý den, jdu si vyzvednout zásilku.|Добрый день, я за посылкой.
B|Máte kód k vyzvednutí?|У вас есть код для получения?
A|Ano, mám ho tady v telefonu.|Да, вот он у меня в телефоне.

# Поликлиника
P|Potřebuju se objednat k lékaři.|Мне нужно записаться к врачу.
P|Máte volný termín?|У вас есть свободное время для записи?
P|Bolí mě v krku.|У меня болит горло.
P|Mám teplotu a kašel.|У меня температура и кашель.
P|Od kdy máte potíže?|С какого времени у вас симптомы?
P|Od včerejška.|Со вчерашнего дня.
P|Tady je moje kartička pojišťovny.|Вот моя карточка медицинской страховки.
@ Записаться на приём
A|Dobrý den, potřebuju se objednat k lékaři.|Добрый день, мне нужно записаться к врачу.
B|Můžete přijít zítra ráno v osm?|Можете прийти завтра в восемь утра?
A|Ano. Mám si přinést kartičku pojišťovny?|Да. Мне взять карточку медицинской страховки?
B|Ano, prosím.|Да, пожалуйста.

# Аптека
P|Mám recept.|У меня есть рецепт.
P|Máte něco na kašel?|У вас есть что-нибудь от кашля?
P|Je to na předpis?|Это по рецепту?
P|Jak se to užívá?|Как это принимать?
P|Můžete mi to prosím napsat?|Можете мне это написать?
P|Máte příbalový leták?|У вас есть инструкция к препарату?
@ Уточнить инструкцию
A|Dobrý den, mám recept.|Добрый день, у меня есть рецепт.
B|Dobře. Ukážete mi ho, prosím?|Хорошо. Покажете его, пожалуйста?
A|Tady je. Můžete mi napsat, jak se to užívá?|Вот он. Можете написать, как это принимать?

# Документы и учреждения
P|Kde si můžu vyzvednout formulář?|Где взять бланк?
P|Jak mám vyplnit tenhle formulář?|Как заполнить этот бланк?
P|Kde se mám podepsat?|Где мне подписаться?
P|Mám s sebou pas.|У меня с собой паспорт.
P|Stačí kopie, nebo potřebujete originál?|Достаточно копии или нужен оригинал?
P|Chybí ještě nějaký doklad?|Не хватает ещё какого-нибудь документа?
P|Kdy si to můžu vyzvednout?|Когда я могу это забрать?
@ Подать документы
A|Dobrý den, mám vyplněný formulář. Kde se mám podepsat?|Добрый день, я заполнил(а) бланк. Где мне подписаться?
B|Tady dole, prosím.|Вот здесь, внизу.
A|Děkuju. Potřebujete ještě nějaký doklad?|Спасибо. Вам нужен ещё какой-нибудь документ?

# Телефон, связь и запись
P|Slyšíte mě?|Вы меня слышите?
P|Špatně vás slyším.|Я вас плохо слышу.
P|Můžu zavolat později?|Могу перезвонить позже?
P|Chtěl bych se objednat. / Chtěla bych se objednat.|Я хотел бы / хотела бы записаться.
P|Ten termín mi nevyhovuje.|Мне не подходит это время.
P|Máte volno příští týden?|У вас есть свободное время на следующей неделе?
P|Můžeme to přesunout na pátek?|Можно перенести это на пятницу?
@ Перенести запись
A|Dobrý den, mám u vás termín ve středu. Můžeme ho přesunout?|Добрый день, я записан(а) на среду. Можно перенести запись?
B|Ano, máme volno v pátek v deset.|Да, в пятницу в десять есть свободное время.
A|To mi vyhovuje, děkuju.|Мне подходит, спасибо.

# Учёба и курсы
P|Co máme za domácí úkol?|Что задали на дом?
P|Na které jsme straně?|На какой мы странице?
P|Můžete to vysvětlit ještě jednou?|Можете объяснить ещё раз?
P|Nevím, jak se to píše.|Я не знаю, как это пишется.
P|Můžu se na něco zeptat?|Можно кое-что спросить?
P|Příště nemůžu přijít.|В следующий раз я не смогу прийти.
@ Уточнить домашнее задание
A|Promiňte, co máme za domácí úkol?|Извините, что задали на дом?
B|Cvičení tři na straně dvacet.|Упражнение три на странице двадцать.
A|Cvičení tři, strana dvacet. Děkuju.|Упражнение три, страница двадцать. Спасибо.

# Друзья, встречи и переписка
P|Jak se máš?|Как дела? (на «ты»)
P|Máš zítra čas?|У тебя завтра есть время?
P|Nechceš zajít na kávu?|Не хочешь сходить на кофе?
P|Sejdeme se v šest?|Встретимся в шесть?
P|Už jsem na cestě.|Я уже в пути.
P|Budu mít zpoždění.|Я опоздаю.
P|Ozvu se ti později.|Свяжусь с тобой позже.
P|Tak zatím!|Ну, пока!
@ Встреча с другом
A|Ahoj, máš dnes odpoledne čas? Nechceš zajít na kávu?|Привет, у тебя есть время сегодня днём? Не хочешь сходить на кофе?
B|Jo, rád. Sejdeme se v pět?|Да, с удовольствием. Встретимся в пять?
A|Super, tak v pět!|Отлично, тогда в пять!

# Услуги и ремонт
P|Chtěl bych se nechat ostříhat. / Chtěla bych se nechat ostříhat.|Я хотел бы / хотела бы подстричься.
P|Potřebuju opravit telefon.|Мне нужно починить телефон.
P|Nefunguje nabíjení.|Зарядка не работает.
P|Kolik to bude stát?|Сколько это будет стоить?
P|Jak dlouho to potrvá?|Сколько времени это займёт?
P|Kdy si to mám vyzvednout?|Когда мне это забрать?
@ Отдать телефон в ремонт
A|Dobrý den, potřebuju opravit telefon. Nenabíjí se.|Добрый день, мне нужно починить телефон. Он не заряжается.
B|Můžeme se na něj podívat dnes odpoledne.|Можем посмотреть его сегодня днём.
A|Dobře. Zavoláte mi, až bude hotový?|Хорошо. Позвоните мне, когда будет готов?

# Проблема и помощь
P|Potřebuju pomoc.|Мне нужна помощь.
P|Můžete mi pomoct?|Можете мне помочь?
P|Nemůžu najít peněženku.|Не могу найти кошелёк.
P|Ztratil jsem telefon. / Ztratila jsem telefon.|Я потерял / потеряла телефон.
P|Zavolejte prosím policii.|Вызовите полицию, пожалуйста.
P|Zavolejte prosím sanitku.|Вызовите скорую, пожалуйста.
P|Kde jsme? Potřebuju říct adresu.|Где мы? Мне нужно назвать адрес.
@ Попросить помочь найти вещи
A|Promiňte, nemůžu najít peněženku. Můžete mi pomoct?|Извините, не могу найти кошелёк. Можете помочь?
B|Kde jste ji měl naposledy?|Где она у вас была в последний раз?
A|Asi u pokladny.|Наверное, у кассы.
`.trim().split(/\n\n(?=# )/).map(block => {
  const [heading, ...lines] = block.trim().split('\n');
  const pack = { name: heading.slice(2), phrases: [], dialogue: [], title: '' };
  for (const line of lines) {
    if (line.startsWith('@ ')) {
      pack.title = line.slice(2);
    } else {
      const [role, czech, russian] = line.split('|');
      if (role === 'P') pack.phrases.push({ czech, russian });
      else pack.dialogue.push({ role, czech, russian });
    }
  }
  return pack;
});
