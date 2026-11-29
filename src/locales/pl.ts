import type { Dictionary } from "./en";

export { default as topics } from "../data/topics.pl.json";

export const pl: Dictionary = {
  title: "No właśnie!",
  language: "Język",
  tapAgain: "Dotknij ponownie",
  topic: {
    draw: "Wylosuj temat",
    another: "Inny temat",
    hide: "Ukryj temat"
  },
  board: {
    round: (r, total) => `Runda ${r}/${total}`,
    points: "Punkty",
    box: n => `Odpowiedź ${n}`,
    row: "Premia za rząd",
    column: "Premia za kolumnę",
    duplicate: "Ta sama odpowiedź jest tu dwa razy",
    check: "Porównaj",
    edit: "Popraw",
    next: "Następna runda",
    finish: "Wynik końcowy",
    unmarked: "Reszta to pudło?"
  },
  marks: { match: "Zgoda", pair: "Para", miss: "Pudło" },
  result: { title: "Twój wynik", again: "Zagraj ponownie", rounds: "Rundy" },
  newGame: {
    action: "Nowa gra",
    confirm: "Zacząć nową grę?",
    hint: "Odpowiedzi i punkty na tym telefonie zostaną usunięte.",
    cancel: "Anuluj"
  },
  rules: {
    action: "Zasady",
    title: "Jak grać",
    close: "Jasne",
    steps: [
      ["Cel", "Gra dla 4–12 osób, najlepiej 5–8. Przez 3 rundy zdobywacie punkty, pisząc to samo co inni."],
      ["Temat", "Rundę zaczyna jedna osoba: losuje temat i czyta go na głos. Losuje się dwoma dotknięciami, a strzałki zmieniają temat. Każdy w tajemnicy wpisuje 3 odpowiedzi w dowolne wolne pola. Po 3 rundach wszystkie 9 pól jest pełnych."],
      ["Odpowiedzi", "Odpowiedź to jedno lub dwa słowa. Nazwy własne mogą być dłuższe. Nie wpisuj dwa razy tego samego, nawet do innego tematu: odpowiedzi ze wspólnym ważnym słowem albo słowami o tym samym rdzeniu są takie same."],
      ["Czytanie", "Osoba zaczynająca czyta na głos jedną swoją odpowiedź, potem następna zgodnie z ruchem wskazówek zegara i tak dalej dookoła stołu. Czyta się tylko odpowiedzi, których jeszcze nie było: swoją pomijasz, jeśli zgadza się z przeczytaną. Kto ją ma, podnosi rękę i ją oznacza."],
      ["Znaki", "Mają ją dokładnie dwie osoby: razem wołacie „No właśnie!”, to para. Trzy lub więcej: zgoda. Tylko ty: pudło. Puste pole nie daje punktów."],
      ["Dotknięcia", "Dotknij swojej odpowiedzi: raz to zgoda, dwa razy para, trzy razy pudło. Kolejne dotknięcie znów daje zgodę."],
      ["Koniec rundy", "Kto ma same zgody i pary na wszystkich 3 odpowiedziach, mówi „To już wszystko!” i czeka na resztę. Runda kończy się, gdy przeczytano wszystkie odpowiedzi. Nieoznaczone odpowiedzi stają się pudłem. Odpowiedzi i oznaczenia zostają na planszy w kolejnych rundach i nie można ich zmienić."],
      ["Punkty", "Zgoda daje 1 punkt, para 3, pudło 0. Rząd lub kolumna z samych zgód i par daje jeszcze premię: to liczby na brzegach planszy. Rzędy od góry dają 2, 3, 1, kolumny od lewej 1, 3, 2. Linia z pustym polem nie daje jeszcze premii, a jedno pudło odbiera premię swojego rzędu i kolumny do końca gry."],
      ["Zgodność", "Odpowiedzi się zgadzają, jeśli mają wspólne ważne słowo albo słowa o tym samym rdzeniu. Przyimki, spójniki, partykuły i zaimki się nie liczą. Synonimy się nie zgadzają, słowo ogólne ze szczegółowym też nie. W razie wątpliwości decyduje stół."],
      ["Przykłady", "Zgadzają się: „skrobać lód” i „usuwać lód”, „praca” i „iść do pracy”, „myć naczynia” i „myć okna”, „wędkarz” i „wędkować”, „nauczyciel” i „uczyć”, „biegać” i „bieg”. Nie zgadzają się: „auto” i „samochód”, „duży” i „ogromny”, „pies” i „pudel”, „sprzątanie” i „myć naczynia”, „nad morze” i „nad jezioro”."],
      ["Wygrana", "Następną rundę zaczyna osoba z najmniejszą liczbą punktów, a przy remisie pierwsza z nich zgodnie z ruchem wskazówek zegara od osoby, która zaczynała ostatnio. Po 3 rundach wygrywa najwięcej punktów, a przy remisie zwycięzcy dzielą się wygraną."]
    ]
  },
  share: { action: "Zaproś graczy", title: "Dołącz do gry", hint: "Pozostali gracze skanują ten kod, żeby otworzyć grę na swoich telefonach." },
  options: { action: "Opcje", color: "Kolor", sound: "Dźwięk", on: "Wł.", off: "Wył.", close: "Gotowe" }
};
