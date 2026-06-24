#!/usr/bin/env python3
"""Rigenera docs/cards_catalog.md da src/content/*.json.

Uso:  python3 scripts/generate_catalog.py
"""
import json
from pathlib import Path

CONTENT = Path('src/content')
OUT = Path('docs/cards_catalog.md')

PACK_LABELS = {
    'dynasty_ceo_content_packs_01_10_normalized.json': 'Pack 01-10 — Bundle ufficiale',
    'dynasty_ceo_block_11_extensions.json': 'Pack 11 — Estensioni (debito + callback)',
    'dynasty_ceo_block_12_encounters.json': 'Pack 12 — Incontri NPC',
    'dynasty_ceo_block_13_variety.json': 'Pack 13 — Varietà (slice of life)',
    'dynasty_ceo_block_14_bonus_callbacks.json': 'Pack 14 — Bonus narrativi e callback',
    'dynasty_ceo_block_15_bonus_extended.json': 'Pack 15 — Bonus estesi',
    'dynasty_ceo_block_16_variety_xl.json': 'Pack 16 — Varietà XL',
    'dynasty_ceo_block_17_childhood_bonus.json': 'Pack 17 — Infanzia espansa',
    'dynasty_ceo_block_18_adolescence_decline_bonus.json': 'Pack 18 — Adolescenza, declino, bonus',
    'dynasty_ceo_block_19_narrative_arcs.json': 'Pack 19 — Archi narrativi e seguiti',
    'dynasty_ceo_block_20_consequences.json': 'Pack 20 — Conseguenze e payoff',
}

STAT_SUFFIX = {'mentalHealth': 'M', 'patrimony': 'P', 'reputation': 'R', 'skills': 'S'}


def fmt_effects(eff):
    if not eff:
        return '—'
    parts = []
    for k in ('mentalHealth', 'patrimony', 'reputation', 'skills'):
        v = eff.get(k)
        if v:
            parts.append(f'{"+" if v > 0 else ""}{v}{STAT_SUFFIX[k]}')
    t = eff.get('timeYears')
    if t is not None:
        parts.append(f'{int(round(t * 12))}m' if t < 1 else f'{int(round(t))}y')
    return ' · '.join(parts) if parts else '—'


def fmt_flag_list(arr):
    return ', '.join(f'`{f}`' for f in arr if isinstance(f, str)) if arr else '—'


def fmt_requirements(req):
    if not req:
        return '—'
    parts = []
    ranges = [('minAge', 'maxAge', 'età'), ('minPatrimony', 'maxPatrimony', 'patr.'),
              ('minReputation', 'maxReputation', 'rep.'), ('minSkills', 'maxSkills', 'skill'),
              ('minMentalHealth', 'maxMentalHealth', 'mente')]
    for k_min, k_max, lbl in ranges:
        mn, mx = req.get(k_min), req.get(k_max)
        if mn is not None and mx is not None:
            parts.append(f'{lbl} {mn}-{mx}')
        elif mn is not None:
            parts.append(f'{lbl} ≥{mn}')
        elif mx is not None:
            parts.append(f'{lbl} ≤{mx}')
    if req.get('hasHeir') is True:
        parts.append('erede SÌ')
    if req.get('hasHeir') is False:
        parts.append('erede NO')
    for k, prefix in [('flagsAll', 'tutti'), ('flags', 'tutti'), ('flagsAny', 'almeno uno'),
                      ('flagsNone', 'nessuno'), ('flagsNot', 'nessuno')]:
        if req.get(k):
            parts.append(f'{prefix}: {fmt_flag_list(req[k])}')
    if req.get('any') or req.get('anyOf'):
        parts.append('(blocco `any` ricorsivo)')
    return ' · '.join(parts) if parts else '—'


