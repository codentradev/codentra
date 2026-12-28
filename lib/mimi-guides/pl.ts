import type { GuideContent, Shot, Step } from './types';

const PLUS: Shot = {
  src: 's01',
  alt: 'Aplikacja Skróty, lista „Wszystkie skróty” z przyciskiem plus na dole',
  rings: [[165, 771, 71, 71]],
};

const openShortcuts = (where: string): Step => ({
  title: 'Otwórz aplikację Skróty i stuknij „+”',
  body: [
    `Skróty to aplikacja Apple, którą masz już na iPhonie. Otworzysz ją też prosto z Mimi: w ustawieniach wejdź w ${where} i stuknij „Otwórz aplikację Skróty”.`,
  ],
  shots: [PLUS],
});

/** Wyzwalacz „Powiadomienie” z filtrem — ten sam w trzech skrótach. */
const triggerSteps = (filter: string, last: Shot[], first?: Partial<Record<'block', Shot>>): Step[] => [
  {
    title: 'Znajdź wyzwalacz „Powiadomienie”',
    body: [
      'Stuknij pole „Szukaj” i wybierz kategorię „Automatyzacja”.',
      'Przewiń listę do części „Aplikacje” i stuknij „Powiadomienie”.',
    ],
    shots: [
      {
        src: 'trig-1',
        alt: 'Wyszukiwarka czynności z kategoriami, pierwsza to „Automatyzacja”',
        rings: [[17, 136, 164, 44]],
      },
      {
        src: 'trig-lista',
        alt: 'Lista wyzwalaczy przewinięta do części „Aplikacje”, na dole „Powiadomienie”',
        rings: [[19, 562, 364, 64]],
      },
    ],
  },
  {
    title: 'Wskaż aplikację Mimi',
    body: [
      'Na górze skrótu pojawi się blok „Gdy otrzymam powiadomienie z aplikacji”. Stuknij w nim „Aplikacja”.',
      'W wyszukiwarce na dole wpisz „Mimi” i wybierz ją z listy.',
    ],
    tip: 'Nie widzisz bloku? Przewiń skrót do samej góry — wyzwalacz zawsze ląduje na początku.',
    shots: [
      first?.block ?? {
        src: 'trig-blok',
        alt: 'Blok „Gdy otrzymam powiadomienie z aplikacji” z pustym polem „Aplikacja”',
        rings: [[33, 267, 95, 32]],
      },
      {
        src: 'trig-mimi',
        alt: 'Lista aplikacji po wpisaniu „Mimi” w wyszukiwarce',
        rings: [[8, 133, 386, 42]],
      },
    ],
  },
  {
    title: `Dodaj filtr „${filter}”`,
    body: [
      'Stuknij „Dodaj filtr”. Pojawi się wiersz „Tytuł zawiera” z drugim, bladym polem „Tytuł”.',
      `Stuknij to blade pole, wpisz „${filter}” i zatwierdź klawiszem ✓.`,
    ],
    tip: 'Filtr jest konieczny. Bez niego skrót ruszałby po każdym powiadomieniu Mimi, także po budziku. Na końcu tekstu nie może być spacji, a klawiatura lubi ją dopisać po wybraniu podpowiedzi.',
    shots: last,
  },
];

const FILTER_ADD: Shot = {
  src: 'trig-app-ok',
  alt: 'Blok wyzwalacza z wybraną aplikacją Mimi i przyciskiem „Dodaj filtr”',
  rings: [[27, 260, 114, 32]],
};
const FILTER_FIELD: Shot = {
  src: 'trig-filtr',
  alt: 'Wiersz „Tytuł zawiera” z pustym polem',
  rings: [[173, 302, 60, 32]],
};

const LEAVE = 'Skrót zapisuje się sam. Wyjdź strzałką w lewym górnym rogu.';
const ALLOW = 'iOS raz zapyta na telefonie o zgodę. Wybierz „Zawsze pozwalaj” — inaczej pytanie wróci w trakcie jazdy.';

