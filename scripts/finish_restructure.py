#!/usr/bin/env python3
"""
Dynasty CEO — completamento della ristrutturazione narrativa.

Tre interventi sistematici, misurati con scripts/simulate_chains.ts:

A. PAYOFF VISIBILI — le carte conseguenza/arco (block 19-20, beat=callback)
   sono hard-gated su flag specifici: per costruzione escono solo se il
   giocatore ha fatto quella scelta. Quando il gate è soddisfatto devono
   dominare la pesca, altrimenti il payoff non si vede mai (baseline:
   0.10 carte-conseguenza per run). Regola: flagsAll → base>=14,
   flagsAny → base>=11.

B. ECHI INFANZIA→ADULTO — i flag piantati nelle carte child/adol devono
   attrarre le carte adulte coerenti, così le scelte da bambino contano.

C. ATTRATTORI DI CRISI — i comportamenti rischiosi (burnout ignorato,
   lifestyle inflation, leva) attirano le carte di crisis_systems.

Ogni weight-modifier aggiunto è protetto da una guardia: il flag deve
essere prodotto da almeno una carta (o dal motore), altrimenti il patch
viene rifiutato e segnalato.
"""
import json, glob, sys

ROOT = 'src/content/'

files = {}
by_id = {}
for path in sorted(glob.glob(ROOT + '*.json')):
    data = json.load(open(path))
    files[path] = data
    for c in data['cards']:
        by_id[c['id']] = (path, c)

# ── inventario flag prodotti ──────────────────────────────────
ENGINE_PRODUCED = {'succession_recent', 'family_business_inherited',
                   'well_prepared_inheritor', 'sheltered_inheritor',
                   'emblem_indebted', 'emblem_maturity'}
produced = set(ENGINE_PRODUCED)
for _, c in by_id.values():
    for ch in c.get('choices', []):
        fa = ch.get('flags') if isinstance(ch.get('flags'), dict) else {}
        adds = (fa.get('add') if isinstance(fa.get('add'), list) else None) \
            or (ch.get('flagsAdd') if isinstance(ch.get('flagsAdd'), list) else []) or []
        produced.update(a for a in adds if isinstance(a, str))
        for br in ('successEffects', 'failureEffects'):
            produced.update((ch.get(br) or {}).get('flagsAdd') or [])

report_ok, report_fail = [], []

def get_weight(c):
    if isinstance(c.get('weight'), dict):
        return c['weight']
    w = {'base': c.get('weightBase', 5), 'modifiers': c.get('weightModifiers', [])}
    return w

def add_flag_mod(cid, flag, add):
    if flag not in produced:
        report_fail.append(f'{cid}: flag `{flag}` MAI PRODOTTO — mod rifiutato')
        return
    if cid not in by_id:
        report_fail.append(f'{cid}: carta non trovata')
        return
    _, c = by_id[cid]
    w = get_weight(c)
    mods = w.setdefault('modifiers', [])
    for m in mods:
        f = (m.get('condition') or {}).get('flag') or m.get('flag')
        if m.get('type') == 'flag' and f == flag:
            report_ok.append(f'{cid}: mod flag:{flag} già presente (skip)')
            return
    mods.append({'type': 'flag', 'add': add, 'condition': {'flag': flag}})
    c['weight'] = w
    report_ok.append(f'{cid}: +mod flag:{flag}{add:+d}')

# ════════════════════════════════════════════════════════════
# A. PAYOFF VISIBILI — boost basi delle carte hard-gated
# ════════════════════════════════════════════════════════════
def is_narrative_gate(req):
    """True se la carta ha un gate su flag narrativi (non solo emblemi)."""
    if not isinstance(req, dict): return False
    fa = [f for f in (req.get('flagsAll') or []) if not f.startswith('emblem_')]
    fy = [f for f in (req.get('flagsAny') or []) if not f.startswith('emblem_')]
    return bool(fa), bool(fy)

boosted = 0
for cid, (path, c) in by_id.items():
    is_payoff = cid.startswith(('arc_', 'cons_')) or c.get('beat') == 'callback'
    if not is_payoff: continue
    has_all, has_any = is_narrative_gate(c.get('requirements'))
    if not (has_all or has_any): continue
    w = get_weight(c)
    old = w.get('base', 5)
    target = 14 if has_all else 11
    if old < target:
        w['base'] = target
        c['weight'] = w
        lim = c.setdefault('limits', {})
        lim['priority'] = 'A'
        boosted += 1
        report_ok.append(f'{cid}: base {old} → {target} (payoff gated)')