def fmt_weight(card):
    w = card.get('weight') or {}
    base = w.get('base', card.get('weightBase', 0))
    mods = w.get('modifiers') or card.get('weightModifiers') or []
    parts = [f'base **{base}**']
    for m in mods:
        cond = m.get('condition') or {}
        mt, add = m.get('type', '?'), m.get('add', 0)
        sign = '+' if add >= 0 else ''
        if mt == 'flag':
            parts.append(f'{sign}{add} se flag `{cond.get("flag") or m.get("flag", "?")}`')
        elif mt == 'notFlag':
            parts.append(f'{sign}{add} se NON flag `{cond.get("flag") or m.get("flag", "?")}`')
        elif mt == 'stat':
            stat = cond.get('stat') or m.get('stat', '?')
            op = cond.get('operator') or m.get('operator', '?')
            val = cond.get('value', m.get('value', '?'))
            parts.append(f'{sign}{add} se {stat} {op} {val}')
        elif mt == 'lifePhase':
            parts.append(f'{sign}{add} in fase {cond.get("lifePhase", "?")}')
        elif mt == 'status':
            parts.append(f'{sign}{add} se status {cond.get("status", "?")}')
        elif mt == 'trajectory':
            tr = cond.get('trajectory', '?')
            if cond.get('operator'):
                parts.append(f'{sign}{add} se traj.{tr} {cond["operator"]} {cond.get("value", "")}')
            else:
                parts.append(f'{sign}{add} se traj.{tr} > 0')
        else:
            parts.append(f'{sign}{add} ({mt})')
    return ' · '.join(parts)


def fmt_limits(card):
    lim = card.get('limits') or {}
    cd = lim.get('cooldownYears', card.get('cooldownYears'))
    mo = lim.get('maxOccurrences', card.get('maxOccurrences'))
    pr = lim.get('priority', card.get('priority'))
    parts = [f'cooldown **{cd if cd is not None else "—"}**',
             f'max occorrenze **{mo if mo is not None else "∞"}**']
    if pr:
        parts.append(f'priorità **{pr}**')
    return ' · '.join(parts)


def choice_flags(ch):
    flags_obj = ch.get('flags') or {}
    adds, removes = [], []
    if isinstance(flags_obj, dict):
        adds = list(flags_obj.get('add') or [])
        rem = flags_obj.get('remove')
        if isinstance(rem, list):
            removes = list(rem)
    adds += ch.get('flagsAdd') or []
    extra = ch.get('flagsRemove') or []
    if isinstance(extra, list):
        removes += extra
    return adds, removes


