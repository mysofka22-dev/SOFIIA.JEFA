// Idiomas de la portada. El español es el texto original; cada fila lleva: es | en | de | fr | uk | ru.
// Para añadir un texto, basta con añadir su fila. Los textos de cada página están en js/textos/. Lo que no esté aquí se queda en español.
(function () {
  "use strict";
  const LENGUAS = [["es", "Español"], ["en", "English"], ["de", "Deutsch"], ["fr", "Français"], ["uk", "Українська"], ["ru", "Русский"]];
  const TEXTOS = `
Saltar al contenido|Skip to content|Zum Inhalt springen|Aller au contenu|Перейти до вмісту|Перейти к содержанию
Versión de demostración|Demo version|Demoversion|Version de démonstration|Демонстраційна версія|Демонстрационная версия
datos de ejemplo|sample data|Beispieldaten|données d’exemple|приклади даних|примеры данных
Las ofertas, personas y empresas no son reales.|The offers, people and companies are not real.|Angebote, Personen und Firmen sind nicht echt.|Les offres, personnes et entreprises ne sont pas réelles.|Пропозиції, люди та компанії не є справжніми.|Предложения, люди и компании не настоящие.
Oportunidades|Opportunities|Angebote|Opportunités|Можливості|Возможности
Freelance|Freelance|Freelance|Freelance|Фриланс|Фриланс
Comunidad|Community|Community|Communauté|Спільнота|Сообщество
Universidades|Universities|Hochschulen|Universités|Університети|Университеты
Iniciar sesión|Log in|Anmelden|Connexion|Увійти|Войти
Registrarse|Sign up|Registrieren|S’inscrire|Реєстрація|Регистрация
La plataforma todo en uno para estudiantes: prácticas, trabajos freelance y mucho más.|The all-in-one platform for students: internships, freelance work and much more.|Die Plattform für Studierende: Praktika, Freelance-Jobs und vieles mehr.|La plateforme tout-en-un pour les étudiants : stages, missions freelance et bien plus.|Платформа для студентів, де є все: стажування, фриланс і багато іншого.|Платформа для студентов, где есть всё: стажировки, фриланс и многое другое.
Crear cuenta gratis|Create a free account|Kostenlos registrieren|Créer un compte gratuit|Створити акаунт|Создать аккаунт
Qué hay dentro|What’s inside|Was dich erwartet|Ce qui t’attend|Що всередині|Что внутри
Prácticas profesionales|Internships|Praktika|Stages|Стажування|Стажировки
Freelance Marketplace|Freelance marketplace|Freelance-Marktplatz|Place de marché freelance|Біржа фрилансу|Биржа фриланса
Conecta con otros estudiantes|Connect with other students|Vernetze dich mit anderen|Rencontre d’autres étudiants|Знайомся з іншими студентами|Знакомься с другими студентами
Encuentra colaboraciones|Find collaborations|Finde Kooperationen|Trouve des collaborations|Знайди співпрацю|Найди сотрудничество
Encuentra tu país|Find your country|Finde dein Land|Trouve ton pays|Знайди свою країну|Найди свою страну
Elige qué buscas y en qué país de Europa. Son ofertas de ejemplo.|Choose what you want and where in Europe. These are sample offers.|Wähle, was du suchst und wo in Europa. Es sind Beispielangebote.|Choisis ce que tu cherches et où en Europe. Ce sont des offres d’exemple.|Обери, що шукаєш і в якій країні Європи. Це приклади пропозицій.|Выбери, что ищешь и в какой стране Европы. Это примеры предложений.
Buscar un país|Search a country|Land suchen|Chercher un pays|Пошук країни|Поиск страны
Qué buscas|What you are looking for|Was du suchst|Ce que tu cherches|Що ти шукаєш|Что ты ищешь
Países de Europa|European countries|Länder Europas|Pays d’Europe|Країни Європи|Страны Европы
Todo|All|Alles|Tout|Усе|Всё
Toda Europa|All of Europe|Ganz Europa|Toute l’Europe|Уся Європа|Вся Европа
Prácticas|Internships|Praktika|Stages|Стажування|Стажировки
Intercambios|Exchanges|Austausch|Échanges|Обміни|Обмены
Intercambio|Exchange|Austausch|Échange|Обмін|Обмен
Voluntariado|Volunteering|Freiwilligendienst|Bénévolat|Волонтерство|Волонтёрство
Remoto|Remote|Remote|À distance|Віддалено|Удалённо
Trabajo remoto|Remote work|Remote-Arbeit|Travail à distance|Віддалена робота|Удалённая работа
Empleo remoto|Remote work|Remote-Arbeit|Travail à distance|Віддалена робота|Удалённая работа
Movilidad|Mobility|Mobilität|Mobilité|Мобільність|Мобильность
Beca|Scholarship|Stipendium|Bourse|Стипендія|Стипендия
Competición|Competition|Wettbewerb|Concours|Конкурс|Конкурс
Ningún país coincide. Prueba con otro nombre.|No country matches. Try another name.|Kein Land gefunden. Versuche einen anderen Namen.|Aucun pays trouvé. Essaie un autre nom.|Країну не знайдено. Спробуй іншу назву.|Страна не найдена. Попробуй другое название.
Ver todas las ofertas|See all offers|Alle Angebote ansehen|Voir toutes les offres|Усі пропозиції|Все предложения
Prácticas de marketing digital|Digital marketing internship|Praktikum im Online-Marketing|Stage en marketing digital|Стажування з цифрового маркетингу|Стажировка по цифровому маркетингу
Prácticas de diseño gráfico|Graphic design internship|Praktikum im Grafikdesign|Stage en design graphique|Стажування з графічного дизайну|Стажировка по графическому дизайну
Prácticas de desarrollo web|Web development internship|Praktikum in der Webentwicklung|Stage en développement web|Стажування з веброзробки|Стажировка по веб-разработке
Prácticas en turismo y eventos|Tourism and events internship|Praktikum in Tourismus und Events|Stage en tourisme et événementiel|Стажування в туризмі та подіях|Стажировка в туризме и событиях
Prácticas de análisis de datos|Data analysis internship|Praktikum in der Datenanalyse|Stage en analyse de données|Стажування з аналізу даних|Стажировка по анализу данных
Semestre de intercambio universitario|University exchange semester|Austauschsemester an der Uni|Semestre d’échange universitaire|Семестр університетського обміну|Семестр университетского обмена
Curso de verano internacional|International summer course|Internationaler Sommerkurs|Cours d’été international|Міжнародний літній курс|Международный летний курс
Voluntariado con jóvenes|Volunteering with young people|Freiwilligenarbeit mit Jugendlichen|Bénévolat auprès des jeunes|Волонтерство з молоддю|Волонтёрство с молодёжью
Voluntariado medioambiental|Environmental volunteering|Freiwilligenarbeit im Umweltschutz|Bénévolat pour l’environnement|Екологічне волонтерство|Экологическое волонтёрство
Traducción de textos en remoto|Remote translation project|Übersetzungen im Remote-Job|Traduction de textes à distance|Віддалений переклад текстів|Удалённый перевод текстов
Redes sociales en remoto|Remote social media project|Social Media im Remote-Job|Réseaux sociaux à distance|Віддалене ведення соцмереж|Удалённое ведение соцсетей
3 meses|3 months|3 Monate|3 mois|3 місяці|3 месяца
6 meses|6 months|6 Monate|6 mois|6 місяців|6 месяцев
2 meses|2 months|2 Monate|2 mois|2 місяці|2 месяца
4 semanas|4 weeks|4 Wochen|4 semaines|4 тижні|4 недели
Tu futuro empieza aquí|Your future starts here|Deine Zukunft beginnt hier|Ton avenir commence ici|Твоє майбутнє починається тут|Твоё будущее начинается здесь
Descubre oportunidades, desarrolla tus habilidades y da el siguiente paso en tu carrera.|Discover opportunities, grow your skills and take the next step in your career.|Entdecke Angebote, entwickle deine Fähigkeiten und mach den nächsten Karriereschritt.|Découvre des opportunités, développe tes compétences et passe à l’étape suivante.|Знаходь можливості, розвивай навички та роби наступний крок у кар’єрі.|Находи возможности, развивай навыки и делай следующий шаг в карьере.
Explorar oportunidades|Explore opportunities|Angebote entdecken|Explorer les offres|Переглянути можливості|Смотреть возможности
Prácticas destacadas|Featured internships|Ausgewählte Praktika|Stages à la une|Вибрані стажування|Избранные стажировки
Ver todas|See all|Alle ansehen|Tout voir|Дивитися всі|Смотреть все
Ver todos|See all|Alle ansehen|Tout voir|Дивитися всі|Смотреть все
Prácticas de diseño de identidad visual|Visual identity design internship|Praktikum Corporate Design|Stage en identité visuelle|Стажування з дизайну айдентики|Стажировка по дизайну айдентики
Prácticas en redes sociales para hostelería|Social media internship in hospitality|Social-Media-Praktikum in der Gastronomie|Stage réseaux sociaux en hôtellerie|Стажування: соцмережі для готелів і кафе|Стажировка: соцсети для отелей и кафе
Desarrollo web front-end|Front-end web development|Front-End-Webentwicklung|Développement web front-end|Front-end веброзробка|Front-end веб-разработка
Analista de datos junior|Junior data analyst|Junior-Datenanalyst (m/w/d)|Analyste de données junior|Молодший аналітик даних|Младший аналитик данных
Híbrido|Hybrid|Hybrid|Hybride|Гібридно|Гибридно
Presencial|On site|Vor Ort|Sur place|На місці|На месте
Diseño|Design|Design|Design|Дизайн|Дизайн
Marketing|Marketing|Marketing|Marketing|Маркетинг|Маркетинг
Tecnología|Technology|Technologie|Technologie|Технології|Технологии
Solicitar|Apply|Bewerben|Postuler|Подати заявку|Откликнуться
Proyectos freelance|Freelance projects|Freelance-Projekte|Projets freelance|Фриланс-проєкти|Фриланс-проекты
Diseño gráfico|Graphic design|Grafikdesign|Design graphique|Графічний дизайн|Графический дизайн
Programación|Programming|Programmierung|Programmation|Програмування|Программирование
Logotipo y mini identidad visual para tu proyecto|Logo and mini visual identity for your project|Logo und kleines Corporate Design für dein Projekt|Logo et mini identité visuelle pour ton projet|Логотип і мініайдентика для твого проєкту|Логотип и мини-айдентика для твоего проекта
Plantillas de Instagram editables para tu marca|Editable Instagram templates for your brand|Bearbeitbare Instagram-Vorlagen für deine Marke|Modèles Instagram modifiables pour ta marque|Шаблони Instagram для твого бренду|Шаблоны Instagram для твоего бренда
Página web de una sola página, rápida y adaptada a móvil|Fast, mobile-friendly one-page website|Schnelle One-Page-Website, auch fürs Handy|Site d’une page, rapide et adapté au mobile|Швидкий односторінковий сайт для телефона й комп’ютера|Быстрый одностраничный сайт для телефона и компьютера
Busca socio para tu idea|Find a partner for your idea|Finde Partner für deine Idee|Trouve un associé pour ton idée|Знайди партнера для своєї ідеї|Найди партнёра для своей идеи
Busca socio|Looking for a partner|Sucht Partner|Cherche un associé|Шукає партнера|Ищет партнёра
Busco programador para una app de compra compartida entre estudiantes|Looking for a developer for a shared shopping app for students|Suche Entwickler für eine App zum gemeinsamen Einkaufen|Cherche développeur pour une appli d’achats partagés entre étudiants|Шукаю програміста для застосунку спільних покупок|Ищу программиста для приложения совместных покупок
App de bienestar para estudiantes en época de exámenes|Wellbeing app for students during exams|Wellness-App für Studierende in der Prüfungszeit|Appli de bien-être pour étudiants en période d’examens|Застосунок для добробуту студентів під час сесії|Приложение для заботы о себе во время сессии
Marca de papelería ilustrada, busco a alguien de ventas y números|Illustrated stationery brand, looking for someone in sales and finance|Illustrierte Papeterie-Marke sucht jemanden für Verkauf und Zahlen|Marque de papeterie illustrée, cherche profil ventes et chiffres|Бренд ілюстрованої канцелярії: шукаю людину для продажів і фінансів|Бренд иллюстрированной канцелярии: ищу человека для продаж и финансов
Remoto posible|Remote possible|Remote möglich|À distance possible|Можна віддалено|Можно удалённо
media jornada|part time|Teilzeit|mi-temps|часткова зайнятість|частичная занятость
pocas horas|a few hours|wenige Stunden|quelques heures|кілька годин|несколько часов
Ver anuncio|View post|Anzeige ansehen|Voir l’annonce|Переглянути|Смотреть
Vive una experiencia fuera|Live an experience abroad|Erlebe das Ausland|Vis une expérience à l’étranger|Отримай досвід за кордоном|Получи опыт за границей
Erasmus, prácticas, becas e intercambios. Los puntos blancos marcan ciudades con ofertas de ejemplo.|Erasmus, internships, scholarships and exchanges. The white dots mark cities with sample offers.|Erasmus, Praktika, Stipendien und Austausch. Die weißen Punkte zeigen Städte mit Beispielangeboten.|Erasmus, stages, bourses et échanges. Les points blancs indiquent les villes avec des offres d’exemple.|Erasmus, стажування, стипендії та обміни. Білі точки позначають міста з прикладами пропозицій.|Erasmus, стажировки, стипендии и обмены. Белые точки отмечают города с примерами предложений.
Ver destinos|See destinations|Reiseziele ansehen|Voir les destinations|Напрямки|Направления
Prácticas internacionales|International internships|Auslandspraktika|Stages internationaux|Міжнародні стажування|Международные стажировки
Erasmus de estudios en una universidad costera de Portugal|Erasmus studies at a coastal university in Portugal|Erasmus-Studium an einer Uni an Portugals Küste|Erasmus d’études dans une université côtière du Portugal|Навчання за Erasmus в університеті на узбережжі Португалії|Учёба по Erasmus в университете на побережье Португалии
Prácticas de verano en estudios de arquitectura y diseño europeos|Summer internships at European architecture and design studios|Sommerpraktika in europäischen Architektur- und Designbüros|Stages d’été dans des studios européens d’architecture et de design|Літні стажування в європейських студіях архітектури та дизайну|Летние стажировки в европейских студиях архитектуры и дизайна
Estancia Erasmus+ de estudios en Rheinland|Erasmus+ study stay in Rheinland|Erasmus+-Studienaufenthalt im Rheinland|Séjour d’études Erasmus+ en Rheinland|Навчання за Erasmus+ у Рейнланді|Учёба по Erasmus+ в Рейнланде
Un curso o un semestre|One year or one semester|Ein Jahr oder ein Semester|Une année ou un semestre|Рік або семестр|Год или семестр
Un semestre|One semester|Ein Semester|Un semestre|Один семестр|Один семестр
3 meses (junio a agosto)|3 months (June to August)|3 Monate (Juni bis August)|3 mois (juin à août)|3 місяці (червень–серпень)|3 месяца (июнь–август)
Ver más|See more|Mehr ansehen|Voir plus|Докладніше|Подробнее
Para empresas y universidades|For companies and universities|Für Firmen und Hochschulen|Pour les entreprises et universités|Для компаній та університетів|Для компаний и университетов
Publica ofertas de prácticas, encuentra talento joven y colabora con los campus. Sin intermediarios y sin letra pequeña.|Post internships, find young talent and work with campuses. No middlemen, no small print.|Veröffentliche Praktika, finde junge Talente und arbeite mit Hochschulen zusammen. Ohne Vermittler und Kleingedrucktes.|Publie des stages, trouve de jeunes talents et collabore avec les campus. Sans intermédiaires ni petits caractères.|Публікуйте стажування, знаходьте молоді таланти та співпрацюйте з університетами. Без посередників і дрібного шрифту.|Публикуйте стажировки, находите молодые таланты и сотрудничайте с университетами. Без посредников и мелкого шрифта.
Publica una oferta en pocos minutos|Post an offer in a few minutes|Angebot in wenigen Minuten veröffentlichen|Publie une offre en quelques minutes|Опублікуйте пропозицію за кілька хвилин|Опубликуйте предложение за несколько минут
Llega a estudiantes de toda Europa|Reach students all over Europe|Erreiche Studierende in ganz Europa|Touche des étudiants de toute l’Europe|Знаходьте студентів з усієї Європи|Находите студентов со всей Европы
Convenios y programas con universidades|Agreements and programmes with universities|Vereinbarungen und Programme mit Hochschulen|Accords et programmes avec les universités|Угоди та програми з університетами|Соглашения и программы с университетами
Conocer más|Learn more|Mehr erfahren|En savoir plus|Дізнатися більше|Узнать больше
Crea tu perfil en 2 minutos|Create your profile in 2 minutes|Erstelle dein Profil in 2 Minuten|Crée ton profil en 2 minutes|Створи профіль за 2 хвилини|Создай профиль за 2 минуты
Cuéntanos qué estudias y qué buscas. El resto lo vas viendo tú, a tu ritmo.|Tell us what you study and what you are looking for. Explore the rest at your own pace.|Erzähl uns, was du studierst und suchst. Den Rest entdeckst du in deinem Tempo.|Dis-nous ce que tu étudies et ce que tu cherches. Explore le reste à ton rythme.|Розкажи, що вивчаєш і що шукаєш. Решту переглянеш у своєму темпі.|Расскажи, что изучаешь и что ищешь. Остальное посмотришь в своём темпе.
Conecta. Aprende. Trabaja.|Connect. Learn. Work.|Vernetzen. Lernen. Arbeiten.|Connecte. Apprends. Travaille.|Знайомся. Навчайся. Працюй.|Знакомься. Учись. Работай.
Secciones|Sections|Bereiche|Rubriques|Розділи|Разделы
Más|More|Mehr|Plus|Більше|Ещё
Inicio|Home|Start|Accueil|Головна|Главная
Panel|Dashboard|Übersicht|Tableau de bord|Кабінет|Кабинет
Internacional|International|International|International|За кордоном|За границей
Mi perfil|My profile|Mein Profil|Mon profil|Мій профіль|Мой профиль
Empresas|Companies|Firmen|Entreprises|Компанії|Компании
Créditos de imágenes|Image credits|Bildnachweise|Crédits photo|Автори зображень|Авторы изображений
Proyecto en desarrollo|Project in development|Projekt in Entwicklung|Projet en développement|Проєкт у розробці|Проект в разработке
Datos de demostración|Demo data|Demodaten|Données de démonstration|Демонстраційні дані|Демонстрационные данные
Borrar mis datos de prueba|Delete my test data|Meine Testdaten löschen|Effacer mes données de test|Видалити мої тестові дані|Удалить мои тестовые данные
Creado por|Created by|Erstellt von|Créé par|Автори:|Авторы:
Sofiia y Mohammed|Sofiia and Mohammed|Sofiia und Mohammed|Sofiia et Mohammed|Sofiia та Mohammed|Sofiia и Mohammed
Idioma|Language|Sprache|Langue|Мова|Язык
Menú|Menu|Menü|Menu|Меню|Меню
Menú móvil|Mobile menu|Mobiles Menü|Menu mobile|Мобільне меню|Мобильное меню
Abrir menú|Open menu|Menü öffnen|Ouvrir le menu|Відкрити меню|Открыть меню
Cerrar menú|Close menu|Menü schließen|Fermer le menu|Закрити меню|Закрыть меню
Principal|Main|Hauptmenü|Principal|Головне|Главное
Guardar práctica|Save internship|Praktikum speichern|Enregistrer le stage|Зберегти стажування|Сохранить стажировку
Me gusta|Like|Gefällt mir|J’aime|Подобається|Нравится
Guardado en este navegador.|Saved in this browser.|In diesem Browser gespeichert.|Enregistré dans ce navigateur.|Збережено в цьому браузері.|Сохранено в этом браузере.
Quitado de guardados.|Removed from saved.|Aus Gespeichertem entfernt.|Retiré des enregistrements.|Вилучено зі збережених.|Удалено из сохранённых.
Oporto|Porto|Porto|Porto|Порту|Порту
Hamburgo|Hamburg|Hamburg|Hambourg|Гамбург|Гамбург
Valencia|Valencia|Valencia|Valence|Валенсія|Валенсия
Málaga|Malaga|Málaga|Malaga|Малага|Малага
Sevilla|Seville|Sevilla|Séville|Севілья|Севилья
Barcelona|Barcelona|Barcelona|Barcelone|Барселона|Барселона
A Coruña|A Coruña|A Coruña|La Corogne|Ла-Корунья|Ла-Корунья
Lisboa|Lisbon|Lissabon|Lisbonne|Лісабон|Лиссабон
Róterdam|Rotterdam|Rotterdam|Rotterdam|Роттердам|Роттердам
Colonia|Cologne|Köln|Cologne|Кельн|Кёльн
Tres jóvenes charlando y trabajando con portátiles en una mesa de madera|Three young people chatting and working on laptops at a wooden table|Drei junge Leute arbeiten mit Laptops an einem Holztisch|Trois jeunes discutent et travaillent sur des ordinateurs portables|Троє молодих людей працюють за ноутбуками|Трое молодых людей работают за ноутбуками
Grupo diverso de estudiantes riendo alrededor de un portátil en una grada de aula|Group of students laughing around a laptop in a lecture hall|Studierende lachen im Hörsaal vor einem Laptop|Groupe d’étudiants riant autour d’un ordinateur portable|Студенти сміються біля ноутбука в аудиторії|Студенты смеются у ноутбука в аудитории
Tranvía amarillo en una calle del centro de Lisboa|Yellow tram in central Lisbon|Gelbe Straßenbahn in Lissabon|Tramway jaune dans le centre de Lisbonne|Жовтий трамвай у центрі Лісабона|Жёлтый трамвай в центре Лиссабона
Puente Erasmo y rascacielos de Róterdam al anochecer|Erasmus Bridge and Rotterdam skyline at dusk|Erasmusbrücke und Rotterdam in der Dämmerung|Pont Érasme et gratte-ciel de Rotterdam au crépuscule|Міст Еразма й хмарочоси Роттердама ввечері|Мост Эразма и небоскрёбы Роттердама вечером
Catedral de Colonia con gente en la plaza|Cologne Cathedral with people in the square|Kölner Dom mit Menschen auf dem Platz|Cathédrale de Cologne et passants sur la place|Кельнський собор і люди на площі|Кёльнский собор и люди на площади
Reunión de equipo de startup con pizarra y sofás en una oficina luminosa|Startup team meeting in a bright office|Startup-Team in einem hellen Büro|Réunion d’équipe de startup dans un bureau lumineux|Зустріч команди стартапу у світлому офісі|Встреча команды стартапа в светлом офисе
Estudio Administración y Dirección de Empresas y tengo la idea de una app para que compañeros de piso compren juntos y se repartan el gasto. Yo me encargo del marketing, las finanzas y la gestión. Necesito a alguien que sepa programar y que quiera sacar adelante algo propio. Hablamos primero un café y vemos si hay buen rollo.|I study Business Administration and have an idea for an app that lets flatmates shop together and split the cost. I handle marketing, finance and management. I need someone who can code and wants to build something of their own. Let’s have a coffee first and see if we click.|Ich studiere BWL und habe die Idee für eine App, mit der WGs gemeinsam einkaufen und die Kosten teilen. Ich übernehme Marketing, Finanzen und Organisation. Ich suche jemanden, der programmieren kann und etwas Eigenes aufbauen will. Erst mal ein Kaffee, dann sehen wir weiter.|J’étudie la gestion et j’ai l’idée d’une appli pour que des colocataires fassent leurs courses ensemble et partagent les frais. Je m’occupe du marketing, des finances et de la gestion. Il me faut quelqu’un qui sache programmer et veuille créer son propre projet. On prend d’abord un café et on voit.|Я вивчаю бізнес-адміністрування і маю ідею застосунку, щоб сусіди по квартирі купували разом і ділили витрати. Беру на себе маркетинг, фінанси й управління. Потрібна людина, яка вміє програмувати й хоче створити щось своє. Спершу кава, а там побачимо.|Я изучаю бизнес-администрирование, и у меня есть идея приложения, чтобы соседи по квартире покупали вместе и делили расходы. Беру на себя маркетинг, финансы и управление. Нужен человек, который умеет программировать и хочет создать что-то своё. Сначала кофе, а там посмотрим.
Soy estudiante de Psicología y quiero crear una app con rutinas cortas de respiración, descanso y organización para los días de exámenes. Yo preparo todo el contenido y la parte psicológica. Busco a alguien que programe y a otra persona que sepa de diseño. De momento serían pocas horas a la semana.|I study Psychology and want to create an app with short breathing, rest and planning routines for exam days. I prepare all the content and the psychology side. I’m looking for someone to code and someone who knows design. For now it would be a few hours a week.|Ich studiere Psychologie und möchte eine App mit kurzen Übungen für Atmung, Pausen und Planung in der Prüfungszeit entwickeln. Inhalte und Psychologie übernehme ich. Ich suche jemanden fürs Programmieren und jemanden fürs Design. Vorerst wenige Stunden pro Woche.|J’étudie la psychologie et je veux créer une appli avec de courtes routines de respiration, de repos et d’organisation pour les examens. Je prépare tout le contenu et la partie psychologique. Je cherche quelqu’un pour programmer et quelqu’un pour le design. Pour l’instant, quelques heures par semaine.|Я вивчаю психологію і хочу створити застосунок із короткими вправами на дихання, відпочинок і планування під час сесії. Увесь зміст і психологічна частина на мені. Шукаю людину для програмування і ще одну для дизайну. Поки що кілька годин на тиждень.|Я изучаю психологию и хочу создать приложение с короткими упражнениями на дыхание, отдых и планирование во время сессии. Весь контент и психологическая часть на мне. Ищу человека для программирования и ещё одного для дизайна. Пока несколько часов в неделю.
Tengo una pequeña marca de agendas y láminas ilustradas. Ya he vendido unas cuantas por Instagram. Dibujo y diseño, pero no sé llevar cuentas ni negociar con proveedores. Me vendría muy bien alguien de ADE o Economía con ganas de crecer despacio y bien.|I have a small brand of illustrated planners and prints. I’ve already sold a few on Instagram. I draw and design, but I can’t do accounts or negotiate with suppliers. Someone from Business or Economics who wants to grow slowly and well would be a great help.|Ich habe eine kleine Marke für illustrierte Kalender und Drucke und schon einige über Instagram verkauft. Ich zeichne und gestalte, kann aber weder Buchhaltung noch mit Lieferanten verhandeln. Jemand aus BWL oder VWL, der langsam und solide wachsen will, wäre super.|J’ai une petite marque d’agendas et d’affiches illustrés. J’en ai déjà vendu quelques-uns sur Instagram. Je dessine et je conçois, mais je ne sais ni tenir les comptes ni négocier avec les fournisseurs. Quelqu’un en gestion ou en économie, prêt à grandir doucement, m’aiderait beaucoup.|Маю невеликий бренд ілюстрованих планерів і принтів. Уже трохи продаю через Instagram. Малюю й роблю дизайн, але не вмію вести облік чи домовлятися з постачальниками. Дуже допоміг би хтось з економіки чи бізнесу, хто хоче рости повільно, але впевнено.|У меня небольшой бренд иллюстрированных планеров и принтов. Уже немного продаю через Instagram. Рисую и делаю дизайн, но не умею вести учёт и договариваться с поставщиками. Очень помог бы кто-то из экономики или бизнеса, кто хочет расти медленно, но уверенно.
Este campo es obligatorio.|This field is required.|Dieses Feld ist erforderlich.|Ce champ est obligatoire.|Це поле обов’язкове.|Это поле обязательно.
Adjunta un archivo.|Attach a file.|Hänge eine Datei an.|Joins un fichier.|Додай файл.|Прикрепи файл.
Escribe un correo válido, como nombre@ejemplo.com.|Enter a valid email, like name@example.com.|Gib eine gültige E-Mail ein, z. B. name@beispiel.de.|Saisis une adresse valide, comme nom@exemple.com.|Введи правильну пошту, наприклад name@example.com.|Введи правильную почту, например name@example.com.
Escribe un enlace completo, como https://ejemplo.com.|Enter a full link, like https://example.com.|Gib einen vollständigen Link ein, z. B. https://beispiel.de.|Saisis un lien complet, comme https://exemple.com.|Введи повне посилання, наприклад https://example.com.|Введи полную ссылку, например https://example.com.
Escribe un valor válido.|Enter a valid value.|Gib einen gültigen Wert ein.|Saisis une valeur valide.|Введи правильне значення.|Введи правильное значение.
La fecha ya ha pasado.|The date has already passed.|Das Datum liegt in der Vergangenheit.|La date est déjà passée.|Ця дата вже минула.|Эта дата уже прошла.
La fecha es demasiado lejana.|The date is too far away.|Das Datum liegt zu weit in der Zukunft.|La date est trop lointaine.|Ця дата надто далека.|Эта дата слишком далёкая.
Escribe un número sin tantos decimales.|Enter a number with fewer decimals.|Gib eine Zahl mit weniger Nachkommastellen ein.|Saisis un nombre avec moins de décimales.|Введи число з меншою кількістю знаків після коми.|Введи число с меньшим количеством знаков после запятой.
Revisa este campo|Check this field|Prüfe dieses Feld|Vérifie ce champ|Перевір це поле|Проверь это поле
Plazo cerrado|Deadline passed|Frist abgelaufen|Délai dépassé|Термін минув|Срок истёк
Cierra hoy|Closes today|Endet heute|Se termine aujourd’hui|Закривається сьогодні|Закрывается сегодня
Cerrar|Close|Schließen|Fermer|Закрити|Закрыть
Cancelar|Cancel|Abbrechen|Annuler|Скасувати|Отмена
Guardar|Save|Speichern|Enregistrer|Зберегти|Сохранить
Enviar|Send|Senden|Envoyer|Надіслати|Отправить
Buscar|Search|Suchen|Rechercher|Пошук|Поиск
Filtros|Filters|Filter|Filtres|Фільтри|Фильтры
Borrar filtros|Clear filters|Filter löschen|Effacer les filtres|Скинути фільтри|Сбросить фильтры
País|Country|Land|Pays|Країна|Страна
Cerrar filtros|Close filters|Filter schließen|Fermer les filtres|Закрити фільтри|Закрыть фильтры
Ahora mismo|Just now|Gerade eben|À l’instant|Щойно|Только что
Todos|All|Alle|Tous|Усі|Все
Ciudad|City|Stadt|Ville|Місто|Город
Todos los países|All countries|Alle Länder|Tous les pays|Усі країни|Все страны
Perfil|Profile|Profil|Profil|Профіль|Профиль
Mensajes|Messages|Nachrichten|Messages|Повідомлення|Сообщения
Cerrar sesión|Log out|Abmelden|Se déconnecter|Вийти|Выйти
Hazte Premium|Go Premium|Werde Premium|Passe à Premium|Стань Premium|Стань Premium
Accede a más oportunidades y herramientas exclusivas.|Get more opportunities and exclusive tools.|Mehr Angebote und exklusive Tools.|Accède à plus d’opportunités et d’outils exclusifs.|Більше можливостей і ексклюзивні інструменти.|Больше возможностей и эксклюзивные инструменты.
Ver planes|See plans|Pläne ansehen|Voir les offres|Переглянути плани|Смотреть планы
Notificaciones: sin novedades en la demostración|Notifications: nothing new in the demo|Benachrichtigungen: nichts Neues in der Demo|Notifications : rien de nouveau dans la démo|Сповіщення: у демо немає нових|Уведомления: в демо нет новых
Navegación inferior|Bottom navigation|Untere Navigation|Navigation du bas|Нижня навігація|Нижняя навигация
Navegación del panel|Dashboard navigation|Übersichtsnavigation|Navigation du tableau de bord|Навігація кабінету|Навигация кабинета
3 mensajes sin leer|3 unread messages|3 ungelesene Nachrichten|3 messages non lus|3 непрочитані повідомлення|3 непрочитанных сообщения
Sin leer|Unread|Ungelesen|Non lu|Непрочитане|Непрочитанное
¿Te apuntas al proyecto de branding del jueves?|Are you in for Thursday’s branding project?|Bist du beim Branding-Projekt am Donnerstag dabei?|Tu participes au projet de branding de jeudi ?|Ти з нами на брендинговому проєкті в четвер?|Ты с нами на брендинговом проекте в четверг?
Gracias por compartir la oferta, la miro hoy mismo.|Thanks for sharing the offer, I’ll look at it today.|Danke fürs Teilen, ich schaue es mir heute an.|Merci pour l’offre, je la regarde aujourd’hui.|Дякую за пропозицію, перегляну сьогодні.|Спасибо за предложение, посмотрю сегодня.
Genial, quedamos para revisar el portfolio juntas.|Great, let’s meet to review the portfolio together.|Super, lass uns das Portfolio zusammen durchgehen.|Super, on se voit pour revoir le portfolio ensemble.|Чудово, зустрінемося й переглянемо портфоліо разом.|Отлично, встретимся и посмотрим портфолио вместе.
En la demo los mensajes no se envían.|Messages are not sent in the demo.|In der Demo werden keine Nachrichten gesendet.|Dans la démo, les messages ne sont pas envoyés.|У демо повідомлення не надсилаються.|В демо сообщения не отправляются.
Ayer|Yesterday|Gestern|Hier|Учора|Вчера
Lun|Mon|Mo|Lun|Пн|Пн`;
  const DIC = {};
  [TEXTOS].concat(window.TEXTOS_EXTRA || []).join("\n").split("\n").filter((l) => l.trim()).forEach((l) => { const c = l.split("|"); if (c.length !== 6) console.warn("Idiomas: fila incompleta", c[0]); DIC[c[0]] = c; });

  const TITULAR = { es: ["Conecta", "Aprende", "Trabaja"], en: ["Connect", "Learn", "Work"], de: ["Vernetzen", "Lernen", "Arbeiten"], fr: ["Connecte", "Apprends", "Travaille"], uk: ["Знайомся", "Навчайся", "Працюй"], ru: ["Знакомься", "Учись", "Работай"] };
  // Plurales de ucraniano y ruso: 1 / 2-4 / resto
  const pl = (n, a, b, c) => { const d = n % 10, m = n % 100; return n + " " + (d === 1 && m !== 11 ? a : d > 1 && d < 5 && (m < 12 || m > 14) ? b : c); };
  const s = (n, a, b) => n + " " + (n === 1 ? a : b);
  const dias = { en: (n) => s(n, "day", "days"), de: (n) => s(n, "Tag", "Tage"), fr: (n) => s(n, "jour", "jours"), uk: (n) => pl(n, "день", "дні", "днів"), ru: (n) => pl(n, "день", "дня", "дней") };
  const hace = {
    h: { en: (n) => s(n, "hour", "hours"), de: (n) => s(n, "Stunde", "Stunden"), fr: (n) => s(n, "heure", "heures"), uk: (n) => n + " год", ru: (n) => n + " ч" },
    d: { en: dias.en, de: (n) => s(n, "Tag", "Tagen"), fr: dias.fr, uk: dias.uk, ru: dias.ru },
    sem: { en: (n) => s(n, "week", "weeks"), de: (n) => s(n, "Woche", "Wochen"), fr: (n) => s(n, "semaine", "semaines"), uk: (n) => n + " тиж.", ru: (n) => n + " нед." },
    mes: { en: (n) => s(n, "month", "months"), de: (n) => s(n, "Monat", "Monaten"), fr: (n) => n + " mois", uk: (n) => n + " міс.", ru: (n) => n + " мес." }
  };
  const REGLAS = [
    [/^Hace (\d+) ?(h|d|sem|mes)(?:es)?$/, (m, l) => { const t = hace[m[2]][l](+m[1]); return { en: t + " ago", de: "Vor " + t, fr: "Il y a " + t, uk: t + " тому", ru: t + " назад" }[l]; }],
    [/^(\d+) días?$/, (m, l) => dias[l](+m[1])],
    [/^Quedan? (\d+) días?$/, (m, l) => { const t = dias[l](+m[1]); return { en: t + " left", de: "Noch " + t, fr: "Encore " + t, uk: "Залишилося: " + t, ru: "Осталось: " + t }[l]; }],
    [/^Ya hay (\d+) perfiles de ejemplo/, (m, l) => ({ en: "There are already " + m[1] + " sample profiles to look around.", de: "Es gibt schon " + m[1] + " Beispielprofile zum Anschauen.", fr: "Il y a déjà " + m[1] + " profils d’exemple à découvrir.", uk: "Уже є приклади профілів: " + m[1] + ".", ru: "Уже есть примеры профилей: " + m[1] + "." })[l]],
    [/^Ofertas de ejemplo: (\d+)$/, (m, l) => ({ en: "Sample offers: ", de: "Beispielangebote: ", fr: "Offres d’exemple : ", uk: "Приклади пропозицій: ", ru: "Примеры предложений: " })[l] + m[1]],
    [/^Revisa estos (\d+) campos$/, (m, l) => ({ en: "Check these " + m[1] + " fields", de: "Prüfe diese " + m[1] + " Felder", fr: "Vérifie ces " + m[1] + " champs", uk: "Перевір поля: " + m[1], ru: "Проверь поля: " + m[1] })[l]],
    [/^El valor (mínimo|máximo) es (.+)\.$/, (m, l) => ({ en: m[1] === "mínimo" ? "The minimum is " : "The maximum is ", de: m[1] === "mínimo" ? "Der Mindestwert ist " : "Der Höchstwert ist ", fr: m[1] === "mínimo" ? "Le minimum est " : "Le maximum est ", uk: m[1] === "mínimo" ? "Мінімум: " : "Максимум: ", ru: m[1] === "mínimo" ? "Минимум: " : "Максимум: " })[l] + m[2] + "."],
    [/^Escribe al menos (\d+) caracteres\.$/, (m, l) => ({ en: "Write at least " + m[1] + " characters.", de: "Schreibe mindestens " + m[1] + " Zeichen.", fr: "Écris au moins " + m[1] + " caractères.", uk: "Мінімальна кількість символів: " + m[1] + ".", ru: "Минимальное количество символов: " + m[1] + "." })[l]],
    [/^(\d{1,2}) (ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic)\.? (\d{4})(?: \((.+)\))?$/, (m, l) => { const mes = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"].indexOf(m[2].slice(0, 3)); return new Date(+m[3], mes, +m[1]).toLocaleDateString(l === "en" ? "en-GB" : l, { day: "numeric", month: "short", year: "numeric" }) + (m[4] ? " (" + (una(m[4]) || m[4]) + ")" : ""); }],
    [/^Logo de (.+) \(empresa de ejemplo\)$/, (m, l) => ({ en: "Logo of ", de: "Logo von ", fr: "Logo de ", uk: "Логотип ", ru: "Логотип " })[l] + m[1]],
    [/^(.+), inicio$/, (m, l) => m[1] + ", " + DIC.Inicio[pos(l)].toLowerCase()]
  ];
  REGLAS.push(...(window.REGLAS_EXTRA || []));
  const pos = (l) => LENGUAS.findIndex((x) => x[0] === l);
  let actual = "es";
  try { const g = localStorage.getItem("oportunidadeslife:idioma"); if (pos(g) >= 0) actual = g; else { const n = (navigator.language || "es").slice(0, 2); if (pos(n) >= 0) actual = n; } } catch (e) {}

  const PAIS = {}; ((window.DEMO && DEMO.paises) || []).forEach((p) => { PAIS[p.nombre] = p.id; });
  const nombres = {};
  function pais(id, l) {
    l = l || actual;
    if (l === "es") return (DEMO.paises.find((p) => p.id === id) || {}).nombre || "";
    try { nombres[l] = nombres[l] || new Intl.DisplayNames([l], { type: "region" }); return nombres[l].of(id.toUpperCase()); } catch (e) { return pais(id, "es"); }
  }
  function una(t) {
    if (DIC[t]) return DIC[t][pos(actual)];
    if (PAIS[t]) return pais(PAIS[t]);
    for (const [re, f] of REGLAS) { const m = t.match(re); if (m) return f(m, actual); }
    return null;
  }
  function t(texto) {
    if (actual === "es") return texto;
    const limpio = texto.trim(); if (!limpio) return texto;
    const punto = limpio.match(/^· (.+)$/); if (punto) return texto.replace(limpio, () => "· " + t(punto[1]));
    let r = una(limpio);
    if (r == null) r = limpio.split(" · ").map((a) => una(a) || a.split(", ").map((b) => una(b) || b).join(", ")).join(" · ");
    if (r === limpio && limpio.includes(": ")) { const i = limpio.indexOf(": "), a = una(limpio.slice(0, i)), b = una(limpio.slice(i + 2)); if (a || b) r = (a || limpio.slice(0, i)) + ": " + (b || limpio.slice(i + 2)); }
    return texto.replace(limpio, () => r);
  }

  const TITULO = document.title;
  const original = new WeakMap(), ATR = ["aria-label", "alt", "placeholder", "title"];
  function traducir(raiz) {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = w.currentNode; n; n = w.nextNode()) {
      if (n.nodeType === 3) {
        if (!n.data.trim() || n.parentElement && n.parentElement.closest("script,style,[data-sin-traducir]")) continue;
        if (!original.has(n)) original.set(n, n.data);
        const v = t(original.get(n)); if (v !== n.data) n.data = v;
      } else if (n.nodeType === 1 && !n.closest("[data-sin-traducir]")) {
        ATR.forEach((a) => { if (!n.hasAttribute(a)) return; const o = original.get(n) || {}; if (!(a in o)) { o[a] = n.getAttribute(a); original.set(n, o); } const v = t(o[a]); if (v !== n.getAttribute(a)) n.setAttribute(a, v); });
      }
    }
  }
  function titular() {
    const h = document.getElementById("h-titulo"); if (!h) return;
    const [a, b, c] = TITULAR[actual];
    h.setAttribute("aria-label", [a, b, c].join(". ") + ".");
    h.innerHTML = '<span aria-hidden="true"><span class="linea">' + a + '</span><span class="linea"><span class="inicial">' + b[0] + "</span>" + b.slice(1) + '</span><span class="linea">' + c + "</span></span>";
    ajustar();
  }
  // El titular se encoge lo justo para que la palabra más larga quepa en cada idioma.
  function ajustar() {
    const h = document.getElementById("h-titulo"); if (!h) return;
    h.style.fontSize = "";
    const hueco = h.parentElement.clientWidth, ancho = Math.max(...[...h.querySelectorAll(".linea")].map((x) => { const r = document.createRange(); r.selectNodeContents(x); return r.getBoundingClientRect().width; }));
    if (ancho > hueco) h.style.fontSize = parseFloat(getComputedStyle(h).fontSize) * hueco / ancho * .985 + "px";
  }
  function poner(l) {
    actual = l; document.documentElement.lang = l;
    try { localStorage.setItem("oportunidadeslife:idioma", l); } catch (e) {}
    document.title = t(TITULO);
    traducir(document.body); titular();
    document.querySelectorAll(".idioma").forEach((x) => { x.querySelector("select").value = l; x.querySelector(".idioma__codigo").textContent = l === "uk" ? "UA" : l.toUpperCase(); });
    document.dispatchEvent(new CustomEvent("idioma", { detail: l }));
    traducir(document.body); // lo que otras piezas hayan repintado al recibir el aviso
  }
  function selector() {
    const e = document.createElement("label"); e.className = "idioma"; e.setAttribute("data-sin-traducir", "");
    e.innerHTML = UI.icon("globe") + '<span class="idioma__codigo" aria-hidden="true"></span><select aria-label="Idioma / Language">' + LENGUAS.map((x) => '<option value="' + x[0] + '" lang="' + x[0] + '">' + x[1] + "</option>").join("") + "</select>";
    e.querySelector("select").addEventListener("change", (ev) => poner(ev.target.value));
    return e;
  }
  window.IDIOMAS = { t, pais, actual: () => actual, poner };
  document.addEventListener("DOMContentLoaded", () => {
    const poner1 = (padre, antes) => { const p = document.querySelector(padre); if (p) p.insertBefore(selector(), antes ? p.querySelector(antes) : p.firstChild); };
    poner1(".landing-nav", ".landing-nav__actions"); poner1(".topnav__actions"); poner1(".panel-mobile-head__actions"); poner1(".sidebar", ".sidebar__premium");
    poner(actual);
    // Etiquetas que cambian sin repintar el elemento («Guardar» → «Quitar»): el texto nuevo pasa a ser el original
    new MutationObserver((ms) => ms.forEach((m) => {
      const n = m.target, a = m.attributeName, v = n.getAttribute(a), o = original.get(n) || {};
      if (v == null || n.closest("[data-sin-traducir]") || (a in o && v === t(o[a]))) return;
      o[a] = v; original.set(n, o); const r = t(v); if (r !== v) n.setAttribute(a, r);
    })).observe(document.body, { subtree: true, attributes: true, attributeFilter: ATR });
    new MutationObserver((ms) => { if (actual !== "es") ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) traducir(n); else if (n.nodeType === 3 && n.isConnected) traducir(n); })); }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", ajustar);
    if (document.fonts) document.fonts.ready.then(ajustar);
  });
})();
