# Claude Code — Integrazione Content Pack 01-05 per Dynasty CEO

Integra i content pack JSON di Dynasty CEO nella app esistente. Ora i blocchi includono:

1. Foundation / Origine e formazione
2. Founder Ossessivo
3. Scalatore Corporate
4. Impero a Debito
5. Reputazione come Patrimonio

## Nuove regole da supportare per il Blocco 5

Il motore deve trattare `reputation` non solo come statistica, ma come criterio narrativo forte. Quando sono presenti flag come `media_attention`, `personal_brand`, `public_scandal`, `public_backlash`, `social_death_risk`, `loyal_audience`, `institutional_brand`, il peso delle carte con tag `reputation`, `media`, `crisis`, `legacy` deve aumentare.

### Priorità crisi reputazionale
Se `reputation <= 2` o sono presenti flag: `social_death_risk`, `social_death_triggered`, `reputation_damage_deepens`, aumenta fortemente il peso delle carte di crisi reputazionale e recupero.

### Social death
Se la reputazione scende a 0, applica exit reason `social_death`. Le carte del blocco 5 possono avvicinare il personaggio a questo stato tramite flag e failureEffects.

### Reputazione istituzionale
Flag come `institutional_brand`, `dynasty_reputation_asset`, `succession_brand_ready`, `reputation_dinasty_asset` devono poter influenzare positivamente la successione e il blocco erede/successione futuro. Per ora salvali come dynasty/person flags senza eliminarli.

### UI
Le carte di reputazione devono mostrare preview qualitative su reputazione, patrimonio, salute mentale, rischio e tempo. Non mostrare tutti i numeri all’utente finale; usa indicatori qualitativi.

## Validazione
Aggiorna lo schema Zod delle carte per supportare tutti i campi già usati nei blocchi precedenti e nel blocco 5:
- requirements con min/max stats, flags all/any
- weightModifiers con type flag/stat
- choices con successCheck, successEffects, failureEffects
- flagsAdd / flagsRemove
- trajectoryEffects
- statusSet opzionale

## Test aggiuntivi
Aggiungi test per:
1. Carte reputation non appaiono se mancano requisiti di status/fase.
2. In presenza di `media_attention`, aumenta il peso delle carte media/reputation.
3. In presenza di `social_death_risk` e reputation bassa, le carte di crisi reputazionale hanno priorità.
4. `social_death` viene applicato quando reputation <= 0.
5. I flag istituzionali vengono mantenuti nella successione se definiti come dinastici.

Usa il file combinato `dynasty_ceo_content_packs_01_05_combined.json` oppure carica i singoli pack separati e concatenali.