def main():
    out = []
    out.append('# Dynasty CEO — Catalogo completo delle carte\n')
    out.append('Documento generato da `scripts/generate_catalog.py`. Riporta tutte le carte con effetti, flag, requisiti e pesi.\n')
    out.append('Per la guida alla lettura e al motore vedi [`engine_guide.md`](engine_guide.md).\n')

    packs = []
    for fn, label in PACK_LABELS.items():
        path = CONTENT / fn
        if path.exists():
            packs.append((fn, label, json.loads(path.read_text())))

    out.append('## Indice pack\n')
    for fn, label, d in packs:
        out.append(f'- {label} — {len(d["cards"])} carte')
    out.append('')

    for fn, label, d in packs:
        out.append(f'\n---\n\n## {label}\n')
        if d.get('description'):
            out.append(f'> {d["description"]}\n')
        out.append(f'**File:** `src/content/{fn}` · **{len(d["cards"])} carte**\n')
        for c in d['cards']:
            out.append(f'### `{c["id"]}` — {c.get("title", "—")}\n')
            if c.get('speaker') or c.get('role'):
                sp = f'**{c["speaker"]}**' if c.get('speaker') else ''
                ro = f' *({c["role"]})*' if c.get('role') else ''
                out.append(f'{sp}{ro}\n')
            out.append(f'> {c.get("text", "—").strip()}\n')
            out.append('| Campo | Valore |')
            out.append('|---|---|')
            phases = ', '.join(c['lifePhases']) if c.get('lifePhases') else '*qualsiasi*'
            status = ', '.join(c['statusRequired']) if c.get('statusRequired') else '*qualsiasi*'
            out.append(f'| Fasi di vita | {phases} |')
            out.append(f'| Status richiesto | {status} |')
            out.append(f'| Requisiti | {fmt_requirements(c.get("requirements"))} |')
            out.append(f'| Peso pesca | {fmt_weight(c)} |')
            out.append(f'| Limiti | {fmt_limits(c)} |')
            if c.get('tags'):
                out.append(f'| Tag | {", ".join(c["tags"])} |')
            if c.get('storyline'):
                out.append(f'| Storyline | `{c["storyline"]}` |')
            out.append('')
            out.append('**Scelte:**\n')
            for i, ch in enumerate(c.get('choices', [])):
                side = '← Swipe sinistra (A)' if i == 0 else '→ Swipe destra (B)'
                out.append(f'#### {side} · `{ch.get("id", "?")}` — "{ch.get("label", "?")}"\n')
                out.append('| | |')
                out.append('|---|---|')
                out.append(f'| Effetti diretti | {fmt_effects(ch.get("effects"))} |')
                adds, removes = choice_flags(ch)
                if adds:
                    out.append(f'| Flag accesi | {fmt_flag_list(adds)} |')
                if removes:
                    out.append(f'| Flag spenti | {fmt_flag_list(removes)} |')
                traj = ch.get('trajectoryEffects')
                if isinstance(traj, dict) and traj:
                    tp = [f'{k}: {"+" if v >= 0 else ""}{v}' for k, v in traj.items() if isinstance(v, (int, float))]
                    if tp:
                        out.append(f'| Traiettorie | {" · ".join(tp)} |')
                if ch.get('statusSet'):
                    out.append(f'| Nuovo status | `{ch["statusSet"]}` |')
                elif isinstance(ch.get('statusTransition'), dict):
                    st = ch['statusTransition']
                    if 'to' in st:
                        out.append(f'| Nuovo status | `{st["to"]}` |')
                    else:
                        out.append('| Status condizionale | sì (vedi rules) |')
                if ch.get('spawnHeir'):
                    out.append('| Genera erede | **SÌ** |')
                sc = ch.get('successCheck')
                if sc:
                    base_eff = sc.get('baseChance', 0) - sc.get('difficulty', 0)
                    parts = [f'base {base_eff}%']
                    if sc.get('statModifiers'):
                        parts.append('mod stat: ' + ', '.join(f'{k}×{v}' for k, v in sc['statModifiers'].items()))
                    if sc.get('flagModifiers'):
                        parts.append('mod flag: ' + ', '.join(
                            f'`{fm["flag"]}`{"+" if fm["add"] >= 0 else ""}{fm["add"]}' for fm in sc['flagModifiers']))
                    parts.append(f'clamp {sc.get("minChance", 5)}-{sc.get("maxChance", 95)}%')
                    out.append(f'| Success check | {" · ".join(parts)} |')
                    for br, lbl in (('successEffects', '↳ Se riesce'), ('failureEffects', '↳ Se fallisce')):
                        b = ch.get(br)
                        if b:
                            eff = fmt_effects({**b, 'timeYears': 0})
                            fl = b.get('flagsAdd') or []
                            extra = f' · flag: {fmt_flag_list(fl)}' if fl else ''
                            out.append(f'| {lbl} | {eff}{extra} |')
                if ch.get('educationalFeedback'):
                    out.append(f'| Feedback educativo | *« {ch["educationalFeedback"]} »* |')
                out.append('')

    OUT.write_text('\n'.join(out), encoding='utf-8')
    total = sum(len(d['cards']) for _, _, d in packs)
    print(f'{OUT}: {OUT.stat().st_size:,} bytes · {total} carte')


if __name__ == '__main__':
    main()
