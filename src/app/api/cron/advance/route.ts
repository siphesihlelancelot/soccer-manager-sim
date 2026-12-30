/**
 * API Cron - Advance Matchday
 * Triggered by GitHub Actions cron (free tier) or manually
 * Runs server-side match simulation across all active leagues
 */

import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { MatchEngine, build_match_team } from '@/lib/matchEngine';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  // Verify cron secret (simple protection)
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });
  }

  try {
    // Get current game state
    const { data: gameState } = await supabase
      .from('game_state')
      .select('*')
      .single();

    if (!gameState) {
      return NextResponse.json({ error: 'No game state found' }, { status: 404 });
    }

    // Get scheduled fixtures for current matchday
    const { data: fixtures } = await supabase
      .from('fixtures')
      .select('*, home_club:clubs(*), away_club:clubs(*)')
      .eq('status', 'scheduled')
      .eq('matchday', gameState.current_matchday)
      .eq('season', gameState.current_season);

    if (!fixtures || fixtures.length === 0) {
      return NextResponse.json({ message: 'No fixtures to simulate', simulated: 0 });
    }

    // Simulate each fixture
    const results = [];
    for (const fixture of fixtures) {
      const homePlayers = await supabase
        .from('players')
        .select('*')
        .eq('club_id', fixture.home_club_id);

      const awayPlayers = await supabase
        .from('players')
        .select('*')
        .eq('club_id', fixture.away_club_id);

      const homeTeam = build_match_team(
        fixture.home_club,
        { formation: '4-3-3', mentality: 'balanced', passing_style: 'short', pressing: 'mid-block', defensive_line: 'standard' },
        (homePlayers.data || []).map((p: any, i: number) => ({
          ...p,
          is_starting: i < 11,
        }))
      );

      const awayTeam = build_match_team(
        fixture.away_club,
        { formation: '4-3-3', mentality: 'balanced', passing_style: 'short', pressing: 'mid-block', defensive_line: 'standard' },
        (awayPlayers.data || []).map((p: any, i: number) => ({
          ...p,
          is_starting: i < 11,
        }))
      );

      const engine = new MatchEngine(homeTeam, awayTeam);
      const result = engine.simulate(fixture.id);

      // Update fixture
      await supabase.from('fixtures').update({
        home_score: result.home_score,
        away_score: result.away_score,
        home_possession: result.home_possession,
        away_possession: result.away_possession,
        status: 'completed',
        match_events: result.events,
        home_player_ratings: result.home_player_ratings,
        away_player_ratings: result.away_player_ratings,
        updated_at: new Date().toISOString(),
      }).eq('id', fixture.id);

      // Insert match event log
      if (result.match_event_logs.length) {
        await supabase.from('match_event_log').insert(result.match_event_logs);
      }

      results.push({
        fixture_id: fixture.id,
        home_score: result.home_score,
        away_score: result.away_score,
      });
    }

    // Advance matchday
    const nextMatchday = gameState.current_matchday + 1;
    await supabase.from('game_state').update({
      current_matchday: nextMatchday,
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      simulated: results.length,
      nextMatchday,
      results,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}