const content: GuideContent = {
  ui: {
    back: 'Mimi',
    backToList: 'Wszystkie skróty',
    requirementsTitle: 'Czego potrzebujesz',
    copyTitle: 'Teksty do wpisania',
    copyNote:
      'Skopiuj je zamiast przepisywać. Muszą się zgadzać co do litery, a podpowiedzi klawiatury dopisują na końcu niewidoczną spację, z którą skrót nie ruszy.',
    copyButton: 'Kopiuj',
    copied: 'Skopiowano',
    problemsTitle: 'Gdy coś nie działa',
    otherTitle: 'Pozostałe skróty',
    helpTitle: 'Coś się nie zgadza?',
    helpBody: 'Napisz, na którym kroku, i dołącz zrzut ekranu ze Skrótów. Odpowiadamy w ciągu jednego dnia roboczego.',
    helpButton: 'Napisz do nas',
    zoom: 'Powiększ zrzut',
    tipLabel: 'Uwaga',
    screensNote: 'Zrzuty pochodzą z iOS 27.2. Stuknij zrzut, żeby go powiększyć.',
    olderLink: 'Mam starszy system niż iOS 27',
  },
  hub: {
    metaTitle: 'Skróty Mimi — instrukcje krok po kroku ze zrzutami ekranu',
    metaDescription:
      'Jak ustawić w aplikacji Skróty wysyłanie SMS-ów, czytanie wiadomości i dzwonienie z Mimi. Instrukcje krok po kroku, ze zrzutem każdego ekranu.',
    eyebrow: 'Instrukcje',
    title: 'Skróty Mimi krok po kroku',
    lead: 'iOS nie pozwala aplikacjom samodzielnie wysyłać i czytać SMS-ów ani dzwonić bez pytania. Może to za to zrobić skrót, który tworzysz raz w aplikacji Skróty. Instrukcje pokazują każdy ekran po drodze i miejsce, w które trzeba stuknąć.',
    before: {
      title: 'Zanim zaczniesz',
      items: [
        {
          title: 'Sprawdź wersję iOS',
          body: 'Ustawienia iPhone’a → „Ogólne” → „To urządzenie”. Główne kroki są dla iOS 27. Na dole każdej instrukcji znajdziesz, co zmienia się na starszym systemie.',
        },
        {
          title: 'Zaktualizuj Mimi',
          body: 'Potrzebna jest wersja 1.4 lub nowsza. Jeśli w Skrótach nie widać czynności Mimi, otwórz ją raz i wróć.',
        },
        {
          title: 'Pilnuj nazw',
          body: 'Nazwy skrótów i filtrów muszą się zgadzać co do litery. Zależą od języka ustawionego w Mimi — te na tej stronie są dla polskiego.',
        },
        {
          title: 'Rób to na postoju',
          body: 'Pierwsze uruchomienie skrótu wymaga zgody na ekranie telefonu.',
        },
      ],
    },
    listTitle: 'Wybierz skrót',
  },
  guides: {
    'wysylanie-sms': {
      metaTitle: 'Wysyłanie SMS-ów z Mimi bez stukania — skrót „Mimi SMS”',
      metaDescription:
        'Skrót „Mimi SMS” krok po kroku, ze zrzutami ekranu: czynności, wyzwalacz „Powiadomienie”, filtr i ustawienia w Mimi.',
      cardTitle: 'Wysyłanie SMS-ów bez stukania',
      cardDescription: 'Mówisz, do kogo i co napisać, potwierdzasz „tak”, a SMS wychodzi sam. Skrót „Mimi SMS”.',
      title: 'Wysyłanie SMS-ów bez stukania',
      lead: 'iOS nie pozwala aplikacjom samodzielnie wysyłać SMS-ów, więc Mimi robi to skrótem „Mimi SMS”. Tworzysz go raz. Potem mówisz, co i do kogo napisać, a po Twoim „tak” wiadomość wychodzi sama: w samochodzie także przy zablokowanym telefonie, a od wersji 1.6 również z telefonu, bez formularza.',
      requirements: [
        'iPhone z iOS 27',
        'Mimi 1.4 lub nowsza',
        'Zgoda na powiadomienia Mimi',
      ],
      copy: [
        { label: 'Nazwa skrótu', value: 'Mimi SMS' },
        { label: 'Filtr powiadomienia', value: 'SMS wysyłka' },
      ],
      groups: [
        {
          title: 'Utwórz skrót',
          steps: [
            openShortcuts('pozycję skrótu „Mimi SMS”'),
            {
              title: 'Nazwij skrót „Mimi SMS”',
              body: ['Stuknij nazwę „Nowy skrót” na górze i wybierz „Zmień nazwę”. Wpisz „Mimi SMS” i zatwierdź klawiszem ✓.'],
              shots: [
                {
                  src: 'sms-menu',
                  alt: 'Menu pod nazwą skrótu, pierwsza pozycja to „Zmień nazwę”',
                  rings: [[95, 88, 160, 34]],
                },
                { src: 'sms-name', alt: 'Pole nazwy z wpisanym „Mimi SMS”', rings: [[13, 65, 376, 38]] },
              ],
            },
            {
              title: 'Dodaj dwie czynności Mimi',
              body: [
                'Stuknij „Szukaj” i wpisz „Mimi”. Z listy wybierz „Odbiorca SMS-a z Mimi”.',
                'Wyszukaj „Mimi” jeszcze raz i wybierz „Treść SMS-a z Mimi”.',
              ],
              tip: 'Nie ma czynności Mimi na liście? Zaktualizuj Mimi, otwórz ją raz i wróć do Skrótów. „Numer z Mimi” ze zrzutu nie jest tu potrzebny, ma go Mimi od wersji 1.5.',
              shots: [
                {
                  src: 'sms-lista',
                  alt: 'Czynności Mimi w wyszukiwarce, wśród nich „Odbiorca SMS-a z Mimi” i „Treść SMS-a z Mimi”',
                  rings: [
                    [18, 580, 366, 56],
                    [18, 646, 366, 56],
                  ],
                },
                { src: 'sms-tresc', alt: 'Skrót z czynnościami „Odbiorca SMS-a z Mimi” i „Treść SMS-a z Mimi”' },
              ],
            },
            {
              title: 'Dodaj czynność „Wyślij wiadomość”',
              body: [
                'Wyszukaj „Wyślij wiadomość” i stuknij pierwszy wynik.',
                'Treść wstawi się sama: „Wyślij Treść SMS-a z Mimi do Odbiorcy”. Gdyby pole wiadomości było puste, przytrzymaj je i wybierz „Treść SMS-a z Mimi”.',
              ],
              shots: [
                {
                  src: 'sms-wyslij',
                  alt: 'Wynik wyszukiwania „Wyślij wiadomość”',
                  rings: [[18, 192, 366, 56]],
                },
              ],
            },
            {
              title: 'Wstaw odbiorcę',
              body: ['Przytrzymaj palec na polu „Odbiorcy”, aż pojawi się menu. Wybierz „Odbiorca SMS-a z Mimi”.'],
              tip: 'Krótkie stuknięcie otwiera wyszukiwarkę kontaktów z polem „Do:”. Nic tam nie wpisuj — zamknij ją i przytrzymaj pole dłużej.',
              shots: [
                {
                  src: 'sms-dodane',
                  alt: 'Czynność „Wyślij” z wstawioną treścią i pustym polem „Odbiorcy”',
                  rings: [[29, 347, 106, 36]],
                },
                {
                  src: 'sms-odbiorcy-menu',
                  alt: 'Menu po przytrzymaniu pola, na dole „Odbiorca SMS-a z Mimi”',
                  rings: [[26, 435, 212, 52]],
                },
              ],
            },
            {
              title: 'Sprawdź, czy arkusz redagowania jest wyłączony',
              body: [
                'Stuknij strzałkę na końcu czynności „Wyślij”. Przełącznik „Pokaż arkusz redagowania” ma być wyłączony — inaczej SMS będzie czekał na stuknięcie w telefon.',
              ],
              shots: [
                {
                  src: 'sms-odbiorca-gotowy',
                  alt: 'Gotowa czynność „Wyślij” ze strzałką do rozwinięcia',
                  rings: [[281, 356, 39, 39]],
                },
                {
                  src: 'sms-arkusz-wl',
                  alt: 'Rozwinięta czynność z wyłączonym przełącznikiem „Pokaż arkusz redagowania”',
                  rings: [[20, 404, 362, 46]],
                },
              ],
            },
          ],
        },
        {
          title: 'Dodaj wyzwalacz',
          intro:
            'Po Twoim „tak” Mimi wysyła sobie ciche powiadomienie. Wyzwalacz czeka na nie i uruchamia skrót w tle, także przy zablokowanym telefonie.',
          steps: [
            ...triggerSteps('SMS wysyłka', [
              FILTER_ADD,
              FILTER_FIELD,
              {
                src: 'sms-filtr-tekst',
                alt: 'Filtr „Tytuł zawiera SMS wysyłka”',
                rings: [[170, 260, 136, 34]],
              },
            ]),
            {
              title: 'Porównaj całość',
              body: ['Tak wygląda gotowy skrót: wyzwalacz, dwie czynności Mimi i „Wyślij”.', LEAVE],
              shots: [{ src: 'sms-gotowy', alt: 'Gotowy skrót „Mimi SMS” z wyzwalaczem i trzema czynnościami' }],
            },
          ],
        },
        {
          title: 'Włącz w Mimi i sprawdź',
          steps: [
            {
              title: 'Włącz przełącznik w Mimi',
              body: [
                'W Mimi stuknij koło zębate i w części „SMS bez stukania” wejdź w pozycję skrótu „Mimi SMS”. W Mimi starszej niż 1.6 ta część nazywa się „SMS w aucie”. Na dole włącz „Skrót „Mimi SMS” jest gotowy”.',
                'Jeśli widzisz tam „Zezwól Mimi na powiadomienia”, stuknij i zezwól. Bez tego wyzwalacz nie dostanie znaku.',
              ],
              shots: [
                {
                  src: 'set-sms',
                  alt: 'Ustawienia Mimi, część „SMS bez stukania”',
                  rings: [[14, 539, 374, 56]],
                },
                {
                  src: 'mimi-wysylka-2',
                  alt: 'Ekran „SMS bez stukania” z włączonym przełącznikiem „Skrót „Mimi SMS” jest gotowy”',
                  rings: [[14, 555, 374, 56]],
                },
              ],
            },
            {
              title: 'Wyślij pierwszy SMS na postoju',
              body: [
                'Powiedz na przykład: „napisz do Ani, że już jadę”. Mimi przeczyta wiadomość i zapyta „Wysłać?”. Powiedz „tak” albo stuknij „Wyślij” na ekranie telefonu lub auta. W Mimi starszej niż 1.6 działa to tylko po podłączeniu do auta.',
                ALLOW,
              ],
            },
          ],
        },
      ],
      older: {
        title: 'Masz iOS 26 lub starszy?',
        intro:
          'Zrób kroki 1–6, a potem od razu włącz przełącznik w Mimi. Wyzwalacza „Powiadomienie” w tych wersjach nie ma, więc skrót rusza tylko w samochodzie i przy odblokowanym telefonie, a jego część w Ustawieniach Mimi nazywa się „SMS w aucie”. Przełącznik z kroku 6 może się nazywać „Pokaż po uruchomieniu”.',
      },
      problems: [
        {
          q: 'Mimi mówi, że SMS nie wyszedł',
          a: 'Sprawdź po kolei: czy w filtrze jest „SMS wysyłka” bez spacji na końcu, czy skrót nazywa się „Mimi SMS”, czy Mimi ma zgodę na powiadomienia i czy przy pierwszym uruchomieniu padł wybór „Zawsze pozwalaj”. Na ekranie „SMS bez stukania” zobaczysz, kiedy wyzwalacz ostatnio zadziałał.',
        },
        {
          q: 'Zamiast wysłać, telefon pokazuje okno z wiadomością',
          a: 'Włączony jest „Pokaż arkusz redagowania”. Wróć do kroku 6 i go wyłącz.',
        },
        {
          q: 'Skrót przestał działać po zmianie języka Mimi',
          a: 'Nazwa skrótu i tekst filtra zależą od języka. Aktualne znajdziesz w Mimi na ekranie „SMS bez stukania”. Popraw je w skrócie.',
        },
        {
          q: 'Czy skrót jest potrzebny poza autem?',
          a: 'Nie musisz go mieć. Bez skrótu Mimi otwiera na telefonie gotowy SMS, który zatwierdzasz jednym stuknięciem. Ze skrótem, od wersji 1.6, SMS wychodzi po samym „tak”. Wolisz formularz? Wyłącz „Także z telefonu, bez formularza”. SMS do kilku osób naraz zawsze idzie przez formularz.',
        },
      ],
    },

    'nowe-wiadomosci': {
      metaTitle: 'Czytanie nowych SMS-ów na głos z Mimi — automatyzacja w Skrótach',
      metaDescription:
        'Jak ustawić automatyzację „Wiadomość”, żeby Mimi czytała nowe SMS-y i iMessage na głos w samochodzie. Każdy krok ze zrzutem ekranu.',
      cardTitle: 'Czytanie nowych wiadomości',
      cardDescription: 'Mimi czyta na głos SMS-y i iMessage, gdy tylko przyjdą. Jedna czynność i jeden warunek.',
      title: 'Czytanie nowych wiadomości na głos',
      lead: 'iOS nie daje aplikacjom dostępu do SMS-ów. Nową wiadomość może za to przekazać Mimi automatyzacja w Skrótach. Ustawiasz ją raz, a w samochodzie Mimi czyta SMS-y i iMessage, gdy tylko przyjdą. Ich treść zostaje na telefonie, najwyżej 12 godzin, i nie trafia do modelu Claude.',
      requirements: ['iPhone z iOS 27', 'Mimi 1.4 lub nowsza'],
      groups: [
        {
          title: 'Ustaw wyzwalacz',
          steps: [
            openShortcuts('„Nowe wiadomości”'),
            {
              title: 'Wybierz „Automatyzacja”, a potem „Wiadomość”',
              body: ['Pod polem „Szukaj” stuknij „Automatyzacja”. W części „Komunikacja” wybierz „Wiadomość”.'],
              shots: [
                {
                  src: 'new-pusty',
                  alt: 'Pusty nowy skrót, pod wyszukiwarką kategoria „Automatyzacja”',
                  rings: [[23, 502, 164, 45]],
                },
                {
                  src: 'new-auto',
                  alt: 'Lista wyzwalaczy, w części „Komunikacja” pozycja „Wiadomość”',
                  rings: [[19, 712, 364, 64]],
                },
              ],
            },
            {
              title: 'Zdecyduj, czyje wiadomości Mimi ma czytać',
              body: [
                'Od wybranych osób: stuknij drugie, blade pole „Nadawca” i wskaż kontakty. Potem przejdź do kroku 5.',
                'Od wszystkich: zostaw to pole puste i zrób krok 4.',
              ],
              shots: [
                {
                  src: 'new-blok',
                  alt: 'Blok „Gdy otrzymam wiadomość, w której Nadawca to” z pustym polem',
                  rings: [[156, 287, 102, 34]],
                },
              ],
            },
            {
              title: 'Od wszystkich: warunek ze spacją',
              body: [
                'Stuknij pierwsze słowo „Nadawca” i wybierz „Wiadomość”. Potem stuknij pole „Tekst”, wpisz jedną spację i zatwierdź klawiszem ✓.',
                'Spację ma każda wiadomość dłuższa niż jedno słowo, więc warunek pasuje prawie zawsze. Wiadomości z jednego słowa, takiej jak „Ok”, Mimi nie przeczyta.',
              ],
              shots: [
                {
                  src: 'new-war',
                  alt: 'Menu warunku z pozycjami „Nadawca” i „Wiadomość”',
                  rings: [[12, 378, 240, 36]],
                },
                {
                  src: 'new-tekst-pusty',
                  alt: 'Warunek „Wiadomość zawiera” z pustym polem „Tekst”',
                  rings: [[229, 287, 68, 34]],
                },
                {
                  src: 'new-spacja',
                  alt: 'Warunek „Wiadomość zawiera” z wpisaną jedną spacją',
                  rings: [[228, 227, 38, 34]],
                },
              ],
            },
          ],
        },
        {
          title: 'Przekaż wiadomość do Mimi',
          steps: [
            {
              title: 'Dodaj „Przeczytaj wiadomość przez Mimi”',
              body: ['Stuknij „Szukaj”, wpisz „Mimi” i wybierz „Przeczytaj wiadomość przez Mimi”.'],
              tip: 'Nie ma czynności Mimi na liście? Zaktualizuj Mimi, otwórz ją raz i wróć do Skrótów. „Numer z Mimi” ze zrzutu ma Mimi od wersji 1.5.',
              shots: [
                {
                  src: 'new-lista',
                  alt: 'Czynności Mimi, wśród nich „Przeczytaj wiadomość przez Mimi”',
                  rings: [[18, 343, 366, 68]],
                },
              ],
            },
            {
              title: 'Wstaw wiadomość w pole „Treść”',
              body: [
                'Stuknij blade pole „Treść”, a nad klawiaturą „Wybierz zmienną”.',
                'Pod blokiem wyzwalacza stuknij niebieską „Wiadomość”.',
              ],
              shots: [
                {
                  src: 'new-pole',
                  alt: 'Kursor w polu „Treść”, nad klawiaturą „Wybierz zmienną”',
                  rings: [[20, 512, 160, 44]],
                },
                {
                  src: 'new-wybor',
                  alt: 'Ekran „Wybierz zmienną” z pozycją „Wiadomość” pod wyzwalaczem',
                  rings: [[133, 362, 138, 34]],
                },
              ],
            },
            {
              title: 'Zmień ją na „Zawartość”',
              body: ['Stuknij wstawioną „Wiadomość”. W części „Pobierz” zaznacz „Zawartość” i zsuń panel palcem w dół.'],
              shots: [
                {
                  src: 'new-wstawiona',
                  alt: 'Czynność Mimi ze wstawioną zmienną „Wiadomość”',
                  rings: [[29, 377, 134, 31]],
                },
                {
                  src: 'new-wlasciwosci',
                  alt: 'Lista właściwości wiadomości, druga pozycja to „Zawartość”',
                  rings: [[23, 671, 356, 48]],
                },
              ],
            },
            {
              title: 'To samo z polem „Nadawca”',
              body: [
                'Stuknij blade pole „Nadawca”, „Wybierz zmienną” i niebieską „Wiadomość”. Stuknij wstawioną zmienną i zaznacz „Nadawca”.',
              ],
              shots: [
                {
                  src: 'new-nadawca',
                  alt: 'Lista właściwości wiadomości z zaznaczonym „Nadawca”',
                  rings: [[23, 771, 356, 48]],
                },
              ],
            },
            {
              title: 'Porównaj całość',
              body: ['W czynności Mimi mają stać dwie niebieskie zmienne: „Zawartość” i „Nadawca”.', LEAVE],
              shots: [{ src: 'new-gotowy', alt: 'Gotowa automatyzacja: warunek ze spacją i czynność Mimi z dwiema zmiennymi' }],
            },
          ],
        },
        {
          title: 'Sprawdź w Mimi',
          steps: [
            {
              title: 'Zajrzyj do ustawień czytania',
              body: [
                'W Mimi stuknij koło zębate i w części „Czytanie SMS-ów” wejdź w „Nowe wiadomości”. Przełącznik „Czytaj nowe wiadomości na głos” jest włączony od początku.',
                'Włącz „Także poza autem”, jeśli chcesz sprawdzić automatyzację bez samochodu. Mimi przeczyta wtedy wiadomość przez głośnik telefonu albo słuchawki.',
              ],
              shots: [
                {
                  src: 'set-sms',
                  alt: 'Ustawienia Mimi, część „Czytanie SMS-ów”',
                  rings: [[14, 710, 374, 53]],
                },
                {
                  src: 'mimi-nowe-2',
                  alt: 'Przełączniki „Czytaj nowe wiadomości na głos” i „Także poza autem”',
                  rings: [[14, 379, 374, 107]],
                },
              ],
            },
            {
              title: 'Odbierz pierwszą wiadomość z telefonem w ręku',
              body: [
                'Poproś kogoś o wiadomość dłuższą niż jedno słowo. ' + ALLOW,
                'Gdy wszystko działa, na ekranie „Czytanie SMS-ów” pojawi się pora ostatniej wiadomości.',
              ],
            },
          ],
        },
      ],
      older: {
        title: 'Masz iOS 26 lub starszy?',
        intro: 'Automatyzację tworzy się tam na osobnej karcie:',
        steps: [
          'W aplikacji Skróty otwórz kartę „Automatyzacja”, stuknij „+” i wybierz „Wiadomość”.',
          'Wskaż nadawców. Żeby Mimi czytała wiadomości od wszystkich, w polu „Wiadomość zawiera” wpisz jedną spację.',
          'Zaznacz „Uruchom od razu” i przejdź dalej. Wybierz nową, pustą automatyzację.',
          'Wyszukaj „Mimi” i dodaj „Przeczytaj wiadomość przez Mimi”.',
          'W polu „Treść” wstaw zmienną „Dane wejściowe skrótu”, stuknij ją i zaznacz „Zawartość”. W polu „Nadawca” wstaw tę samą zmienną i zaznacz „Nadawca”.',
          'Zapisz przyciskiem „Gotowe”.',
        ],
      },
      problems: [
        {
          q: 'Wiadomość przyszła, a Mimi milczy',
          a: 'Gdy Mimi słucha, mówi albo trwa rozmowa, wiadomość czeka. Powiedz „przeczytaj SMS-y” albo stuknij „Nowe wiadomości” na ekranie auta.',
        },
        {
          q: 'Mimi czyta wiadomości, ale nie wie, od kogo są',
          a: 'Puste jest pole „Nadawca” w czynności Mimi albo wstawiona zmienna to „Wiadomość”, a nie „Nadawca”. Popraw je według kroku 8.',
        },
        {
          q: 'Jak odpowiedzieć na wiadomość w aucie?',
          a: 'Powiedz na przykład „odpisz, że będę za 10 minut”. Do wysyłania w aucie potrzebny jest drugi skrót, „Mimi SMS”.',
        },
        {
          q: 'Czy Mimi przeczyta wiadomości sprzed jazdy?',
          a: 'Ta automatyzacja przekazuje tylko nowe. Do starszych służy osobny skrót, „Mimi SMS odczyt”.',
        },
      ],
    },

    nieprzeczytane: {
      metaTitle: 'Nieprzeczytane SMS-y sprzed jazdy — skrót „Mimi SMS odczyt”',
      metaDescription:
        'Skrót „Mimi SMS odczyt” krok po kroku, ze zrzutami ekranu: wyszukanie nieprzeczytanych wiadomości, pętla, wyzwalacze i ustawienia w Mimi.',
      cardTitle: 'Nieprzeczytane sprzed jazdy',
      cardDescription: 'Mimi czyta wiadomości, które przyszły przed jazdą i czekają nieprzeczytane. Najdłuższy ze skrótów: „Mimi SMS odczyt”.',
      title: 'Nieprzeczytane wiadomości sprzed jazdy',
      lead: 'Skrót „Mimi SMS odczyt” znajduje nieprzeczytane wiadomości z ostatnich 12 godzin i przekazuje je Mimi. To najdłuższa z instrukcji, ale robisz ją raz. Treść wiadomości zostaje na telefonie.',
      requirements: [
        'iPhone z iOS 27',
        'Mimi 1.4 lub nowsza',
        'Zgoda na powiadomienia Mimi',
        'Włączone czytanie nowych wiadomości na głos',
      ],
      copy: [
        { label: 'Nazwa skrótu', value: 'Mimi SMS odczyt' },
        { label: 'Filtr powiadomienia', value: 'SMS odczyt' },
      ],
      groups: [
        {
          title: 'Znajdź nieprzeczytane wiadomości',
          steps: [
            openShortcuts('„Nieprzeczytane sprzed jazdy”'),
            {
              title: 'Nazwij skrót „Mimi SMS odczyt”',
              body: ['Stuknij nazwę „Nowy skrót” na górze i wybierz „Zmień nazwę”. Wpisz „Mimi SMS odczyt” i zatwierdź klawiszem ✓.'],
              shots: [{ src: 'unr-name', alt: 'Pole nazwy z wpisanym „Mimi SMS odczyt”', rings: [[13, 65, 376, 38]] }],
            },
            {
              title: 'Dodaj „Znajdź (Wiadomość)”',
              body: ['Wyszukaj „Znajdź” i wybierz „Znajdź (Wiadomość)” z zieloną ikoną Wiadomości.'],
              shots: [
                {
                  src: 'unr-lista',
                  alt: 'Wyniki wyszukiwania „Znajdź”, czwarta pozycja to „Znajdź (Wiadomość)”',
                  rings: [[18, 391, 366, 55]],
                },
              ],
            },
            {
              title: 'Pierwszy filtr: „Nie Jest przeczytana”',
              body: [
                'Stuknij „Dodaj filtr”. Skróty wstawią „Jest przeczytana”.',
                'Stuknij ten filtr i zmień go na „Nie Jest przeczytana”.',
              ],
              shots: [
                {
                  src: 'unr-blok',
                  alt: 'Czynność „Znajdź Wiadomość” z przyciskiem „Dodaj filtr”',
                  rings: [[27, 196, 114, 32]],
                },
                {
                  src: 'unr-nieprz-menu',
                  alt: 'Menu filtra, druga pozycja to „Nie Jest przeczytana”',
                  rings: [[12, 318, 242, 36]],
                },
              ],
            },
            {
              title: 'Drugi filtr: „Data”, ostatnie 12 godzin',
              body: [
                'Jeszcze raz stuknij „Dodaj filtr”. W nowym filtrze wybierz „Data”, a „to dokładnie” zmień na „jest w ciągu ost.”.',
                'W pole „Liczba” wpisz 12, a „lat” zmień na „godzin”.',
              ],
              tip: 'Jeśli Skróty same dodały filtr „Data”, na przykład z ostatnich 7 dni, nie dodawaj drugiego. Zmień w nim liczbę i jednostkę.',
              shots: [
                {
                  src: 'unr-data-menu',
                  alt: 'Menu drugiego filtra, ostatnia pozycja to „Data”',
                  rings: [[12, 516, 242, 36]],
                },
                {
                  src: 'unr-data-warunek',
                  alt: 'Menu warunku daty, ostatnia pozycja to „jest w ciągu ost.”',
                  rings: [[36, 516, 242, 36]],
                },
                {
                  src: 'unr-jednostka',
                  alt: 'Menu jednostki z pozycją „godzin”',
                  rings: [[12, 287, 242, 36]],
                },
              ],
            },
            {
              title: 'Sortowanie i ograniczenie do 10',
              body: [
                '„Sortuj wg” ustaw na „Data”, a „Porządek” na „Od najnowszych”.',
                'Włącz „Ograniczenie” i przyciskiem „+” ustaw 10 rzeczy.',
              ],
              shots: [
                {
                  src: 'unr-limit-10',
                  alt: 'Gotowa czynność: dwa filtry, sortowanie od najnowszych, limit 10 rzeczy',
                  rings: [[14, 418, 374, 179]],
                },
              ],
            },
          ],
        },
        {
          title: 'Przekaż je Mimi po kolei',
          steps: [
            {
              title: 'Dodaj „Powtarzaj dla każdej rzeczy”',
              body: ['Wyszukaj „Powtarzaj” i wybierz „Powtarzaj dla każdej rzeczy”. Pojawią się dwa bloki: początek i „Koniec powtarzania”.'],
              shots: [
                {
                  src: 'unr-petla-lista',
                  alt: 'Wyniki wyszukiwania „Powtarzaj”',
                  rings: [[18, 259, 366, 55]],
                },
                {
                  src: 'unr-petla',
                  alt: 'Skrót z blokami „Powtórz dla każdej rzeczy w” i „Koniec powtarzania”',
                  rings: [
                    [14, 513, 374, 92],
                    [14, 621, 374, 58],
                  ],
                },
              ],
            },
            {
              title: 'Przenieś czynność Mimi do środka',
              body: [
                'Wyszukaj „Mimi” i dodaj „Przekaż Mimi nieprzeczytaną wiadomość”. Trafi na koniec skrótu.',
                'Przytrzymaj ją i przeciągnij między dwa bloki pętli. Gdy jest w środku, ma wcięcie z lewej strony.',
              ],
              shots: [
                {
                  src: 'unr-mimi-lista',
                  alt: 'Czynności Mimi, wśród nich „Przekaż Mimi nieprzeczytaną wiadomość”',
                  rings: [[18, 422, 366, 68]],
                },
                { src: 'unr-przeciaganie', alt: 'Czynność Mimi przeciągana palcem nad blok „Koniec powtarzania”' },
                {
                  src: 'unr-przeciagniete',
                  alt: 'Czynność Mimi z wcięciem, wewnątrz pętli',
                  rings: [[36, 513, 352, 92]],
                },
              ],
            },
            {
              title: 'Wstaw „Powtarzana rzecz” w pole „Treść”',
              body: [
                'Stuknij blade pole „Treść”, nad klawiaturą „Wybierz zmienną”, a potem „Powtarzana rzecz”.',
                'Otworzy się lista właściwości. Zaznacz na niej „Treść” i zsuń panel palcem w dół.',
              ],
              tip: 'Obok stoi „Wskaźnik powtórzenia” — to tylko numer kolejny, nie wiadomość.',
              shots: [
                {
                  src: 'unr-pole',
                  alt: 'Kursor w polu „Treść”, nad klawiaturą „Wybierz zmienną”',
                  rings: [[20, 512, 160, 44]],
                },
                {
                  src: 'unr-wybor',
                  alt: 'Zmienne wewnątrz pętli: „Wskaźnik powtórzenia” i „Powtarzana rzecz”',
                  rings: [[222, 466, 178, 35]],
                },
                {
                  src: 'unr-tresc',
                  alt: 'Lista właściwości z zaznaczoną „Treść”',
                  rings: [[16, 537, 370, 50]],
                },
              ],
            },
            {
              title: 'Tak samo „Nadawca” i „Data”',
              body: [
                'W obu polach wstaw „Powtarzana rzecz” i zaznacz właściwość o tej samej nazwie co pole. Na końcu czynność ma trzy niebieskie zmienne.',
              ],
              shots: [
                {
                  src: 'unr-nadawca',
                  alt: 'Lista właściwości z zaznaczonym „Nadawca”',
                  rings: [[16, 641, 370, 50]],
                },
                { src: 'unr-data', alt: 'Lista właściwości z zaznaczoną „Data”', rings: [[16, 693, 370, 50]] },
                {
                  src: 'unr-pola',
                  alt: 'Czynność Mimi ze zmiennymi „Treść”, „Nadawca” i „Data”',
                  rings: [[36, 513, 352, 92]],
                },
              ],
            },
            {
              title: 'Zakończ czynnością „Koniec nieprzeczytanych wiadomości dla Mimi”',
              body: ['Wyszukaj „Mimi” i dodaj ją na samym końcu, pod blokiem „Koniec powtarzania”. Po niej Mimi wie, że ma już wszystko.'],
              shots: [
                {
                  src: 'unr-koniec',
                  alt: 'Czynność „Koniec nieprzeczytanych wiadomości dla Mimi” pod pętlą',
                  rings: [[14, 589, 374, 92]],
                },
              ],
            },
          ],
        },
        {
          title: 'Dodaj wyzwalacze',
          intro:
            '„Powiadomienie” uruchamia skrót na Twoje polecenie „przeczytaj nieprzeczytane wiadomości”, także przy zablokowanym telefonie. „CarPlay” uruchamia go sam, zaraz po podłączeniu do auta.',
          steps: [
            ...triggerSteps(
              'SMS odczyt',
              [
                {
                  src: 'unr-gotowy',
                  alt: 'Początek skrótu z filtrem „Tytuł zawiera SMS odczyt”',
                  rings: [[169, 259, 122, 34]],
                },
              ],
              {
                block: {
                  src: 'unr-trig-blok',
                  alt: 'Początek skrótu z blokiem „Gdy otrzymam powiadomienie z aplikacji”',
                  rings: [[33, 267, 95, 32]],
                },
              },
            ),
            {
              title: 'Dodaj wyzwalacz „CarPlay”',
              body: [
                'Jeszcze raz stuknij „Szukaj” i „Automatyzacja”, a potem wybierz „CarPlay” z opcją „Połączono”.',
                'Mimi przeczyta nieprzeczytane sama po podłączeniu telefonu, o ile włączone jest czytanie nowych wiadomości na głos.',
                LEAVE,
              ],
            },
          ],
        },
        {
          title: 'Włącz w Mimi i sprawdź',
          steps: [
            {
              title: 'Włącz przełącznik w Mimi',
              body: [
                'W Mimi stuknij koło zębate i w części „Czytanie SMS-ów” wejdź w „Nieprzeczytane sprzed jazdy”. Włącz „Skrót „Mimi SMS odczyt” jest gotowy”.',
              ],
              shots: [
                {
                  src: 'set-sms',
                  alt: 'Ustawienia Mimi, część „Czytanie SMS-ów”',
                  rings: [[14, 762, 374, 53]],
                },
                {
                  src: 'mimi-odczyt-2',
                  alt: 'Ekran „Nieprzeczytane sprzed jazdy” z włączonym przełącznikiem',
                  rings: [[14, 356, 374, 74]],
                },
              ],
            },
            {
              title: 'Uruchom skrót pierwszy raz na postoju',
              body: [
                'W Skrótach otwórz „Mimi SMS odczyt” i stuknij ▶ w prawym dolnym rogu. ' + ALLOW,
                'Potem zajrzyj do Mimi: przy „Ostatnie sprawdzenie” zobaczysz porę i to, co skrót przekazał.',
              ],
            },
          ],
        },
      ],
      older: {
        title: 'Masz iOS 26 lub starszy?',
        intro:
          'Czynność „Znajdź (Wiadomość)” jest w Skrótach od iOS 26, a na starszym systemie tego skrótu nie da się zrobić. Czytanie nowych wiadomości działa bez niego. Na iOS 26:',
        steps: [
          'Zrób kroki 1–11. Filtr „Jest przeczytana” może się nazywać „Nieprzeczytana” — wtedy wybierz go i niczego w nim nie zmieniaj. Właściwość „Nadawca” może się nazywać „Autor”.',
          'Żeby Mimi czytała sama po podłączeniu do auta, otwórz kartę „Automatyzacja”, stuknij „+”, wybierz „CarPlay” („Łączy się”), zaznacz „Uruchom od razu” i jako czynność wskaż „Uruchom skrót” ze skrótem „Mimi SMS odczyt”.',
          'Polecenie „przeczytaj nieprzeczytane wiadomości” działa tylko przy odblokowanym telefonie, bo Mimi musi otworzyć aplikację Skróty.',
        ],
      },
      problems: [
        {
          q: 'Mimi mówi „bez nadawcy” albo „bez daty”',
          a: 'To pole czynności „Przekaż Mimi nieprzeczytaną wiadomość” jest puste. Uzupełnij je według kroków 9 i 10.',
        },
        {
          q: 'Widzę dopisek „pominięte starsze”',
          a: 'W czynności „Znajdź (Wiadomość)” brakuje filtra daty. Dodaj go według kroku 5.',
        },
        {
          q: 'Skrót działa po stuknięciu ▶, ale nie na polecenie',
          a: 'Sprawdź, czy filtr wyzwalacza to „SMS odczyt” bez spacji na końcu, czy Mimi ma zgodę na powiadomienia i czy przełącznik w Mimi jest włączony.',
        },
        {
          q: 'Po podłączeniu do auta Mimi nic nie mówi',
          a: 'Tak ma być, gdy nie ma nic nowego. Mimi czyta tylko te wiadomości, których jeszcze Ci nie czytała.',
        },
      ],
    },

    polaczenia: {
      metaTitle: 'Dzwonienie z Mimi bez potwierdzania — skrót „Mimi połączenie”',
      metaDescription:
        'Skrót „Mimi połączenie” krok po kroku, ze zrzutami ekranu. Mówisz „zadzwoń do…”, a iPhone łączy bez dodatkowego pytania.',
      cardTitle: 'Dzwonienie bez potwierdzania',
      cardDescription: 'Mówisz „zadzwoń do Ani”, a iPhone łączy bez dodatkowego pytania. Skrót „Mimi połączenie”.',
      badge: 'Mimi 1.5 lub nowsza',
      title: 'Dzwonienie bez potwierdzania',
      lead: 'Gdy aplikacja chce zadzwonić, iOS pokazuje okno z pytaniem i czeka na stuknięcie. Skrót „Mimi połączenie” je omija: mówisz „zadzwoń do Ani”, Mimi zapowiada, do kogo dzwoni, i łączy. Tworzysz go raz.',
      notice:
        'Ten skrót wymaga Mimi 1.5 lub nowszej. Jeśli w kroku 3 nie ma na liście czynności „Numer z Mimi”, zaktualizuj Mimi w App Store, otwórz ją raz i wróć do Skrótów.',
      requirements: [
        'iPhone z iOS 27',
        'Mimi 1.5 lub nowsza',
        'Zgoda na powiadomienia Mimi',
      ],
      copy: [{ label: 'Nazwa skrótu i filtr powiadomienia', value: 'Mimi połączenie' }],
      groups: [
        {
          title: 'Utwórz skrót',
          steps: [
            {
              ...openShortcuts(''),
              body: ['Skróty to aplikacja Apple, którą masz już na iPhonie.'],
            },
            {
              title: 'Nazwij skrót „Mimi połączenie”',
              body: ['Stuknij nazwę „Nowy skrót” na górze i wybierz „Zmień nazwę”. Wpisz „Mimi połączenie” i zatwierdź klawiszem ✓.'],
              shots: [{ src: 'call-name', alt: 'Pole nazwy z wpisanym „Mimi połączenie”', rings: [[13, 65, 376, 38]] }],
            },
            {
              title: 'Dodaj czynność „Numer z Mimi”',
              body: ['Stuknij „Szukaj”, wpisz „Mimi” i wybierz „Numer z Mimi”.'],
              shots: [
                {
                  src: 'call-lista',
                  alt: 'Czynności Mimi, pierwsza to „Numer z Mimi”',
                  rings: [[18, 277, 366, 56]],
                },
              ],
            },
            {
              title: 'Dodaj czynność „Połącz”',
              body: [
                'Wyszukaj „Połącz” i wybierz czynność z zieloną ikoną telefonu.',
                'Numer wstawi się sam: ma być „Połącz z Numer z Mimi”.',
              ],
              shots: [
                { src: 'call-polacz', alt: 'Wynik wyszukiwania „Połącz”', rings: [[18, 192, 366, 56]] },
                {
                  src: 'call-dodane',
                  alt: 'Skrót z czynnościami „Numer z Mimi” i „Połącz z Numer z Mimi”',
                  rings: [[14, 197, 374, 58]],
                },
              ],
            },
          ],
        },
        {
          title: 'Dodaj wyzwalacz',
          intro: 'Mimi daje skrótowi znak cichym powiadomieniem. Wyzwalacz czeka na nie i uruchamia połączenie.',
          steps: [
            ...triggerSteps(
              'Mimi połączenie',
              [
                {
                  src: 'call-gotowy',
                  alt: 'Gotowy skrót z filtrem „Tytuł zawiera Mimi połączenie”',
                  rings: [[169, 259, 166, 34]],
                },
              ],
              {
                block: {
                  src: 'call-trig-blok',
                  alt: 'Blok „Gdy otrzymam powiadomienie z aplikacji” z pustym polem „Aplikacja”',
                  rings: [[33, 267, 95, 32]],
                },
              },
            ),
          ],
        },
        {
          title: 'Włącz w Mimi i sprawdź',
          steps: [
            {
              title: 'Włącz przełącznik w Mimi',
              body: [
                LEAVE,
                'W Mimi stuknij koło zębate i wejdź w Ustawienia → „Dzwonienie bez potwierdzania” → Skrót „Mimi połączenie”. Pod listą kroków włącz „Skrót „Mimi połączenie” jest gotowy”.',
              ],
            },
            {
              title: 'Zadzwoń pierwszy raz z telefonem w ręku',
              body: ['Powiedz „zadzwoń do” i imię z Kontaktów. ' + ALLOW],
            },
          ],
        },
      ],
      older: {
        title: 'Masz iOS 26 lub starszy?',
        intro:
          'Wyzwalacza „Powiadomienie” w tych wersjach nie ma, więc skrót nie ruszy. Mimi dzwoni wtedy jak dotąd: iOS pokazuje okno z pytaniem, które zatwierdzasz stuknięciem.',
      },
      problems: [
        {
          q: 'iPhone nadal pyta, czy zadzwonić',
          a: 'Tak dzieje się, gdy skrót nie ruszył — Mimi dzwoni wtedy zwykłą drogą. Sprawdź filtr „Mimi połączenie”, zgodę na powiadomienia i przełącznik w Mimi.',
        },
        {
          q: 'Czy zadzwoni do niewłaściwej osoby?',
          a: 'Gdy pasuje kilka osób albo imię zgadza się tylko częściowo, Mimi najpierw pyta. Zanim połączy, mówi, do kogo dzwoni, i pokazuje „Anuluj”.',
        },
        {
          q: 'A numery alarmowe?',
          a: 'Krótkie numery, takie jak 112, oraz kody z * i # zawsze idą zwykłą drogą, z pytaniem systemu.',
        },
        {
          q: 'Czy skrót jest potrzebny w CarPlay?',
          a: 'Nie. W aucie Mimi dzwoni bez pytania także bez niego.',
        },
      ],
    },
  },
};

export default content;
