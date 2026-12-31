'use client';

import { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { UserCog, Users, Shield, Dumbbell } from 'lucide-react';
import { CoachAvatar } from '@/components/CoachAvatar';

export default function CoachingPage() {
  const { coach, staff, setCoach, hireCoach, fireCoach, hireStaff, fireStaff, clubs, activeClubId } = useGameStore();
  const club = activeClubId ? clubs.find((c) => c.id === activeClubId) : clubs[0];
  const [name, setName] = useState(coach?.name || '');
  const [staffName, setStaffName] = useState('');
  const [role, setRole] = useState('Assistant Coach');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Coaching & Staff</h1>
        <p className="text-slate-400">Manage your manager profile and backroom staff for {club?.name || 'your club'}.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><UserCog className="w-4 h-4" /> Head Coach</h3>
          {coach ? (
            <div className="space-y-3">
              <CoachAvatar coach={coach} size={96} />
              <div className="text-white font-semibold">{coach.name}</div>
              <div className="text-xs text-slate-400">Style: {coach.hair_style} • Nationality: {coach.nationality}</div>
              <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Coach name" />
              <div className="flex gap-2">
                <Button variant="primary" className="text-xs" onClick={()=>setCoach({ ...coach, name: name || coach.name, avatar_seed: name || coach.avatar_seed })}>Save</Button>
                <Button variant="danger" className="text-xs" onClick={()=>fireCoach()}>Fire Coach</Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-slate-400 text-sm">No head coach currently appointed.</div>
              <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={name} onChange={(e)=>setName(e.target.value)} placeholder="New coach name" />
              <Button variant="primary" className="text-xs" onClick={()=>hireCoach(name || 'New Coach')}>Hire Coach</Button>
            </div>
          )}
        </Card>

        <Card padding="md">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2"><Users className="w-4 h-4" /> Hire Staff</h3>
          <div className="space-y-3">
            <select className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={role} onChange={(e)=>setRole(e.target.value)}>
              <option>Assistant Coach</option>
              <option>Scout</option>
              <option>Fitness Coach</option>
              <option>Goalkeeping Coach</option>
              <option>Youth Coach</option>
            </select>
            <input className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white" value={staffName} onChange={(e)=>setStaffName(e.target.value)} placeholder="Staff name" />
            <Button variant="primary" className="text-xs" onClick={()=>{ hireStaff(role, staffName || role); setStaffName(''); }}>Hire Staff Member</Button>
            <p className="text-xs text-slate-500">Staff improve training, scouting, and morale (local career effects/news).</p>
          </div>
        </Card>
      </div>

      <Card padding="md">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Backroom Staff</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {(staff || []).map((s:any) => (
            <div key={s.id} className="p-3 rounded border border-slate-700 bg-slate-800/50 flex items-center justify-between gap-3">
              <div>
                <div className="text-white font-medium">{s.name}</div>
                <div className="text-xs text-slate-400">{s.role} • Rating {s.rating}</div>
                <div className="text-xs text-slate-500">Salary €{(s.salary/1000).toFixed(0)}k/wk</div>
              </div>
              <Button variant="danger" size="sm" className="text-xs" onClick={()=>fireStaff(s.id)}>Fire</Button>
            </div>
          ))}
          {(!staff || staff.length === 0) && <div className="text-sm text-slate-500">No staff hired yet.</div>}
        </div>
      </Card>
    </div>
  );
}