# ════════════════════════════════════════════════════════════
# B. ECHI INFANZIA/ADOLESCENZA → CARTE ADULTE
# ════════════════════════════════════════════════════════════
ECHOES = [
    # entry founder: curiosità per il business da bambino, ribellione al padre
    ('founder_problem_insight_01', 'business_curious_kid', 3),
    ('founder_problem_insight_01', 'confronted_father', 2),
    ('founder_leave_job_01',       'confronted_father', 2),
    ('founder_leave_job_01',       'recovered_from_school_failure', 2),
    # entry etica: coraggio morale da ragazzo
    ('ethical_mission_choice_01',  'stood_up_for_others', 3),
    ('ethical_mission_choice_01',  'learned_honesty_young', 2),
    ('ethical_mission_choice_01',  'returned_money_kid', 2),
    ('ethical_mission_choice_01',  'resisted_peer_pressure', 2),
    # tentazioni: chi ha imparato a deviare da ragazzo ci ricasca
    ('ethical_dark_pattern_01',    'copied_in_school', 2),
    ('ethical_dark_pattern_01',    'learned_to_deflect_young', 2),
    ('bonus_ethical_temptation_01','did_peer_pressure_dare', 2),
    ('bonus_ethical_temptation_01','kept_found_money_kid', 2),
    # corporate: chi si è piegato al padre cerca la scala gerarchica
    ('corporate_first_offer_01',   'bowed_to_father', 2),
    ('corporate_first_offer_01',   'did_summer_job', 2),
    ('corporate_first_offer_01',   'early_saver', 2),
    # debito: chi spendeva la paghetta è più esposto al credito facile
    ('debt_credit_offer_01',       'early_spender', 3),
    ('debt_credit_offer_01',       'tried_everything_young', 2),
    # crisi mentale: traumi rimossi tornano
    ('crisis_mental_warning_01',   'buried_first_breakup', 3),
    ('crisis_mental_warning_01',   'first_grief_avoided', 2),
    ('crisis_mental_warning_01',   'learned_to_observe_silent', 2),
    # salute trascurata da adulti per chi evita i problemi
    ('var_health_checkup_01',      'first_grief_avoided', 2),
    # socialità adulta per i bambini socievoli
    ('var_late_friend_01',         'social_kid', 2),
    ('var_late_friend_01',         'befriended_outsider_kid', 2),
    # network/eventi per i ragazzi di palco
    ('rep_conference_invite_01',   'stage_confident_kid', 2),
]
for cid, flag, add in ECHOES:
    add_flag_mod(cid, flag, add)

# ════════════════════════════════════════════════════════════
# C. ATTRATTORI DI CRISI — il rischio accumulato chiama la crisi
# ════════════════════════════════════════════════════════════
CRISIS_ATTRACTORS = [
    ('crisis_mental_warning_01',    'burnout_risk', 4),
    ('crisis_mental_warning_01',    'ignored_burnout_warning', 4),
    ('crisis_mental_warning_01',    'wasted_second_chance', 3),
    ('crisis_economic_warning_01',  'lifestyle_inflation', 4),
    ('crisis_economic_warning_01',  'compulsive_lottery', 3),
    ('crisis_creditor_pressure_01', 'emblem_indebted', 4),
    ('crisis_reputation_warning_01','dark_pattern_used', 4),
    ('crisis_reputation_warning_01','stonewalled_press', 3),
    ('crisis_reputation_warning_01','used_offshore_scheme', 3),
    ('crisis_partner_leaves_01',    'ignored_partner', 4),
    ('crisis_partner_leaves_01',    'family_neglected', 3),
    ('crisis_therapy_01',           'burnout_risk', 3),
    ('crisis_therapy_01',           'buried_first_breakup', 2),
]
for cid, flag, add in CRISIS_ATTRACTORS:
    add_flag_mod(cid, flag, add)

# ── scrittura ────────────────────────────────────────────────
for path, data in files.items():
    with open(path, 'w') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write('\n')

print(f'PAYOFF BOOSTED: {boosted}')
print(f'\nOK ({len(report_ok)}):')
for r in report_ok: print(' ', r)
if report_fail:
    print(f'\nRIFIUTATI ({len(report_fail)}):')
    for r in report_fail: print(' ', r)
    sys.exit(1)
