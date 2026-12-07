-- Synthetic records for the isolated public workspace.
DO $expanded$
DECLARE
    workspace_id integer;
    viewer_id integer;
BEGIN
    SELECT organization_id, id INTO STRICT workspace_id, viewer_id
    FROM users WHERE email = 'demo@example.com';

    INSERT INTO users
        (name, email, role, organization_id, password_hash, email_verified_at, organization_joined_at, notify_email)
    SELECT sample.name, sample.email, sample.role, workspace_id,
           current_setting('clientflow.demo_staff_hash'), NOW(), NOW() - INTERVAL '28 days', false
    FROM (VALUES
        ('Елизавета Рябова', 'demo-elizaveta@example.com', 'Admin'),
        ('Илья Громов', 'demo-ilya@example.com', 'Admin'),
        ('Софья Ветрова', 'demo-sofia@example.com', 'Employee'),
        ('Артём Белов', 'demo-artem@example.com', 'Employee'),
        ('Виктория Зимина', 'demo-viktoria@example.com', 'Employee')
    ) AS sample(name, email, role);

    INSERT INTO client_companies (organization_id, name, contact_name, email, notes)
    SELECT workspace_id, sample.name, sample.contact, sample.email, sample.notes
    FROM (VALUES
        ('Aurora Education', 'Дарья Волкова', 'aurora@example.com', 'Онлайн-курсы для корпоративных команд.'),
        ('Bloom Coffee', 'Виктория Романова', 'bloom@example.com', 'Сеть кофеен с программой лояльности.'),
        ('Forma Architects', 'Михаил Орлов', 'forma@example.com', 'Архитектурная студия и портфолио проектов.'),
        ('Harbor Logistics', 'Алексей Кузнецов', 'harbor@example.com', 'Межрегиональная логистика для бизнеса.'),
        ('Lumen Studio', 'Елена Соколова', 'lumen@example.com', 'Контент и дизайн для корпоративных клиентов.'),
        ('Meridian Estate', 'Сергей Павлов', 'meridian@example.com', 'Аналитика коммерческой недвижимости.'),
        ('Nord Furniture', 'Анна Белова', 'nord@example.com', 'Мебель для офисов и общественных пространств.'),
        ('Orbit Media', 'Артём Никитин', 'orbit@example.com', 'Ведение рекламных кампаний и отчётность.'),
        ('Prism Retail', 'Мария Котова', 'prism@example.com', 'Розничная сеть и каталог поставщиков.'),
        ('Pulse Fitness', 'Ксения Лебедева', 'pulse@example.com', 'Фитнес-студии с онлайн-бронированием.'),
        ('Terra Market', 'Ольга Власова', 'terra@example.com', 'Площадка региональных производителей.'),
        ('Vertex Group', 'Андрей Мельников', 'vertex@example.com', 'Интеграции для группы сервисных компаний.'),
        ('Cobalt Works', 'Тимур Козлов', 'cobalt@example.com', 'Снабжение небольших производств.'),
        ('Willow Health', 'Алина Осипова', 'willow@example.com', 'Материалы для партнёрской сети клиник.'),
        ('Canopy Travel', 'Егор Комаров', 'canopy@example.com', 'Многодневные поездки для корпоративных групп.'),
        ('Summit Systems', 'Анастасия Фролова', 'summit@example.com', 'Внутренняя база знаний и обучение.'),
        ('Mosaic Events', 'Павел Матвеев', 'mosaic@example.com', 'Управление заявками на мероприятия.'),
        ('Riverline Finance', 'Наталья Гусева', 'riverline@example.com', 'Подготовка управленческой отчётности.')
    ) AS sample(name, contact, email, notes);

    WITH projects (position, email, title) AS (
        VALUES
            (1, 'aurora@example.com', 'Каталог образовательных программ'),
            (2, 'bloom@example.com', 'Программа лояльности кофеен'),
            (3, 'forma@example.com', 'Портфолио архитектурных проектов'),
            (4, 'harbor@example.com', 'Калькулятор стоимости доставки'),
            (5, 'lumen@example.com', 'Медиатека корпоративных материалов'),
            (6, 'meridian@example.com', 'Отчёт по объектам недвижимости'),
            (7, 'nord@example.com', 'Интернет-каталог мебели Nordic'),
            (8, 'orbit@example.com', 'Отчёт по рекламным кампаниям'),
            (9, 'prism@example.com', 'Интеграция складских остатков'),
            (10, 'pulse@example.com', 'Расписание групповых занятий'),
            (11, 'terra@example.com', 'Импорт товарного каталога'),
            (12, 'vertex@example.com', 'Личный кабинет партнёров'),
            (13, 'cobalt@example.com', 'Реестр закупок и поставщиков'),
            (14, 'willow@example.com', 'Портал партнёрских клиник'),
            (15, 'canopy@example.com', 'Бронирование корпоративных поездок'),
            (16, 'summit@example.com', 'Внутренняя база знаний'),
            (17, 'mosaic@example.com', 'Форма приёма заявок на мероприятия'),
            (18, 'riverline@example.com', 'Сводная витрина финансовых показателей'),
            (19, 'atlas@example.com', 'Согласование креативных материалов')
    ), stages (position, label, notes) AS (
        VALUES
            (0, 'Требования', 'Зафиксировать сценарии, согласовать объём и критерии приёмки.'),
            (1, 'Прототип', 'Подготовить первый вариант и собрать комментарии ответственных.'),
            (2, 'Проверка', 'Проверить основные сценарии и передать список замечаний.'),
            (3, 'Передача', 'Подготовить инструкции и согласовать передачу рабочей версии.')
    ), people AS (
        SELECT id, row_number() OVER (ORDER BY id) AS position
        FROM users WHERE organization_id = workspace_id
    )
    INSERT INTO orders
        (client_company_id, title, description, status, assignee_id, due_date, created_at, is_archived)
    SELECT client.id, project.title || ' · ' || stage.label, stage.notes,
        CASE
            WHEN (project.position + stage.position) % 9 = 0 THEN 'Cancelled'
            WHEN stage.position = 0 OR (project.position + stage.position) % 5 = 0 THEN 'Completed'
            WHEN (project.position + stage.position) % 3 = 0 THEN 'New'
            ELSE 'In Progress'
        END,
        CASE
            WHEN stage.position = 2 AND project.position % 4 = 0 THEN NULL
            WHEN stage.position = 3 AND project.position % 5 = 1 THEN viewer_id
            ELSE people.id
        END,
        CASE
            WHEN stage.position = 0 THEN CURRENT_DATE - project.position
            WHEN project.position % 4 = 0 THEN CURRENT_DATE - (project.position % 10 + stage.position)
            ELSE CURRENT_DATE + (project.position % 17 + stage.position * 3)
        END,
        NOW() - make_interval(days => project.position + (3 - stage.position) * 10),
        stage.position = 0 AND project.position % 3 <> 0
    FROM projects AS project
    CROSS JOIN stages AS stage
    JOIN client_companies AS client ON client.organization_id = workspace_id AND client.email = project.email
    JOIN people ON people.position = (project.position + stage.position) % 8 + 1;

    INSERT INTO notifications (user_id, organization_id, order_id, type, title, body, created_at)
    SELECT viewer_id, workspace_id, upcoming.id, 'order_assigned', 'Назначен новый заказ',
           'Проверьте срок и детали заказа «' || upcoming.title || '».',
           NOW() - make_interval(hours => upcoming.position * 4)
    FROM (
        SELECT id, title, row_number() OVER (ORDER BY created_at DESC, id DESC)::integer AS position
        FROM orders
        WHERE assignee_id = viewer_id AND NOT is_archived
        ORDER BY created_at DESC, id DESC
        LIMIT 9
    ) AS upcoming;
END;
$expanded$;
