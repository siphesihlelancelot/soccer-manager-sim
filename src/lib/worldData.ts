/**
 * World Data - 100 Global Leagues across 6 Confederations
 * Deterministic seed data for the Soccer Manager simulation
 */

import { Confederation, League, Nation, Club } from '@/types/game';

// ----------------------------------------------------------------------------
// Nations by Confederation
// ----------------------------------------------------------------------------

export const NATIONS: Nation[] = [
  // UEFA (46)
  { id: 'n_eng', name: 'England', confederation: 'UEFA' as Confederation, flag_code: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'n_esp', name: 'Spain', confederation: 'UEFA' as Confederation, flag_code: '🇪🇸' },
  { id: 'n_ger', name: 'Germany', confederation: 'UEFA' as Confederation, flag_code: '🇩🇪' },
  { id: 'n_ita', name: 'Italy', confederation: 'UEFA' as Confederation, flag_code: '🇮🇹' },
  { id: 'n_fra', name: 'France', confederation: 'UEFA' as Confederation, flag_code: '🇫🇷' },
  { id: 'n_por', name: 'Portugal', confederation: 'UEFA' as Confederation, flag_code: '🇵🇹' },
  { id: 'n_ned', name: 'Netherlands', confederation: 'UEFA' as Confederation, flag_code: '🇳🇱' },
  { id: 'n_bel', name: 'Belgium', confederation: 'UEFA' as Confederation, flag_code: '🇧🇪' },
  { id: 'n_tur', name: 'Turkey', confederation: 'UEFA' as Confederation, flag_code: '🇹🇷' },
  { id: 'n_sco', name: 'Scotland', confederation: 'UEFA' as Confederation, flag_code: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
  { id: 'n_gre', name: 'Greece', confederation: 'UEFA' as Confederation, flag_code: '🇬🇷' },
  { id: 'n_sui', name: 'Switzerland', confederation: 'UEFA' as Confederation, flag_code: '🇨🇭' },
  { id: 'n_aut', name: 'Austria', confederation: 'UEFA' as Confederation, flag_code: '🇦🇹' },
  { id: 'n_den', name: 'Denmark', confederation: 'UEFA' as Confederation, flag_code: '🇩🇰' },
  { id: 'n_swe', name: 'Sweden', confederation: 'UEFA' as Confederation, flag_code: '🇸🇪' },
  { id: 'n_nor', name: 'Norway', confederation: 'UEFA' as Confederation, flag_code: '🇳🇴' },
  { id: 'n_pol', name: 'Poland', confederation: 'UEFA' as Confederation, flag_code: '🇵🇱' },
  { id: 'n_cro', name: 'Croatia', confederation: 'UEFA' as Confederation, flag_code: '🇭🇷' },
  { id: 'n_srb', name: 'Serbia', confederation: 'UEFA' as Confederation, flag_code: '🇷🇸' },
  { id: 'n_ukr', name: 'Ukraine', confederation: 'UEFA' as Confederation, flag_code: '🇺🇦' },
  { id: 'n_cze', name: 'Czechia', confederation: 'UEFA' as Confederation, flag_code: '🇨🇿' },
  { id: 'n_rou', name: 'Romania', confederation: 'UEFA' as Confederation, flag_code: '🇷🇴' },
  { id: 'n_hun', name: 'Hungary', confederation: 'UEFA' as Confederation, flag_code: '🇭🇺' },
  { id: 'n_bul', name: 'Bulgaria', confederation: 'UEFA' as Confederation, flag_code: '🇧🇬' },
  { id: 'n_svk', name: 'Slovakia', confederation: 'UEFA' as Confederation, flag_code: '🇸🇰' },
  { id: 'n_slo', name: 'Slovenia', confederation: 'UEFA' as Confederation, flag_code: '🇸🇮' },
  { id: 'n_fin', name: 'Finland', confederation: 'UEFA' as Confederation, flag_code: '🇫🇮' },
  { id: 'n_irl', name: 'Ireland', confederation: 'UEFA' as Confederation, flag_code: '🇮🇪' },
  { id: 'n_isr', name: 'Israel', confederation: 'UEFA' as Confederation, flag_code: '🇮🇱' },
  { id: 'n_cyp', name: 'Cyprus', confederation: 'UEFA' as Confederation, flag_code: '🇨🇾' },
  { id: 'n_ice', name: 'Iceland', confederation: 'UEFA' as Confederation, flag_code: '🇮🇸' },
  { id: 'n_rus', name: 'Russia', confederation: 'UEFA' as Confederation, flag_code: '🇷🇺' },
  { id: 'n_bel2', name: 'Belarus', confederation: 'UEFA' as Confederation, flag_code: '🇧🇾' },
  { id: 'n_geo', name: 'Georgia', confederation: 'UEFA' as Confederation, flag_code: '🇬🇪' },
  { id: 'n_aze', name: 'Azerbaijan', confederation: 'UEFA' as Confederation, flag_code: '🇦🇿' },
  { id: 'n_kaz', name: 'Kazakhstan', confederation: 'UEFA' as Confederation, flag_code: '🇰🇿' },
  { id: 'n_lit', name: 'Lithuania', confederation: 'UEFA' as Confederation, flag_code: '🇱🇹' },
  { id: 'n_lat', name: 'Latvia', confederation: 'UEFA' as Confederation, flag_code: '🇱🇻' },
  { id: 'n_est', name: 'Estonia', confederation: 'UEFA' as Confederation, flag_code: '🇪🇪' },
  { id: 'n_mon', name: 'Montenegro', confederation: 'UEFA' as Confederation, flag_code: '🇲🇪' },
  { id: 'n_nma', name: 'North Macedonia', confederation: 'UEFA' as Confederation, flag_code: '🇲🇰' },
  { id: 'n_alb', name: 'Albania', confederation: 'UEFA' as Confederation, flag_code: '🇦🇱' },
  // CAF (20)
  { id: 'n_rsa', name: 'South Africa', confederation: 'CAF' as Confederation, flag_code: '🇿🇦' },
  { id: 'n_egy', name: 'Egypt', confederation: 'CAF' as Confederation, flag_code: '🇪🇬' },
  { id: 'n_mar', name: 'Morocco', confederation: 'CAF' as Confederation, flag_code: '🇲🇦' },
  { id: 'n_alg', name: 'Algeria', confederation: 'CAF' as Confederation, flag_code: '🇩🇿' },
  { id: 'n_tun', name: 'Tunisia', confederation: 'CAF' as Confederation, flag_code: '🇹🇳' },
  { id: 'n_nga', name: 'Nigeria', confederation: 'CAF' as Confederation, flag_code: '🇳🇬' },
  { id: 'n_gha', name: 'Ghana', confederation: 'CAF' as Confederation, flag_code: '🇬🇭' },
  { id: 'n_civ', name: 'Ivory Coast', confederation: 'CAF' as Confederation, flag_code: '🇨🇮' },
  { id: 'n_sen', name: 'Senegal', confederation: 'CAF' as Confederation, flag_code: '🇸🇳' },
  { id: 'n_cmr', name: 'Cameroon', confederation: 'CAF' as Confederation, flag_code: '🇨🇲' },
  { id: 'n_cod', name: 'DR Congo', confederation: 'CAF' as Confederation, flag_code: '🇨🇩' },
  { id: 'n_tan', name: 'Tanzania', confederation: 'CAF' as Confederation, flag_code: '🇹🇿' },
  { id: 'n_ang', name: 'Angola', confederation: 'CAF' as Confederation, flag_code: '🇦🇴' },
  { id: 'n_zam', name: 'Zambia', confederation: 'CAF' as Confederation, flag_code: '🇿🇲' },
  { id: 'n_zim', name: 'Zimbabwe', confederation: 'CAF' as Confederation, flag_code: '🇿🇼' },
  { id: 'n_ken', name: 'Kenya', confederation: 'CAF' as Confederation, flag_code: '🇰🇪' },
  { id: 'n_ml', name: 'Mali', confederation: 'CAF' as Confederation, flag_code: '🇲🇱' },
  { id: 'n_gui', name: 'Guinea', confederation: 'CAF' as Confederation, flag_code: '🇬🇳' },
  { id: 'n_eth', name: 'Ethiopia', confederation: 'CAF' as Confederation, flag_code: '🇪🇹' },
  // CONMEBOL (10)
  { id: 'n_bra', name: 'Brazil', confederation: 'CONMEBOL' as Confederation, flag_code: '🇧🇷' },
  { id: 'n_arg', name: 'Argentina', confederation: 'CONMEBOL' as Confederation, flag_code: '🇦🇷' },
  { id: 'n_col', name: 'Colombia', confederation: 'CONMEBOL' as Confederation, flag_code: '🇨🇴' },
  { id: 'n_chl', name: 'Chile', confederation: 'CONMEBOL' as Confederation, flag_code: '🇨🇱' },
  { id: 'n_uru', name: 'Uruguay', confederation: 'CONMEBOL' as Confederation, flag_code: '🇺🇾' },
  { id: 'n_par', name: 'Paraguay', confederation: 'CONMEBOL' as Confederation, flag_code: '🇵🇾' },
  { id: 'n_per', name: 'Peru', confederation: 'CONMEBOL' as Confederation, flag_code: '🇵🇪' },
  { id: 'n_ecu', name: 'Ecuador', confederation: 'CONMEBOL' as Confederation, flag_code: '🇪🇨' },
  { id: 'n_bol', name: 'Bolivia', confederation: 'CONMEBOL' as Confederation, flag_code: '🇧🇴' },
  { id: 'n_ven', name: 'Venezuela', confederation: 'CONMEBOL' as Confederation, flag_code: '🇻🇪' },
  // CONCACAF (8)
  { id: 'n_usa', name: 'USA', confederation: 'CONCACAF' as Confederation, flag_code: '🇺🇸' },
  { id: 'n_mex', name: 'Mexico', confederation: 'CONCACAF' as Confederation, flag_code: '🇲🇽' },
  { id: 'n_crc', name: 'Costa Rica', confederation: 'CONCACAF' as Confederation, flag_code: '🇨🇷' },
  { id: 'n_hon', name: 'Honduras', confederation: 'CONCACAF' as Confederation, flag_code: '🇭🇳' },
  { id: 'n_pan', name: 'Panama', confederation: 'CONCACAF' as Confederation, flag_code: '🇵🇦' },
  { id: 'n_jam', name: 'Jamaica', confederation: 'CONCACAF' as Confederation, flag_code: '🇯🇲' },
  { id: 'n_can', name: 'Canada', confederation: 'CONCACAF' as Confederation, flag_code: '🇨🇦' },
  { id: 'n_gua', name: 'Guatemala', confederation: 'CONCACAF' as Confederation, flag_code: '🇬🇹' },
  // AFC (12)
  { id: 'n_jpn', name: 'Japan', confederation: 'AFC' as Confederation, flag_code: '🇯🇵' },
  { id: 'n_kor', name: 'South Korea', confederation: 'AFC' as Confederation, flag_code: '🇰🇷' },
  { id: 'n_ksa', name: 'Saudi Arabia', confederation: 'AFC' as Confederation, flag_code: '🇸🇦' },
  { id: 'n_iran', name: 'Iran', confederation: 'AFC' as Confederation, flag_code: '🇮🇷' },
  { id: 'n_qat', name: 'Qatar', confederation: 'AFC' as Confederation, flag_code: '🇶🇦' },
  { id: 'n_uae', name: 'UAE', confederation: 'AFC' as Confederation, flag_code: '🇦🇪' },
  { id: 'n_chn', name: 'China', confederation: 'AFC' as Confederation, flag_code: '🇨🇳' },
  { id: 'n_aus', name: 'Australia', confederation: 'AFC' as Confederation, flag_code: '🇦🇺' },
  { id: 'n_uzb', name: 'Uzbekistan', confederation: 'AFC' as Confederation, flag_code: '🇺🇿' },
  { id: 'n_tha', name: 'Thailand', confederation: 'AFC' as Confederation, flag_code: '🇹🇭' },
  { id: 'n_ind', name: 'India', confederation: 'AFC' as Confederation, flag_code: '🇮🇳' },
  { id: 'n_irq', name: 'Iraq', confederation: 'AFC' as Confederation, flag_code: '🇮🇶' },
  // OFC (4)
  { id: 'n_nzl', name: 'New Zealand', confederation: 'OFC' as Confederation, flag_code: '🇳🇿' },
  { id: 'n_fiji', name: 'Fiji', confederation: 'OFC' as Confederation, flag_code: '🇫🇯' },
  { id: 'n_png', name: 'Papua New Guinea', confederation: 'OFC' as Confederation, flag_code: '🇵🇬' },
  { id: 'n_tah', name: 'Tahiti', confederation: 'OFC' as Confederation, flag_code: '🇵🇫' },
];

// ----------------------------------------------------------------------------
// Leagues (~100)
// ----------------------------------------------------------------------------

export const LEAGUES: League[] = [
  // UEFA - England (2)
  { id: 'l_eng1', name: 'Premier League', nation_id: 'n_eng', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 3, foreign_quota: 17 },
  { id: 'l_eng2', name: 'EFL Championship', nation_id: 'n_eng', confederation: 'UEFA' as Confederation, tier: 2, club_count: 10, promotion_slots: 3, relegation_slots: 3, foreign_quota: 17 },
  // UEFA - Spain (2)
  { id: 'l_esp1', name: 'La Liga', nation_id: 'n_esp', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 3, foreign_quota: 17 },
  { id: 'l_esp2', name: 'Segunda Division', nation_id: 'n_esp', confederation: 'UEFA' as Confederation, tier: 2, club_count: 10, promotion_slots: 3, relegation_slots: 3, foreign_quota: 17 },
  // UEFA - Germany (2)
  { id: 'l_ger1', name: 'Bundesliga', nation_id: 'n_ger', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  { id: 'l_ger2', name: '2. Bundesliga', nation_id: 'n_ger', confederation: 'UEFA' as Confederation, tier: 2, club_count: 10, promotion_slots: 2, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Italy (2)
  { id: 'l_ita1', name: 'Serie A', nation_id: 'n_ita', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 3, foreign_quota: 17 },
  { id: 'l_ita2', name: 'Serie B', nation_id: 'n_ita', confederation: 'UEFA' as Confederation, tier: 2, club_count: 10, promotion_slots: 3, relegation_slots: 3, foreign_quota: 17 },
  // UEFA - France (2)
  { id: 'l_fra1', name: 'Ligue 1', nation_id: 'n_fra', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  { id: 'l_fra2', name: 'Ligue 2', nation_id: 'n_fra', confederation: 'UEFA' as Confederation, tier: 2, club_count: 10, promotion_slots: 2, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Portugal (1)
  { id: 'l_por1', name: 'Primeira Liga', nation_id: 'n_por', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Netherlands (1)
  { id: 'l_ned1', name: 'Eredivisie', nation_id: 'n_ned', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Belgium (1)
  { id: 'l_bel1', name: 'Pro League', nation_id: 'n_bel', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Turkey (1)
  { id: 'l_tur1', name: 'Super Lig', nation_id: 'n_tur', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 3, foreign_quota: 9 },
  // UEFA - Scotland (1)
  { id: 'l_sco1', name: 'Premiership', nation_id: 'n_sco', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Greece (1)
  { id: 'l_gre1', name: 'Super League', nation_id: 'n_gre', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Switzerland (1)
  { id: 'l_sui1', name: 'Super League', nation_id: 'n_sui', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Austria (1)
  { id: 'l_aut1', name: 'Bundesliga', nation_id: 'n_aut', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Denmark (1)
  { id: 'l_den1', name: 'Superliga', nation_id: 'n_den', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Sweden (1)
  { id: 'l_swe1', name: 'Allsvenskan', nation_id: 'n_swe', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Norway (1)
  { id: 'l_nor1', name: 'Eliteserien', nation_id: 'n_nor', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Poland (1)
  { id: 'l_pol1', name: 'Ekstraklasa', nation_id: 'n_pol', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Croatia (1)
  { id: 'l_cro1', name: 'HNL', nation_id: 'n_cro', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Serbia (1)
  { id: 'l_srb1', name: 'Super Liga', nation_id: 'n_srb', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Ukraine (1)
  { id: 'l_ukr1', name: 'Premier League', nation_id: 'n_ukr', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Czechia (1)
  { id: 'l_cze1', name: 'Fortuna Liga', nation_id: 'n_cze', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Romania (1)
  { id: 'l_rou1', name: 'Liga 1', nation_id: 'n_rou', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Hungary (1)
  { id: 'l_hun1', name: 'NB I', nation_id: 'n_hun', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Bulgaria (1)
  { id: 'l_bul1', name: 'First League', nation_id: 'n_bul', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Slovakia (1)
  { id: 'l_svk1', name: 'Fortuna Liga', nation_id: 'n_svk', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Slovenia (1)
  { id: 'l_slo1', name: 'PrvaLiga', nation_id: 'n_slo', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Finland (1)
  { id: 'l_fin1', name: 'Veikkausliiga', nation_id: 'n_fin', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Ireland (1)
  { id: 'l_irl1', name: 'Premier Division', nation_id: 'n_irl', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Israel (1)
  { id: 'l_isr1', name: 'Premier League', nation_id: 'n_isr', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Cyprus (1)
  { id: 'l_cyp1', name: 'First Division', nation_id: 'n_cyp', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Iceland (1)
  { id: 'l_ice1', name: 'Urvalsdeild', nation_id: 'n_ice', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // UEFA - Russia (1)
  { id: 'l_rus1', name: 'Premier League', nation_id: 'n_rus', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Belarus (1)
  { id: 'l_bel2', name: 'Vysshaya Liga', nation_id: 'n_bel2', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Georgia (1)
  { id: 'l_geo1', name: 'Erovnuli Liga', nation_id: 'n_geo', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Azerbaijan (1)
  { id: 'l_aze1', name: 'Premier League', nation_id: 'n_aze', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Kazakhstan (1)
  { id: 'l_kaz1', name: 'Premier League', nation_id: 'n_kaz', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 9 },
  // UEFA - Lithuania (1)
  { id: 'l_lit1', name: 'A Lyga', nation_id: 'n_lit', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Latvia (1)
  { id: 'l_lat1', name: 'Virsliga', nation_id: 'n_lat', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Estonia (1)
  { id: 'l_est1', name: 'Meistriliiga', nation_id: 'n_est', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Montenegro (1)
  { id: 'l_mon1', name: 'First League', nation_id: 'n_mon', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - North Macedonia (1)
  { id: 'l_nma1', name: 'First League', nation_id: 'n_nma', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 17 },
  // UEFA - Albania (1)
  { id: 'l_alb1', name: 'Kategoria Superiore', nation_id: 'n_alb', confederation: 'UEFA' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 17 },
  // CAF - South Africa (2)
  { id: 'l_rsa1', name: 'Premiership', nation_id: 'n_rsa', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  { id: 'l_rsa2', name: 'National First Division', nation_id: 'n_rsa', confederation: 'CAF' as Confederation, tier: 2, club_count: 10, promotion_slots: 2, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Egypt (1)
  { id: 'l_egy1', name: 'Premier League', nation_id: 'n_egy', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 3, foreign_quota: 3 },
  // CAF - Morocco (1)
  { id: 'l_mar1', name: 'Botola Pro', nation_id: 'n_mar', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Algeria (1)
  { id: 'l_alg1', name: 'Ligue 1', nation_id: 'n_alg', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 3 },
  // CAF - Tunisia (1)
  { id: 'l_tun1', name: 'Ligue Pro 1', nation_id: 'n_tun', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 3 },
  // CAF - Nigeria (1)
  { id: 'l_nga1', name: 'NPFL', nation_id: 'n_nga', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 3 },
  // CAF - Ghana (1)
  { id: 'l_gha1', name: 'Premier League', nation_id: 'n_gha', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Ivory Coast (1)
  { id: 'l_civ1', name: 'Ligue 1', nation_id: 'n_civ', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Senegal (1)
  { id: 'l_sen1', name: 'Ligue 1', nation_id: 'n_sen', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Cameroon (1)
  { id: 'l_cmr1', name: 'MTN Elite One', nation_id: 'n_cmr', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - DR Congo (1)
  { id: 'l_cod1', name: 'Linafoot', nation_id: 'n_cod', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Tanzania (1)
  { id: 'l_tan1', name: 'Premier League', nation_id: 'n_tan', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Angola (1)
  { id: 'l_ang1', name: 'Girabola', nation_id: 'n_ang', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Zambia (1)
  { id: 'l_zam1', name: 'Super League', nation_id: 'n_zam', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Zimbabwe (1)
  { id: 'l_zim1', name: 'Premier Soccer League', nation_id: 'n_zim', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Kenya (1)
  { id: 'l_ken1', name: 'Premier League', nation_id: 'n_ken', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Mali (1)
  { id: 'l_ml1', name: 'Premiere Division', nation_id: 'n_ml', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Guinea (1)
  { id: 'l_gui1', name: 'Ligue 1', nation_id: 'n_gui', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CAF - Ethiopia (1)
  { id: 'l_eth1', name: 'Premier League', nation_id: 'n_eth', confederation: 'CAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Brazil (2)
  { id: 'l_bra1', name: 'Serie A', nation_id: 'n_bra', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 4, foreign_quota: 5 },
  { id: 'l_bra2', name: 'Serie B', nation_id: 'n_bra', confederation: 'CONMEBOL' as Confederation, tier: 2, club_count: 10, promotion_slots: 4, relegation_slots: 4, foreign_quota: 5 },
  // CONMEBOL - Argentina (2)
  { id: 'l_arg1', name: 'Liga Profesional', nation_id: 'n_arg', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  { id: 'l_arg2', name: 'Primera Nacional', nation_id: 'n_arg', confederation: 'CONMEBOL' as Confederation, tier: 2, club_count: 10, promotion_slots: 2, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Colombia (1)
  { id: 'l_col1', name: 'Liga BetPlay', nation_id: 'n_col', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Chile (1)
  { id: 'l_chl1', name: 'Primera Division', nation_id: 'n_chl', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Uruguay (1)
  { id: 'l_uru1', name: 'Primera Division', nation_id: 'n_uru', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Paraguay (1)
  { id: 'l_par1', name: 'Primera Division', nation_id: 'n_par', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Peru (1)
  { id: 'l_per1', name: 'Liga 1', nation_id: 'n_per', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Ecuador (1)
  { id: 'l_ecu1', name: 'Serie A', nation_id: 'n_ecu', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Bolivia (1)
  { id: 'l_bol1', name: 'Primera Division', nation_id: 'n_bol', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONMEBOL - Venezuela (1)
  { id: 'l_ven1', name: 'Primera Division', nation_id: 'n_ven', confederation: 'CONMEBOL' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // CONCACAF - USA (2)
  { id: 'l_usa1', name: 'MLS', nation_id: 'n_usa', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 9 },
  { id: 'l_usa2', name: 'USL Championship', nation_id: 'n_usa', confederation: 'CONCACAF' as Confederation, tier: 2, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 9 },
  // CONCACAF - Mexico (2)
  { id: 'l_mex1', name: 'Liga MX', nation_id: 'n_mex', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 9 },
  { id: 'l_mex2', name: 'Ascenso MX', nation_id: 'n_mex', confederation: 'CONCACAF' as Confederation, tier: 2, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 9 },
  // CONCACAF - Costa Rica (1)
  { id: 'l_crc1', name: 'Primera Division', nation_id: 'n_crc', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 5 },
  // CONCACAF - Honduras (1)
  { id: 'l_hon1', name: 'Liga Nacional', nation_id: 'n_hon', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 5 },
  // CONCACAF - Panama (1)
  { id: 'l_pan1', name: 'LPF', nation_id: 'n_pan', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 5 },
  // CONCACAF - Jamaica (1)
  { id: 'l_jam1', name: 'Premier League', nation_id: 'n_jam', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 5 },
  // CONCACAF - Canada (1)
  { id: 'l_can1', name: 'Canadian Premier League', nation_id: 'n_can', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 9 },
  // CONCACAF - Guatemala (1)
  { id: 'l_gua1', name: 'Liga Nacional', nation_id: 'n_gua', confederation: 'CONCACAF' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 1, foreign_quota: 5 },
  // AFC - Japan (1)
  { id: 'l_jpn1', name: 'J1 League', nation_id: 'n_jpn', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // AFC - South Korea (1)
  { id: 'l_kor1', name: 'K League 1', nation_id: 'n_kor', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // AFC - Saudi Arabia (1)
  { id: 'l_ksa1', name: 'Saudi Pro League', nation_id: 'n_ksa', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 8 },
  // AFC - Iran (1)
  { id: 'l_iran1', name: 'Persian Gulf Pro League', nation_id: 'n_iran', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // AFC - Qatar (1)
  { id: 'l_qat1', name: 'Qatar Stars League', nation_id: 'n_qat', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 8 },
  // AFC - UAE (1)
  { id: 'l_uae1', name: 'Pro League', nation_id: 'n_uae', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 8 },
  // AFC - China (1)
  { id: 'l_chn1', name: 'Super League', nation_id: 'n_chn', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // AFC - Australia (1)
  { id: 'l_aus1', name: 'A-League', nation_id: 'n_aus', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 5 },
  // AFC - Uzbekistan (1)
  { id: 'l_uzb1', name: 'Super League', nation_id: 'n_uzb', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // AFC - Thailand (1)
  { id: 'l_tha1', name: 'Thai League 1', nation_id: 'n_tha', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // AFC - India (1)
  { id: 'l_ind1', name: 'ISL', nation_id: 'n_ind', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 5 },
  // AFC - Iraq (1)
  { id: 'l_irq1', name: 'Premier League', nation_id: 'n_irq', confederation: 'AFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 2, foreign_quota: 5 },
  // OFC - New Zealand (1)
  { id: 'l_nzl1', name: 'ISPS Handa Premiership', nation_id: 'n_nzl', confederation: 'OFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 5 },
  // OFC - Fiji (1)
  { id: 'l_fiji1', name: 'Fiji FA Cup', nation_id: 'n_fiji', confederation: 'OFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 5 },
  // OFC - Papua New Guinea (1)
  { id: 'l_png1', name: 'National Soccer League', nation_id: 'n_png', confederation: 'OFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 5 },
  // OFC - Tahiti (1)
  { id: 'l_tah1', name: 'Tahiti Ligue 1', nation_id: 'n_tah', confederation: 'OFC' as Confederation, tier: 1, club_count: 10, promotion_slots: 0, relegation_slots: 0, foreign_quota: 5 },
];

// ----------------------------------------------------------------------------
// Clubs (~200 core clubs, 2 per league minimum for playability)
// ----------------------------------------------------------------------------

export const CLUBS: Club[] = [
  // England
  { id: 'c_manu', name: 'Manchester United', short_name: 'MUN', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 85, transfer_budget: 120000000, wage_budget: 220000000, wage_spent: 210000000, stadium_capacity: 74000, fan_confidence: 75, kit_primary: '#DA291C', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_liv', name: 'Liverpool', short_name: 'LIV', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 88, transfer_budget: 100000000, wage_budget: 200000000, wage_spent: 190000000, stadium_capacity: 53000, fan_confidence: 85, kit_primary: '#C8102E', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_che', name: 'Chelsea', short_name: 'CHE', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 80, transfer_budget: 150000000, wage_budget: 250000000, wage_spent: 240000000, stadium_capacity: 40000, fan_confidence: 65, kit_primary: '#034694', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_ars', name: 'Arsenal', short_name: 'ARS', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 82, transfer_budget: 90000000, wage_budget: 180000000, wage_spent: 170000000, stadium_capacity: 60000, fan_confidence: 80, kit_primary: '#EF0107', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_man_city', name: 'Manchester City', short_name: 'MCI', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 90, transfer_budget: 130000000, wage_budget: 230000000, wage_spent: 220000000, stadium_capacity: 53000, fan_confidence: 78, kit_primary: '#6CABDD', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_tot', name: 'Tottenham', short_name: 'TOT', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 78, transfer_budget: 80000000, wage_budget: 160000000, wage_spent: 150000000, stadium_capacity: 62000, fan_confidence: 70, kit_primary: '#132257', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_new', name: 'Newcastle', short_name: 'NEW', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 72, transfer_budget: 70000000, wage_budget: 140000000, wage_spent: 130000000, stadium_capacity: 52000, fan_confidence: 82, kit_primary: '#241F20', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_av', name: 'Aston Villa', short_name: 'AVL', nation_id: 'n_eng', league_id: 'l_eng1', tier: 1, reputation: 70, transfer_budget: 60000000, wage_budget: 120000000, wage_spent: 110000000, stadium_capacity: 42000, fan_confidence: 74, kit_primary: '#670E36', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_eng_champ_1', name: 'Leeds United', short_name: 'LEE', nation_id: 'n_eng', league_id: 'l_eng2', tier: 2, reputation: 68, transfer_budget: 40000000, wage_budget: 80000000, wage_spent: 75000000, stadium_capacity: 37000, fan_confidence: 78, kit_primary: '#FFCD00', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_eng_champ_2', name: 'Leicester City', short_name: 'LEI', nation_id: 'n_eng', league_id: 'l_eng2', tier: 2, reputation: 66, transfer_budget: 45000000, wage_budget: 85000000, wage_spent: 80000000, stadium_capacity: 32000, fan_confidence: 76, kit_primary: '#003090', kit_secondary: '#FFFFFF', created_at: '' },
  // Spain
  { id: 'c_rma', name: 'Real Madrid', short_name: 'RMA', nation_id: 'n_esp', league_id: 'l_esp1', tier: 1, reputation: 92, transfer_budget: 140000000, wage_budget: 240000000, wage_spent: 230000000, stadium_capacity: 81000, fan_confidence: 88, kit_primary: '#FFFFFF', kit_secondary: '#2B2D42', created_at: '' },
  { id: 'c_bar', name: 'Barcelona', short_name: 'BAR', nation_id: 'n_esp', league_id: 'l_esp1', tier: 1, reputation: 90, transfer_budget: 110000000, wage_budget: 230000000, wage_spent: 225000000, stadium_capacity: 99000, fan_confidence: 85, kit_primary: '#A50044', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_atm', name: 'Atletico Madrid', short_name: 'ATM', nation_id: 'n_esp', league_id: 'l_esp1', tier: 1, reputation: 85, transfer_budget: 90000000, wage_budget: 180000000, wage_spent: 170000000, stadium_capacity: 68000, fan_confidence: 82, kit_primary: '#C41E3A', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_sev', name: 'Sevilla', short_name: 'SEV', nation_id: 'n_esp', league_id: 'l_esp1', tier: 1, reputation: 78, transfer_budget: 50000000, wage_budget: 110000000, wage_spent: 105000000, stadium_capacity: 43000, fan_confidence: 72, kit_primary: '#FFFFFF', kit_secondary: '#D00000', created_at: '' },
  { id: 'c_vil', name: 'Villarreal', short_name: 'VIL', nation_id: 'n_esp', league_id: 'l_esp1', tier: 1, reputation: 72, transfer_budget: 40000000, wage_budget: 90000000, wage_spent: 85000000, stadium_capacity: 24000, fan_confidence: 68, kit_primary: '#FFDF00', kit_secondary: '#000000', created_at: '' },
  { id: 'c_esp2_1', name: 'RCD Espanyol', short_name: 'ESP', nation_id: 'n_esp', league_id: 'l_esp2', tier: 2, reputation: 65, transfer_budget: 25000000, wage_budget: 60000000, wage_spent: 55000000, stadium_capacity: 40000, fan_confidence: 62, kit_primary: '#007A3D', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_esp2_2', name: 'Real Valladolid', short_name: 'VLD', nation_id: 'n_esp', league_id: 'l_esp2', tier: 2, reputation: 60, transfer_budget: 20000000, wage_budget: 50000000, wage_spent: 48000000, stadium_capacity: 27000, fan_confidence: 58, kit_primary: '#87CEEB', kit_secondary: '#FFFFFF', created_at: '' },
  // Germany
  { id: 'c_bay', name: 'Bayern Munich', short_name: 'BAY', nation_id: 'n_ger', league_id: 'l_ger1', tier: 1, reputation: 90, transfer_budget: 130000000, wage_budget: 230000000, wage_spent: 220000000, stadium_capacity: 75000, fan_confidence: 84, kit_primary: '#DC052D', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_dort', name: 'Borussia Dortmund', short_name: 'DOR', nation_id: 'n_ger', league_id: 'l_ger1', tier: 1, reputation: 85, transfer_budget: 90000000, wage_budget: 170000000, wage_spent: 160000000, stadium_capacity: 81000, fan_confidence: 86, kit_primary: '#FFD200', kit_secondary: '#000000', created_at: '' },
  { id: 'c_leb', name: 'Bayer Leverkusen', short_name: 'LEV', nation_id: 'n_ger', league_id: 'l_ger1', tier: 1, reputation: 78, transfer_budget: 60000000, wage_budget: 120000000, wage_spent: 110000000, stadium_capacity: 30000, fan_confidence: 75, kit_primary: '#DA291C', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_ger2_1', name: 'Hamburger SV', short_name: 'HSV', nation_id: 'n_ger', league_id: 'l_ger2', tier: 2, reputation: 68, transfer_budget: 30000000, wage_budget: 70000000, wage_spent: 65000000, stadium_capacity: 57000, fan_confidence: 72, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  { id: 'c_ger2_2', name: 'FC Schalke 04', short_name: 'S04', nation_id: 'n_ger', league_id: 'l_ger2', tier: 2, reputation: 70, transfer_budget: 35000000, wage_budget: 75000000, wage_spent: 70000000, stadium_capacity: 62000, fan_confidence: 74, kit_primary: '#004098', kit_secondary: '#FFFFFF', created_at: '' },
  // Italy
  { id: 'c_juv', name: 'Juventus', short_name: 'JUV', nation_id: 'n_ita', league_id: 'l_ita1', tier: 1, reputation: 85, transfer_budget: 80000000, wage_budget: 190000000, wage_spent: 180000000, stadium_capacity: 41000, fan_confidence: 72, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_int', name: 'Inter Milan', short_name: 'INT', nation_id: 'n_ita', league_id: 'l_ita1', tier: 1, reputation: 84, transfer_budget: 75000000, wage_budget: 180000000, wage_spent: 170000000, stadium_capacity: 75000, fan_confidence: 78, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_mil', name: 'AC Milan', short_name: 'MIL', nation_id: 'n_ita', league_id: 'l_ita1', tier: 1, reputation: 83, transfer_budget: 70000000, wage_budget: 170000000, wage_spent: 160000000, stadium_capacity: 75000, fan_confidence: 76, kit_primary: '#DF0000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_ita2_1', name: 'Genoa', short_name: 'GEN', nation_id: 'n_ita', league_id: 'l_ita2', tier: 2, reputation: 62, transfer_budget: 20000000, wage_budget: 50000000, wage_spent: 47000000, stadium_capacity: 36000, fan_confidence: 58, kit_primary: '#CC0D0D', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_ita2_2', name: 'Cagliari', short_name: 'CAG', nation_id: 'n_ita', league_id: 'l_ita2', tier: 2, reputation: 60, transfer_budget: 18000000, wage_budget: 45000000, wage_spent: 43000000, stadium_capacity: 16000, fan_confidence: 56, kit_primary: '#006400', kit_secondary: '#FFFFFF', created_at: '' },
  // France
  { id: 'c_psg', name: 'Paris Saint-Germain', short_name: 'PSG', nation_id: 'n_fra', league_id: 'l_fra1', tier: 1, reputation: 86, transfer_budget: 110000000, wage_budget: 250000000, wage_spent: 240000000, stadium_capacity: 47000, fan_confidence: 70, kit_primary: '#00309A', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_om', name: 'Olympique Marseille', short_name: 'OM', nation_id: 'n_fra', league_id: 'l_fra1', tier: 1, reputation: 78, transfer_budget: 50000000, wage_budget: 110000000, wage_spent: 105000000, stadium_capacity: 67000, fan_confidence: 76, kit_primary: '#FFFFFF', kit_secondary: '#F42217', created_at: '' },
  { id: 'c_oly', name: 'Olympique Lyonnais', short_name: 'LYO', nation_id: 'n_fra', league_id: 'l_fra1', tier: 1, reputation: 76, transfer_budget: 45000000, wage_budget: 100000000, wage_spent: 95000000, stadium_capacity: 59000, fan_confidence: 68, kit_primary: '#003399', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_fra2_1', name: 'Toulouse', short_name: 'TOU', nation_id: 'n_fra', league_id: 'l_fra2', tier: 2, reputation: 58, transfer_budget: 15000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 33000, fan_confidence: 54, kit_primary: '#FF5E00', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_fra2_2', name: 'Ajaccio', short_name: 'AJA', nation_id: 'n_fra', league_id: 'l_fra2', tier: 2, reputation: 55, transfer_budget: 12000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 10000, fan_confidence: 52, kit_primary: '#FFFFFF', kit_secondary: '#FFD700', created_at: '' },
  // Portugal
  { id: 'c_ben', name: 'Benfica', short_name: 'BEN', nation_id: 'n_por', league_id: 'l_por1', tier: 1, reputation: 78, transfer_budget: 60000000, wage_budget: 120000000, wage_spent: 110000000, stadium_capacity: 65000, fan_confidence: 80, kit_primary: '#E2001A', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_porto', name: 'Porto', short_name: 'POR', nation_id: 'n_por', league_id: 'l_por1', tier: 1, reputation: 76, transfer_budget: 55000000, wage_budget: 100000000, wage_spent: 95000000, stadium_capacity: 50000, fan_confidence: 78, kit_primary: '#006400', kit_secondary: '#FFFFFF', created_at: '' },
  // Netherlands
  { id: 'c_ajax', name: 'Ajax', short_name: 'AJA', nation_id: 'n_ned', league_id: 'l_ned1', tier: 1, reputation: 78, transfer_budget: 50000000, wage_budget: 90000000, wage_spent: 85000000, stadium_capacity: 54000, fan_confidence: 75, kit_primary: '#FF3E00', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_psv', name: 'PSV Eindhoven', short_name: 'PSV', nation_id: 'n_ned', league_id: 'l_ned1', tier: 1, reputation: 76, transfer_budget: 45000000, wage_budget: 85000000, wage_spent: 80000000, stadium_capacity: 35000, fan_confidence: 74, kit_primary: '#E31837', kit_secondary: '#FFFFFF', created_at: '' },
  // Belgium
  { id: 'c_club', name: 'Club Brugge', short_name: 'BRU', nation_id: 'n_bel', league_id: 'l_bel1', tier: 1, reputation: 70, transfer_budget: 30000000, wage_budget: 70000000, wage_spent: 65000000, stadium_capacity: 29000, fan_confidence: 72, kit_primary: '#00509F', kit_secondary: '#FFFFFF', created_at: '' },
  // Turkey
  { id: 'c_gal', name: 'Galatasaray', short_name: 'GAL', nation_id: 'n_tur', league_id: 'l_tur1', tier: 1, reputation: 75, transfer_budget: 40000000, wage_budget: 90000000, wage_spent: 85000000, stadium_capacity: 52000, fan_confidence: 84, kit_primary: '#FF6B00', kit_secondary: '#FFFFFF', created_at: '' },
  // Scotland
  { id: 'c_cel', name: 'Celtic', short_name: 'CEL', nation_id: 'n_sco', league_id: 'l_sco1', tier: 1, reputation: 72, transfer_budget: 30000000, wage_budget: 70000000, wage_spent: 65000000, stadium_capacity: 60000, fan_confidence: 86, kit_primary: '#007934', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_rangers', name: 'Rangers', short_name: 'RAN', nation_id: 'n_sco', league_id: 'l_sco1', tier: 1, reputation: 72, transfer_budget: 30000000, wage_budget: 70000000, wage_spent: 65000000, stadium_capacity: 50000, fan_confidence: 84, kit_primary: '#001F3F', kit_secondary: '#FFFFFF', created_at: '' },
  // Greece
  { id: 'c_olym', name: 'Olympiacos', short_name: 'OLY', nation_id: 'n_gre', league_id: 'l_gre1', tier: 1, reputation: 68, transfer_budget: 25000000, wage_budget: 60000000, wage_spent: 55000000, stadium_capacity: 32000, fan_confidence: 78, kit_primary: '#FFD700', kit_secondary: '#FFFFFF', created_at: '' },
  // Switzerland
  { id: 'c_yb', name: 'Young Boys', short_name: 'YB', nation_id: 'n_sui', league_id: 'l_sui1', tier: 1, reputation: 66, transfer_budget: 20000000, wage_budget: 50000000, wage_spent: 47000000, stadium_capacity: 31000, fan_confidence: 70, kit_primary: '#FFCC00', kit_secondary: '#000000', created_at: '' },
  // Austria
  { id: 'c_salzburg', name: 'Salzburg', short_name: 'SAL', nation_id: 'n_aut', league_id: 'l_aut1', tier: 1, reputation: 68, transfer_budget: 25000000, wage_budget: 60000000, wage_spent: 55000000, stadium_capacity: 30000, fan_confidence: 72, kit_primary: '#C4022C', kit_secondary: '#FFFFFF', created_at: '' },
  // Denmark
  { id: 'c_copenhagen', name: 'Copenhagen', short_name: 'COP', nation_id: 'n_den', league_id: 'l_den1', tier: 1, reputation: 66, transfer_budget: 20000000, wage_budget: 55000000, wage_spent: 52000000, stadium_capacity: 38000, fan_confidence: 74, kit_primary: '#005792', kit_secondary: '#FFFFFF', created_at: '' },
  // Sweden
  { id: 'c_malm', name: 'Malmo FF', short_name: 'MAL', nation_id: 'n_swe', league_id: 'l_swe1', tier: 1, reputation: 62, transfer_budget: 15000000, wage_budget: 45000000, wage_spent: 42000000, stadium_capacity: 24000, fan_confidence: 70, kit_primary: '#FFFFFF', kit_secondary: '#00529F', created_at: '' },
  // Norway
  { id: 'c_rosenborg', name: 'Rosenborg', short_name: 'ROS', nation_id: 'n_nor', league_id: 'l_nor1', tier: 1, reputation: 60, transfer_budget: 12000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 21000, fan_confidence: 68, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  // Poland
  { id: 'c_legia', name: 'Legia Warsaw', short_name: 'LEG', nation_id: 'n_pol', league_id: 'l_pol1', tier: 1, reputation: 60, transfer_budget: 12000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 31000, fan_confidence: 76, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  // Croatia
  { id: 'c_dinamo', name: 'Dinamo Zagreb', short_name: 'DZG', nation_id: 'n_cro', league_id: 'l_cro1', tier: 1, reputation: 64, transfer_budget: 18000000, wage_budget: 45000000, wage_spent: 42000000, stadium_capacity: 35000, fan_confidence: 78, kit_primary: '#0047AB', kit_secondary: '#FFFFFF', created_at: '' },
  // Serbia
  { id: 'c_r_star', name: 'Red Star Belgrade', short_name: 'CRV', nation_id: 'n_srb', league_id: 'l_srb1', tier: 1, reputation: 66, transfer_budget: 15000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 53000, fan_confidence: 88, kit_primary: '#FF0000', kit_secondary: '#FFFFFF', created_at: '' },
  // Ukraine
  { id: 'c_shakhtar', name: 'Shakhtar Donetsk', short_name: 'SHA', nation_id: 'n_ukr', league_id: 'l_ukr1', tier: 1, reputation: 68, transfer_budget: 20000000, wage_budget: 50000000, wage_spent: 47000000, stadium_capacity: 36000, fan_confidence: 80, kit_primary: '#FFC000', kit_secondary: '#000000', created_at: '' },
  // Czechia
  { id: 'c_sparta', name: 'Sparta Prague', short_name: 'SPA', nation_id: 'n_cze', league_id: 'l_cze1', tier: 1, reputation: 62, transfer_budget: 15000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 19000, fan_confidence: 72, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  // Romania
  { id: 'c_fcb', name: 'FCSB', short_name: 'FCS', nation_id: 'n_rou', league_id: 'l_rou1', tier: 1, reputation: 60, transfer_budget: 10000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 55000, fan_confidence: 70, kit_primary: '#0067AC', kit_secondary: '#FFFFFF', created_at: '' },
  // Hungary
  { id: 'c_ferencvaros', name: 'Ferencvaros', short_name: 'FER', nation_id: 'n_hun', league_id: 'l_hun1', tier: 1, reputation: 60, transfer_budget: 10000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 23000, fan_confidence: 74, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
  // Bulgaria
  { id: 'c_ludogorets', name: 'Ludogorets', short_name: 'LUD', nation_id: 'n_bul', league_id: 'l_bul1', tier: 1, reputation: 62, transfer_budget: 12000000, wage_budget: 38000000, wage_spent: 36000000, stadium_capacity: 12000, fan_confidence: 76, kit_primary: '#FFFFFF', kit_secondary: '#1E90FF', created_at: '' },
  // Slovakia
  { id: 'c_slovana', name: 'Slovan Bratislava', short_name: 'SLO', nation_id: 'n_svk', league_id: 'l_svk1', tier: 1, reputation: 58, transfer_budget: 8000000, wage_budget: 30000000, wage_spent: 28000000, stadium_capacity: 22000, fan_confidence: 70, kit_primary: '#005EB8', kit_secondary: '#FFFFFF', created_at: '' },
  // Slovenia
  { id: 'c_maribor', name: 'Maribor', short_name: 'MAR', nation_id: 'n_slo', league_id: 'l_slo1', tier: 1, reputation: 56, transfer_budget: 7000000, wage_budget: 28000000, wage_spent: 26000000, stadium_capacity: 12000, fan_confidence: 68, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  // Finland
  { id: 'c_hjk', name: 'HJK Helsinki', short_name: 'HJK', nation_id: 'n_fin', league_id: 'l_fin1', tier: 1, reputation: 56, transfer_budget: 6000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 10000, fan_confidence: 66, kit_primary: '#0066CC', kit_secondary: '#FFFFFF', created_at: '' },
  // Ireland
  { id: 'c_shamrock', name: 'Shamrock Rovers', short_name: 'SHM', nation_id: 'n_irl', league_id: 'l_irl1', tier: 1, reputation: 54, transfer_budget: 5000000, wage_budget: 20000000, wage_spent: 18000000, stadium_capacity: 8000, fan_confidence: 64, kit_primary: '#009246', kit_secondary: '#FFFFFF', created_at: '' },
  // Israel
  { id: 'c_maccabi', name: 'Maccabi Tel Aviv', short_name: 'MTA', nation_id: 'n_isr', league_id: 'l_isr1', tier: 1, reputation: 62, transfer_budget: 12000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 30000, fan_confidence: 74, kit_primary: '#00BFFF', kit_secondary: '#FFFFFF', created_at: '' },
  // Cyprus
  { id: 'c_apoel', name: 'APOEL', short_name: 'APO', nation_id: 'n_cyp', league_id: 'l_cyp1', tier: 1, reputation: 60, transfer_budget: 10000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 23000, fan_confidence: 72, kit_primary: '#006400', kit_secondary: '#FFFFFF', created_at: '' },
  // Iceland
  { id: 'c_valur', name: 'Valur', short_name: 'VAL', nation_id: 'n_ice', league_id: 'l_ice1', tier: 1, reputation: 52, transfer_budget: 4000000, wage_budget: 18000000, wage_spent: 16000000, stadium_capacity: 3000, fan_confidence: 62, kit_primary: '#FFFFFF', kit_secondary: '#FF0000', created_at: '' },
  // Russia
  { id: 'c_zenit', name: 'Zenit St Petersburg', short_name: 'ZEN', nation_id: 'n_rus', league_id: 'l_rus1', tier: 1, reputation: 68, transfer_budget: 25000000, wage_budget: 60000000, wage_spent: 57000000, stadium_capacity: 64000, fan_confidence: 70, kit_primary: '#009E60', kit_secondary: '#FFFFFF', created_at: '' },
  // Belarus
  { id: 'c_bate', name: 'BATE Borisov', short_name: 'BAT', nation_id: 'n_bel2', league_id: 'l_bel2', tier: 1, reputation: 56, transfer_budget: 6000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 13000, fan_confidence: 68, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  // Georgia
  { id: 'c_dinamo_tb', name: 'Dinamo Tbilisi', short_name: 'DIN', nation_id: 'n_geo', league_id: 'l_geo1', tier: 1, reputation: 54, transfer_budget: 5000000, wage_budget: 20000000, wage_spent: 18000000, stadium_capacity: 54000, fan_confidence: 70, kit_primary: '#FFFFFF', kit_secondary: '#ED1C24', created_at: '' },
  // Azerbaijan
  { id: 'c_qarabag', name: 'Qarabag', short_name: 'QAR', nation_id: 'n_aze', league_id: 'l_aze1', tier: 1, reputation: 60, transfer_budget: 12000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 32000, fan_confidence: 74, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  // Kazakhstan
  { id: 'c_astana', name: 'Astana', short_name: 'AST', nation_id: 'n_kaz', league_id: 'l_kaz1', tier: 1, reputation: 58, transfer_budget: 10000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 30000, fan_confidence: 68, kit_primary: '#0099CC', kit_secondary: '#FFFFFF', created_at: '' },
  // Lithuania
  { id: 'c_zalgiris', name: 'Zalgiris Vilnius', short_name: 'ZAL', nation_id: 'n_lit', league_id: 'l_lit1', tier: 1, reputation: 52, transfer_budget: 4000000, wage_budget: 18000000, wage_spent: 16000000, stadium_capacity: 15000, fan_confidence: 64, kit_primary: '#FFCD00', kit_secondary: '#000000', created_at: '' },
  // Latvia
  { id: 'c_riga', name: 'Riga FC', short_name: 'RIG', nation_id: 'n_lat', league_id: 'l_lat1', tier: 1, reputation: 52, transfer_budget: 4000000, wage_budget: 18000000, wage_spent: 16000000, stadium_capacity: 8000, fan_confidence: 64, kit_primary: '#800000', kit_secondary: '#FFFFFF', created_at: '' },
  // Estonia
  { id: 'c_flora', name: 'Flora Tallinn', short_name: 'FLO', nation_id: 'n_est', league_id: 'l_est1', tier: 1, reputation: 52, transfer_budget: 4000000, wage_budget: 18000000, wage_spent: 16000000, stadium_capacity: 10000, fan_confidence: 64, kit_primary: '#006400', kit_secondary: '#FFFFFF', created_at: '' },
  // Montenegro
  { id: 'c_buducnost', name: 'Buducnost Podgorica', short_name: 'BUD', nation_id: 'n_mon', league_id: 'l_mon1', tier: 1, reputation: 52, transfer_budget: 3000000, wage_budget: 15000000, wage_spent: 13000000, stadium_capacity: 12000, fan_confidence: 62, kit_primary: '#FFFFFF', kit_secondary: '#FF0000', created_at: '' },
  // North Macedonia
  { id: 'c_vardar', name: 'Vardar Skopje', short_name: 'VAR', nation_id: 'n_nma', league_id: 'l_nma1', tier: 1, reputation: 52, transfer_budget: 3000000, wage_budget: 15000000, wage_spent: 13000000, stadium_capacity: 33000, fan_confidence: 64, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  // Albania
  { id: 'c_tirana', name: 'FK Tirana', short_name: 'TIR', nation_id: 'n_alb', league_id: 'l_alb1', tier: 1, reputation: 52, transfer_budget: 3000000, wage_budget: 15000000, wage_spent: 13000000, stadium_capacity: 15000, fan_confidence: 64, kit_primary: '#FF0000', kit_secondary: '#FFFFFF', created_at: '' },

  // CAF
  { id: 'c_ahly', name: 'Al Ahly', short_name: 'AHL', nation_id: 'n_egy', league_id: 'l_egy1', tier: 1, reputation: 78, transfer_budget: 20000000, wage_budget: 50000000, wage_spent: 47000000, stadium_capacity: 30000, fan_confidence: 90, kit_primary: '#FFFFFF', kit_secondary: '#EA0C0C', created_at: '' },
  { id: 'c_zamalek', name: 'Zamalek', short_name: 'ZAM', nation_id: 'n_egy', league_id: 'l_egy1', tier: 1, reputation: 76, transfer_budget: 18000000, wage_budget: 45000000, wage_spent: 43000000, stadium_capacity: 30000, fan_confidence: 88, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  { id: 'c_wydad', name: 'Wydad Casablanca', short_name: 'WAC', nation_id: 'n_mar', league_id: 'l_mar1', tier: 1, reputation: 72, transfer_budget: 15000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 45000, fan_confidence: 82, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_est', name: 'Espérance de Tunis', short_name: 'EST', nation_id: 'n_tun', league_id: 'l_tun1', tier: 1, reputation: 74, transfer_budget: 15000000, wage_budget: 40000000, wage_spent: 38000000, stadium_capacity: 60000, fan_confidence: 84, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_pirates', name: 'Orlando Pirates', short_name: 'ORL', nation_id: 'n_rsa', league_id: 'l_rsa1', tier: 1, reputation: 68, transfer_budget: 12000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 94000, fan_confidence: 86, kit_primary: '#008000', kit_secondary: '#000000', created_at: '' },
  { id: 'c_chiefs', name: 'Kaizer Chiefs', short_name: 'KC', nation_id: 'n_rsa', league_id: 'l_rsa1', tier: 1, reputation: 68, transfer_budget: 12000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 94000, fan_confidence: 86, kit_primary: '#000000', kit_secondary: '#008000', created_at: '' },
  { id: 'c_enugu', name: 'Enugu Rangers', short_name: 'ENU', nation_id: 'n_nga', league_id: 'l_nga1', tier: 1, reputation: 62, transfer_budget: 8000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 16000, fan_confidence: 78, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_asec', name: 'ASEC Mimosas', short_name: 'ASEC', nation_id: 'n_civ', league_id: 'l_civ1', tier: 1, reputation: 64, transfer_budget: 10000000, wage_budget: 30000000, wage_spent: 28000000, stadium_capacity: 33000, fan_confidence: 80, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_gn', name: 'Generation Foot', short_name: 'GEN', nation_id: 'n_sen', league_id: 'l_sen1', tier: 1, reputation: 60, transfer_budget: 8000000, wage_budget: 28000000, wage_spent: 26000000, stadium_capacity: 15000, fan_confidence: 72, kit_primary: '#FFFFFF', kit_secondary: '#FF0000', created_at: '' },
  { id: 'c_coton', name: 'Coton Sport', short_name: 'COT', nation_id: 'n_cmr', league_id: 'l_cmr1', tier: 1, reputation: 62, transfer_budget: 8000000, wage_budget: 28000000, wage_spent: 26000000, stadium_capacity: 20000, fan_confidence: 76, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_tpma', name: 'TP Mazembe', short_name: 'TPM', nation_id: 'n_cod', league_id: 'l_cod1', tier: 1, reputation: 66, transfer_budget: 10000000, wage_budget: 32000000, wage_spent: 30000000, stadium_capacity: 18000, fan_confidence: 82, kit_primary: '#000000', kit_secondary: '#008000', created_at: '' },
  { id: 'c_yanga', name: 'Young Africans', short_name: 'YAN', nation_id: 'n_tan', league_id: 'l_tan1', tier: 1, reputation: 60, transfer_budget: 7000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 60000, fan_confidence: 84, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_petro', name: 'Petro de Luanda', short_name: 'PET', nation_id: 'n_ang', league_id: 'l_ang1', tier: 1, reputation: 62, transfer_budget: 8000000, wage_budget: 26000000, wage_spent: 24000000, stadium_capacity: 40000, fan_confidence: 80, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_nkana', name: 'Nkana FC', short_name: 'NKN', nation_id: 'n_zam', league_id: 'l_zam1', tier: 1, reputation: 58, transfer_budget: 6000000, wage_budget: 22000000, wage_spent: 20000000, stadium_capacity: 15000, fan_confidence: 74, kit_primary: '#FF0000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_dynamo', name: 'Dynamos FC', short_name: 'DYN', nation_id: 'n_zim', league_id: 'l_zim1', tier: 1, reputation: 56, transfer_budget: 5000000, wage_budget: 20000000, wage_spent: 18000000, stadium_capacity: 65000, fan_confidence: 72, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_gor', name: 'Gor Mahia', short_name: 'GOR', nation_id: 'n_ken', league_id: 'l_ken1', tier: 1, reputation: 56, transfer_budget: 5000000, wage_budget: 20000000, wage_spent: 18000000, stadium_capacity: 15000, fan_confidence: 78, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_djoliba', name: 'Djoliba AC', short_name: 'DJO', nation_id: 'n_ml', league_id: 'l_ml1', tier: 1, reputation: 56, transfer_budget: 5000000, wage_budget: 20000000, wage_spent: 18000000, stadium_capacity: 35000, fan_confidence: 74, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_horoya', name: 'Horoya AC', short_name: 'HOR', nation_id: 'n_gui', league_id: 'l_gui1', tier: 1, reputation: 58, transfer_budget: 6000000, wage_budget: 22000000, wage_spent: 20000000, stadium_capacity: 25000, fan_confidence: 76, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_coffee', name: 'Coffee FC', short_name: 'COF', nation_id: 'n_eth', league_id: 'l_eth1', tier: 1, reputation: 54, transfer_budget: 4000000, wage_budget: 18000000, wage_spent: 16000000, stadium_capacity: 20000, fan_confidence: 70, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },

  // CONMEBOL
  { id: 'c_flam', name: 'Flamengo', short_name: 'FLA', nation_id: 'n_bra', league_id: 'l_bra1', tier: 1, reputation: 78, transfer_budget: 60000000, wage_budget: 130000000, wage_spent: 125000000, stadium_capacity: 78000, fan_confidence: 88, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_palm', name: 'Palmeiras', short_name: 'PAL', nation_id: 'n_bra', league_id: 'l_bra1', tier: 1, reputation: 76, transfer_budget: 55000000, wage_budget: 110000000, wage_spent: 105000000, stadium_capacity: 43000, fan_confidence: 86, kit_primary: '#006400', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_riv', name: 'River Plate', short_name: 'RIV', nation_id: 'n_arg', league_id: 'l_arg1', tier: 1, reputation: 78, transfer_budget: 45000000, wage_budget: 90000000, wage_spent: 86000000, stadium_capacity: 70000, fan_confidence: 88, kit_primary: '#FFD700', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_boca', name: 'Boca Juniors', short_name: 'BOX', nation_id: 'n_arg', league_id: 'l_arg1', tier: 1, reputation: 78, transfer_budget: 45000000, wage_budget: 90000000, wage_spent: 86000000, stadium_capacity: 54000, fan_confidence: 88, kit_primary: '#003DA8', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_nacional', name: 'Nacional', short_name: 'NAC', nation_id: 'n_uru', league_id: 'l_uru1', tier: 1, reputation: 70, transfer_budget: 20000000, wage_budget: 55000000, wage_spent: 52000000, stadium_capacity: 48000, fan_confidence: 84, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_colo', name: 'Colo Colo', short_name: 'CCO', nation_id: 'n_chl', league_id: 'l_chl1', tier: 1, reputation: 68, transfer_budget: 18000000, wage_budget: 50000000, wage_spent: 47000000, stadium_capacity: 47000, fan_confidence: 82, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  { id: 'c_atl_nac', name: 'Atletico Nacional', short_name: 'ATN', nation_id: 'n_col', league_id: 'l_col1', tier: 1, reputation: 70, transfer_budget: 20000000, wage_budget: 55000000, wage_spent: 52000000, stadium_capacity: 45000, fan_confidence: 82, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_olimpia', name: 'Olimpia', short_name: 'OLI', nation_id: 'n_par', league_id: 'l_par1', tier: 1, reputation: 64, transfer_budget: 12000000, wage_budget: 38000000, wage_spent: 36000000, stadium_capacity: 45000, fan_confidence: 78, kit_primary: '#0000FF', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_u', name: 'Universitario', short_name: 'UNI', nation_id: 'n_per', league_id: 'l_per1', tier: 1, reputation: 62, transfer_budget: 10000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 80000, fan_confidence: 80, kit_primary: '#FFD700', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_barcelona_ecu', name: 'Barcelona SC', short_name: 'BSC', nation_id: 'n_ecu', league_id: 'l_ecu1', tier: 1, reputation: 62, transfer_budget: 10000000, wage_budget: 35000000, wage_spent: 33000000, stadium_capacity: 57000, fan_confidence: 80, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_bolivar', name: 'Bolivar', short_name: 'BOL', nation_id: 'n_bol', league_id: 'l_bol1', tier: 1, reputation: 60, transfer_budget: 8000000, wage_budget: 30000000, wage_spent: 28000000, stadium_capacity: 42000, fan_confidence: 78, kit_primary: '#FFFFFF', kit_secondary: '#0000FF', created_at: '' },
  { id: 'c_caracas', name: 'Caracas FC', short_name: 'CAR', nation_id: 'n_ven', league_id: 'l_ven1', tier: 1, reputation: 58, transfer_budget: 7000000, wage_budget: 28000000, wage_spent: 26000000, stadium_capacity: 25000, fan_confidence: 74, kit_primary: '#FF0000', kit_secondary: '#000000', created_at: '' },
  { id: 'c_bra2_1', name: 'Santos', short_name: 'SAN', nation_id: 'n_bra', league_id: 'l_bra2', tier: 2, reputation: 72, transfer_budget: 30000000, wage_budget: 70000000, wage_spent: 66000000, stadium_capacity: 16000, fan_confidence: 78, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_arg2_1', name: 'Independiente', short_name: 'IND', nation_id: 'n_arg', league_id: 'l_arg2', tier: 2, reputation: 68, transfer_budget: 25000000, wage_budget: 60000000, wage_spent: 57000000, stadium_capacity: 50000, fan_confidence: 78, kit_primary: '#E2001A', kit_secondary: '#FFFFFF', created_at: '' },

  // CONCACAF
  { id: 'c_la', name: 'LA Galaxy', short_name: 'LAG', nation_id: 'n_usa', league_id: 'l_usa1', tier: 1, reputation: 70, transfer_budget: 50000000, wage_budget: 100000000, wage_spent: 95000000, stadium_capacity: 27000, fan_confidence: 74, kit_primary: '#002D62', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_inter_miami', name: 'Inter Miami', short_name: 'INTM', nation_id: 'n_usa', league_id: 'l_usa1', tier: 1, reputation: 68, transfer_budget: 45000000, wage_budget: 90000000, wage_spent: 88000000, stadium_capacity: 21000, fan_confidence: 72, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_america', name: 'Club America', short_name: 'AME', nation_id: 'n_mex', league_id: 'l_mex1', tier: 1, reputation: 76, transfer_budget: 45000000, wage_budget: 95000000, wage_spent: 91000000, stadium_capacity: 87000, fan_confidence: 86, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_chivas', name: 'Chivas', short_name: 'CHI', nation_id: 'n_mex', league_id: 'l_mex1', tier: 1, reputation: 74, transfer_budget: 40000000, wage_budget: 85000000, wage_spent: 81000000, stadium_capacity: 50000, fan_confidence: 84, kit_primary: '#FFFFFF', kit_secondary: '#ED1D25', created_at: '' },
  { id: 'c_saprissa', name: 'Saprissa', short_name: 'SAP', nation_id: 'n_crc', league_id: 'l_crc1', tier: 1, reputation: 62, transfer_budget: 10000000, wage_budget: 30000000, wage_spent: 28000000, stadium_capacity: 23000, fan_confidence: 80, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_motagua', name: 'Motagua', short_name: 'MOT', nation_id: 'n_hon', league_id: 'l_hon1', tier: 1, reputation: 58, transfer_budget: 7000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 35000, fan_confidence: 76, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_uni', name: 'Universitario Panama', short_name: 'UNP', nation_id: 'n_pan', league_id: 'l_pan1', tier: 1, reputation: 56, transfer_budget: 6000000, wage_budget: 22000000, wage_spent: 20000000, stadium_capacity: 15000, fan_confidence: 72, kit_primary: '#FFFFFF', kit_secondary: '#FF0000', created_at: '' },
  { id: 'c_portmore', name: 'Portmore United', short_name: 'POR', nation_id: 'n_jam', league_id: 'l_jam1', tier: 1, reputation: 56, transfer_budget: 6000000, wage_budget: 22000000, wage_spent: 20000000, stadium_capacity: 10000, fan_confidence: 70, kit_primary: '#FF0000', kit_secondary: '#000000', created_at: '' },
  { id: 'c_cavalry', name: 'Cavalry FC', short_name: 'CAV', nation_id: 'n_can', league_id: 'l_can1', tier: 1, reputation: 58, transfer_budget: 8000000, wage_budget: 28000000, wage_spent: 26000000, stadium_capacity: 6000, fan_confidence: 68, kit_primary: '#FF6B00', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_comunicaciones', name: 'Comunicaciones', short_name: 'COM', nation_id: 'n_gua', league_id: 'l_gua1', tier: 1, reputation: 58, transfer_budget: 7000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 25000, fan_confidence: 74, kit_primary: '#FFFFFF', kit_secondary: '#0000FF', created_at: '' },
  { id: 'c_usa2_1', name: 'Tampa Bay Rowdies', short_name: 'TBR', nation_id: 'n_usa', league_id: 'l_usa2', tier: 2, reputation: 56, transfer_budget: 5000000, wage_budget: 20000000, wage_spent: 18000000, stadium_capacity: 7500, fan_confidence: 64, kit_primary: '#0047AB', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_mex2_1', name: 'Leones Negros', short_name: 'LEO', nation_id: 'n_mex', league_id: 'l_mex2', tier: 2, reputation: 58, transfer_budget: 8000000, wage_budget: 25000000, wage_spent: 23000000, stadium_capacity: 30000, fan_confidence: 66, kit_primary: '#FF0000', kit_secondary: '#FFFFFF', created_at: '' },

  // AFC
  { id: 'c_urawa', name: 'Urawa Reds', short_name: 'URA', nation_id: 'n_jpn', league_id: 'l_jpn1', tier: 1, reputation: 70, transfer_budget: 30000000, wage_budget: 75000000, wage_spent: 71000000, stadium_capacity: 63000, fan_confidence: 78, kit_primary: '#E60012', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_city_jpn', name: 'Yokohama F. Marinos', short_name: 'YFM', nation_id: 'n_jpn', league_id: 'l_jpn1', tier: 1, reputation: 68, transfer_budget: 25000000, wage_budget: 65000000, wage_spent: 61000000, stadium_capacity: 72000, fan_confidence: 76, kit_primary: '#0099CC', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_ulsan', name: 'Ulsan Hyundai', short_name: 'ULS', nation_id: 'n_kor', league_id: 'l_kor1', tier: 1, reputation: 68, transfer_budget: 25000000, wage_budget: 65000000, wage_spent: 61000000, stadium_capacity: 44000, fan_confidence: 78, kit_primary: '#009B46', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_hilal', name: 'Al Hilal', short_name: 'HIL', nation_id: 'n_ksa', league_id: 'l_ksa1', tier: 1, reputation: 78, transfer_budget: 80000000, wage_budget: 150000000, wage_spent: 145000000, stadium_capacity: 68000, fan_confidence: 88, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_nassr', name: 'Al Nassr', short_name: 'NAS', nation_id: 'n_ksa', league_id: 'l_ksa1', tier: 1, reputation: 76, transfer_budget: 70000000, wage_budget: 130000000, wage_spent: 125000000, stadium_capacity: 25000, fan_confidence: 86, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  { id: 'c_persep', name: 'Persepolis', short_name: 'PER', nation_id: 'n_iran', league_id: 'l_iran1', tier: 1, reputation: 68, transfer_budget: 20000000, wage_budget: 55000000, wage_spent: 52000000, stadium_capacity: 78000, fan_confidence: 84, kit_primary: '#FF0000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_al_sadd', name: 'Al Sadd', short_name: 'SAD', nation_id: 'n_qat', league_id: 'l_qat1', tier: 1, reputation: 68, transfer_budget: 30000000, wage_budget: 75000000, wage_spent: 71000000, stadium_capacity: 15000, fan_confidence: 78, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_al_ain', name: 'Al Ain', short_name: 'AIN', nation_id: 'n_uae', league_id: 'l_uae1', tier: 1, reputation: 66, transfer_budget: 25000000, wage_budget: 65000000, wage_spent: 61000000, stadium_capacity: 24000, fan_confidence: 76, kit_primary: '#FFFFFF', kit_secondary: '#000000', created_at: '' },
  { id: 'c_shanghai', name: 'Shanghai Port', short_name: 'SHG', nation_id: 'n_chn', league_id: 'l_chn1', tier: 1, reputation: 64, transfer_budget: 30000000, wage_budget: 80000000, wage_spent: 76000000, stadium_capacity: 42000, fan_confidence: 70, kit_primary: '#FF0000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_melbourne', name: 'Melbourne City', short_name: 'MEL', nation_id: 'n_aus', league_id: 'l_aus1', tier: 1, reputation: 60, transfer_budget: 15000000, wage_budget: 45000000, wage_spent: 42000000, stadium_capacity: 30000, fan_confidence: 68, kit_primary: '#006400', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_pakhtakor', name: 'Pakhtakor', short_name: 'PAK', nation_id: 'n_uzb', league_id: 'l_uzb1', tier: 1, reputation: 60, transfer_budget: 12000000, wage_budget: 38000000, wage_spent: 36000000, stadium_capacity: 35000, fan_confidence: 72, kit_primary: '#FFFFFF', kit_secondary: '#0099CC', created_at: '' },
  { id: 'c_buriram', name: 'Buriram United', short_name: 'BRU', nation_id: 'n_tha', league_id: 'l_tha1', tier: 1, reputation: 64, transfer_budget: 18000000, wage_budget: 50000000, wage_spent: 47000000, stadium_capacity: 32000, fan_confidence: 80, kit_primary: '#FFFFFF', kit_secondary: '#1E90FF', created_at: '' },
  { id: 'c_mumbai', name: 'Mumbai City FC', short_name: 'MCI', nation_id: 'n_ind', league_id: 'l_ind1', tier: 1, reputation: 58, transfer_budget: 10000000, wage_budget: 32000000, wage_spent: 30000000, stadium_capacity: 30000, fan_confidence: 66, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_zawraa', name: 'Al Zawraa', short_name: 'ZAW', nation_id: 'n_irq', league_id: 'l_irq1', tier: 1, reputation: 58, transfer_budget: 10000000, wage_budget: 30000000, wage_spent: 28000000, stadium_capacity: 20000, fan_confidence: 70, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },

  // OFC
  { id: 'c_auckland', name: 'Auckland City', short_name: 'AKL', nation_id: 'n_nzl', league_id: 'l_nzl1', tier: 1, reputation: 58, transfer_budget: 6000000, wage_budget: 22000000, wage_spent: 20000000, stadium_capacity: 4000, fan_confidence: 74, kit_primary: '#000000', kit_secondary: '#FFFFFF', created_at: '' },
  { id: 'c_suva', name: 'Suva FC', short_name: 'SUV', nation_id: 'n_fiji', league_id: 'l_fiji1', tier: 1, reputation: 54, transfer_budget: 4000000, wage_budget: 18000000, wage_spent: 16000000, stadium_capacity: 7000, fan_confidence: 68, kit_primary: '#FFD700', kit_secondary: '#000000', created_at: '' },
  { id: 'c_laska', name: 'Laska FC', short_name: 'LAS', nation_id: 'n_png', league_id: 'l_png1', tier: 1, reputation: 52, transfer_budget: 3000000, wage_budget: 15000000, wage_spent: 13000000, stadium_capacity: 5000, fan_confidence: 64, kit_primary: '#FF0000', kit_secondary: '#000000', created_at: '' },
  { id: 'c_venus', name: 'Venus FC', short_name: 'VEN', nation_id: 'n_tah', league_id: 'l_tah1', tier: 1, reputation: 52, transfer_budget: 3000000, wage_budget: 15000000, wage_spent: 13000000, stadium_capacity: 12000, fan_confidence: 66, kit_primary: '#008000', kit_secondary: '#FFFFFF', created_at: '' },
];

// ----------------------------------------------------------------------------
// Helper lookups
// ----------------------------------------------------------------------------

export function getLeagueClubs(league_id: string): Club[] {
  return CLUBS.filter((c) => c.league_id === league_id);
}

export function getClubLeague(club: Club): League | undefined {
  return LEAGUES.find((l) => l.id === club.league_id);
}

export function getNation(nation_id: string): Nation | undefined {
  return NATIONS.find((n) => n.id === nation_id);
}

export const LEAGUE_COUNT = LEAGUES.length;
export const CLUB_COUNT = CLUBS.length;
export const NATION_COUNT = NATIONS.length;