const questionGroups = [
    {
        name: "Salesforce, SaaS i Org",
        questions: [
            {
                question: "Czym różnią się role SaaS i PaaS Salesforce?",
                options: ["SaaS udostępnia gotowe aplikacje, PaaS środowisko do tworzenia rozwiązań","SaaS służy wyłącznie do backupu, PaaS do raportów","SaaS jest lokalny, PaaS wyłącznie mobilny","SaaS i PaaS oznaczają to samo"],
                correct: 0
            },
            {
                question: "Która chmura Salesforce wspiera obsługę klientów i zgłoszeń?",
                options: ["Apex","Service Cloud","Flow Builder","Object Manager"],
                correct: 1
            },
            {
                question: "Co zapewnia PaaS w Salesforce?",
                options: ["Wyłącznie gotowy system sprzedaży","Dedykowany serwer utrzymywany przez klienta","Zarządzaną platformę i narzędzia do budowy aplikacji","Samą bazę bez API"],
                correct: 2
            },
            {
                question: "Czym jest Org w Salesforce?",
                options: ["Fizycznym centrum danych klienta","Pojedynczym rekordem CRM","Nazwą dla konta użytkownika","Logicznie odseparowanym środowiskiem platformy"],
                correct: 3
            },
            {
                question: "Który element należy do Org-u?",
                options: ["Metadane, dane, użytkownicy i kod","Wyłącznie pliki HTML","Tylko infrastruktura Salesforce","Jedynie rekordy produkcyjne"],
                correct: 0
            },
            {
                question: "Do czego służy Sandbox?",
                options: ["Do przechowywania kodu źródłowego jako jedynego repozytorium","Do bezpiecznego testowania zmian poza produkcją","Do obsługi wyłącznie użytkowników zewnętrznych","Do zastępowania wszystkich Org-ów"],
                correct: 1
            },
            {
                question: "Czym typowo jest Scratch Org?",
                options: ["Stałym środowiskiem z danymi produkcyjnymi","Katalogiem aplikacji AppExchange","Krótkotrwałym, odtwarzalnym środowiskiem deweloperskim","Kopią lokalnego pliku bazy danych"],
                correct: 2
            },
            {
                question: "Do czego przede wszystkim służy Trailhead Playground?",
                options: ["Do wdrażania systemu produkcyjnego firmy","Do monitorowania instancji","Do przechowywania kopii zapasowych","Do nauki i wykonywania ćwiczeń"],
                correct: 3
            },
            {
                question: "Czym Developer Edition różni się od produkcyjnego Org-u?",
                options: ["Jest środowiskiem do nauki i eksperymentów z ograniczonymi zasobami","Zawiera zawsze rzeczywiste dane firmy","Jest typem raportu","Nie pozwala tworzyć konfiguracji"],
                correct: 0
            },
            {
                question: "Co opisują metadane Salesforce?",
                options: ["Wartości konkretnych rekordów","Strukturę i konfigurację aplikacji","Hasła wszystkich użytkowników","Wyłącznie historię logowania"],
                correct: 1
            },
            {
                question: "Który przykład jest danymi, a nie metadanymi?",
                options: ["Definicja obiektu Account","Konfiguracja pola Industry","Rekord klienta o nazwie Acme","Definicja relacji między obiektami"],
                correct: 2
            },
            {
                question: "Do czego służy App Launcher?",
                options: ["Do tworzenia zapytań SOQL","Do konfiguracji triggerów","Do tworzenia kopii Sandbox","Do wyszukiwania i uruchamiania dostępnych aplikacji"],
                correct: 3
            },
            {
                question: "Czym zajmuje się Experience Cloud?",
                options: ["Tworzeniem doświadczeń, portali i stron dla użytkowników","Wyłącznie wykonywaniem zapytań analitycznych","Zarządzaniem infrastrukturą sieciową","Tworzeniem klas Apex"],
                correct: 0
            },
            {
                question: "Kto odpowiada za konfigurację własnej aplikacji i jej uprawnienia?",
                options: ["Wyłącznie dostawca infrastruktury","Organizacja korzystająca z Salesforce","Przeglądarka użytkownika","AppExchange"],
                correct: 1
            },
            {
                question: "Co oznacza low-code na platformie Salesforce?",
                options: ["Brak jakiejkolwiek logiki aplikacji","Wyłącznie pisanie kodu Apex","Budowanie części rozwiązania przez konfigurację i narzędzia wizualne","Automatyczne wdrożenie bez testów"],
                correct: 2
            },
        ],
    },
    {
        name: "Komponenty i kontenery",
        questions: [
            {
                question: "Co najlepiej opisuje komponent programowy?",
                options: ["Dowolny plik w repozytorium","Wyłącznie obiekt bazy danych","Jedną instrukcję warunkową","Wyodrębnioną część systemu o określonej odpowiedzialności i granicach"],
                correct: 3
            },
            {
                question: "Co określa kontrakt komponentu?",
                options: ["Udostępniane operacje, dane i oczekiwane zachowanie","Szczegóły implementacji ukryte wewnątrz","Harmonogram wdrożeń całej firmy","Liczbę linii kodu"],
                correct: 0
            },
            {
                question: "Na czym polega hermetyzacja komponentu?",
                options: ["Udostępnianiu wszystkich pól innym komponentom","Ukrywaniu implementacji za uzgodnionym interfejsem","Łączeniu komponentów bez kontraktów","Kopiowaniu całego kodu do konsumenta"],
                correct: 1
            },
            {
                question: "Co oznacza kompozycja w architekturze komponentowej?",
                options: ["Dziedziczenie jednej klasy po wielu klasach","Przechowywanie danych wyłącznie w pamięci","Budowanie większej całości z mniejszych elementów","Zastąpienie API przez wspólną bazę"],
                correct: 2
            },
            {
                question: "Które stwierdzenie rozróżnia komponent i klasę?",
                options: ["Komponent zawsze jest jedną klasą","Klasa zawsze ma własny interfejs sieciowy","Komponent to inna nazwa dla zmiennej","Klasa jest konstrukcją języka, komponent granicą architektoniczną"],
                correct: 3
            },
            {
                question: "Czym różni się API od komponentu?",
                options: ["API jest interfejsem komunikacji, który komponent może udostępniać","API jest zawsze bazą danych","Komponent jest zawsze protokołem sieciowym","API i komponent są synonimami"],
                correct: 0
            },
            {
                question: "Jaki jest cel ograniczania zależności między komponentami?",
                options: ["Zwiększenie liczby bezpośrednich odwołań","Zmniejszenie wpływu zmian i ułatwienie wymiany implementacji","Ukrycie wszystkich błędów","Wymuszenie jednego procesu wdrożenia"],
                correct: 1
            },
            {
                question: "Kiedy komponent można zastąpić inną implementacją?",
                options: ["Tylko gdy ma identyczny kod źródłowy","Gdy konsumenci korzystają z jej pól prywatnych","Gdy nowa implementacja spełnia wymagany kontrakt","Wyłącznie po zmianie wszystkich interfejsów"],
                correct: 2
            },
            {
                question: "Dlaczego komponent można testować niezależnie?",
                options: ["Każdy komponent ma osobną bazę danych","Testy nie potrzebują danych wejściowych","Komponent nie może zależeć od innych elementów","Jego granice i interfejs pozwalają odizolować zachowanie"],
                correct: 3
            },
            {
                question: "Co jest ryzykiem nadmiernego rozdrobnienia systemu?",
                options: ["Większa złożoność komunikacji i wdrożeń","Automatyczna poprawa jakości","Brak potrzeby definiowania kontraktów","Usunięcie wszystkich zależności"],
                correct: 0
            },
            {
                question: "Jak kontener wspiera komponenty?",
                options: ["Zastępuje kod biznesowy","Zarządza ich cyklem życia lub współpracą w zakresie danej technologii","Zawsze przechowuje ich dane na dysku","Jest równoznaczny z biblioteką"],
                correct: 1
            },
            {
                question: "Czym jest cykl życia komponentu?",
                options: ["Historią zmian w repozytorium","Zestawem uprawnień użytkownika","Sekwencją jego utworzenia, aktywności i zakończenia","Sposobem grupowania raportów"],
                correct: 2
            },
            {
                question: "Jakie informacje może określać manifest bundle OSGi?",
                options: ["Wyłącznie styl interfejsu","Tylko dane użytkowników","Wynik zapytania SOQL","Wersję oraz importowane i eksportowane pakiety"],
                correct: 3
            },
            {
                question: "Która technologia pozwala dynamicznie zarządzać modułami w JVM?",
                options: ["OSGi","Lightning App Builder","CRM Analytics","SOQL"],
                correct: 0
            },
            {
                question: "Co oznacza odwrócenie sterowania (IoC) w kontekście kontenera?",
                options: ["Obiekt samodzielnie tworzy wszystkie zależności","Kontener przejmuje tworzenie i łączenie zarządzanych obiektów","Dane trafiają bezpośrednio do przeglądarki","Komponenty przestają mieć interfejsy"],
                correct: 1
            },
        ],
    },
    {
        name: "Model danych Salesforce",
        questions: [
            {
                question: "Co w przybliżeniu reprezentuje obiekt Salesforce?",
                options: ["Pojedynczy komponent interfejsu","Zawsze klasę Apex","Typ danych biznesowych, którego rekordy opisują konkretne elementy","Serwer aplikacyjny"],
                correct: 2
            },
            {
                question: "Jaką analogię do relacyjnej bazy danych stosuje się dla obiektu, pola i rekordu?",
                options: ["Kolumna, indeks i tabela","Wiersz, tabela i widok","Schemat, baza i serwer","Tabela, kolumna i wiersz"],
                correct: 3
            },
            {
                question: "Dlaczego analogia Salesforce do tabel relacyjnych jest niepełna?",
                options: ["Platforma dodaje metadane, zabezpieczenia i zachowania aplikacji","Salesforce nie przechowuje rekordów","Każdy rekord musi być plikiem","Obiekty nie mają pól"],
                correct: 0
            },
            {
                question: "Co odróżnia rekord Salesforce od obiektu w programowaniu obiektowym?",
                options: ["Rekord zawsze jest klasą Apex","Rekord jest elementem danych obiektu CRM, a niekoniecznie instancją klasy","Obiekt Salesforce nie może zawierać rekordów","To pojęcia identyczne w każdym kontekście"],
                correct: 1
            },
            {
                question: "Do czego służy pole Id rekordu?",
                options: ["Do wyświetlania jego nazwy użytkownikowi","Do przechowywania kodu Apex","Do jednoznacznego wskazania konkretnego rekordu","Do określania typu relacji"],
                correct: 2
            },
            {
                question: "Czy pole Name jest zawsze unikalnym kluczem rekordu?",
                options: ["Tak, zawsze zastępuje Id","Tak, ale tylko w obiektach standardowych","Nie, bo nie może zawierać tekstu","Nie, to nazwa prezentacyjna i może się powtarzać"],
                correct: 3
            },
            {
                question: "Dlaczego 18-znakowa postać Salesforce ID jest przydatna w integracjach?",
                options: ["Pozwala bezpiecznie rozróżniać identyfikatory w systemach ignorujących wielkość liter","Jest nazwą rekordu wpisaną przez użytkownika","Jest kluczem obowiązującym we wszystkich Org-ach","Zawsze wskazuje obiekt niestandardowy"],
                correct: 0
            },
            {
                question: "Czy pole External ID jest automatycznie unikatowe?",
                options: ["Tak, w każdej konfiguracji","Nie, unikatowość wymaga odpowiedniej konfiguracji","Tak, ale tylko przy relacji Lookup","Nie, ponieważ nie może być używane do dopasowania"],
                correct: 1
            },
            {
                question: "Co daje pole External ID?",
                options: ["Automatyczne nadanie uprawnień administratora","Wymuszenie relacji Master-Detail","Możliwość identyfikowania lub dopasowania rekordu kluczem zewnętrznego systemu","Zastąpienie wszystkich rekordów przez kopie"],
                correct: 2
            },
            {
                question: "Czym różni się Lookup od Master-Detail?",
                options: ["Lookup zawsze kasuje rekord nadrzędny","Master-Detail nie łączy rekordów","Lookup służy tylko do raportów","Lookup pozwala rekordom istnieć niezależniej, Master-Detail wiąże rekord podrzędny z nadrzędnym"],
                correct: 3
            },
            {
                question: "Jaki jest skutek silniejszego powiązania Master-Detail?",
                options: ["Dostęp do rekordu podrzędnego może zależeć od rekordu nadrzędnego","Rekord podrzędny nie ma pól","Relacja staje się tekstem","Rekord nadrzędny przestaje mieć Id"],
                correct: 0
            },
            {
                question: "Dla jakiej relacji dostępny jest standardowy Roll-Up Summary Field?",
                options: ["Każdej relacji Lookup bez ograniczeń","Master-Detail","Relacji między Org-ami","Relacji w pliku JavaScript"],
                correct: 1
            },
            {
                question: "Która operacja jest możliwa w Roll-Up Summary?",
                options: ["Wysłanie wiadomości do komponentu","Utworzenie klasy Apex","Zliczenie rekordów podrzędnych","Zmiana uprawnień profilu"],
                correct: 2
            },
            {
                question: "Co robi Formula Field?",
                options: ["Przechowuje wartość ręcznie wpisywaną jako niezależne źródło","Tworzy nowy obiekt","Uruchamia kod w przeglądarce","Wylicza wartość na podstawie innych pól lub dostępnych danych"],
                correct: 3
            },
            {
                question: "Kiedy używa się Validation Rule?",
                options: ["Aby zablokować zapis, gdy warunek biznesowy nie jest spełniony","Aby agregować rekordy podrzędne","Aby sortować wyniki raportu","Aby opublikować zdarzenie platformowe"],
                correct: 0
            },
            {
                question: "Czym różnią się Matching Rule i Duplicate Rule?",
                options: ["Matching Rule blokuje zapis, Duplicate Rule definiuje pola","Matching Rule określa dopasowanie, Duplicate Rule reakcję na duplikat","Obie służą wyłącznie do raportowania","Duplicate Rule tworzy External ID"],
                correct: 1
            },
            {
                question: "Co zapewnia typ pola Auto Number?",
                options: ["Wartość wyliczaną z formuły użytkownika","Relację do obiektu zewnętrznego","Automatycznie nadawaną wartość numeru rekordu","Uprawnienia do edycji"],
                correct: 2
            },
            {
                question: "Czym jest External Lookup?",
                options: ["Bezpośrednim dostępem do dowolnej tabeli SQL","Kopią rekordu w Salesforce","Typem pola tekstowego bez relacji","Relacją z rekordem udostępnionym przez skonfigurowany obiekt zewnętrzny"],
                correct: 3
            },
            {
                question: "Co należy rozważyć przed utworzeniem własnego obiektu?",
                options: ["Czy standardowy obiekt już odpowiada wymaganiu","Czy każdy atrybut stanie się osobnym Org-iem","Czy da się pominąć uprawnienia","Czy rekordy będą przechowywane w klasie Apex"],
                correct: 0
            },
            {
                question: "Jakie pytanie odpowiada perspektywa pola w modelu danych?",
                options: ["Który użytkownik jest najwyżej w hierarchii?","Jaki typ wartości i jakie reguły ma pojedyncza właściwość rekordu?","Jak dashboard odświeża wykres?","Który bundle ładuje klasę?"],
                correct: 1
            },
        ],
    },
    {
        name: "Apex — język i kontekst",
        questions: [
            {
                question: "Czym jest Apex?",
                options: ["Językiem zapytań przeglądarki","Typem pola w Salesforce","Obiektowym językiem programowania wykonywanym na platformie Salesforce","Frameworkiem do stylowania CSS"],
                correct: 2
            },
            {
                question: "Do czego najczęściej służy Apex?",
                options: ["Do tworzenia folderów raportów","Do przechowywania metadanych w HTML","Do zastępowania wszystkich Flow","Do logiki serwerowej, gdy konfiguracja platformy nie wystarcza"],
                correct: 3
            },
            {
                question: "Który typ reprezentuje rekord obiektu Salesforce w Apex?",
                options: ["sObject","Map","Datetime","Aura"],
                correct: 0
            },
            {
                question: "Który typ kolekcji zachowuje kolejność i może zawierać powtórzenia?",
                options: ["Set","List","Map","Id"],
                correct: 1
            },
            {
                question: "Która kolekcja przechowuje unikalne elementy bez gwarancji kolejności?",
                options: ["List","Map","Set","sObject"],
                correct: 2
            },
            {
                question: "Do czego służy Map w Apex?",
                options: ["Do przechowywania wyłącznie unikalnych rekordów bez kluczy","Do tworzenia relacji Master-Detail","Do formatowania dat","Do przechowywania par klucz-wartość"],
                correct: 3
            },
            {
                question: "Co zwraca keySet() dla Map?",
                options: ["Zbiór kluczy mapy","Wszystkie rekordy z bazy","Wartość dla wskazanego klucza","Listę błędów DML"],
                correct: 0
            },
            {
                question: "Czym różnią się Date i Datetime?",
                options: ["Date zawiera strefę, Datetime nie","Date nie zawiera godziny, Datetime opisuje konkretny moment","Datetime przechowuje tylko rok","Nie różnią się"],
                correct: 1
            },
            {
                question: "Co oznacza static dla pola Apex?",
                options: ["Pole jest trwałą wartością globalną Org-u","Pole jest widoczne wyłącznie w HTML","Pole należy do klasy i współdzieli stan w obrębie kontekstu wykonania","Pole zawsze zapisuje się do bazy"],
                correct: 2
            },
            {
                question: "Jak długo należy zakładać, że istnieje stan static?",
                options: ["Przez cały czas życia Org-u","Do momentu usunięcia użytkownika","Na zawsze po wdrożeniu klasy","W obrębie danego kontekstu wykonania"],
                correct: 3
            },
            {
                question: "Co oznacza null dla zmiennej referencyjnej?",
                options: ["Nie wskazuje aktualnie żadnego obiektu","Zawiera pusty rekord z Id","Zawiera zawsze zero","Jest równoważne false"],
                correct: 0
            },
            {
                question: "Co może się stać przy wywołaniu metody na null?",
                options: ["Rekord zostanie automatycznie utworzony","Może wystąpić błąd wykonania","Salesforce nada wartość domyślną","Metoda wykona się w nowym Org-u"],
                correct: 1
            },
            {
                question: "Ile klas bazowych może rozszerzać klasa Apex według materiału?",
                options: ["Dowolnie wiele","Żadnej","Jedną","Dwie, jeśli są abstrakcyjne"],
                correct: 2
            },
            {
                question: "Ile interfejsów może implementować klasa Apex?",
                options: ["Dokładnie jeden","Żadnego","Jeden tylko w trybie asynchronicznym","Wiele"],
                correct: 3
            },
            {
                question: "Co deklaruje interfejs Apex?",
                options: ["Wymagane operacje, które implementująca klasa musi udostępnić","Pola instancji i domyślne wartości bazy","Gotowy kod każdej implementacji","Zakres widoczności rekordów"],
                correct: 0
            },
            {
                question: "Czym różnią się virtual i abstract klasy?",
                options: ["virtual nie może mieć instancji, abstract zawsze ma","virtual pozwala rozszerzać, abstract wymaga uzupełnienia w podklasie","Są zawsze równoważne","abstract oznacza pole statyczne"],
                correct: 1
            },
            {
                question: "Co oznacza final dla pola?",
                options: ["Dostęp ma każdy Org","Pole jest zawsze zapisane w bazie","Po przypisaniu nie można mu przypisać nowej wartości","Podklasa musi nadpisać pole"],
                correct: 2
            },
            {
                question: "Czym jest przeciążenie metody?",
                options: ["Nadpisanie metody w podklasie","Metoda bez parametrów","Wywołanie metody asynchronicznie","Kilka metod o tej samej nazwie i różnych listach parametrów"],
                correct: 3
            },
            {
                question: "Czym różnią się private i protected?",
                options: ["private ogranicza dostęp do klasy, protected obejmuje też klasy potomne","private jest dostępne w każdym Org-u","protected oznacza publiczne REST API","Nie różnią się"],
                correct: 0
            },
            {
                question: "Co oznacza global w Apex?",
                options: ["Dostęp tylko w obrębie jednej metody","Szerszą widoczność, także poza bieżącą organizacją w odpowiednich kontekstach","Wykonanie kodu w tle","Pominięcie wszystkich limitów"],
                correct: 1
            },
        ],
    },
    {
        name: "Apex — DML, SOQL i triggery",
        questions: [
            {
                question: "Do czego służy DML w Apex?",
                options: ["Do wyszukiwania tekstu w wielu obiektach","Do renderowania komponentów LWC","Do tworzenia, aktualizowania i usuwania rekordów","Do definiowania uprawnień użytkownika"],
                correct: 2
            },
            {
                question: "Która instrukcja DML tworzy nowy rekord?",
                options: ["select","query","find","insert"],
                correct: 3
            },
            {
                question: "Która operacja DML przywraca dostępny rekord z Recycle Bin?",
                options: ["undelete","restoreAll","recover","reinsert"],
                correct: 0
            },
            {
                question: "Jak działa upsert?",
                options: ["Zawsze tworzy nowy rekord","Aktualizuje dopasowany rekord albo tworzy nowy","Usuwa rekordy zduplikowane","Pobiera rekordy do listy"],
                correct: 1
            },
            {
                question: "Na czym może opierać się dopasowanie w upsert?",
                options: ["Wyłącznie na polu Name","Na nazwie klasy Apex","Na Id lub wskazanym polu External ID","Na kolejności rekordów w liście"],
                correct: 2
            },
            {
                question: "Kiedy samo utworzenie obiektu Account w pamięci zapisuje go do bazy?",
                options: ["Zawsze natychmiast","Po przypisaniu pola Name","Po zakończeniu metody","Nie zapisuje; potrzebna jest operacja insert"],
                correct: 3
            },
            {
                question: "Co zapewnia Database.insert(records, false)?",
                options: ["Możliwość częściowego powodzenia dla rekordów zbioru","Wyłączenie walidacji dla całej organizacji","Wykonanie zapytania SOQL","Automatyczne cofnięcie udanych zapisów"],
                correct: 0
            },
            {
                question: "Gdzie odczytuje się szczegóły nieudanego Database.SaveResult?",
                options: ["Z Trigger.old","Z getErrors() wyniku zapisu","Z keySet()","Z AuraHandledException"],
                correct: 1
            },
            {
                question: "Do czego służy Database.setSavepoint()?",
                options: ["Do zatwierdzenia transakcji","Do zachowania stanu static między transakcjami","Do wyznaczenia punktu, do którego można wycofać zmiany transakcji","Do ograniczenia zapytania SOQL"],
                correct: 2
            },
            {
                question: "Co robi Database.rollback(savepoint)?",
                options: ["Cofa dowolną wcześniej zatwierdzoną transakcję","Omija reguły walidacyjne","Usuwa rekord z Recycle Bin na stałe","Wycofuje niezakończone zmiany do punktu zapisu w transakcji"],
                correct: 3
            },
            {
                question: "Do czego służy SOQL?",
                options: ["Do pobierania rekordów Salesforce i wskazanych pól","Do modyfikowania CSS komponentu","Do wyszukiwania tekstu w dowolnym pliku","Do konfiguracji użytkowników"],
                correct: 0
            },
            {
                question: "Do czego służy SOSL?",
                options: ["Do aktualizacji jednego wskazanego pola","Do wyszukiwania tekstu w rekordach różnych obiektów","Do tworzenia obiektów niestandardowych","Do sortowania raportów"],
                correct: 1
            },
            {
                question: "Który wybór poprawnie odróżnia SOQL i SOSL?",
                options: ["SOQL służy do zapisu, SOSL do usuwania","SOQL działa tylko w LWC, SOSL tylko w Flow","SOQL wybiera rekordy według obiektu i pól, SOSL wyszukuje tekst w wielu obiektach","To dwie nazwy tej samej składni"],
                correct: 2
            },
            {
                question: "Jak obsłużyć zapytanie SOQL, które może zwrócić wiele rekordów?",
                options: ["Przypisać wynik do pojedynczego Id","Użyć pola static","Zwrócić wynik jako CSS","Przypisać wynik do List"],
                correct: 3
            },
            {
                question: "Dlaczego trzeba sprawdzić, czy lista wyników SOQL jest pusta?",
                options: ["Zapytanie może zwrócić zero rekordów","SOQL zawsze zwraca jeden rekord","Pusta lista oznacza błąd składni","Platforma usuwa pustą listę automatycznie"],
                correct: 0
            },
            {
                question: "Co umożliwia bind variable w SOQL?",
                options: ["Pominięcie uprawnień do obiektu","Przekazanie wartości bez ręcznego składania jej w tekst zapytania","Zamianę SOQL na SOSL","Zapisanie wyniku jako metadanych"],
                correct: 1
            },
            {
                question: "Jakie ryzyko wiąże się ze składaniem zapytania SOQL z nieoczyszczonego tekstu użytkownika?",
                options: ["Liczbę pól obiektu","Widoczność komponentu na stronie","Ryzyko błędów formatowania i wstrzyknięcia zapytania","Dostępność sandboxa"],
                correct: 2
            },
            {
                question: "Co robi klauzula WHERE w SOQL?",
                options: ["Definiuje kolejność pól w obiekcie","Tworzy nową relację","Aktualizuje rekordy","Ogranicza zwracane rekordy warunkiem"],
                correct: 3
            },
            {
                question: "Do czego służy agregacja w SOQL?",
                options: ["Do podsumowania wartości, np. sumy lub liczby rekordów","Do aktualizowania CSS","Do nadawania uprawnień","Do wywoływania Flow"],
                correct: 0
            },
            {
                question: "Co zapewnia FOR UPDATE w zapytaniu SOQL?",
                options: ["Zapisuje wyniki do pliku","Blokuje znalezione rekordy do edycji w bieżącej transakcji","Aktualizuje wszystkie pola","Tworzy punkt zapisu"],
                correct: 1
            },
            {
                question: "Kiedy uruchamia się Apex Trigger?",
                options: ["Wyłącznie po kliknięciu komponentu LWC","Tylko podczas ręcznego wdrożenia","W odpowiedzi na zdarzenia dotyczące rekordów","Po każdym odświeżeniu dashboardu"],
                correct: 2
            },
            {
                question: "Kiedy przydaje się trigger before insert?",
                options: ["Gdy trzeba wysłać raport po zapisie","Gdy trzeba pobrać plik CSS","Gdy należy usunąć użytkownika","Gdy trzeba sprawdzić lub zmienić dane przed zapisem"],
                correct: 3
            },
            {
                question: "Co zwykle umożliwia trigger after insert?",
                options: ["Reakcję po utworzeniu rekordu, np. aktualizację powiązanych danych","Edycję danych przed ich walidacją","Pominięcie transakcji","Zamianę rekordu na metadane"],
                correct: 0
            },
            {
                question: "Dlaczego trigger powinien obsługiwać kolekcję rekordów?",
                options: ["Trigger zawsze otrzymuje pustą listę","Operacja zbiorcza może uruchomić go dla wielu rekordów naraz","Apex nie obsługuje pojedynczych rekordów","Każdy rekord ma osobny Org"],
                correct: 1
            },
            {
                question: "Co robi addError() wywołane dla rekordu w triggerze?",
                options: ["Przywraca rekord z kosza","Zapisuje ostrzeżenie bez wpływu na zapis","Blokuje zapis wskazanego rekordu","Uruchamia asynchroniczny Flow"],
                correct: 2
            },
        ],
    },
    {
        name: "Lightning Web Components",
        questions: [
            {
                question: "Z jakich podstawowych technologii buduje się LWC?",
                options: ["Apex, SQL i XML wyłącznie","Java, JSP i WAR","Flow, SOSL i CSV","HTML, JavaScript i CSS"],
                correct: 3
            },
            {
                question: "Jaki element zawiera główny szablon HTML LWC?",
                options: ["<template>","<layout>","<component>","<view>"],
                correct: 0
            },
            {
                question: "Do czego służy plik .html komponentu LWC?",
                options: ["Do definiowania triggera","Do definiowania widoku i struktury interfejsu","Do konfiguracji roli użytkownika","Do zapisywania wyników SOQL"],
                correct: 1
            },
            {
                question: "Jaka jest typowa rola pliku .css w LWC?",
                options: ["Wywoływanie operacji DML","Deklarowanie pól Apex","Stylizowanie komponentu","Konfigurowanie raportów"],
                correct: 2
            },
            {
                question: "Czym różni się Shadow DOM od Virtual DOM?",
                options: ["Shadow DOM jest wyłącznie kopią danych Salesforce","Virtual DOM jest natywnym mechanizmem izolacji przeglądarki","Oba pojęcia oznaczają to samo","Shadow DOM kapsułkuje poddrzewo DOM, a Virtual DOM wspiera strategię aktualizacji UI"],
                correct: 3
            },
            {
                question: "Co oznacza zapis value={name} w szablonie LWC?",
                options: ["Wartość jest przekazywana z JavaScript do szablonu","Pole name zawsze aktualizuje się dwukierunkowo","Komponent wywołuje Apex synchronicznie","Wartość jest zapisywana do bazy"],
                correct: 0
            },
            {
                question: "Jak obsłużyć zmianę wartości wpisywanej przez użytkownika w polu LWC?",
                options: ["Oczekiwać automatycznego dwukierunkowego wiązania","Odczytać zdarzenie wejściowe i zaktualizować stan w JavaScript","Dodać pole do Shadow DOM ręcznie","Wywołać Trigger.new"],
                correct: 1
            },
            {
                question: "Do czego służy @api w LWC?",
                options: ["Do subskrypcji na Platform Event","Do definiowania prywatnego pola CSS","Do udostępnienia publicznej właściwości lub metody komponentu","Do wywoływania zapytania SOSL"],
                correct: 2
            },
            {
                question: "Co powinno zrobić dziecko LWC, gdy chce zmienić stan należący do rodzica?",
                options: ["Bezpośrednio nadpisać prywatny stan rodzica","Zmienić DOM rodzica bez jego wiedzy","Zapisać wartość do Trigger.old","Zgłosić zamiar zdarzeniem i pozwolić rodzicowi zaktualizować stan"],
                correct: 3
            },
            {
                question: "Co powinno zawierać zdarzenie dziecka LWC, jeżeli rodzic potrzebuje szczegółów akcji?",
                options: ["Potrzebne dane przekazane w szczegółach zdarzenia","Hasło użytkownika w nazwie zdarzenia","Cały prywatny stan rodzica","Instrukcję SOQL do wykonania w przeglądarce"],
                correct: 0
            },
            {
                question: "Jak opisać typowy przepływ danych między komponentami rodzic-dziecko?",
                options: ["Właściwości i zdarzenia zawsze płyną tylko w dół","Dane płyną w dół właściwościami, zdarzenia informują w górę","Dziecko bezpośrednio nadpisuje stan rodzica","Dane są współdzielone wyłącznie przez CSS"],
                correct: 1
            },
            {
                question: "Kiedy Lightning Message Service jest przydatny?",
                options: ["Gdy komponent zmienia kolor przycisku","Gdy Apex musi wykonać insert","Gdy niezależne komponenty Lightning muszą wymieniać wiadomości","Gdy raport wymaga grupowania"],
                correct: 2
            },
            {
                question: "Co należy zrobić z subskrypcją LMS przy odłączeniu komponentu?",
                options: ["Zachować ją na zawsze","Przenieść ją do arkusza CSS","Zamienić ją na rekord Salesforce","Zwolnić ją, aby zakończyć niepotrzebny odbiór wiadomości"],
                correct: 3
            },
            {
                question: "Do czego służy connectedCallback()?",
                options: ["Do reakcji na podłączenie komponentu do DOM","Do obsługi zapisu rekordu Apex","Do usuwania pola z obiektu","Do inicjalizacji raportu"],
                correct: 0
            },
            {
                question: "Kiedy przydaje się disconnectedCallback()?",
                options: ["Do przekazania właściwości rodzicowi","Do sprzątania zasobów, np. anulowania subskrypcji","Do tworzenia nowego Org-u","Do definiowania szablonu HTML"],
                correct: 1
            },
            {
                question: "Co jest celem @wire w LWC?",
                options: ["Zapisanie pliku CSS do bazy","Utworzenie rekordu bez serwera","Udostępnienie reaktywnych danych z obsługiwanej usługi","Pominięcie cyklu życia komponentu"],
                correct: 2
            },
            {
                question: "Jak powinna być oznaczona metoda Apex wywoływana przez @wire?",
                options: ["@future","@isTest","@InvocableVariable","@AuraEnabled(cacheable=true)"],
                correct: 3
            },
            {
                question: "Jak przekazuje się argumenty do metody Apex z LWC?",
                options: ["Obiektem, którego nazwy właściwości odpowiadają parametrom metody","Jako tekst SQL doklejony do adresu","Przez globalne pola CSS","Przez Trigger.new"],
                correct: 0
            },
            {
                question: "Kiedy preferować Lightning Data Service?",
                options: ["Gdy trzeba utworzyć klasę OSGi","Gdy standardowa operacja na rekordzie może być wykonana przez usługę danych","Gdy komponent nie używa danych Salesforce","Gdy trzeba zastąpić wszystkie testy"],
                correct: 1
            },
            {
                question: "Który adapter LDS odczytuje rekord według Id?",
                options: ["updateRecord","getObjectInfo","getRecord","createRecord"],
                correct: 2
            },
            {
                question: "Do czego służy updateRecord z UI API?",
                options: ["Do pobierania wszystkich obiektów w Org-u","Do tworzenia raportu","Do publikacji zdarzenia LMS","Do aktualizacji rekordu z poziomu komponentu Lightning"],
                correct: 3
            },
            {
                question: "Co oznacza Promise zwracane przez updateRecord?",
                options: ["Operacja jest asynchroniczna i jej wynik można obsłużyć","Rekord został zapisany synchronicznie przed wywołaniem","Wartość jest zawsze błędem","LDS nie może odświeżać danych"],
                correct: 0
            },
            {
                question: "Dlaczego warto warunkowo renderować dane po sprawdzeniu account.data?",
                options: ["Aby wyłączyć wszystkie błędy sieciowe","Aby nie odwoływać się do danych przed ich udostępnieniem","Aby ukryć uprawnienia rekordu","Aby wymusić odświeżanie strony"],
                correct: 1
            },
            {
                question: "Jak poprawnie renderować treść pochodzącą od użytkownika?",
                options: ["Zawsze jako surowy HTML","Jako kod Apex","Jako bezpiecznie renderowaną wartość, bez niebezpiecznej interpolacji HTML","Wyłącznie w atrybucie style"],
                correct: 2
            },
            {
                question: "Co należy zrobić przed użyciem pola zwróconego przez Apex?",
                options: ["Założyć, że każda odpowiedź jest poprawna","Wyłączyć uprawnienia FLS","Wczytać ponownie całą aplikację","Sprawdzić dostępność danych i obsłużyć możliwy błąd"],
                correct: 3
            },
            {
                question: "Czy samo wdrożenie LWC zawsze dodaje komponent do strony?",
                options: ["Nie, komponent może wymagać umieszczenia na stronie lub udostępnienia jej użytkownikom","Tak, każda klasa pojawia się na każdej stronie","Nie, bo LWC nie może działać w interfejsie","Tak, jeśli ma plik CSS"],
                correct: 0
            },
            {
                question: "Co ułatwia ponowne użycie komponentu LWC?",
                options: ["Bezpośredni dostęp do prywatnego stanu rodzica","Jasna odpowiedzialność i stabilny interfejs publiczny","Kopiowanie implementacji w każdym widoku","Zależność od konkretnego układu strony"],
                correct: 1
            },
            {
                question: "Jak ograniczyć niepotrzebne aktualizacje w interfejsie LWC?",
                options: ["Tworzyć jak najwięcej elementów DOM","Odświeżać całą stronę po każdej zmianie","Unikać zbędnych zmian stanu i renderowania dużej liczby elementów","Wysyłać te same dane wieloma kanałami"],
                correct: 2
            },
            {
                question: "Dlaczego źródło prawdy dla współdzielonego stanu warto ograniczyć?",
                options: ["Aby stan był przechowywany w każdym komponencie osobno","Aby wyłączyć komunikację","Aby każda zmiana wymagała restartu Org-u","Łatwiej ustalić, który element odpowiada za aktualizację danych"],
                correct: 3
            },
            {
                question: "Co jest ryzykiem przekazywania tych samych danych wieloma kanałami?",
                options: ["Trudność ustalenia, która wartość jest aktualna","Automatyczne wyłączenie LDS","Utrata wszystkich zdarzeń DOM","Zmiana typu pola Salesforce"],
                correct: 0
            },
        ],
    },
    {
        name: "Flow i automatyzacja danych",
        questions: [
            {
                question: "Czym jest Salesforce Flow?",
                options: ["Językiem programowania zastępującym Apex","Deklaratywnym mechanizmem automatyzacji procesów","Typem relacji między rekordami","Frameworkiem komponentów przeglądarki"],
                correct: 1
            },
            {
                question: "Do czego służy Flow Builder?",
                options: ["Do pisania wyłącznie stylów CSS","Do zarządzania instancjami JVM","Do graficznego tworzenia i konfigurowania przepływów","Do eksportowania kodu do SQL"],
                correct: 2
            },
            {
                question: "Który typ Flow prowadzi użytkownika przez ekrany?",
                options: ["Autolaunched Flow","Schedule-Triggered Flow","Platform Event-Triggered Flow","Screen Flow"],
                correct: 3
            },
            {
                question: "Który typ Flow nie wyświetla ekranów i wymaga wywołania przez inny mechanizm?",
                options: ["Autolaunched Flow","Screen Flow","Dashboard Flow","Record Page Flow"],
                correct: 0
            },
            {
                question: "Kiedy uruchamia się Record-Triggered Flow?",
                options: ["Wyłącznie według kalendarza","W reakcji na utworzenie lub aktualizację rekordu","Po każdym otwarciu App Launcher","Po wdrożeniu klasy Apex"],
                correct: 1
            },
            {
                question: "Do czego nadaje się before-save Record-Triggered Flow?",
                options: ["Do wysyłania powiadomień po zakończeniu transakcji","Do tworzenia dashboardów","Do szybkiej zmiany pól rekordu, który jest właśnie zapisywany","Do wyświetlania formularza w portalu"],
                correct: 2
            },
            {
                question: "Kiedy wybrać after-save Flow?",
                options: ["Gdy należy zmienić pole przed zapisem","Gdy nie ma rekordu wyzwalającego","Gdy trzeba zdefiniować rolę","Gdy dalsze działanie dotyczy innych rekordów lub powiadomień"],
                correct: 3
            },
            {
                question: "Jak uruchamia się Schedule-Triggered Flow?",
                options: ["Według harmonogramu dla rekordów spełniających kryteria","Po odebraniu zdarzenia DOM","Wyłącznie po kliknięciu użytkownika","Przy każdej zmianie klasy Apex"],
                correct: 0
            },
            {
                question: "Jak uruchamia się Platform Event-Triggered Flow?",
                options: ["Po kliknięciu przycisku w Screen Flow","Po odebraniu zdarzenia platformowego","Według kolejności pól w formularzu","Po każdym zapisie dashboardu"],
                correct: 1
            },
            {
                question: "Do czego służy Subflow?",
                options: ["Do otwarcia podstrony w iframe","Do tworzenia podrekordu automatycznie","Do wywołania innego Flow i ponownego użycia jego logiki","Do zatrzymania wszystkich triggerów"],
                correct: 2
            },
            {
                question: "Co robi element Get Records?",
                options: ["Tworzy nowy rekord","Usuwa kolekcję z pamięci","Wyświetla formularz użytkownikowi","Wyszukuje rekordy według określonych kryteriów"],
                correct: 3
            },
            {
                question: "Który element Flow rozgałęzia ścieżkę na podstawie warunków?",
                options: ["Decision","Assignment","Get Records","Screen"],
                correct: 0
            },
            {
                question: "Do czego służy Assignment?",
                options: ["Do wyszukiwania rekordów w bazie","Do przypisania wartości do zmiennej lub pola rekordu","Do uruchomienia harmonogramu","Do obsługi CSS"],
                correct: 1
            },
            {
                question: "Jak działa element Loop?",
                options: ["Sortuje rekordy w bazie bez pobierania","Wywołuje Flow tylko raz","Przetwarza kolejno elementy kolekcji","Łączy dwa Org-i"],
                correct: 2
            },
            {
                question: "Czym różnią się Collection Filter i Get Records?",
                options: ["Get Records filtruje tylko HTML","Filter zapisuje rekordy, Get Records je usuwa","To te same elementy","Filter wybiera elementy z kolekcji już dostępnej w pamięci, Get Records pobiera rekordy"],
                correct: 3
            },
            {
                question: "Co robi Fault Connector?",
                options: ["Prowadzi do zaplanowanej ścieżki obsługi błędu","Gwarantuje, że błąd nie wystąpi","Cofa każdą zatwierdzoną transakcję","Zastępuje wszystkie Decision"],
                correct: 0
            },
            {
                question: "Czy zmienna Flow jest trwałym zapisem danych?",
                options: ["Tak, każda zmienna jest automatycznie rekordem","Nie, jej wartość należy do wykonania Flow, chyba że zapisze się ją do rekordu","Tak, jest globalna dla Org-u","Nie, zmienne mogą być tylko stałymi"],
                correct: 1
            },
            {
                question: "Czym różnią się zasoby Variable i Constant?",
                options: ["Constant przechowuje rekordy, Variable tylko tekst","Variable jest trwała, Constant jest tymczasowa","Variable może się zmieniać, Constant przechowuje niezmienną wartość w trakcie Flow","Nie różnią się"],
                correct: 2
            },
            {
                question: "Kiedy Flow i Apex mogą współpracować?",
                options: ["Wyłącznie gdy oba są w osobnych Org-ach","Nigdy, bo są wzajemnie wykluczające","Tylko podczas edycji CSS","Flow może wywołać kod Apex, gdy proces wymaga takiej logiki"],
                correct: 3
            },
            {
                question: "Dlaczego należy pobierać w Flow tylko potrzebne rekordy i pola?",
                options: ["Aby ograniczyć zbędne przetwarzanie i uwzględnić limity platformy","Aby ominąć bezpieczeństwo Salesforce","Aby wymusić zapis każdej zmiennej","Aby wyłączyć wszystkie błędy"],
                correct: 0
            },
        ],
    },
    {
        name: "Raportowanie, CRM Analytics i AI",
        questions: [
            {
                question: "Czym jest raport Salesforce?",
                options: ["Pojedynczym rekordem bez kryteriów","Zapisanym artefaktem określającym źródło, filtry i sposób prezentacji danych","Zawsze wykresem bez tabeli","Kluczem do dostępu do Org-u"],
                correct: 1
            },
            {
                question: "Co określa Report Type?",
                options: ["Kolor każdego wykresu","Poziom sesji użytkownika","Dostępne źródłowe obiekty, pola i zakres rekordów raportu","Kolejność wykonywania triggerów"],
                correct: 2
            },
            {
                question: "Czym różni się filtr raportu od grupowania?",
                options: ["Filtr zmienia kolejność, grupowanie usuwa rekordy","Filtr tworzy pola, grupowanie ustala uprawnienia","Nie ma różnicy","Filtr wybiera rekordy, grupowanie dzieli wybrane rekordy na kategorie"],
                correct: 3
            },
            {
                question: "Który układ raportu grupuje dane jednocześnie według wierszy i kolumn?",
                options: ["Matrix","Tabular","Summary","Joined"],
                correct: 0
            },
            {
                question: "Który układ raportu przedstawia płaską listę bez grupowania?",
                options: ["Matrix","Tabular","Joined","Summary"],
                correct: 1
            },
            {
                question: "Co umożliwia Custom Report Type?",
                options: ["Zmianę poziomu FLS użytkownika","Tworzenie Apex Triggera","Zdefiniowanie obiektu głównego, powiązanych obiektów i dostępnych pól","Ustawienie harmonogramu Flow"],
                correct: 2
            },
            {
                question: "Czy dostęp do folderu raportu automatycznie przyznaje dostęp do wszystkich jego danych?",
                options: ["Tak, folder zawsze omija FLS","Tak, jeśli raport jest publiczny","Nie, foldery nie przechowują raportów","Nie, dostęp do rekordów i pól zależy także od uprawnień użytkownika"],
                correct: 3
            },
            {
                question: "Do czego służy Historical Trending?",
                options: ["Do porównywania historii wybranych pól w czasie","Do zapisywania całej bazy w pliku","Do aktualizacji rekordów przez Flow","Do wykrywania błędów składni"],
                correct: 0
            },
            {
                question: "Jak Reporting Snapshot zapisuje dane?",
                options: ["Zmienia dane źródłowe raportu","Zapisuje wyniki raportu jako rekordy w obiekcie docelowym","Dodaje wersję do Salesforce Id","Zamienia wszystkie rekordy w dashboard"],
                correct: 1
            },
            {
                question: "Jaka jest różnica między Historical Trending a Reporting Snapshot?",
                options: ["Pierwszy służy tylko do tworzenia wykresu, drugi do profili","Oba są identycznym mechanizmem","Pierwszy śledzi wybrane pola, drugi zapisuje wyniki raportu do obiektu","Snapshot przechowuje wyłącznie metadane"],
                correct: 2
            },
            {
                question: "Z czego korzystają komponenty dashboardu jako źródła danych?",
                options: ["Z plików CSS","Z profili użytkowników","Z historii commitów","Z raportów Salesforce"],
                correct: 3
            },
            {
                question: "Co określa Running User dashboardu?",
                options: ["Kontekst uprawnień używany do generowania danych dashboardu","Osobę, która edytowała jego kolory","Właściciela raportu źródłowego","Użytkownika tworzącego Salesforce Id"],
                correct: 0
            },
            {
                question: "Jak działa Dynamic Dashboard?",
                options: ["Zawsze używa jednego stałego administratora","Pokazuje dane w kontekście aktualnie przeglądającego użytkownika","Nie korzysta z raportów","Zawsze odświeża się według harmonogramu"],
                correct: 1
            },
            {
                question: "Co robi filtr dashboardu?",
                options: ["Zmienia konfigurację OWD","Dodaje rekord do obiektu","Pozwala interaktywnie zawęzić dane prezentowane przez obsługujące go komponenty","Ustala pola w Report Type"],
                correct: 2
            },
            {
                question: "Czym jest Dataset w CRM Analytics?",
                options: ["Typ profilu użytkownika","Zestaw stylów LWC","Pojedynczy komponent dashboardu","Przygotowany zbiór danych do eksploracji i analizy"],
                correct: 3
            },
            {
                question: "Czym różnią się Dimension i Measure w analizie?",
                options: ["Dimension dzieli dane, Measure jest wartością mierzoną lub agregowaną","Dimension jest liczbą, Measure zawsze nazwą","Dimension to wykres, Measure to raport","Nie różnią się"],
                correct: 0
            },
            {
                question: "Do czego służy Lens w CRM Analytics?",
                options: ["Do zarządzania uprawnieniami","Do interaktywnej eksploracji datasetu","Do uruchamiania Apex Triggerów","Do zapisywania pól w obiekcie"],
                correct: 1
            },
            {
                question: "Jaką rolę pełni Recipe w CRM Analytics?",
                options: ["Przyznaje dostęp do rekordów","Tworzy niestandardowe elementy HTML","Wizualnie przygotowuje i przekształca dane","Uruchamia kod asynchroniczny"],
                correct: 2
            },
            {
                question: "Co oznacza Outcome Variable w modelu nadzorowanym?",
                options: ["Każdą cechę wejściową","Zbiór raportów","Metrykę dashboardu","Wynik, który model ma przewidywać"],
                correct: 3
            },
            {
                question: "Dlaczego wynik modelu predykcyjnego nie jest pewnością co do przyszłości?",
                options: ["Model opisuje wzorce z danych, a korelacja nie dowodzi przyczynowości","Model zawsze używa wyłącznie danych przyszłych","Prediction jest identyczna z rekordem","Model nie jest oceniany przed wdrożeniem"],
                correct: 0
            },
        ],
    },
    {
        name: "Bezpieczeństwo i wielodostępność",
        questions: [
            {
                question: "Co określa licencja użytkownika?",
                options: ["Dostęp do każdego rekordu","Maksymalny zakres funkcji i typów dostępu","Kolejność wykonywania Flow","Nazwa profilu"],
                correct: 1
            },
            {
                question: "Jaki jest typowy zakres profilu Salesforce?",
                options: ["Hierarchia właścicieli rekordów","Wyłącznie widoczność dashboardów","Podstawowy zestaw uprawnień użytkownika","Lista danych w Data Cloud"],
                correct: 2
            },
            {
                question: "Do czego służy Permission Set Group?",
                options: ["Do tworzenia relacji między obiektami","Do nadania licencji wszystkim użytkownikom","Do określenia struktury raportu","Do grupowania zestawów uprawnień potrzebnych danej funkcji"],
                correct: 3
            },
            {
                question: "Czy przyznanie dostępu do obiektu oznacza dostęp do wszystkich jego rekordów?",
                options: ["Nie, dostęp do poszczególnych rekordów jest kontrolowany osobno","Tak, CRUD zawsze znosi ograniczenia rekordowe","Tak, jeśli użytkownik ma profil","Nie, ponieważ CRUD dotyczy tylko pól"],
                correct: 0
            },
            {
                question: "Na jakie pytanie odpowiada CRUD?",
                options: ["Które konkretne rekordy widzi?","Czy użytkownik może wykonać operację na typie obiektu?","Które pola może odczytać?","Który dashboard otwiera?"],
                correct: 1
            },
            {
                question: "Na jakie pytanie odpowiada FLS?",
                options: ["Czy użytkownik może zalogować się do Org-u?","Które rekordy są w koszu?","Które pola użytkownik może odczytać lub edytować?","Czy aplikacja jest SaaS?"],
                correct: 2
            },
            {
                question: "Co określa OWD?",
                options: ["Dostępność metod Apex","Układ pól w raporcie","Sposób renderowania LWC","Bazowy poziom dostępu do rekordów w organizacji"],
                correct: 3
            },
            {
                question: "Co oznacza OWD Private?",
                options: ["Dostęp do rekordu jest domyślnie ograniczony, z wyjątkami przez udostępnianie","Każdy użytkownik może edytować wszystkie rekordy","Rekord jest ukryty także przed właścicielem","Pola obiektu są automatycznie szyfrowane"],
                correct: 0
            },
            {
                question: "Jaki jest typowy skutek Sharing Rule?",
                options: ["Odbiera dostęp nadany przez OWD","Rozszerza dostęp do rekordów wybranej grupie","Zmienia uprawnienia CRUD","Ukrywa pole na stronie"],
                correct: 1
            },
            {
                question: "Czy ukrycie pola w Page Layout zabezpiecza je przed odczytem przez API?",
                options: ["Tak, Page Layout jest jedynym mechanizmem bezpieczeństwa","Tak, ale wyłącznie w Sandbox","Nie, do ochrony pola służy FLS i właściwe sprawdzanie w kodzie","Nie, ponieważ Salesforce nie ma dostępu do pól"],
                correct: 2
            },
            {
                question: "Co zapewnia with sharing w klasie Apex?",
                options: ["Automatyczne wymuszenie wszystkich CRUD/FLS","Ominięcie OWD","Wykonanie kodu bez limitów","Respektowanie dostępu rekordowego w odpowiednim kontekście"],
                correct: 3
            },
            {
                question: "Czy with sharing samo egzekwuje CRUD i FLS?",
                options: ["Nie, te uprawnienia trzeba uwzględnić osobno","Tak, zawsze wymusza wszystkie poziomy","Tak, ale tylko dla rekordów Case","Nie, wyłącza kontrolę rekordów"],
                correct: 0
            },
            {
                question: "Co robi WITH USER_MODE w SOQL?",
                options: ["Wykonuje zapytanie jako administrator bez ograniczeń","Egzekwuje odpowiednie uprawnienia użytkownika przy zapytaniu","Zapisuje wynik w metadanych","Omija wszystkie reguły udostępniania"],
                correct: 1
            },
            {
                question: "Do czego służy Security.stripInaccessible?",
                options: ["Do usuwania rekordów z bazy","Do zmiany licencji użytkownika","Do usunięcia z danych pól niedostępnych dla danego kontekstu","Do filtrowania klas Apex"],
                correct: 2
            },
            {
                question: "Dlaczego Apex wywoływany z LWC powinien walidować wejście?",
                options: ["Komponent zawsze wysyła poprawne dane","Walidacja jest wykonywana tylko w CSS","Dane wejściowe są metadanymi","Żądanie można wywołać z parametrami innymi niż te z interfejsu"],
                correct: 3
            },
            {
                question: "Co oznacza zasadę least privilege?",
                options: ["Przyznawanie wyłącznie uprawnień niezbędnych do pracy","Nadawanie wszystkim uprawnień administratora","Używanie wyłącznie licencji bez profilu","Ukrywanie wszystkich rekordów"],
                correct: 0
            },
            {
                question: "Czym jest multi-tenant w kontekście Salesforce?",
                options: ["Wszyscy klienci mają dostęp do wspólnych rekordów","Wspólna platforma obsługuje wielu klientów z logiczną izolacją Org-ów","Każdy Org musi mieć osobny fizyczny serwer","Wielu użytkowników używa jednego profilu"],
                correct: 1
            },
            {
                question: "Czym różnią się Org i instance?",
                options: ["Org to fizyczna maszyna, instance to profil","Są synonimami","Org to odrębne środowisko klienta, instance to środowisko infrastrukturalne obsługujące organizacje","Instance to rekord, Org to pole"],
                correct: 2
            },
            {
                question: "Po co istnieją Governor Limits?",
                options: ["Aby ograniczyć liczbę kategorii quizu","Aby wymusić jedną klasę na Org","Aby zastąpić testy","Aby kontrolować użycie współdzielonych zasobów platformy"],
                correct: 3
            },
            {
                question: "Co oznacza przekroczenie limitu w transakcji Apex?",
                options: ["Może zakończyć transakcję błędem, dlatego operacje należy projektować zbiorczo","Zawsze zwiększa limity automatycznie","Usuwa tylko bieżący rekord i kontynuuje bez wyjątku","Nie ma wpływu na wykonanie"],
                correct: 0
            },
        ],
    },
    {
        name: "Style architektoniczne",
        questions: [
            {
                question: "Co opisuje styl architektoniczny?",
                options: ["Konkretny język programowania","Powtarzalny sposób organizacji elementów, odpowiedzialności i komunikacji systemu","Zestaw instrukcji SQL","Wyłącznie sposób rozmieszczenia przycisków"],
                correct: 1
            },
            {
                question: "Jak architektura warstwowa dzieli aplikację?",
                options: ["Na zdarzenia i ich odbiorców","Na rdzeń i wtyczki","Na poziome warstwy o odrębnych rolach technicznych","Na rekordy i pola"],
                correct: 2
            },
            {
                question: "Co oznacza lej architektoniczny (architecture sinkhole)?",
                options: ["Warstwa danych odrzuca każdy zapis","Filtry przetwarzają dane w pętli","System nie ma interfejsów","Żądania przechodzą przez warstwy pośrednie bez dodanej tam logiki"],
                correct: 3
            },
            {
                question: "Co wykonuje filtr w architekturze potokowej?",
                options: ["Ograniczone przetwarzanie danych i przekazanie wyniku dalej","Zarządza użytkownikami Org-u","Przechowuje wszystkie wtyczki","Koordynuje każdą usługę centralnie"],
                correct: 0
            },
            {
                question: "Czym jest potok w modelu pipes and filters?",
                options: ["Bazą współdzieloną przez usługi","Kanałem przekazującym wynik jednego kroku jako wejście następnego","Zbiorem uprawnień","Interfejsem komponentu UI"],
                correct: 1
            },
            {
                question: "Co jest rdzeniem architektury mikrojądra?",
                options: ["Centralna baza danych","Jeden długi potok","Mały system podstawowy z kontraktami rozszerzeń","Zestaw warstw prezentacji"],
                correct: 2
            },
            {
                question: "Czy wtyczka mikrojądra musi być osobną mikrousługą?",
                options: ["Tak, zawsze działa w osobnym kontenerze","Tak, musi mieć własną bazę","Nie, bo wtyczki są zawsze klasami","Nie, może być biblioteką, modułem lub osobnym procesem"],
                correct: 3
            },
            {
                question: "Co opisuje architektura bazująca na usługach?",
                options: ["Kilka większych usług dziedzinowych współpracujących przez interfejsy","Wyłącznie jeden proces bez granic","Przetwarzanie danych przez filtry bez usług","Komponenty UI z Shadow DOM"],
                correct: 0
            },
            {
                question: "Czy architektura bazująca na usługach zawsze wymaga wspólnej bazy?",
                options: ["Tak, wspólna baza jest obowiązkowa","Nie, dane mogą być wspólne lub rozdzielone zależnie od projektu","Tak, ale tylko dla danych historycznych","Nie, bo usługi nie mogą używać baz"],
                correct: 1
            },
            {
                question: "Co jest zdarzeniem w EDA?",
                options: ["Poleceniem, które musi wykonać wskazana usługa","Odpowiedzią na każde zapytanie synchroniczne","Informacją o fakcie, który już zaszedł","Zmianą typu pola"],
                correct: 2
            },
            {
                question: "Jaką rolę pełni broker w modelu zdarzeniowym?",
                options: ["Centralnie decyduje o każdym kroku procesu","Zastępuje producenta zdarzeń","Przechowuje profile użytkowników","Przekazuje zdarzenia zainteresowanym odbiorcom"],
                correct: 3
            },
            {
                question: "Czym w tym kontekście różni się mediator od brokera?",
                options: ["Mediator centralnie koordynuje kroki, broker pośredniczy w przekazywaniu komunikatów","Mediator tylko przechowuje pliki, broker uruchamia Apex","Broker zawsze zna cały proces, mediator nie","Nie ma różnicy"],
                correct: 0
            },
            {
                question: "Co jest typową jednostką architektury mikrousług?",
                options: ["Warstwa techniczna współdzielona przez cały system","Mała, autonomiczna usługa realizująca zdolność biznesową","Pojedynczy komponent CSS","Wspólny rekord danych"],
                correct: 1
            },
            {
                question: "Co oznacza bounded context w DDD?",
                options: ["Wspólny kontener wszystkich Org-ów","Limit liczby rekordów w raporcie","Granicę, wewnątrz której model i język domeny mają określone znaczenie","Warstwę abstrakcji przeglądarki"],
                correct: 2
            },
            {
                question: "Dlaczego mikrousługi nie mają automatycznie jednej transakcji atomowej?",
                options: ["CRUD nie działa w usługach","Każda usługa musi działać synchronicznie","Wspólne API zapewnia pełny rollback","Operacje wielu usług wymagają zaprojektowania spójności i kompensacji"],
                correct: 3
            },
            {
                question: "Co oznacza spójność ostateczna?",
                options: ["Różni odbiorcy mogą zaktualizować swoje dane w różnym czasie","Wszystkie usługi zapisują jednocześnie do jednej transakcji","Dane nigdy nie są replikowane","Każde żądanie zwraca wynik natychmiast"],
                correct: 0
            },
            {
                question: "Co powinna uwzględniać obsługa zdarzeń dostarczonych ponownie?",
                options: ["Założenie, że zdarzenie pojawi się dokładnie raz","Idempotencję odbiorcy i możliwe duplikaty","Brak logowania","Usunięcie kontraktu zdarzenia"],
                correct: 1
            },
            {
                question: "Czym różnią się orkiestracja i choreografia?",
                options: ["Orkiestracja jest asynchroniczna, choreografia zawsze synchroniczna","To synonimy","Orkiestracja ma centralnego koordynatora, choreografia opiera się na reakcjach usług na zdarzenia","Choreografia wymaga wspólnej bazy"],
                correct: 2
            },
            {
                question: "Co opisuje prawo Conwaya?",
                options: ["Każda usługa musi mieć jeden endpoint","Wszystkie zespoły muszą pracować w jednej warstwie","Architektura określa strukturę firmy","Systemy odzwierciedlają strukturę komunikacji organizacji, które je projektują"],
                correct: 3
            },
            {
                question: "Co oznacza heterogeniczność usług?",
                options: ["Usługi mogą używać różnych technologii, jeśli współpracują przez uzgodnione kontrakty","Każda usługa musi mieć inny protokół","Usługi nie mają interfejsów","Wszystkie usługi używają tej samej bazy"],
                correct: 0
            },
            {
                question: "Kiedy warto wybrać architekturę potokową?",
                options: ["Gdy każda odpowiedź wymaga natychmiastowej koordynacji","Gdy problem naturalnie składa się z kolejnych przekształceń danych","Gdy system ma tylko jedną tabelę","Gdy trzeba zarządzać hierarchią ról"],
                correct: 1
            },
            {
                question: "Jaką rolę pełni rejestr wtyczek w architekturze mikrojądra?",
                options: ["Przechowuje wyłącznie rekordy użytkowników","Zastępuje kontrakt każdej wtyczki","Pomaga wykrywać dostępne wtyczki, ich metadane i zależności","Wymusza wspólną bazę danych wszystkich usług"],
                correct: 2
            },
            {
                question: "Jaki jest koszt nadmiernej liczby warstw lub usług?",
                options: ["Zawsze szybsza odpowiedź systemu","Automatyczna izolacja błędów","Brak potrzeby testów kontraktowych","Większa złożoność komunikacji, wdrożeń i diagnozowania"],
                correct: 3
            },
            {
                question: "Czy jeden system może łączyć kilka stylów architektonicznych?",
                options: ["Tak, style mogą współistnieć na różnych poziomach systemu","Nie, system musi wybrać tylko jeden styl","Tak, ale tylko w Salesforce","Nie, bo style są językami programowania"],
                correct: 0
            },
            {
                question: "Co mierzy złożoność cyklomatyczna?",
                options: ["Liczbę usług w Org-u","Przybliżoną liczbę niezależnych ścieżek wykonania kodu","Liczbę rekordów w bazie","Ilość warstw interfejsu"],
                correct: 1
            },
        ],
    },
    {
        name: "zeszły rok",
        questions: [
            {
                question: "Który mechanizm buduje hierarchię dostępu do rekordów w Org-u?",
                options: ["Profile","Licencje","Role","Report Types"],
                correct: 2
            },
            {
                question: "Czym można rozszerzyć uprawnienia bazowe przypisane profilem?",
                options: ["Sharing Rules","Role Hierarchy","Page Layouts","Permission Sets"],
                correct: 3
            },
            {
                question: "Co opisuje pole typu Lookup?",
                options: ["Odniesienie do rekordu innego obiektu","Grupowanie wielu tabel w jedną","Pole tekstowe bez relacji","Dziedziczenie klasy Apex"],
                correct: 0
            },
            {
                question: "Jak Apex korzysta ze standardowych obiektów Salesforce?",
                options: ["Trzeba je instalować z AppExchange","Są dostępne jako typy platformy bez ręcznego importu","Nie są dostępne w kodzie","Każdy z nich trzeba zadeklarować jako klasę"],
                correct: 1
            },
            {
                question: "Co oznacza sufiks __c w nazwie Salesforce?",
                options: ["Odwołanie do powiązanego rekordu","Stałą w języku Apex","Obiekt lub pole niestandardowe","Typ relacji Lookup"],
                correct: 2
            },
            {
                question: "Co może określać kontekst wykonania Apex?",
                options: ["Hierarchię wszystkich Org-ów","Liczbę użytkowników licencji","Rodzaj raportu","Zakres życia stanu static i warunki uruchomienia kodu"],
                correct: 3
            },
            {
                question: "Czy Apex obsługuje dziedziczenie klas?",
                options: ["Tak, klasa może rozszerzyć klasę bazową","Nie, Apex nie obsługuje klas","Tylko w kodzie synchronicznym","Tylko dla triggerów"],
                correct: 0
            },
            {
                question: "Jaką postać ma Trigger.new w triggerze wielorekordowym?",
                options: ["Zawsze pojedynczy rekord","Kolekcję nowych rekordów","Zawsze tekst JSON","Obiekt dostępny tylko po usunięciu"],
                correct: 1
            },
            {
                question: "Do czego może odnosić się adnotacja @isTest?",
                options: ["Wyłącznie do triggera","Wyłącznie do pola obiektu","Do klasy testowej lub metody testowej","Do metody REST bez testu"],
                correct: 2
            },
            {
                question: "Jak dziecko LWC komunikuje się z rodzicem w typowym wzorcu?",
                options: ["Wywołuje prywatną metodę rodzica bezpośrednio","Zmienia DOM rodzica","Przekazuje mu @wire","Wysyła zdarzenie obsługiwane przez rodzica"],
                correct: 3
            },
            {
                question: "Który produkt Salesforce jest przeznaczony przede wszystkim do sprzedaży i zarządzania klientami?",
                options: ["Sales Cloud","Commerce Cloud","Marketing Cloud","Field Service"],
                correct: 0
            },
            {
                question: "Do czego służy AppExchange?",
                options: ["Do zarządzania hierarchią ról","Do wyszukiwania aplikacji i rozszerzeń Salesforce","Do monitorowania komunikacji między Org-ami","Do definiowania pól standardowych"],
                correct: 1
            },
            {
                question: "Co najtrafniej opisuje relację Master-Detail?",
                options: ["Zwykłe pole tekstowe z nazwą tabeli","Grupowanie dowolnych obiektów","Relację między rekordem nadrzędnym a zależnym rekordem podrzędnym","Kopię rekordu w innym Org-u"],
                correct: 2
            },
            {
                question: "Co oznacza __r w odwołaniu do pola relacyjnego obiektu niestandardowego?",
                options: ["Własny obiekt bez relacji","Stałą w Apex","Standardowe pole Name","Odwołanie relacyjne, np. Lookup lub Master-Detail"],
                correct: 3
            },
            {
                question: "Co reprezentuje transakcja DML w Apex?",
                options: ["Jednostkę pracy grupującą powiązane operacje danych","Operację natychmiastową i nieodwracalną","Wywołanie interfejsu użytkownika","Zapytanie wyszukujące tekst"],
                correct: 0
            },
            {
                question: "Czy można deklarować interfejsy w Apex?",
                options: ["Nie, interfejsy istnieją tylko w Javie","Tak, klasa może implementować interfejs","Wyłącznie w kodzie synchronicznym","Tylko w pliku LWC HTML"],
                correct: 1
            },
            {
                question: "Co zawiera Trigger.old w kontekście aktualizacji?",
                options: ["Nowe rekordy tworzone przez trigger","Zawsze pojedynczą wartość tekstową","Poprzednie wartości rekordów dostępne dla danego zdarzenia","Pola wszystkich obiektów w Org-u"],
                correct: 2
            },
            {
                question: "Jaki warunek dotyczy metody oznaczonej @future według materiału egzaminacyjnego?",
                options: ["Adnotację można stosować tylko do klasy","Metoda musi zwracać sObject","Metoda działa synchronicznie","Metoda musi być statyczna"],
                correct: 3
            },
            {
                question: "Jak rodzic LWC udostępnia właściwość dziecku?",
                options: ["Dziecko oznacza właściwość publiczną adnotacją @api","Rodzic wysyła zdarzenie w górę","Dziecko wywołuje Trigger.new","Rodzic odczytuje prywatne pola dziecka"],
                correct: 0
            },
            {
                question: "Który obszar zarządza cyklem życia komponentów w modelu kontenerowym?",
                options: ["Biblioteka ikon","Kontener","Arkusz CSS","Serwer raportów"],
                correct: 1
            },
            {
                question: "W jakim środowisku działa framework OSGi?",
                options: ["Bezpośrednio w przeglądarce","Wyłącznie w systemie operacyjnym bez JVM","Wewnątrz JVM","W silniku SOQL"],
                correct: 2
            },
            {
                question: "Jaka jest typowa postać modułu OSGi?",
                options: ["Pojedynczy plik CSS","Rekord Salesforce","Kontener Docker wymagany przez specyfikację","Bundle będący plikiem JAR z metadanymi"],
                correct: 3
            },
            {
                question: "Jak nazywa się obiekt zarządzany przez kontener CDI w Quarkus?",
                options: ["Bean","Bundle","Pod","Custom Element"],
                correct: 0
            },
            {
                question: "Który projekt jest implementacją frameworka OSGi?",
                options: ["Quarkus","Eclipse Equinox","Spring MVC","Lightning App Builder"],
                correct: 1
            },
            {
                question: "Która technologia jest przykładem frameworka Java projektowanego dla aplikacji cloud-native?",
                options: ["OSGi","Web Components","Quarkus","SOQL"],
                correct: 2
            },
            {
                question: "Który framework Java jest przykładem alternatywy dla Quarkus?",
                options: ["Shadow DOM","CRM Analytics","Apex","Spring"],
                correct: 3
            },
            {
                question: "Czym są Web Components?",
                options: ["Zestaw natywnych mechanizmów przeglądarkowych do tworzenia elementów wielokrotnego użytku","Komponenty dostępne wyłącznie w React","Usługa do zarządzania Org-ami","Zestaw typów pól Salesforce"],
                correct: 0
            },
            {
                question: "Do czego służy HTML <template> w Web Components?",
                options: ["Zawsze renderuje zawartość natychmiast","Przechowuje fragment struktury, który można sklonować i wstawić","Zastępuje Shadow DOM","Definiuje kontrolę dostępu"],
                correct: 1
            },
            {
                question: "Jaki mechanizm Web Components może kapsułkować poddrzewo DOM?",
                options: ["Virtual DOM","App Launcher","Shadow DOM","Apex Trigger"],
                correct: 2
            },
            {
                question: "Do której warstwy aplikacji należą typowo Web Components?",
                options: ["Warstwy fizycznej bazy danych","Warstwy licencji","Warstwy transportowej JVM","Warstwy prezentacji"],
                correct: 3
            },
            {
                question: "Jaki charakter ma główny podział w architekturze warstwowej?",
                options: ["Techniczny, np. prezentacja, logika i dostęp do danych","Wyłącznie geograficzny","Tylko podział według użytkownika","Podział według nazw rekordów"],
                correct: 0
            },
            {
                question: "W których modelach izolacji może wystąpić lej architektoniczny?",
                options: ["Tylko w otwartym modelu","W otwartym i zamkniętym modelu warstw","Tylko w zamkniętym modelu","W żadnym modelu warstwowym"],
                correct: 1
            },
            {
                question: "Który styl architektoniczny nie zakłada jednej centralnej bazy jako typowej cechy?",
                options: ["Architektura warstwowa","Architektura bazująca na usługach","Mikrousługi","Aplikacja z jednym modułem"],
                correct: 2
            },
            {
                question: "Jak można wdrożyć aplikację opartą na mikrojądrze?",
                options: ["Wyłącznie jako pojedynczy plik JAR","Wyłącznie jako mikrousługi","Tylko w przeglądarce","Monolitycznie albo rozproszenie, zależnie od implementacji"],
                correct: 3
            },
            {
                question: "Jakiego rodzaju podziału oczekuje się w architekturze bazującej na usługach?",
                options: ["Na większe obszary dziedzinowe","Na pojedyncze pola obiektu","Na wyłącznie techniczne warstwy UI","Na filtry jednego potoku"],
                correct: 0
            },
            {
                question: "Co zwykle przekazuje zdarzenia zainteresowanym procesorom w modelu choreografii?",
                options: ["Mediator sterujący wszystkimi krokami","Broker lub kanał zdarzeń","Report Type","Profile użytkownika"],
                correct: 1
            },
            {
                question: "Co powinna oznaczać świadomość protokołu w komunikacji usług?",
                options: ["Używanie wyłącznie protokołów prywatnych","Brak walidacji danych wejściowych","Korzystanie z jawnego, uzgodnionego kontraktu komunikacyjnego","Wymóg, by wszystkie usługi używały tego samego języka"],
                correct: 2
            },
            {
                question: "Kiedy kontener Quarkus zarządza beanami aplikacji?",
                options: ["Wyłącznie przed kompilacją, bez runtime","Dopiero po wdrożeniu każdego beana jako mikrousługi","Tylko w przeglądarce","Podczas działania aplikacji, choć część analizy odbywa się przy budowaniu"],
                correct: 3
            },
            {
                question: "Co opisuje Custom Elements w Web Components?",
                options: ["Rejestrowanie własnych znaczników HTML","Tworzenie kopii Virtual DOM","Zarządzanie stylami wszystkich stron","Definiowanie pól niestandardowych Salesforce"],
                correct: 0
            },
            {
                question: "Który element nie jest natywnym mechanizmem Web Components?",
                options: ["Custom Elements","OSGi","Shadow DOM","HTML Templates"],
                correct: 1
            },
        ],
    },
    {
        name: "Salesforce — rozpoznawanie mechanizmów",
        questions: [
            {
                question: "Administrator chce w raporcie uwzględnić wszystkie konta, również te bez kontaktów. Który element określa takie kryterium powiązania obiektów?",
                options: ["Custom Report Type","Dashboard Filter","Matching Rule","Permission Set Group"],
                correct: 0
            },
            {
                question: "Na stronie rekordu ma się automatycznie pojawić suma wartości powiązanych rekordów podrzędnych relacji Master-Detail. Które pole wybrać?",
                options: ["Formula Field","Roll-Up Summary Field","External ID","Auto Number"],
                correct: 1
            },
            {
                question: "Firma chce rozpoznawać podobne konta na podstawie skonfigurowanych kryteriów, zanim zdecyduje o zablokowaniu zapisu. Co definiuje samo dopasowanie?",
                options: ["Duplicate Rule","Validation Rule","Matching Rule","Sharing Rule"],
                correct: 2
            },
            {
                question: "System wykrywa możliwy duplikat; administrator chce określić, czy wyświetlić ostrzeżenie, czy zablokować zapis. Jakiego mechanizmu użyć?",
                options: ["Matching Rule","Formula Field","Field-Level Security","Duplicate Rule"],
                correct: 3
            },
            {
                question: "Numer rezerwacji musi być obecny również przy imporcie przez API, a nie tylko w jednym formularzu. Którą konfigurację należy wybrać?",
                options: ["Wymagane pole na poziomie obiektu","Pole wymagane tylko na Page Layout","Ukrycie pola w formularzu","Grupowanie raportu według numeru"],
                correct: 0
            },
            {
                question: "Pole ma automatycznie prezentować różnicę między dwiema datami rekordu, bez ręcznego zapisywania wyniku. Który typ pola pasuje?",
                options: ["Auto Number","Formula","External ID","Lookup"],
                correct: 1
            },
            {
                question: "Podczas integracji rekordy są dopasowywane do klucza z systemu zewnętrznego zamiast do Salesforce Id. Jakie ustawienie pola służy temu celowi?",
                options: ["Required","Encrypted","External ID","Roll-Up Summary"],
                correct: 2
            },
            {
                question: "Klient ma przeglądać dane istniejące w systemie zewnętrznym bez przechowywania ich zwykłej kopii w Salesforce. Co reprezentuje takie dane w modelu platformy?",
                options: ["Custom Metadata Type","Permission Set","Report Folder","Obiekt zewnętrzny"],
                correct: 3
            },
            {
                question: "Kierownik chce porównać wcześniejsze wartości wybranych pól szansy sprzedaży z ich późniejszymi wartościami. Który mechanizm odpowiada temu wymaganiu?",
                options: ["Historical Trending","Reporting Snapshot","Duplicate Rule","Dashboard Filter"],
                correct: 0
            },
            {
                question: "Co tydzień należy utrwalić wynik raportu w rekordach obiektu docelowego, aby potem porównać kolejne wykonania. Co skonfigurować?",
                options: ["Historical Trending","Reporting Snapshot","Dynamic Dashboard","Validation Rule"],
                correct: 1
            },
            {
                question: "Ten sam pulpit ma pokazywać każdemu handlowcowi dane zgodne z jego własnym kontekstem dostępu. Jaki wariant dashboardu zastosować?",
                options: ["Dashboard ze stałym Running User","Reporting Snapshot","Dynamic Dashboard","Joined Report"],
                correct: 2
            },
            {
                question: "Analityk chce jednocześnie zestawić przychód według regionów w wierszach oraz kwartałów w kolumnach. Który układ raportu wybrać?",
                options: ["Tabular","Joined","Summary","Matrix"],
                correct: 3
            },
            {
                question: "W jednym zestawieniu potrzebne są osobne bloki dotyczące klientów, zamówień i zgłoszeń. Który układ raportu to umożliwia?",
                options: ["Joined","Tabular","Matrix","Summary"],
                correct: 0
            },
            {
                question: "Zespół analityczny potrzebuje interaktywnie zmieniać wymiary, miary i filtry jednego przygotowanego datasetu. Jakiego zasobu CRM Analytics użyć?",
                options: ["Recipe","Lens","Record Page","Matching Rule"],
                correct: 1
            },
            {
                question: "Specjalista wizualnie łączy, oczyszcza i przekształca dane przed ich analizą w CRM Analytics. Jak nazywa się narzędzie do takiego przygotowania?",
                options: ["Lens","Dataset","Recipe","Dashboard Folder"],
                correct: 2
            },
            {
                question: "Model ma przewidzieć, czy szansa zakończy się wygraną. Jak nazywa się pole przechowujące ten docelowy wynik w danych uczących?",
                options: ["Dimension","Measure","Predictor Variable","Outcome Variable"],
                correct: 3
            },
            {
                question: "Raport sprzedaży grupuje wartości według regionu i sumuje przychód. Jaką rolę w CRM Analytics pełni region?",
                options: ["Dimension","Measure","Prediction","Outcome Variable"],
                correct: 0
            },
            {
                question: "Administrator chce nadać kilku wybranym pracownikom dodatkowe uprawnienia bez tworzenia dla każdego osobnego profilu. Co powinien przypisać?",
                options: ["Role Hierarchy","Permission Set","Page Layout","Report Type"],
                correct: 1
            },
            {
                question: "Użytkownik może czytać obiekt, ale nie powinien widzieć jego poufnego pola także przez API. Którego mechanizmu użyć?",
                options: ["Ukrycia pola na Page Layout","OWD Private","Field-Level Security","Dashboard Filter"],
                correct: 2
            },
            {
                question: "Bazowa widoczność rekordów jest ograniczona, ale wybrane rekordy mają być automatycznie udostępniane grupie według kryterium. Co skonfigurować?",
                options: ["Permission Set","Validation Rule","Report Subscription","Sharing Rule"],
                correct: 3
            },
            {
                question: "Zespół chce określić bazowy dostęp do rekordów osób, które nie są ich właścicielami, zanim doda wyjątki. Od którego mechanizmu zacząć?",
                options: ["Organization-Wide Defaults","Field-Level Security","Page Layout","App Launcher"],
                correct: 0
            },
            {
                question: "Klasa Apex ma respektować udostępnianie rekordów, ale nadal wymaga osobnego sprawdzenia CRUD i FLS. Którą deklarację zastosowano?",
                options: ["without sharing","with sharing","@future","transient"],
                correct: 1
            },
            {
                question: "Metoda Apex ma usunąć niedostępne dla użytkownika pola ze zwracanych rekordów, zamiast polegać na ich ukryciu w UI. Której metody użyć?",
                options: ["Database.rollback","Trigger.addError","Security.stripInaccessible","getFieldValue"],
                correct: 2
            },
            {
                question: "Zapytanie Apex ma jawnie działać z uwzględnieniem odpowiednich uprawnień użytkownika do rekordów, obiektów i pól. Którą klauzulę zastosować?",
                options: ["FOR UPDATE","ORDER BY","WITH SYSTEM_MODE","WITH USER_MODE"],
                correct: 3
            },
            {
                question: "Automatyzacja ma bez ekranów wykonać wspólną logikę wywoływaną z kilku innych przepływów. Który typ Flow będzie odpowiedni?",
                options: ["Autolaunched Flow","Screen Flow","Schedule-Triggered Flow","Platform Event-Triggered Flow"],
                correct: 0
            },
            {
                question: "Przepływ ma uruchamiać się o określonej porze i wybierać rekordy spełniające kryteria. Który typ Flow spełnia to wymaganie?",
                options: ["Screen Flow","Schedule-Triggered Flow","Record-Triggered Flow","Autolaunched Flow"],
                correct: 1
            },
            {
                question: "Zewnętrzny system publikuje zdarzenie o płatności, na które Salesforce ma odpowiedzieć asynchronicznym przepływem. Który typ Flow wybrać?",
                options: ["Screen Flow","Schedule-Triggered Flow","Platform Event-Triggered Flow","Before-save Record-Triggered Flow"],
                correct: 2
            },
            {
                question: "W Flow dostępna jest już kolekcja sal; trzeba wybrać tylko sale mieszczące ponad 20 osób, bez ponownego pobierania rekordów. Który element zastosować?",
                options: ["Get Records","Create Records","Decision","Collection Filter"],
                correct: 3
            },
            {
                question: "Wizualny przepływ musi wybrać jedną z kilku ścieżek zależnie od warunków biznesowych. Jaki element przypomina konstrukcję if/else?",
                options: ["Decision","Assignment","Loop","Screen"],
                correct: 0
            },
            {
                question: "Po nieudanej operacji na rekordach Flow ma przejść do ścieżki powiadomienia administratora. Jakiego połączenia użyć?",
                options: ["Loop Connector","Fault Connector","Decision Outcome Connector","Standard Connector"],
                correct: 1
            },
            {
                question: "Przepływ ma wywołać istniejącą wspólną automatyzację, przekazać jej dane i odebrać wyniki. Który element Flow to realizuje?",
                options: ["Collection Sort","Screen","Subflow","Get Records"],
                correct: 2
            },
            {
                question: "Po aktualizacji rekordu Flow ma utworzyć inny powiązany rekord. Który moment uruchomienia Record-Triggered Flow jest właściwy?",
                options: ["Before-save","Przed każdym odczytem rekordu","Wyłącznie podczas edycji strony","After-save"],
                correct: 3
            },
            {
                question: "Programista aktualizuje listę rekordów i chce osobno poznać powodzenie oraz błędy każdego zapisu, dopuszczając częściowy sukces. Co wywołać?",
                options: ["Database.update(records, false)","update records bez obsługi wyników","SELECT records","Database.rollback(savepoint)"],
                correct: 0
            },
            {
                question: "Przed eksperymentalną serią zapisów Apex potrzebny jest punkt, do którego można wycofać niezakończoną transakcję. Co go tworzy?",
                options: ["Database.rollback","Database.setSavepoint","Database.insert","Security.stripInaccessible"],
                correct: 1
            },
            {
                question: "Trigger ma porównać poprzednią i nową wartość pola istniejącego rekordu aktualizowanego zbiorczo. Które struktury udostępniają oba stany?",
                options: ["Trigger.new i Trigger.isInsert","Trigger.old i Database.SaveResult","Trigger.oldMap i Trigger.newMap","Trigger.isDelete i Trigger.isUndelete"],
                correct: 2
            },
            {
                question: "Komponent LWC ma reaktywnie pobierać wynik serwerowej metody Apex, a metoda dopuszcza buforowanie. Jakiej adnotacji wymaga ta metoda?",
                options: ["@future","@isTest","@InvocableVariable","@AuraEnabled(cacheable=true)"],
                correct: 3
            },
            {
                question: "Dwa komponenty Lightning, które nie są bezpośrednio rodzicem i dzieckiem, muszą przekazywać informacje przez kanał wiadomości. Który mechanizm zastosować?",
                options: ["Lightning Message Service","Trigger.oldMap","Roll-Up Summary","Validation Rule"],
                correct: 0
            },
            {
                question: "LWC ma odczytać konkretny rekord za pomocą standardowej usługi danych Lightning. Który adapter służy do odczytu?",
                options: ["updateRecord","getRecord","Database.insert","publish"],
                correct: 1
            },
            {
                question: "LWC zapisuje zmianę istniejącego rekordu przez UI API i chce obsłużyć asynchroniczny rezultat. Jaką funkcję powinien wywołać?",
                options: ["getRecord","getFieldValue","updateRecord","subscribe"],
                correct: 2
            },
            {
                question: "Zespół potrzebuje tymczasowego, odtwarzalnego Org-u utworzonego na potrzeby konkretnego zadania deweloperskiego. Które środowisko wybrać?",
                options: ["Production Org","Report Folder","Trailhead Playground","Scratch Org"],
                correct: 3
            },
        ],
    },
];

const allQuestions = [];
const categoryRanges = [];

questionGroups.forEach(group => {
    const start = allQuestions.length;
    group.questions.forEach(question => {
        allQuestions.push({...question, category: group.name});
    });
    categoryRanges.push({name: group.name, start, end: allQuestions.length});
});
