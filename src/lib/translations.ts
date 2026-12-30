/**
 * Translations - Soccer Manager Simulation
 * English (default) + Russian fallback
 * Add more languages by copying the 'en' object
 */

export type Language = 'en' | 'ru';

export type TranslationKey =
  | 'app.name'
  | 'app.tagline'
  | 'nav.inbox'
  | 'nav.squad'
  | 'nav.tactics'
  | 'nav.training'
  | 'nav.transfers'
  | 'nav.leagues'
  | 'nav.finances'
  | 'nav.matchday'
  | 'nav.guest_mode'
  | 'nav.signed_in'
  | 'btn.save_tactics'
  | 'btn.confirm_squad'
  | 'btn.submit'
  | 'btn.bid'
  | 'btn.retry'
  | 'btn.sign_in'
  | 'btn.register'
  | 'btn.advance_matchday'
  | 'btn.select_your_club'
  | 'btn.apply_training'
  | 'btn.simulate_match'
  | 'btn.refresh'
  | 'btn.view_league'
  | 'btn.set_tactics'
  | 'btn.remove'
  | 'dashboard.title'
  | 'dashboard.managing'
  | 'dashboard.league_position'
  | 'dashboard.transfer_budget'
  | 'dashboard.fan_confidence'
  | 'dashboard.next_match'
  | 'dashboard.no_upcoming'
  | 'dashboard.season'
  | 'dashboard.matchday'
  | 'dashboard.transfer_window'
  | 'dashboard.window_open'
  | 'dashboard.window_closed'
  | 'dashboard.reputation'
  | 'dashboard.played'
  | 'dashboard.points'
  | 'dashboard.gd'
  | 'squad.title'
  | 'squad.players_count'
  | 'squad.search'
  | 'squad.all_positions'
  | 'squad.gk'
  | 'squad.def'
  | 'squad.mid'
  | 'squad.fwd'
  | 'squad.ca'
  | 'squad.pa'
  | 'squad.value'
  | 'squad.wage'
  | 'squad.fitness'
  | 'squad.morale'
  | 'squad.no_players'
  | 'squad.more_players'
  | 'tactics.title'
  | 'tactics.club_formation'
  | 'tactics.formation'
  | 'tactics.team_instructions'
  | 'tactics.mentality'
  | 'tactics.passing_style'
  | 'tactics.pressing'
  | 'tactics.defensive_line'
  | 'tactics.defensive'
  | 'tactics.balanced'
  | 'tactics.attacking'
  | 'tactics.short'
  | 'tactics.direct'
  | 'tactics.low'
  | 'tactics.mid_block'
  | 'tactics.gegenpress'
  | 'tactics.deep'
  | 'tactics.standard'
  | 'tactics.high'
  | 'tactics.available_players'
  | 'tactics.all_players_assigned'
  | 'training.title'
  | 'training.weekly_development'
  | 'training.weekly_training'
  | 'training.youth_academy'
  | 'training.focus_fitness'
  | 'training.focus_attacking'
  | 'training.focus_defending'
  | 'training.focus_tactical'
  | 'training.desc_fitness'
  | 'training.desc_attacking'
  | 'training.desc_defending'
  | 'training.desc_tactical'
  | 'training.apply'
  | 'training.scout_youth'
  | 'training.youth_intake'
  | 'training.new_intake'
  | 'transfers.title'
  | 'transfers.worldwide'
  | 'transfers.search_players'
  | 'transfers.fee'
  | 'transfers.bid_submitted'
  | 'transfers.bid_failed'
  | 'transfers.invalid_bid'
  | 'transfers.my_bids'
  | 'transfers.no_bids'
  | 'transfers.status'
  | 'transfers.status_pending'
  | 'transfers.status_accepted'
  | 'transfers.status_rejected'
  | 'transfers.awaiting_response'
  | 'transfers.sent'
  | 'transfers.player_not_transferable'
  | 'leagues.title'
  | 'transfers.continents'
  | 'leagues.all_leagues'
  | 'leagues.tier'
  | 'leagues.clubs'
  | 'leagues.promotion'
  | 'leagues.relegation'
  | 'leagues.foreign_quota'
  | 'matchday.title'
  | 'matchday.watch_matches'
  | 'matchday.upcoming'
  | 'matchday.recent_results'
  | 'matchday.no_upcoming'
  | 'matchday.no_results'
  | 'matchday.quick_actions'
  | 'matchday.home'
  | 'matchday.away'
  | 'matchday.possession'
  | 'matchday.status'
  | 'matchday.scheduled'
  | 'matchday.completed'
  | 'matchday.live'
  | 'matchday.commentary'
  | 'matchday.events'
  | 'matchday.click_simulate'
  | 'matchday.goal'
  | 'matchday.save'
  | 'matchday.chance'
  | 'matchday.yellow'
  | 'matchday.red'
  | 'matchday.injury'
  | 'matchday.halftime'
  | 'matchday.fulltime'
  | 'finances.title'
  | 'finances.overview'
  | 'finances.transfer_budget'
  | 'finances.wage_budget'
  | 'finances.wages_spent'
  | 'finances.squad_value'
  | 'finances.players'
  | 'finances.used'
  | 'finances.combined_value'
  | 'finances.pending_bids'
  | 'finances.incoming'
  | 'finances.outgoing'
  | 'finances.no_pending'
  | 'finances.no_incoming'
  | 'finances.no_outgoing'
  | 'finances.player_id'
  | 'ui.loading'
  | 'ui.error'
  | 'ui.no_club'
  | 'ui.no_league_data'
  | 'ui.loading_world'
  | 'ui.guest_mode'
  | 'ui.waiting_for_events'
  | 'ui.home_dominant'
  | 'ui.away_dominant'
  | 'ui.balanced_play'
  | 'ui.possession'
  | 'ui.minute'
  | 'ui.age'
  | 'ui.intl'
  | 'ui.domestic'
  | 'ui.k_wage'
  | 'ui.m_value'
  | 'ui.years_old'
  | 'ui.pa'
  | 'ui.kickoff'
  | 'ui.halftime_short'
  | 'ui.fulltime_short'
  | 'ui.season_short'
  | 'ui.matchday_short'
  | 'lang.switch_to_english'
  | 'lang.switch_to_russian';

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    'app.name': 'Soccer Manager',
    'app.tagline': 'Football Manager inspired online soccer management game',
    'nav.inbox': 'Inbox',
    'nav.squad': 'Squad',
    'nav.tactics': 'Tactics',
    'nav.training': 'Training',
    'nav.transfers': 'Transfers',
    'nav.leagues': 'Leagues',
    'nav.finances': 'Finances',
    'nav.matchday': 'Matchday',
    'nav.guest_mode': 'Guest Mode',
    'nav.signed_in': 'Signed in',
    'btn.save_tactics': 'Save Tactics',
    'btn.confirm_squad': 'Confirm Squad',
    'btn.submit': 'Submit',
    'btn.bid': 'Bid',
    'btn.retry': 'Retry',
    'btn.sign_in': 'Sign In',
    'btn.register': 'Register',
    'btn.advance_matchday': 'Advance Matchday',
    'btn.select_your_club': 'Select Your Club',
    'btn.apply_training': 'Apply Training',
    'btn.simulate_match': 'Simulate Match',
    'btn.refresh': 'Refresh',
    'btn.view_league': 'View League',
    'btn.set_tactics': 'Set Tactics',
    'btn.remove': 'Remove',
    'dashboard.title': 'Dashboard',
    'dashboard.managing': 'Managing',
    'dashboard.league_position': 'League Position',
    'dashboard.transfer_budget': 'Transfer Budget',
    'dashboard.fan_confidence': 'Fan Confidence',
    'dashboard.next_match': 'Next Match',
    'dashboard.no_upcoming': 'No upcoming fixture',
    'dashboard.season': 'Season',
    'dashboard.matchday': 'Matchday',
    'dashboard.transfer_window': 'Transfer Window',
    'dashboard.window_open': 'Open',
    'dashboard.window_closed': 'Closed',
    'dashboard.reputation': 'Reputation',
    'dashboard.played': 'played',
    'dashboard.points': 'pts',
    'dashboard.gd': 'GD',
    'squad.title': 'Squad',
    'squad.players_count': 'players',
    'squad.search': 'Search players',
    'squad.all_positions': 'All Positions',
    'squad.gk': 'GK',
    'squad.def': 'DEF',
    'squad.mid': 'MID',
    'squad.fwd': 'FWD',
    'squad.ca': 'CA',
    'squad.pa': 'PA',
    'squad.value': 'Value',
    'squad.wage': 'Wage',
    'squad.fitness': 'Fitness',
    'squad.morale': 'Morale',
    'squad.no_players': 'No players in squad.',
    'squad.more_players': 'more players',
    'tactics.title': 'Tactics Board',
    'tactics.club_formation': 'Formation',
    'tactics.formation': 'Formation',
    'tactics.team_instructions': 'Team Instructions',
    'tactics.mentality': 'Mentality',
    'tactics.passing_style': 'Passing Style',
    'tactics.pressing': 'Pressing Intensity',
    'tactics.defensive_line': 'Defensive Line',
    'tactics.defensive': 'Defensive',
    'tactics.balanced': 'Balanced',
    'tactics.attacking': 'Attacking',
    'tactics.short': 'Short',
    'tactics.direct': 'Direct',
    'tactics.low': 'Low',
    'tactics.mid_block': 'Mid-Block',
    'tactics.gegenpress': 'Gegenpress',
    'tactics.deep': 'Deep',
    'tactics.standard': 'Standard',
    'tactics.high': 'High',
    'tactics.available_players': 'Available Players',
    'tactics.all_players_assigned': 'All players assigned.',
    'training.title': 'Training & Academy',
    'training.weekly_development': 'Weekly development',
    'training.weekly_training': 'Weekly Training',
    'training.youth_academy': 'Youth Academy Prospects',
    'training.focus_fitness': 'Fitness',
    'training.focus_attacking': 'Attacking',
    'training.focus_defending': 'Defending',
    'training.focus_tactical': 'Tactical',
    'training.desc_fitness': 'Increase player fitness and reduce injury risk',
    'training.desc_attacking': 'Improve shooting, dribbling, and pace',
    'training.desc_defending': 'Improve defending, tackling, and positioning',
    'training.desc_tactical': 'Improve tactical IQ and passing',
    'training.apply': 'Apply Training',
    'training.scout_youth': 'Scout Youth',
    'training.youth_intake': 'Youth Academy Prospects',
    'training.new_intake': 'New youth intake generates every season',
    'transfers.title': 'Global Transfer Market',
    'transfers.worldwide': 'Buy and sell players worldwide',
    'transfers.search_players': 'Search players',
    'transfers.fee': 'Fee',
    'transfers.bid_submitted': 'Bid Submitted',
    'transfers.bid_failed': 'Bid Failed',
    'transfers.invalid_bid': 'Enter a valid amount',
    'transfers.my_bids': 'My Transfer Bids',
    'transfers.no_bids': 'No active bids.',
    'transfers.status': 'Status',
    'transfers.status_pending': 'Pending',
    'transfers.status_accepted': 'Accepted',
    'transfers.status_rejected': 'Rejected',
    'transfers.awaiting_response': 'Awaiting response',
    'transfers.sent': 'Sent',
    'transfers.player_not_transferable': 'Your player — not transferable',
    'leagues.title': 'World Leagues',
    'transfers.continents': 'Continents',
    'leagues.all_leagues': 'All',
    'leagues.tier': 'Tier',
    'leagues.clubs': 'clubs',
    'leagues.promotion': 'Promotion',
    'leagues.relegation': 'Relegation',
    'leagues.foreign_quota': 'Foreign Quota',
    'matchday.title': 'Matchday',
    'matchday.watch_matches': 'Simulate and watch matches',
    'matchday.upcoming': 'Upcoming Fixtures',
    'matchday.recent_results': 'Recent Results',
    'matchday.no_upcoming': 'No upcoming fixtures for your club.',
    'matchday.no_results': 'No completed matches yet.',
    'matchday.quick_actions': 'Quick Actions',
    'matchday.home': 'Home',
    'matchday.away': 'Away',
    'matchday.possession': 'Possession',
    'matchday.status': 'Status',
    'matchday.scheduled': 'Scheduled',
    'matchday.completed': 'Completed',
    'matchday.live': 'Live',
    'matchday.commentary': 'Live Commentary',
    'matchday.events': 'events',
    'matchday.click_simulate': 'Match not yet simulated. Click "Simulate Match" to begin.',
    'matchday.goal': 'GOAL',
    'matchday.save': 'SAVE',
    'matchday.chance': 'CHANCE',
    'matchday.yellow': 'YELLOW',
    'matchday.red': 'RED',
    'matchday.injury': 'INJURY',
    'matchday.halftime': 'HALFTIME',
    'matchday.fulltime': 'FULLTIME',
    'finances.title': 'Finances',
    'finances.overview': 'Financial overview',
    'finances.transfer_budget': 'Transfer Budget',
    'finances.wage_budget': 'Wage Budget',
    'finances.wages_spent': 'Wages Spent',
    'finances.squad_value': 'Squad Value',
    'finances.players': 'players',
    'finances.used': 'used',
    'finances.combined_value': 'Combined market value',
    'finances.pending_bids': 'Pending Bids',
    'finances.incoming': 'Incoming Transfers',
    'finances.outgoing': 'Outgoing Transfers',
    'finances.no_pending': 'No pending bids.',
    'finances.no_incoming': 'No incoming transfers.',
    'finances.no_outgoing': 'No outgoing transfers.',
    'finances.player_id': 'Player',
    'ui.loading': 'Loading world...',
    'ui.error': 'Error',
    'ui.no_club': 'No club available',
    'ui.no_league_data': 'No league data available. Please contact an administrator.',
    'ui.loading_world': 'Loading world...',
    'ui.guest_mode': 'Guest Mode',
    'ui.waiting_for_events': 'Waiting for events',
    'ui.home_dominant': 'Home Dominant',
    'ui.away_dominant': 'Away Dominant',
    'ui.balanced_play': 'Balanced Play',
    'ui.possession': 'Possession',
    'ui.minute': 'Minute',
    'ui.age': 'Age',
    'ui.intl': 'Intl',
    'ui.domestic': 'Domestic',
    'ui.k_wage': 'k/w',
    'ui.m_value': 'M',
    'ui.years_old': 'y.o.',
    'ui.pa': 'PA',
    'ui.kickoff': 'Kickoff',
    'ui.halftime_short': 'HT',
    'ui.fulltime_short': 'FT',
    'ui.season_short': 'S',
    'ui.matchday_short': 'MD',
    'lang.switch_to_english': 'English',
    'lang.switch_to_russian': 'Russian',
  },
  ru: {
    'app.name': 'Футбольный Менеджер',
    'app.tagline': 'Онлайн-симулятор управления футбольным клубом',
    'nav.inbox': 'Входящие',
    'nav.squad': 'Состав',
    'nav.tactics': 'Тактика',
    'nav.training': 'Тренировки',
    'nav.transfers': 'Трансферы',
    'nav.leagues': 'Лиги',
    'nav.finances': 'Финансы',
    'nav.matchday': 'Матчдень',
    'nav.guest_mode': 'Режим гостя',
    'nav.signed_in': 'Вход выполнен',
    'btn.save_tactics': 'Сохранить тактику',
    'btn.confirm_squad': 'Подтвердить состав',
    'btn.submit': 'Отправить',
    'btn.bid': 'Ставка',
    'btn.retry': 'Повторить',
    'btn.sign_in': 'Войти',
    'btn.register': 'Регистрация',
    'btn.advance_matchday': 'Следующий тур',
    'btn.select_your_club': 'Выбрать клуб',
    'btn.apply_training': 'Применить тренировку',
    'btn.simulate_match': 'Симулировать матч',
    'btn.refresh': 'Обновить',
    'btn.view_league': 'Посмотреть лигу',
    'btn.set_tactics': 'Тактика',
    'btn.remove': 'Убрать',
    'dashboard.title': 'Панель управления',
    'dashboard.managing': 'Управляете',
    'dashboard.league_position': 'Место в лиге',
    'dashboard.transfer_budget': 'Трансферный бюджет',
    'dashboard.fan_confidence': 'Доверие фанатов',
    'dashboard.next_match': 'Следующий матч',
    'dashboard.no_upcoming': 'Ближайших матчей нет',
    'dashboard.season': 'Сезон',
    'dashboard.matchday': 'Тур',
    'dashboard.transfer_window': 'Трансферное окно',
    'dashboard.window_open': 'Открыто',
    'dashboard.window_closed': 'Закрыто',
    'dashboard.reputation': 'Репутация',
    'dashboard.played': 'матчей',
    'dashboard.points': 'очков',
    'dashboard.gd': 'Разн.',
    'squad.title': 'Состав',
    'squad.players_count': 'игроков',
    'squad.search': 'Поиск игроков',
    'squad.all_positions': 'Все позиции',
    'squad.gk': 'Вр',
    'squad.def': 'Зщ',
    'squad.mid': 'Пол',
    'squad.fwd': 'Нап',
    'squad.ca': 'ТОП',
    'squad.pa': 'Пот.',
    'squad.value': 'Стоимость',
    'squad.wage': 'Зарплата',
    'squad.fitness': 'Форма',
    'squad.morale': 'Мораль',
    'squad.no_players': 'Игроков в составе нет.',
    'squad.more_players': 'еще игроков',
    'tactics.title': 'Тактическая доска',
    'tactics.club_formation': 'Схема',
    'tactics.formation': 'Схема',
    'tactics.team_instructions': 'Инструкции команды',
    'tactics.mentality': 'Настрой',
    'tactics.passing_style': 'Стиль передач',
    'tactics.pressing': 'Прессинг',
    'tactics.defensive_line': 'Оборона',
    'tactics.defensive': 'Обороняющийся',
    'tactics.balanced': 'Сбалансированный',
    'tactics.attacking': 'Атакующий',
    'tactics.short': 'Короткий',
    'tactics.direct': 'Длинный',
    'tactics.low': 'Низкий',
    'tactics.mid_block': 'Средний блок',
    'tactics.gegenpress': 'Контрпрессинг',
    'tactics.deep': 'Глубокая',
    'tactics.standard': 'Стандартная',
    'tactics.high': 'Высокая',
    'tactics.available_players': 'Свободные игроки',
    'tactics.all_players_assigned': 'Все игроки расставлены.',
    'training.title': 'Тренировки и الأكاديمية',
    'training.weekly_development': 'Еженедельное развитие',
    'training.weekly_training': 'Еженедельная тренировка',
    'training.youth_academy': 'Перспективы молодёжной академии',
    'training.focus_fitness': 'Физика',
    'training.focus_attacking': 'Атака',
    'training.focus_defending': 'Оборона',
    'training.focus_tactical': 'Тактика',
    'training.desc_fitness': 'Повысить фитнес и снизить риск травм',
    'training.desc_attacking': 'Улучшить удар, дриблинг и скорость',
    'training.desc_defending': 'Улучшить игру в защите, выбор позиции',
    'training.desc_tactical': 'Улучшить тактический интеллект и передачи',
    'training.apply': 'Применить',
    'training.scout_youth': 'Скаутинг молодёжи',
    'training.youth_intake': 'Перспективы молодёжной академии',
    'training.new_intake': 'Новый набор молодёжи каждый сезон',
    'transfers.title': 'Глобальный трансферный рынок',
    'transfers.worldwide': 'Покупайте и продавайте игроков по всему миру',
    'transfers.search_players': 'Поиск игроков',
    'transfers.fee': 'Сумма',
    'transfers.bid_submitted': 'Ставка отправлена',
    'transfers.bid_failed': 'Ошибка ставки',
    'transfers.invalid_bid': 'Введите корректную сумму',
    'transfers.my_bids': 'Мои трансферные ставки',
    'transfers.no_bids': 'Активных ставок нет.',
    'transfers.status': 'Статус',
    'transfers.status_pending': 'В ожидании',
    'transfers.status_accepted': 'Принято',
    'transfers.status_rejected': 'Отклонено',
    'transfers.awaiting_response': 'Ожидание ответа',
    'transfers.sent': 'Отправлено',
    'transfers.player_not_transferable': 'Ваш игрок — не доступен для трансфера',
    'leagues.title': 'Мировые лиги',
    'transfers.continents': 'Континенты',
    'leagues.all_leagues': 'Все',
    'leagues.tier': 'Уровень',
    'leagues.clubs': 'клубов',
    'leagues.promotion': 'Повышение',
    'leagues.relegation': 'Понижение',
    'leagues.foreign_quota': 'Лимит легионеров',
    'matchday.title': 'Матчдень',
    'matchday.watch_matches': 'Симулируйте и смотрите матчи',
    'matchday.upcoming': 'Предстоящие матчи',
    'matchday.recent_results': 'Недавние результаты',
    'matchday.no_upcoming': 'Ближайших матчей для вашего клуба нет.',
    'matchday.no_results': 'Завершенных матчей пока нет.',
    'matchday.quick_actions': 'Быстрые действия',
    'matchday.home': 'Хозяева',
    'matchday.away': 'Гости',
    'matchday.possession': 'Владение мячом',
    'matchday.status': 'Статус',
    'matchday.scheduled': 'Запланирован',
    'matchday.completed': 'Завершен',
    'matchday.live': 'В эфире',
    'matchday.commentary': 'Текстовая трансляция',
    'matchday.events': 'событий',
    'matchday.click_simulate': 'Матч еще не сыгран. Нажмите "Симулировать матч".',
    'matchday.goal': 'ГОЛ',
    'matchday.save': 'СЕЙВ',
    'matchday.chance': 'МОМЕНТ',
    'matchday.yellow': 'ЖЕЛТАЯ',
    'matchday.red': 'КРАСНАЯ',
    'matchday.injury': 'ТРАВМА',
    'matchday.halftime': 'ПЕРЕРЫВ',
    'matchday.fulltime': 'КОНЕЦ',
    'finances.title': 'Финансы',
    'finances.overview': 'Финансовый обзор',
    'finances.transfer_budget': 'Трансферный бюджет',
    'finances.wage_budget': 'Бюджет зарплат',
    'finances.wages_spent': 'Зарплат затрачено',
    'finances.squad_value': 'Стоимость состава',
    'finances.players': 'игроков',
    'finances.used': 'использовано',
    'finances.combined_value': 'Общая рыночная стоимость',
    'finances.pending_bids': 'Ожидающие ставки',
    'finances.incoming': 'Входящие трансферы',
    'finances.outgoing': 'Исходящие трансферы',
    'finances.no_pending': 'Ожидающих ставок нет.',
    'finances.no_incoming': 'Входящих трансферов нет.',
    'finances.no_outgoing': 'Исходящих трансферов нет.',
    'finances.player_id': 'Игрок',
    'ui.loading': 'Загрузка мира...',
    'ui.error': 'Ошибка',
    'ui.no_club': 'Клуба нет',
    'ui.no_league_data': 'Данных лиги нет. Обратитесь к администратору.',
    'ui.loading_world': 'Загрузка мира...',
    'ui.guest_mode': 'Режим гостя',
    'ui.waiting_for_events': 'Ожидание событий',
    'ui.home_dominant': 'Доминируют хозяева',
    'ui.away_dominant': 'Доминируют гости',
    'ui.balanced_play': 'Равная игра',
    'ui.possession': 'Владение',
    'ui.minute': 'Минута',
    'ui.age': 'Возраст',
    'ui.intl': 'Инт',
    'ui.domestic': 'Дом.',
    'ui.k_wage': 'к/нед',
    'ui.m_value': 'Млн',
    'ui.years_old': 'л.',
    'ui.pa': 'Пот.',
    'ui.kickoff': 'Начало',
    'ui.halftime_short': 'ПЕР',
    'ui.fulltime_short': 'КОН',
    'ui.season_short': 'СЭЗ',
    'ui.matchday_short': 'ТУР',
    'lang.switch_to_english': 'English',
    'lang.switch_to_russian': 'Русский',
  },
};