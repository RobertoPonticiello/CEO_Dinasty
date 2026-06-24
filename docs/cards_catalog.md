# Dynasty CEO — Catalogo completo delle carte

Documento generato da `scripts/generate_catalog.py`. Riporta tutte le carte con effetti, flag, requisiti e pesi.

Per la guida alla lettura e al motore vedi [`engine_guide.md`](engine_guide.md).

## Indice pack

- Pack 01-10 — Bundle ufficiale — 355 carte
- Pack 11 — Estensioni (debito + callback) — 3 carte
- Pack 12 — Incontri NPC — 14 carte
- Pack 13 — Varietà (slice of life) — 8 carte
- Pack 14 — Bonus narrativi e callback — 17 carte
- Pack 15 — Bonus estesi — 20 carte
- Pack 16 — Varietà XL — 31 carte
- Pack 17 — Infanzia espansa — 32 carte
- Pack 18 — Adolescenza, declino, bonus — 34 carte
- Pack 19 — Archi narrativi e seguiti — 25 carte
- Pack 20 — Conseguenze e payoff — 19 carte


---

## Pack 01-10 — Bundle ufficiale

> Canonical normalized bundle for Dynasty CEO cards, storylines, requirements, weights, choices and educational concepts.

**File:** `src/content/dynasty_ceo_content_packs_01_10_normalized.json` · **355 carte**

### `foundation_family_budget_01` — Bilancio familiare fragile

> La tua famiglia vive appena sopra la soglia di sicurezza. Ogni scelta educativa pesa sul bilancio domestico.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | — |
| Peso pesca | base **8** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, class, education, finance |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `protect_capital` — "Proteggi il capitale familiare"

| | |
|---|---|
| Effetti diretti | +5P · -1R · 4y |
| Flag accesi | `conservative_family_start` |
| Feedback educativo | *« Proteggere il capitale riduce il rischio immediato, ma può limitare opportunità future. »* |

#### → Swipe destra (B) · `invest_early` — "Investi nonostante il rischio"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · +1S · 4y |
| Flag accesi | `family_invested_early` |
| Feedback educativo | *« Investire presto può aumentare opportunità future, ma riduce la sicurezza immediata. »* |

### `foundation_private_school_01` — Scuola privata

> Una scuola privata promette contatti migliori, insegnanti più preparati e un ambiente competitivo. Il costo però è pesante.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | patr. ≥10 |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | education, class, social_capital |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `enroll` — "Iscriviti"

| | |
|---|---|
| Effetti diretti | -1M · -10P · +1R · +2S · 6y |
| Flag accesi | `elite_school` |
| Feedback educativo | *« L'educazione può essere un moltiplicatore sociale, ma ha un costo opportunità. »* |

#### → Swipe destra (B) · `public_school` — "Resta nella scuola pubblica"

| | |
|---|---|
| Effetti diretti | +1M · +3P · +1S · 6y |
| Flag accesi | `public_school_path` |
| Feedback educativo | *« Una scelta meno prestigiosa può preservare capitale e stabilità mentale. »* |

### `foundation_entrepreneur_relative_01` — Il parente imprenditore

> Un parente racconta di aziende, rischi e soldi guadagnati in fretta. Non sai ancora cosa significhi, ma qualcosa resta.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | — |
| Peso pesca | base **5** · +3 se reputation >= 5 · +3 se patrimony >= 20 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | family, entrepreneurship, identity |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `fascinated` — "Ti lasci affascinare"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 2y |
| Flag accesi | `early_founder_intent` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« La propensione al rischio spesso nasce prima delle vere competenze. »* |

#### → Swipe destra (B) · `reject_instability` — "Ti sembra solo instabilità"

| | |
|---|---|
| Effetti diretti | +1M · 2y |
| Flag accesi | `stability_preference` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Preferire stabilità può ridurre il rischio, ma anche limitare certe opportunità. »* |

### `foundation_family_pressure_01` — Aspettative familiari

> La tua famiglia vede in te una possibilità di riscatto. Non sei ancora adulto, ma senti già il peso del cognome.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood, adolescence |
| Status richiesto | child, student |
| Requisiti | — |
| Peso pesca | base **6** · +3 se flag `elite_school` · +3 se reputation >= 6 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | family, mental_health, reputation |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_pressure` — "Accetti la pressione"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +1S · 2y |
| Flag accesi | `family_pressure` |
| Feedback educativo | *« La performance precoce può produrre vantaggi, ma anche fragilità mentale. »* |

#### → Swipe destra (B) · `protect_balance` — "Proteggi il tuo equilibrio"

| | |
|---|---|
| Effetti diretti | +2M · -1R · 2y |
| Flag accesi | `self_protection_early` |
| Feedback educativo | *« Proteggere la salute mentale può costare reputazione o aspettative familiari. »* |

### `foundation_first_money_lesson_01` — Primo contatto con il denaro

> Ricevi i tuoi primi soldi da gestire. Puoi spenderli subito o iniziare a trattarli come una risorsa.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | — |
| Peso pesca | base **7** · +3 se flag `early_saver` · +2 se flag `early_spender` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | finance, adolescence, liquidity |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `spend_for_status` — "Li spendi per status"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 1y |
| Flag accesi | `early_status_spending` |
| Feedback educativo | *« Lo status può dare benefici sociali immediati, ma consuma capitale. »* |

#### → Swipe destra (B) · `save_money` — "Li metti da parte"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +1S · 1y |
| Flag accesi | `emergency_savings_mindset` |
| Feedback educativo | *« Il risparmio non è solo accumulo: è libertà di scelta futura. »* |

### `foundation_influential_circle_01` — Compagnia influente

> Un gruppo di ragazzi con famiglie influenti inizia a includerti. Non sono veri amici, ma potrebbero diventare contatti importanti.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | rep. ≥4 |
| Peso pesca | base **5** · +4 se flag `elite_school` · +2 se patrimony >= 30 · +3 se flag `social_kid` · +2 se flag `befriended_outsider_kid` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | social_capital, reputation, identity |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `cultivate_network` — "Coltivi il network"

| | |
|---|---|
| Effetti diretti | -1M · +2R · 1y |
| Flag accesi | `social_capital` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Il capitale sociale apre porte, ma può richiedere adattamento e pressione identitaria. »* |

#### → Swipe destra (B) · `stay_out` — "Resti fuori"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 1y |
| Flag accesi | `independent_identity` |
| Feedback educativo | *« Rinunciare al network può proteggere identità e autonomia, ma riduce accesso sociale. »* |

### `foundation_rebellion_01` — Ribellione

> Ti stanchi delle aspettative. Per la prima volta vuoi decidere chi essere, anche se questo può deludere chi ha investito su di te.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | — |
| Peso pesca | base **5** · +4 se flag `family_pressure` · +3 se mentalHealth <= 3 · +3 se flag `confronted_father` · +2 se flag `did_peer_pressure_dare` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | identity, mental_health, family |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `break_pattern` — "Rompi gli schemi"

| | |
|---|---|
| Effetti diretti | +2M · -1R · -1S · 1y |
| Flag accesi | `rebellious_identity` |
| Feedback educativo | *« Ribellarsi può proteggere equilibrio personale, ma ridurre continuità e reputazione. »* |

#### → Swipe destra (B) · `stay_on_path` — "Resti nel percorso previsto"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 1y |
| Flag accesi | `compliant_path` |
| Feedback educativo | *« Seguire il percorso più efficiente può avere un costo psicologico. »* |

### `foundation_scholarship_01` — Borsa di studio

> Una borsa di studio potrebbe coprire parte dei costi universitari, ma richiede rendimento costante.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student |
| Requisiti | skill ≥2 |
| Peso pesca | base **6** · +4 se patrimony <= 25 · +2 se reputation >= 5 · +3 se flag `bookish_kid` · +2 se flag `honest_in_school` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | education, skills, finance, pressure |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_scholarship` — "Accetti la borsa"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · +2S · 3y |
| Flag accesi | `scholarship_student` |
| Feedback educativo | *« Un'opportunità gratuita può comunque avere un costo in pressione e tempo. »* |

#### → Swipe destra (B) · `avoid_pressure` — "Eviti la pressione"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1S · 3y |
| Flag accesi | `lower_pressure_education` |
| Feedback educativo | *« Ridurre la pressione può costare capitale o prestigio. »* |

### `foundation_prestigious_degree_01` — Laurea prestigiosa

> Hai accesso a un percorso universitario prestigioso. Potrebbe cambiare il tuo futuro, ma consumerà anni e capitale.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student |
| Requisiti | (blocco `any` ricorsivo) |
| Peso pesca | base **8** · +3 se flag `bookish_kid` · +2 se flag `did_classico` · +2 se flag `did_scientifico` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | degree, skills, reputation, opportunity_cost |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_degree` — "Accetti"

| | |
|---|---|
| Effetti diretti | -1M · -12P · +2R · +3S · 5y |
| Flag accesi | `has_degree` |
| Traiettorie | corporate: +1 · reputation: +1 |
| Feedback educativo | *« La formazione aumenta il capitale umano, ma ritarda l'ingresso nel mercato. »* |

#### → Swipe destra (B) · `enter_market` — "Entri subito nel mondo reale"

| | |
|---|---|
| Effetti diretti | +8P · -1R · +1S · 3y |
| Flag accesi | `skipped_degree` |
| Traiettorie | founder: +1 · corporate: -1 |
| Feedback educativo | *« Entrare prima nel mercato può generare reddito, ma riduce alcune opzioni future. »* |

### `foundation_education_debt_01` — Debito formativo

> Puoi finanziare gli studi con un prestito. È una scorciatoia verso competenze migliori, ma il debito ti seguirà.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student |
| Requisiti | patr. ≤24 |
| Peso pesca | base **6** · +4 se NON flag `has_degree` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | debt, education, finance, risk |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_debt` — "Accetti il debito"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · +2S · 4y |
| Flag accesi | `education_debt` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Il debito può finanziare crescita futura, ma aumenta pressione e fragilità. »* |

#### → Swipe destra (B) · `low_cost_path` — "Scegli un percorso più economico"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 3y |
| Flag accesi | `low_cost_education` |
| Feedback educativo | *« Ridurre il debito protegge la stabilità, ma può limitare prestigio e accesso. »* |

### `foundation_practical_training_01` — Apprendistato pratico

> Un piccolo imprenditore ti offre di lavorare con lui. Non è prestigioso, ma potresti imparare come girano davvero i soldi.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student, unemployed |
| Requisiti | — |
| Peso pesca | base **7** · +3 se flag `skipped_degree` · +2 se patrimony <= 30 · +3 se flag `skipped_university` · +2 se flag `did_summer_job` · +2 se flag `had_summer_job` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | skills, work, founder, practical_training |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_training` — "Accetti l'apprendistato"

| | |
|---|---|
| Effetti diretti | +4P · -1R · +2S · 3y |
| Flag accesi | `practical_training` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Esperienza pratica e prestigio non sempre coincidono. »* |

#### → Swipe destra (B) · `seek_prestige` — "Cerchi qualcosa di più prestigioso"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · 1y |
| Flag accesi | `prestige_seeking` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Cercare prestigio può aprire porte, ma costa tempo e capitale. »* |

### `foundation_first_stable_job_01` — Primo lavoro stabile

> Un'azienda ti offre un lavoro stabile. Non è il sogno della tua vita, ma per la prima volta il reddito è prevedibile.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed |
| Requisiti | skill ≥1 |
| Peso pesca | base **8** · +3 se flag `has_degree` · +3 se flag `practical_training` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | career, stability, corporate, income |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_job` — "Accetti"

| | |
|---|---|
| Effetti diretti | -1M · +10P · +1S · 3y |
| Flag accesi | `first_job` |
| Traiettorie | corporate: +3 |
| Nuovo status | `employee` |
| Feedback educativo | *« La stabilità riduce il rischio, ma può rallentare l'ascesa. »* |

#### → Swipe destra (B) · `wait_better` — "Rifiuti e aspetti un'occasione migliore"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · 1y |
| Flag accesi | `delayed_stability` |
| Traiettorie | founder: +1 |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Rifiutare stabilità può preservare ambizione, ma aumenta fragilità. »* |

### `foundation_unpaid_internship_01` — Stage non pagato

> Una società prestigiosa ti offre uno stage non pagato. Il nome vale molto, il conto corrente meno.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student, unemployed |
| Requisiti | rep. ≥4 |
| Peso pesca | base **5** · +3 se flag `elite_school` · +2 se flag `social_capital` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | career, prestige, reputation, finance |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_cv` — "Accetti per il curriculum"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +2R · +1S · 1y |
| Flag accesi | `prestige_internship` |
| Traiettorie | corporate: +2 · reputation: +1 |
| Feedback educativo | *« Il prestigio può essere capitale futuro, ma non paga le spese presenti. »* |

#### → Swipe destra (B) · `paid_work` — "Cerchi lavoro pagato"

| | |
|---|---|
| Effetti diretti | +5P · -1R · +1S · 1y |
| Flag accesi | `income_first` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Dare priorità al reddito protegge liquidità, ma può ridurre accesso a network prestigiosi. »* |

### `foundation_friend_startup_idea_01` — L'amico con l'idea

> Un amico ti propone di costruire un prodotto insieme. Non avete garanzie, solo energia e un'idea che sembra più grande di voi.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed |
| Requisiti | skill ≥2 |
| Peso pesca | base **6** · +4 se flag `early_founder_intent` · +3 se flag `practical_training` · +2 se flag `social_capital` · +3 se flag `business_curious_kid` · +2 se flag `uni_friend_bonded` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | startup, founder, risk, bridge |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_startup` — "Lo segui"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · +1S · 2y |
| Flag accesi | `startup_founded`, `cofounder_start` |
| Traiettorie | founder: +4 |
| Nuovo status | `founder` |
| Feedback educativo | *« Le opportunità imprenditoriali non arrivano senza costo: anche dire sì troppo presto è un rischio. »* |

#### → Swipe destra (B) · `refuse_startup` — "Rifiuti"

| | |
|---|---|
| Effetti diretti | +1M · +3P · -1R · 1y |
| Flag accesi | `rejected_first_startup` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Rifiutare un rischio può proteggere capitale e lucidità, ma può chiudere una traiettoria. »* |

### `foundation_unemployed_drift_01` — Mesi senza direzione

> Passano mesi senza una direzione chiara. Ogni opzione sembra provvisoria, ma il tempo continua a consumarsi.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | unemployed |
| Requisiti | — |
| Peso pesca | base **8** · +5 se patrimony <= 15 · +4 se mentalHealth <= 3 |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **A** |
| Tag | unemployed, crisis, skills, survival |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `survival_work` — "Accetti un lavoro qualsiasi"

| | |
|---|---|
| Effetti diretti | +1M · +5P · -1R · 1y |
| Flag accesi | `survival_job` |
| Traiettorie | corporate: +1 |
| Nuovo status | `employee` |
| Feedback educativo | *« Un reddito anche imperfetto può stabilizzare una situazione fragile. »* |

#### → Swipe destra (B) · `skill_rebuild` — "Investi su una competenza"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +2S · 1y |
| Flag accesi | `skill_rebuild` |
| Feedback educativo | *« Quando non hai reddito, anche investire su te stesso diventa una scelta rischiosa. »* |

### `foundation_intensive_course_01` — Corso pratico intensivo

> Un corso pratico promette competenze spendibili in pochi mesi. Non dà prestigio, ma può aumentare il tuo valore reale.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee |
| Requisiti | patr. ≥8 |
| Peso pesca | base **6** |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | skills, education, practical, finance |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `enroll_course` — "Ti iscrivi"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +2S · 1y |
| Flag accesi | `practical_skill_course` |
| Feedback educativo | *« Le competenze aumentano il potenziale futuro, ma richiedono capitale e disciplina oggi. »* |

#### → Swipe destra (B) · `save_money` — "Risparmi"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 1y |
| Flag accesi | `postponed_training` |
| Feedback educativo | *« Conservare liquidità protegge il presente, ma può rinviare la crescita personale. »* |

### `foundation_family_needs_money_01` — Famiglia in difficoltà

> La tua famiglia ha bisogno di aiuto economico. Dire sì protegge i legami, ma rallenta il tuo percorso.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, founder, unemployed |
| Requisiti | — |
| Peso pesca | base **5** · +4 se patrimony <= 25 · +3 se flag `family_pressure` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | family, finance, reputation, mental_health |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `help_family` — "Aiuti la famiglia"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +1R · 1y |
| Flag accesi | `family_support_given` |
| Feedback educativo | *« Il capitale familiare è anche relazionale: alcune scelte economiche hanno effetti reputazionali e psicologici. »* |

#### → Swipe destra (B) · `keep_capital` — "Tieni il capitale per te"

| | |
|---|---|
| Effetti diretti | -1M · +3P · -1R · 6m |
| Flag accesi | `family_tension` |
| Feedback educativo | *« Proteggere il capitale personale può creare tensioni sociali e familiari. »* |

### `foundation_age25_crossroads_01` — Il bivio dei 25 anni

> Ti accorgi che le scelte fatte finora stanno diventando una traiettoria. Non sei più solo in preparazione: stai entrando nella tua vera vita economica.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed |
| Requisiti | età 23-30 |
| Peso pesca | base **10** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | career, identity, bridge, time |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `seek_stability` — "Cerchi stabilità"

| | |
|---|---|
| Effetti diretti | +1M · +8P · 2y |
| Flag accesi | `chose_stability_path` |
| Traiettorie | corporate: +3 |
| Nuovo status | `employee` |
| Feedback educativo | *« La stabilità è una strategia: protegge dal rischio, ma rallenta la scalabilità. »* |

#### → Swipe destra (B) · `seek_growth` — "Cerchi crescita rapida"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · 1y |
| Flag accesi | `chose_high_growth_path` |
| Traiettorie | founder: +3 · leverage: +1 |
| Status condizionale | sì (vedi rules) |
| Feedback educativo | *« Il percorso professionale non è una scelta unica: è il risultato cumulativo di decisioni ripetute. »* |

### `foundation_emergency_fund_01` — Primo fondo di emergenza

> Hai abbastanza capitale per creare una piccola riserva. Non ti farà diventare ricco, ma potrebbe salvarti in un momento difficile.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | employee, founder, unemployed |
| Requisiti | patr. ≥15 |
| Peso pesca | base **6** · +4 se flag `emergency_savings_mindset` · +3 se patrimony <= 30 · +3 se flag `early_saver` · +2 se flag `saved_paycheck` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | finance, liquidity, risk_management |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_reserve` — "Crei una riserva"

| | |
|---|---|
| Effetti diretti | +2M · -3P · 6m |
| Flag accesi | `emergency_fund` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La liquidità riduce la crescita immediata, ma aumenta la capacità di sopravvivere agli imprevisti. »* |

#### → Swipe destra (B) · `use_all_to_grow` — "Usi tutto per crescere"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 6m |
| Flag accesi | `no_emergency_fund` |
| Traiettorie | founder: +1 · leverage: +1 |
| Feedback educativo | *« Usare tutta la liquidità per crescere aumenta il potenziale, ma lascia meno protezione. »* |

### `foundation_first_serious_failure_01` — Primo fallimento serio

> Qualcosa non va come previsto. Un percorso si chiude, un'occasione salta, e per la prima volta devi capire se questo errore ti definisce.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | employee, founder, unemployed, student |
| Requisiti | — |
| Peso pesca | base **4** · +4 se flag `rejected_first_startup` · +4 se flag `delayed_stability` · +4 se flag `education_debt` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | failure, skills, mental_health, reputation |
| Storyline | `foundation` |

**Scelte:**

#### ← Swipe sinistra (A) · `learn_from_it` — "Lo trasformi in competenza"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +2S · 1y |
| Flag accesi | `learned_from_failure` |
| Feedback educativo | *« Un fallimento può diventare capitale umano solo se viene elaborato, non nascosto. »* |

#### → Swipe destra (B) · `hide_failure` — "Lo nascondi"

| | |
|---|---|
| Effetti diretti | -2M · -2P · 6m |
| Flag accesi | `hidden_failure` |
| Feedback educativo | *« Nascondere il fallimento può proteggere l'immagine nel breve periodo, ma aumenta pressione e fragilità. »* |

### `founder_problem_insight_01` — Un problema reale

> Noti un problema che molte persone tollerano ogni giorno. Potrebbe essere l'inizio di un prodotto, oppure solo un'ossessione personale.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed, founder |
| Requisiti | skill ≥1 |
| Peso pesca | base **7** · +4 se flag `early_founder_intent` · +3 se flag `practical_training` · +3 se flag `chose_high_growth_path` · +3 se flag `business_curious_kid` · +2 se flag `confronted_father` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | startup, idea, market, validation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `validate_problem` — "Parli con potenziali utenti"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +1S · 1y |
| Flag accesi | `problem_validated` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« Prima di costruire, capire il problema riduce il rischio di creare qualcosa che nessuno vuole. »* |

#### → Swipe destra (B) · `chase_intuition` — "Segui l'intuizione e inizi subito"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · 6m |
| Flag accesi | `trend_chasing` |
| Traiettorie | founder: +2 · reputation: +1 |
| Feedback educativo | *« L'intuizione può muovere velocemente, ma senza validazione aumenta il rischio di costruire nel vuoto. »* |

### `founder_leave_job_01` — Lasciare la sicurezza

> Il lavoro paga le bollette, ma l'idea continua a tornare. Per provarci davvero dovresti lasciare una parte della tua sicurezza.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | età ≤55 · skill ≥2 |
| Peso pesca | base **6** · +4 se flag `early_founder_intent` · +4 se flag `problem_validated` · +3 se flag `chose_high_growth_path` · +2 se mentalHealth >= 4 · +2 se flag `confronted_father` · +2 se flag `recovered_from_school_failure` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | startup, career, risk |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `quit_to_found` — "Lasci il lavoro e fondi"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · +1S · 1y |
| Flag accesi | `startup_founded`, `full_time_founder` |
| Traiettorie | founder: +4 · corporate: -1 |
| Nuovo status | `founder` |
| Feedback educativo | *« Il rischio imprenditoriale non è solo fallire: è rinunciare a un reddito prevedibile. »* |

#### → Swipe destra (B) · `keep_job` — "Tieni il lavoro e lavori la sera"

| | |
|---|---|
| Effetti diretti | -2M · +2P · +1S · 1y |
| Flag accesi | `side_project` |
| Traiettorie | founder: +2 · corporate: +1 |
| Feedback educativo | *« Il side project riduce il rischio economico, ma aumenta il rischio di burnout. »* |

### `founder_mvp_01` — MVP grezzo

> Puoi costruire una versione minima del prodotto. Sarà imperfetta, ma abbastanza concreta da mettere l'idea davanti al mercato.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `problem_validated`, `side_project`, `startup_founded` |
| Peso pesca | base **8** · +4 se flag `problem_validated` · +2 se skills >= 3 |
| Limiti | cooldown **3** · max occorrenze **1** · priorità **A** |
| Tag | startup, mvp, product |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_scrappy` — "Costruisci un prototipo essenziale"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +2S · 1y |
| Flag accesi | `has_mvp`, `scrappy_mvp` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« Un MVP serve a imparare rapidamente, non a sembrare perfetto. »* |

#### → Swipe destra (B) · `build_polished` — "Paghi per una versione più curata"

| | |
|---|---|
| Effetti diretti | -1M · -10P · +1R · +1S · 2y |
| Flag accesi | `has_mvp`, `outsourced_mvp` |
| Traiettorie | founder: +1 · reputation: +1 |
| Feedback educativo | *« Un prodotto più bello può aiutare la percezione, ma può consumare cassa prima di validare il mercato. »* |

### `founder_cofounder_equity_01` — Il co-founder tecnico

> Una persona capace vuole entrare nel progetto, ma chiede una quota significativa. Potrebbe accelerare tutto o creare il primo conflitto di controllo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | founder |
| Requisiti | almeno uno: `has_mvp`, `problem_validated`, `side_project` |
| Peso pesca | base **6** · +4 se flag `cofounder_start` · +3 se flag `solo_founder` · +3 se skills <= 3 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | startup, cofounder, equity, governance |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `share_equity` — "Condividi equity"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 6m |
| Flag accesi | `cofounder_joined`, `shared_equity` |
| Flag spenti | `solo_founder` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« L'equity non è solo denaro futuro: è controllo, incentivo e governance. »* |

#### → Swipe destra (B) · `resti da solo` — "Resti da solo"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 1y |
| Flag accesi | `solo_founder` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Tenere tutto il controllo può sembrare sicuro, ma concentra anche tutto il carico su di te. »* |

### `founder_customer_validation_01` — Parlare con gli utenti

> Il prodotto esiste, ma il mercato non ha ancora parlato. Puoi ascoltare utenti reali o inseguire numeri più facili da mostrare.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `has_mvp`, `problem_validated` |
| Peso pesca | base **8** · +4 se flag `has_mvp` · +3 se NON flag `customer_validation` |
| Limiti | cooldown **3** · max occorrenze **2** · priorità **A** |
| Tag | startup, customer_validation, market |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `interview_users` — "Intervisti utenti reali"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +2S · 1y |
| Flag accesi | `customer_validation` |
| Traiettorie | founder: +2 · ethical: +1 |
| Feedback educativo | *« La validazione riduce il rischio di sprecare capitale su bisogni immaginari. »* |

#### → Swipe destra (B) · `buy_attention` — "Compri attenzione online"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · 6m |
| Flag accesi | `vanity_metrics` |
| Traiettorie | founder: +1 · reputation: +1 |
| Feedback educativo | *« Le metriche di attenzione possono sembrare traction, ma non sempre indicano valore reale. »* |

### `founder_first_users_01` — I primi utenti

> Arrivano i primi utenti. Alcuni sono curiosi, pochi sembrano davvero disposti a pagare.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `customer_validation`, `has_mvp` |
| Peso pesca | base **7** · +5 se flag `customer_validation` · +2 se flag `vanity_metrics` · +2 se reputation >= 6 |
| Limiti | cooldown **3** · max occorrenze **2** · priorità **A** |
| Tag | startup, traction, users |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `learn_from_users` — "Iteri sul prodotto"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · +1S · 1y |
| Flag accesi | `early_users`, `product_learning` |
| Traiettorie | founder: +2 |
| Success check | base 27% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `customer_validation`+15, `has_mvp`+5 · clamp 5-95% |
| ↳ Se riesce | +5P · +1R · 0m · flag: `traction_signal` |
| ↳ Se fallisce | -1M · -3P · 0m · flag: `weak_traction` |
| Feedback educativo | *« I primi utenti servono soprattutto a imparare, non solo a crescere. »* |

#### → Swipe destra (B) · `scale_marketing` — "Spingi marketing"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +2R · 1y |
| Flag accesi | `paid_growth` |
| Traiettorie | founder: +2 · reputation: +1 |
| Success check | base 18% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `vanity_metrics`+5, `customer_validation`+8 · clamp 5-95% |
| ↳ Se riesce | +8P · +1R · 0m · flag: `growth_signal` |
| ↳ Se fallisce | -8P · -1R · 0m · flag: `burned_marketing_budget` |
| Feedback educativo | *« Crescere prima di capire il valore del prodotto può trasformare marketing in spreco di cassa. »* |

### `founder_pricing_01` — Il primo prezzo

> Gli utenti apprezzano il prodotto, ma apprezzare non significa pagare. Devi decidere se monetizzare ora o inseguire crescita gratuita.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `customer_validation`, `early_users`, `traction_signal` |
| Peso pesca | base **6** · +4 se flag `customer_validation` · +3 se flag `early_users` |
| Limiti | cooldown **4** · max occorrenze **1** · priorità **B** |
| Tag | startup, pricing, revenue |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `charge_early` — "Fai pagare presto"

| | |
|---|---|
| Effetti diretti | -1M · +6P · -1R · +1S · 1y |
| Flag accesi | `revenue_tested`, `pricing_discipline` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Il prezzo è una forma di validazione: rivela quanto il problema vale davvero per il cliente. »* |

#### → Swipe destra (B) · `keep_free_growth` — "Tieni tutto gratuito"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +2R · 1y |
| Flag accesi | `free_growth`, `monetization_delayed` |
| Traiettorie | founder: +2 · reputation: +1 |
| Feedback educativo | *« La crescita gratuita può aumentare visibilità, ma rimanda la prova economica del modello. »* |

### `founder_first_revenue_01` — Entrate vere

> Per la prima volta il prodotto può generare entrate ricorrenti. Non sono ancora grandi numeri, ma cambiano il modo in cui puoi finanziare la crescita.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `pricing_discipline`, `revenue_tested`, `traction_signal` |
| Peso pesca | base **6** · +5 se flag `revenue_tested` · +3 se flag `pricing_discipline` · +2 se skills >= 4 |
| Limiti | cooldown **3** · max occorrenze **2** · priorità **B** |
| Tag | startup, revenue, cash_flow |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `improve_unit_economics` — "Ottimizzi margini e retention"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +2S · 1y |
| Flag accesi | `unit_economics_understood`, `cashflow_positive_seed` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Entrate sane danno più libertà rispetto alla dipendenza totale dagli investitori. »* |

#### → Swipe destra (B) · `ignore_revenue_for_growth` — "Sacrifichi ricavi per utenti"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +2R · 1y |
| Flag accesi | `growth_over_revenue` |
| Traiettorie | founder: +2 · reputation: +1 |
| Feedback educativo | *« La crescita può essere strategica, ma senza modello economico aumenta la dipendenza da capitale esterno. »* |

### `founder_runway_01` — Sei mesi di cassa

> La società ha meno di sei mesi di cassa. Il team parla di crescita, ma tu guardi il conto ogni mattina.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `growth_over_revenue`, `paid_growth`, `startup_founded`, `vc_backed` |
| Peso pesca | base **8** · +6 se flag `no_emergency_fund` · +5 se flag `investor_pressure` · +4 se flag `paid_growth` · +5 se patrimony <= 25 · +3 se mentalHealth <= 3 |
| Limiti | cooldown **2** · max occorrenze **3** · priorità **A** |
| Tag | startup, runway, burn_rate, cash_flow |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `cut_costs` — "Tagli i costi"

| | |
|---|---|
| Effetti diretti | -1M · +5P · -1R · +1S · 1y |
| Flag accesi | `lean_mode` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Ridurre il burn rate allunga la runway, ma può rallentare crescita e reputazione. »* |

#### → Swipe destra (B) · `seek_bridge_round` — "Cerchi un round ponte"

| | |
|---|---|
| Effetti diretti | -2M · -2P · +1R · 1y |
| Flag accesi | `bridge_round_attempt`, `investor_pressure` |
| Traiettorie | founder: +2 · reputation: +1 · leverage: +1 |
| Success check | base 16% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `traction_signal`+12, `unit_economics_understood`+8, `vanity_metrics`-6 · clamp 5-95% |
| ↳ Se riesce | +15P · +1R · 0m · flag: `bridge_round_secured` |
| ↳ Se fallisce | -1M · -8P · -1R · 0m · flag: `fundraising_failed` |
| Feedback educativo | *« Il capitale ponte compra tempo, ma non risolve un modello economico fragile. »* |

### `founder_family_bridge_01` — Capitale dalla famiglia

> La famiglia può aiutarti a tenere viva la startup. Ma mischiare affetti e capitale può cambiare il peso del fallimento.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | founder |
| Requisiti | patr. ≤35 · almeno uno: `fundraising_failed`, `cashflow_pressure`, `startup_founded` |
| Peso pesca | base **5** · +3 se flag `family_support_given` · +4 se flag `family_tension` · +4 se patrimony <= 20 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | startup, family, capital, risk |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_family_money` — "Accetti l'aiuto"

| | |
|---|---|
| Effetti diretti | -1M · +10P · 6m |
| Flag accesi | `family_money_in_startup`, `family_pressure` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Il capitale familiare può essere paziente, ma trasforma il rischio imprenditoriale in rischio relazionale. »* |

#### → Swipe destra (B) · `refuse_family_money` — "Rifiuti e riduci il progetto"

| | |
|---|---|
| Effetti diretti | +1M · -3P · -1R · +1S · 1y |
| Flag accesi | `bootstrapped_discipline` |
| Traiettorie | ethical: +1 · founder: +1 |
| Feedback educativo | *« Rinunciare a capitale può ridurre velocità, ma protegge autonomia e relazioni. »* |

### `founder_hire_first_employee_01` — La prima assunzione

> Il lavoro supera le tue mani. Assumere può far crescere l'azienda, ma ogni stipendio accorcia la runway.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder |
| Requisiti | patr. ≥20 · almeno uno: `bridge_round_secured`, `revenue_tested`, `traction_signal`, `vc_backed` |
| Peso pesca | base **6** · +4 se flag `traction_signal` · +4 se flag `vc_backed` · +2 se flag `solo_founder` |
| Limiti | cooldown **4** · max occorrenze **1** · priorità **B** |
| Tag | startup, hiring, team, burn_rate |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_senior` — "Assumi una persona forte"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +1R · +1S · 1y |
| Flag accesi | `first_hire`, `team_built` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« Le assunzioni aumentano capacità, ma trasformano capitale in burn rate ricorrente. »* |

#### → Swipe destra (B) · `stay_lean` — "Resti leggero"

| | |
|---|---|
| Effetti diretti | -1M · +3P · -1R · +1S · 1y |
| Flag accesi | `lean_mode` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Restare lean conserva cassa, ma può rallentare reputazione e velocità di esecuzione. »* |

### `founder_pitch_angel_01` — Pitch all'angel investor

> Un angel investor accetta di ascoltarti. Il pitch potrebbe darti capitale e credibilità, oppure bruciare un contatto importante.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | founder |
| Requisiti | rep. ≥4 · almeno uno: `customer_validation`, `has_mvp`, `traction_signal` |
| Peso pesca | base **7** · +3 se flag `social_capital` · +5 se flag `traction_signal` · +4 se flag `customer_validation` · +3 se reputation >= 7 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | startup, fundraising, angel, equity |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `pitch_clear` — "Presenti numeri sobri"

| | |
|---|---|
| Effetti diretti | -1M · -1P · +1S · 6m |
| Flag accesi | `angel_pitch_done` |
| Traiettorie | founder: +2 |
| Success check | base 25% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `traction_signal`+15, `customer_validation`+8, `vanity_metrics`-5 · clamp 5-95% |
| ↳ Se riesce | +12P · +1R · 0m · flag: `angel_investor` |
| ↳ Se fallisce | -1M · -1R · 0m · flag: `angel_rejected` |
| Feedback educativo | *« Raccontare il rischio in modo credibile può valere più dell'ottimismo artificiale. »* |

#### → Swipe destra (B) · `pitch_hype` — "Vendi una visione enorme"

| | |
|---|---|
| Effetti diretti | -1M · -1P · +1R · 6m |
| Flag accesi | `overpromised_metrics` |
| Traiettorie | founder: +2 · reputation: +1 |
| Success check | base 26% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `vanity_metrics`+8, `social_capital`+6 · clamp 5-95% |
| ↳ Se riesce | +15P · +2R · 0m · flag: `angel_investor`, `investor_pressure` |
| ↳ Se fallisce | -1M · -2R · 0m · flag: `credibility_hit` |
| Feedback educativo | *« L'hype può aprire capitale, ma crea aspettative che poi dovrai sostenere. »* |

### `founder_term_sheet_01` — Term sheet

> Un fondo propone capitale in cambio di una quota importante. Il numero è alto, ma da oggi non decideresti più da solo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder |
| Requisiti | rep. ≥5 · almeno uno: `angel_investor`, `growth_signal`, `traction_signal` |
| Peso pesca | base **7** · +4 se flag `traction_signal` · +4 se flag `growth_signal` · +3 se reputation >= 7 · +2 se flag `unit_economics_understood` |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | startup, vc, equity, dilution |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_vc` — "Accetti il fondo"

| | |
|---|---|
| Effetti diretti | -2M · +20P · +2R · +1S · 1y |
| Flag accesi | `vc_backed`, `diluted_equity`, `investor_pressure` |
| Traiettorie | founder: +3 · reputation: +1 |
| Feedback educativo | *« Il venture capital accelera la crescita, ma compra anche una parte del controllo futuro. »* |

#### → Swipe destra (B) · `bootstrap` — "Rimani indipendente"

| | |
|---|---|
| Effetti diretti | +1M · -4P · -1R · +1S · 1y |
| Flag accesi | `bootstrapped_company` |
| Traiettorie | ethical: +1 · founder: +1 |
| Feedback educativo | *« Rinunciare al capitale riduce velocità, ma conserva opzioni e controllo. »* |

### `founder_valuation_hype_01` — Valutazione irreale

> La stampa e gli investitori vogliono una storia più grande dei numeri. Puoi alimentarla o riportare tutti alla realtà.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `growth_signal`, `overpromised_metrics`, `vc_backed` |
| Peso pesca | base **5** · +5 se flag `overpromised_metrics` · +3 se flag `vc_backed` · +3 se reputation >= 7 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **B** |
| Tag | startup, valuation, hype, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `feed_hype` — "Alimenti la narrativa"

| | |
|---|---|
| Effetti diretti | -2M · +8P · +2R · 6m |
| Flag accesi | `hype_cycle`, `overpromised_metrics` |
| Traiettorie | founder: +2 · reputation: +2 |
| Feedback educativo | *« Una valutazione può crescere più velocemente dei fondamentali, ma aumenta il rischio di delusione pubblica. »* |

#### → Swipe destra (B) · `reset_expectations` — "Ridimensioni le aspettative"

| | |
|---|---|
| Effetti diretti | +1M · -2P · -1R · +1S · 6m |
| Flag accesi | `credible_reporting` |
| Flag spenti | `overpromised_metrics` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La credibilità spesso cresce più lentamente dell'hype, ma resiste meglio alle crisi. »* |

### `founder_board_pressure_01` — Board meeting

> Il board vuole crescita più aggressiva. Il prodotto non è pronto, ma la narrativa del prossimo round non aspetta.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | tutti: `vc_backed` · almeno uno: `growth_over_revenue`, `hype_cycle`, `investor_pressure` |
| Peso pesca | base **8** · +6 se flag `investor_pressure` · +4 se flag `growth_over_revenue` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **A** |
| Tag | startup, board, vc, governance |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `follow_board` — "Segui il board"

| | |
|---|---|
| Effetti diretti | -2M · +6P · +2R · 1y |
| Flag accesi | `growth_pressure`, `board_aligned` |
| Traiettorie | founder: +2 · reputation: +1 |
| Feedback educativo | *« Gli investitori possono accelerare l'azienda, ma anche spingerla oltre la sua capacità reale. »* |

#### → Swipe destra (B) · `protect_product` — "Proteggi prodotto e team"

| | |
|---|---|
| Effetti diretti | +1M · -3P · -1R · +1S · 1y |
| Flag accesi | `product_integrity` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Resistere alla pressione può costare capitale e status, ma preserva qualità e sostenibilità. »* |

### `founder_dilution_round_01` — Nuovo round, meno controllo

> Per scalare serve altro capitale. Il round può aumentare il valore dell'azienda, ma la tua quota personale scenderebbe ancora.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | tutti: `vc_backed` |
| Peso pesca | base **6** · +4 se flag `growth_pressure` · +3 se flag `hype_cycle` · +3 se patrimony <= 45 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | startup, dilution, equity, vc |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_dilution` — "Accetti la diluizione"

| | |
|---|---|
| Effetti diretti | -2M · +18P · +2R · +1S · 1y |
| Flag accesi | `heavily_diluted`, `scaling_capital` |
| Traiettorie | founder: +3 · reputation: +1 |
| Feedback educativo | *« Un'azienda più grande non significa automaticamente più ricchezza personale se la tua quota si riduce troppo. »* |

#### → Swipe destra (B) · `defend_control` — "Difendi il controllo"

| | |
|---|---|
| Effetti diretti | -1M · -5P · -1R · +1S · 1y |
| Flag accesi | `control_preserved`, `cash_constraint` |
| Traiettorie | ethical: +1 · founder: +1 |
| Feedback educativo | *« Il controllo ha valore, ma può aumentare il rischio di restare senza cassa. »* |

### `founder_growth_hack_01` — La metrica proibita

> Il team propone una feature che aumenta retention, ma sfrutta comportamenti compulsivi. I numeri migliorerebbero subito.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | rep. ≥5 · almeno uno: `free_growth`, `growth_pressure`, `paid_growth`, `vc_backed` |
| Peso pesca | base **6** · +5 se flag `growth_pressure` · +3 se flag `vc_backed` · +2 se mentalHealth <= 4 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | startup, growth, ethics, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `launch_dark_pattern` — "La lanci"

| | |
|---|---|
| Effetti diretti | -2M · +12P · +1R · 6m |
| Flag accesi | `unethical_growth`, `dark_pattern` |
| Traiettorie | founder: +2 · reputation: +1 · ethical: -2 |
| Feedback educativo | *« La crescita ottenuta danneggiando fiducia o utenti può trasformarsi in rischio reputazionale. »* |

#### → Swipe destra (B) · `reject_dark_pattern` — "La rifiuti"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · +1S · 6m |
| Flag accesi | `trusted_product`, `ethical_growth` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« La fiducia può essere più lenta da monetizzare, ma diventa un asset difensivo. »* |

### `founder_public_thread_01` — Il thread virale

> Un racconto pubblico sulla tua esperienza attira attenzione. Può diventare capitale reputazionale o esposizione pericolosa.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, unemployed |
| Requisiti | (blocco `any` ricorsivo) |
| Peso pesca | base **5** · +3 se flag `failed_startup` · +4 se flag `hype_cycle` · +3 se reputation >= 7 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **B** |
| Tag | startup, personal_brand, reputation, media |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `tell_story` — "Racconti tutto"

| | |
|---|---|
| Effetti diretti | -1M · +2R · +1S · 6m |
| Flag accesi | `public_founder`, `media_attention` |
| Traiettorie | reputation: +3 · founder: +1 |
| Feedback educativo | *« La reputazione può diventare un asset, ma rende pubblici anche errori e incoerenze. »* |

#### → Swipe destra (B) · `stay_private` — "Resti privato"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `private_operator` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Non ogni opportunità di visibilità è un'opportunità di valore. »* |

### `founder_burnout_01` — Non dormi da mesi

> La crescita continua, ma il tuo corpo non la segue. Il team ti guarda come se fossi ancora l'unico motore dell'azienda.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | mente ≤6 |
| Peso pesca | base **8** · +8 se mentalHealth <= 3 · +5 se flag `investor_pressure` · +4 se flag `growth_pressure` · +3 se flag `solo_founder` |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **A** |
| Tag | startup, burnout, mental_health, delegation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `keep_pushing` — "Continui a spingere"

| | |
|---|---|
| Effetti diretti | -2M · +8P · +1R · 1y |
| Flag accesi | `burnout_risk` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« La crescita non sostenibile consuma capitale umano, anche quando i numeri migliorano. »* |

#### → Swipe destra (B) · `delegate_control` — "Deleghi parte del controllo"

| | |
|---|---|
| Effetti diretti | +2M · -5P · +1S · 1y |
| Flag accesi | `delegated_management` |
| Flag spenti | `solo_founder` |
| Traiettorie | ethical: +1 · founder: +1 |
| Feedback educativo | *« Delegare costa controllo, ma aumenta sostenibilità e riduce il rischio di collasso. »* |

### `founder_cofounder_conflict_01` — Il co-founder non è più allineato

> Il co-founder non vuole più la stessa azienda che vuoi tu. La quota che gli hai dato ora è anche potere decisionale.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `cofounder_joined`, `cofounder_start`, `shared_equity` |
| Peso pesca | base **6** · +3 se flag `investor_pressure` · +3 se flag `growth_pressure` · +2 se mentalHealth <= 4 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **B** |
| Tag | startup, cofounder, governance, equity |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `negotiate_governance` — "Rinegozi ruoli e governance"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1S · 1y |
| Flag accesi | `governance_defined` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Gli accordi tra soci non servono solo quando c'è fiducia: servono quando la fiducia si rompe. »* |

#### → Swipe destra (B) · `force_buyout` — "Provi a liquidarlo"

| | |
|---|---|
| Effetti diretti | -1M · -10P · -1R · 1y |
| Flag accesi | `cofounder_bought_out`, `legal_tension` |
| Flag spenti | `cofounder_joined` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Comprare controllo può risolvere un conflitto, ma consuma capitale e può lasciare rischio legale/reputazionale. »* |

### `founder_team_crisis_01` — Il team si incrina

> Il team è stanco. Le persone migliori iniziano a parlare di offerte altrove, proprio mentre l'azienda ha bisogno di loro.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `first_hire`, `growth_pressure`, `team_built` |
| Peso pesca | base **6** · +4 se flag `growth_pressure` · +4 se flag `burnout_risk` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | startup, team, hiring, burnout |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `give_equity` — "Offri equity e trasparenza"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · +1S · 6m |
| Flag accesi | `team_retained`, `employee_equity` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« L'equity può allineare incentivi, ma diluisce valore e richiede fiducia nella crescita futura. »* |

#### → Swipe destra (B) · `replace_people` — "Sostituisci chi protesta"

| | |
|---|---|
| Effetti diretti | -1M · -6P · -1R · 1y |
| Flag accesi | `team_churn`, `hard_management` |
| Traiettorie | founder: +1 · ethical: -1 |
| Feedback educativo | *« Il turnover non è solo costo umano: distrugge conoscenza interna e rallenta l'esecuzione. »* |

### `founder_product_market_fit_01` — Qualcosa cambia

> Per la prima volta gli utenti non vanno convinti: chiedono il prodotto, lo condividono, tornano. Potrebbe essere product-market fit.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `customer_validation`, `traction_signal`, `unit_economics_understood` |
| Peso pesca | base **7** · +4 se flag `customer_validation` · +5 se flag `unit_economics_understood` · +2 se flag `growth_over_revenue` · +3 se skills >= 5 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | startup, product_market_fit, traction |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `scale_after_fit` — "Scali dopo aver capito il mercato"

| | |
|---|---|
| Effetti diretti | -1M · +10P · +2R · +1S · 1y |
| Flag accesi | `product_market_fit`, `startup_success` |
| Traiettorie | founder: +3 |
| Nuovo status | `ceo` |
| Success check | base 32% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `unit_economics_understood`+12, `customer_validation`+10 · clamp 5-95% |
| ↳ Se riesce | +12P · +1R · 0m · flag: `scalable_model` |
| ↳ Se fallisce | -1M · -5P · 0m · flag: `premature_scaling_pain` |
| Feedback educativo | *« Scalare dopo la validazione riduce il rischio di trasformare crescita in spreco. »* |

#### → Swipe destra (B) · `stay_small` — "Resti piccolo e profittevole"

| | |
|---|---|
| Effetti diretti | +1M · +5P · +1S · 1y |
| Flag accesi | `profitable_small_business` |
| Traiettorie | ethical: +2 · founder: +1 |
| Feedback educativo | *« Non ogni azienda deve diventare enorme: profitto e controllo possono essere una strategia. »* |

### `founder_pivot_01` — Pivot doloroso

> Il mercato non risponde. Continuare significherebbe difendere il tuo ego più che il prodotto.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder |
| Requisiti | almeno uno: `burned_marketing_budget`, `fundraising_failed`, `trend_chasing`, `weak_traction` |
| Peso pesca | base **7** · +5 se flag `weak_traction` · +4 se flag `trend_chasing` · +3 se patrimony <= 25 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | startup, pivot, failure, market |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `pivot` — "Cambi direzione"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +2S · 1y |
| Flag accesi | `pivoted`, `learned_from_market` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Cambiare idea dopo nuovi dati non è incoerenza: è gestione del rischio. »* |

#### → Swipe destra (B) · `persist` — "Insisti ancora"

| | |
|---|---|
| Effetti diretti | -2M · -8P · +1R · 1y |
| Flag accesi | `sunk_cost_trap` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« Il costo già sostenuto non rende automaticamente sensato continuare a spendere. »* |

### `founder_scaling_01` — La macchina cresce

> L'azienda non è più un progetto: è una macchina. Ogni decisione ora riguarda persone, processi, capitale e reputazione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `product_market_fit`, `scalable_model`, `scaling_capital`, `startup_success` |
| Peso pesca | base **7** · +5 se flag `product_market_fit` · +4 se flag `scaling_capital` · +3 se flag `vc_backed` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | startup, scaling, ceo, burn_rate |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `scale_aggressively` — "Scali aggressivamente"

| | |
|---|---|
| Effetti diretti | -3M · +18P · +2R · +1S · 2y |
| Flag accesi | `hypergrowth`, `scaling_pressure` |
| Traiettorie | founder: +3 · reputation: +1 |
| Nuovo status | `ceo` |
| Feedback educativo | *« La crescita aumenta valore, ma rende ogni errore più costoso e visibile. »* |

#### → Swipe destra (B) · `scale_controlled` — "Cresci in modo controllato"

| | |
|---|---|
| Effetti diretti | -1M · +8P · +1R · +2S · 2y |
| Flag accesi | `controlled_growth` |
| Traiettorie | ethical: +1 · founder: +2 |
| Nuovo status | `ceo` |
| Feedback educativo | *« Una crescita più lenta può aumentare qualità gestionale e ridurre rischio sistemico. »* |

### `founder_legal_compliance_01` — La clausola ignorata

> Un consulente segnala un problema legale nei dati, nei contratti o nelle promesse commerciali. Sistemarlo costa, ignorarlo è più comodo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `hype_cycle`, `hypergrowth`, `team_churn`, `unethical_growth`, `vc_backed` |
| Peso pesca | base **5** · +5 se flag `unethical_growth` · +4 se flag `hypergrowth` · +3 se flag `team_churn` |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **B** |
| Tag | startup, legal, compliance, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `fix_compliance` — "Sistema tutto ora"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · +1S · 1y |
| Flag accesi | `compliance_fixed` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La compliance sembra un costo finché non evita un costo molto più grande. »* |

#### → Swipe destra (B) · `ignore_issue` — "Rimandi"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 6m |
| Flag accesi | `legal_risk_open` |
| Traiettorie | founder: +1 · ethical: -1 |
| Feedback educativo | *« Rimandare rischi legali può migliorare il breve periodo e distruggere il lungo periodo. »* |

### `founder_scandal_ex_employee_01` — L'ex dipendente parla

> Un ex dipendente racconta pubblicamente come hai costruito la crescita. La storia è parziale, ma abbastanza vera da fare male.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `hard_management`, `legal_risk_open`, `overpromised_metrics`, `team_churn`, `unethical_growth` |
| Peso pesca | base **7** · +6 se flag `unethical_growth` · +5 se flag `legal_risk_open` · +4 se flag `team_churn` · +3 se reputation >= 7 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **A** |
| Tag | startup, scandal, reputation, team |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `public_apology` — "Scuse pubbliche e correzioni"

| | |
|---|---|
| Effetti diretti | +1M · -6P · -1R · +1S · 1y |
| Flag accesi | `public_apology`, `reputation_repair_started` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Riparare reputazione costa capitale e status, ma può salvare fiducia futura. »* |

#### → Swipe destra (B) · `legal_attack` — "Attacchi legalmente"

| | |
|---|---|
| Effetti diretti | -1M · -10P · 1y |
| Flag accesi | `aggressive_legal_strategy`, `media_war` |
| Traiettorie | founder: +1 · reputation: -1 |
| Success check | base 19% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `credible_reporting`+8, `legal_risk_open`-10 · clamp 5-95% |
| ↳ Se riesce | +1R · 0m · flag: `scandal_contained` |
| ↳ Se fallisce | -1M · -3R · 0m · flag: `public_scandal` |
| Feedback educativo | *« Usare forza legale contro una crisi reputazionale può contenere danni o amplificarli. »* |

### `founder_acquisition_offer_01` — Offerta di acquisizione

> Una grande azienda vuole comprare tutto. Vendere trasformerebbe anni di rischio in patrimonio liquido, ma chiuderebbe una parte della tua identità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | (blocco `any` ricorsivo) |
| Peso pesca | base **6** · +5 se flag `product_market_fit` · +3 se flag `vc_backed` · +2 se flag `heavily_diluted` · +2 se mentalHealth <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | startup, exit, liquidity, wealth |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_company` — "Vendi"

| | |
|---|---|
| Effetti diretti | +2M · +35P · +2R · +1S · 1y |
| Flag accesi | `exit_done`, `liquidity_event`, `startup_success` |
| Traiettorie | founder: +2 · reputation: +1 |
| Nuovo status | `investor` |
| Feedback educativo | *« L'exit rende liquido valore che prima era solo potenziale. Da qui inizia un altro gioco: gestire il patrimonio. »* |

#### → Swipe destra (B) · `keep_scaling` — "Continui a scalare"

| | |
|---|---|
| Effetti diretti | -2M · +5P · +2R · +1S · 2y |
| Flag accesi | `refused_exit`, `scaling_pressure` |
| Traiettorie | founder: +3 |
| Nuovo status | `ceo` |
| Success check | base 17% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `product_market_fit`+12, `controlled_growth`+8, `hype_cycle`-5 · clamp 5-95% |
| ↳ Se riesce | +25P · +2R · 0m · flag: `category_leader` |
| ↳ Se fallisce | -2M · -20P · -2R · 0m · flag: `missed_exit_regret` |
| Feedback educativo | *« Rifiutare un'exit conserva upside, ma aumenta esposizione a mercato, concorrenza e tempo. »* |

### `founder_failed_startup_01` — Chiudere la startup

> I conti non reggono più. Puoi chiudere prima che diventi una rovina o continuare a raccontarti che manca solo un altro mese.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | (blocco `any` ricorsivo) |
| Peso pesca | base **7** · +5 se flag `fundraising_failed` · +4 se flag `sunk_cost_trap` · +5 se patrimony <= 12 · +3 se mentalHealth <= 3 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **A** |
| Tag | startup, failure, learning, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `shut_down_clean` — "Chiudi con ordine"

| | |
|---|---|
| Effetti diretti | -1M · -5P · -1R · +2S · 1y |
| Flag accesi | `failed_startup`, `learned_from_failure` |
| Traiettorie | founder: +1 |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Chiudere bene limita danni e trasforma il fallimento in competenza riutilizzabile. »* |

#### → Swipe destra (B) · `hide_failure` — "Nascondi il fallimento"

| | |
|---|---|
| Effetti diretti | -2M · -8P · 1y |
| Flag accesi | `failed_startup`, `hidden_failure` |
| Traiettorie | reputation: -1 |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Nascondere un fallimento protegge l'immagine nel breve periodo, ma consuma lucidità e fiducia futura. »* |

### `founder_ipo_dream_01` — La borsa ti guarda

> Banche e media parlano di quotazione. Diventare pubblici può moltiplicare il patrimonio, ma ogni metrica sarà giudicata dal mercato.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | ceo |
| Requisiti | patr. ≥70 · rep. ≥7 · almeno uno: `category_leader`, `product_market_fit`, `scalable_model` |
| Peso pesca | base **4** · +4 se flag `credible_reporting` · +3 se flag `hype_cycle` · -4 se flag `legal_risk_open` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | startup, ipo, public_markets, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_public` — "Prepari l'IPO"

| | |
|---|---|
| Effetti diretti | -2M · +20P · +2R · +1S · 2y |
| Flag accesi | `ipo_path`, `public_company_pressure` |
| Traiettorie | founder: +3 · reputation: +2 |
| Success check | base 15% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `credible_reporting`+10, `compliance_fixed`+8, `hype_cycle`-4, `legal_risk_open`-10 · clamp 5-95% |
| ↳ Se riesce | +25P · +2R · 0m · flag: `public_company_success` |
| ↳ Se fallisce | -2M · -20P · -3R · 0m · flag: `ipo_failed` |
| Feedback educativo | *« I mercati pubblici amplificano valore e controllo: ciò che era privato diventa giudicato continuamente. »* |

#### → Swipe destra (B) · `stay_private` — "Resti privato"

| | |
|---|---|
| Effetti diretti | +1M · +5P · -1R · +1S · 1y |
| Flag accesi | `stayed_private` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Restare privati può ridurre pressione, ma limita liquidità e visibilità. »* |

### `founder_post_exit_wealth_01` — Dopo l'exit

> Per anni hai imparato a creare valore in una società. Ora hai liquidità personale. Gestirla richiede una competenza diversa.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | investor |
| Requisiti | almeno uno: `exit_done`, `liquidity_event`, `public_company_success` |
| Peso pesca | base **8** · +5 se flag `liquidity_event` · +3 se patrimony >= 60 |
| Limiti | cooldown **3** · max occorrenze **1** · priorità **A** |
| Tag | exit, wealth_management, investor, liquidity |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `diversify_after_exit` — "Diversifichi il patrimonio"

| | |
|---|---|
| Effetti diretti | +1M · +4P · +1S · 1y |
| Flag accesi | `diversified`, `wealth_planning` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La ricchezza concentrata crea grandi salti. La diversificazione serve a non perderli in un solo evento. »* |

#### → Swipe destra (B) · `next_company` — "Rimetti tutto nella prossima azienda"

| | |
|---|---|
| Effetti diretti | -1M · -12P · +2R · +1S · 1y |
| Flag accesi | `second_startup_intent`, `concentrated_wealth` |
| Traiettorie | founder: +4 · leverage: +1 |
| Nuovo status | `founder` |
| Feedback educativo | *« Reinvestire tutto può creare una nuova crescita, ma concentra di nuovo il rischio sullo stesso tipo di scommessa. »* |

### `founder_second_startup_01` — La seconda volta

> Hai già visto cosa succede quando un'idea incontra il mercato. La seconda volta puoi essere più lucido, o solo più arrogante.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, investor, unemployed |
| Requisiti | almeno uno: `exit_done`, `failed_startup`, `learned_from_failure`, `second_startup_intent` |
| Peso pesca | base **5** · +5 se flag `learned_from_failure` · +4 se flag `exit_done` · +3 se skills >= 5 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | startup, second_time, learning, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `apply_lessons` — "Applichi ciò che hai imparato"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · +2S · 1y |
| Flag accesi | `second_time_founder`, `disciplined_founder` |
| Traiettorie | founder: +3 |
| Nuovo status | `founder` |
| Feedback educativo | *« L'esperienza riduce alcuni rischi, ma non elimina l'incertezza del mercato. »* |

#### → Swipe destra (B) · `repeat_old_pattern` — "Ripeti la vecchia scommessa"

| | |
|---|---|
| Effetti diretti | -2M · -10P · +2R · 1y |
| Flag accesi | `repeat_mistakes`, `hype_cycle` |
| Traiettorie | founder: +3 · reputation: +1 |
| Nuovo status | `founder` |
| Feedback educativo | *« Il successo passato può diventare competenza o eccesso di fiducia. »* |

### `founder_key_client_dependency_01` — Il cliente gigante

> Un grande cliente vuole comprare molto, ma chiede personalizzazioni pesanti. Il contratto cambierebbe i conti, e forse anche il prodotto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `product_market_fit`, `revenue_tested`, `unit_economics_understood` |
| Peso pesca | base **5** · +2 se skills >= 4 · +4 se flag `cashflow_positive_seed` · +3 se patrimony <= 35 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **B** |
| Tag | startup, cash_flow, client_dependency, risk |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_big_client` — "Accetti il contratto"

| | |
|---|---|
| Effetti diretti | -2M · +14P · +1R · +1S · 1y |
| Flag accesi | `key_client_dependency`, `custom_workload` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« Un grande cliente migliora cash flow, ma può creare dipendenza e deviare il prodotto. »* |

#### → Swipe destra (B) · `protect_product_focus` — "Rifiuti la personalizzazione"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1S · 6m |
| Flag accesi | `product_focus_preserved` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Non tutti i ricavi sono uguali: alcuni comprano cassa, ma vendono focus. »* |

### `founder_technical_debt_01` — Debito tecnico

> Il prodotto regge, ma sotto la superficie si accumulano scorciatoie. Ogni nuova feature è più lenta della precedente.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `custom_workload`, `hypergrowth`, `outsourced_mvp`, `scrappy_mvp` |
| Peso pesca | base **5** · +4 se flag `hypergrowth` · +3 se flag `scrappy_mvp` · +3 se flag `custom_workload` |
| Limiti | cooldown **4** · max occorrenze **1** · priorità **B** |
| Tag | startup, technical_debt, product, risk |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `refactor` — "Rallenti e sistemi le fondamenta"

| | |
|---|---|
| Effetti diretti | -1M · -5P · -1R · +2S · 1y |
| Flag accesi | `technical_debt_reduced` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ripagare debito tecnico costa velocità oggi, ma riduce fragilità futura. »* |

#### → Swipe destra (B) · `ship_more` — "Continui a spedire feature"

| | |
|---|---|
| Effetti diretti | -1M · +6P · +1R · 6m |
| Flag accesi | `technical_debt_high` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Il debito tecnico è una forma di prestito: prendi velocità oggi, paghi complessità domani. »* |

### `founder_data_privacy_choice_01` — Dati sensibili

> I dati degli utenti potrebbero migliorare il prodotto e attirare partner. Ma usarli in modo aggressivo può diventare una bomba reputazionale.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `early_users`, `growth_signal`, `product_market_fit`, `unethical_growth` |
| Peso pesca | base **5** · +4 se flag `unethical_growth` · +3 se flag `hypergrowth` · +2 se reputation >= 7 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **B** |
| Tag | startup, privacy, legal, reputation |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `privacy_first` — "Scegli privacy forte"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · +1S · 6m |
| Flag accesi | `privacy_first`, `trusted_product` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Proteggere dati può rallentare monetizzazione, ma aumenta fiducia e riduce rischio legale. »* |

#### → Swipe destra (B) · `exploit_data` — "Sfrutti i dati per crescere"

| | |
|---|---|
| Effetti diretti | -1M · +10P · +1R · 6m |
| Flag accesi | `data_exploitation`, `legal_risk_open` |
| Traiettorie | founder: +2 · ethical: -2 |
| Feedback educativo | *« Monetizzare dati può aumentare valore a breve, ma crea rischio legale e reputazionale cumulativo. »* |

### `founder_press_profile_01` — Profilo su una rivista

> Una rivista vuole raccontarti come volto della nuova imprenditoria. Può aiutare fundraising, recruiting e status. Può anche renderti un bersaglio.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | rep. ≥6 · almeno uno: `hype_cycle`, `product_market_fit`, `traction_signal`, `vc_backed` |
| Peso pesca | base **5** · +4 se flag `hype_cycle` · +3 se flag `product_market_fit` · +3 se flag `public_founder` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **C** |
| Tag | startup, media, reputation, personal_brand |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_profile` — "Accetti il profilo"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +2R · 6m |
| Flag accesi | `media_profile`, `media_attention` |
| Traiettorie | reputation: +3 · founder: +1 |
| Feedback educativo | *« La visibilità può diventare accesso a capitale e talento, ma aumenta il costo pubblico degli errori. »* |

#### → Swipe destra (B) · `decline_profile` — "Rifiuti la celebrazione"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 6m |
| Flag accesi | `low_profile_founder` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Rimanere sotto traccia riduce opportunità reputazionali, ma protegge concentrazione e privacy. »* |

### `founder_competitor_copies_01` — Il concorrente copia tutto

> Un concorrente più finanziato copia il prodotto e compra visibilità. La tua difesa non può essere solo indignazione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `growth_signal`, `product_market_fit`, `traction_signal`, `trusted_product` |
| Peso pesca | base **5** · +4 se flag `product_market_fit` · +2 se reputation >= 6 · +2 se patrimony >= 40 |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **B** |
| Tag | startup, competition, strategy, moat |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `compete_on_quality` — "Punti su qualità e fiducia"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · +2S · 1y |
| Flag accesi | `quality_moat` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Un vantaggio competitivo può nascere da prodotto, fiducia e competenza, non solo da capitale. »* |

#### → Swipe destra (B) · `outspend_competitor` — "Rispondi con spesa aggressiva"

| | |
|---|---|
| Effetti diretti | -1M · -12P · +2R · 1y |
| Flag accesi | `marketing_war` |
| Traiettorie | founder: +2 · leverage: +1 |
| Success check | base 20% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `vc_backed`+10, `unit_economics_understood`+8 · clamp 5-95% |
| ↳ Se riesce | +15P · +1R · 0m · flag: `market_leader` |
| ↳ Se fallisce | -1M · -10P · 0m · flag: `cash_burn_spike` |
| Feedback educativo | *« Spendere più del concorrente funziona solo se la base economica regge la guerra di capitale. »* |

### `founder_acquihire_offer_01` — Acquihire

> Una società più grande non vuole il prodotto, ma vuole assumere il team. Non è la vittoria che immaginavi, ma potrebbe evitare un fallimento duro.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≤45 · almeno uno: `first_hire`, `fundraising_failed`, `team_built`, `weak_traction` |
| Peso pesca | base **4** · +3 se flag `team_built` · +4 se flag `fundraising_failed` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | startup, exit, team, failure |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_acquihire` — "Accetti l'acquihire"

| | |
|---|---|
| Effetti diretti | +1M · +12P · +1R · +1S · 1y |
| Flag accesi | `acquihire_done`, `failed_startup_soft_landing` |
| Traiettorie | corporate: +2 · founder: +1 |
| Nuovo status | `employee` |
| Feedback educativo | *« Una soft landing può salvare capitale umano e reputazione anche quando il prodotto non vince. »* |

#### → Swipe destra (B) · `refuse_soft_landing` — "Rifiuti e provi ancora"

| | |
|---|---|
| Effetti diretti | -2M · -8P · 1y |
| Flag accesi | `refused_acquihire`, `sunk_cost_trap` |
| Traiettorie | founder: +2 |
| Feedback educativo | *« Rifiutare un'uscita modesta mantiene upside, ma può trasformare un errore gestibile in rovina. »* |

### `founder_culture_deck_01` — La cultura aziendale

> La cultura dell'azienda non è più implicita. Le persone copiano quello che premi, non quello che dici nei documenti.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `controlled_growth`, `first_hire`, `hypergrowth`, `team_built` |
| Peso pesca | base **5** · +3 se flag `hypergrowth` · +4 se flag `team_churn` · +2 se flag `controlled_growth` |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **C** |
| Tag | startup, culture, team, management |
| Storyline | `founder_obsessive` |

**Scelte:**

#### ← Swipe sinistra (A) · `reward_sustainable` — "Premi comportamenti sostenibili"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · +1S · 1y |
| Flag accesi | `healthy_company_culture` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La cultura è un sistema di incentivi: ciò che premi diventa il comportamento reale. »* |

#### → Swipe destra (B) · `reward_output_only` — "Premi solo risultati estremi"

| | |
|---|---|
| Effetti diretti | -2M · +8P · +1R · 1y |
| Flag accesi | `toxic_company_culture`, `burnout_risk` |
| Traiettorie | founder: +2 · ethical: -1 |
| Feedback educativo | *« Incentivi estremi possono aumentare output nel breve periodo e generare fragilità nel lungo. »* |

### `corporate_first_offer_01` — Contratto stabile

> Una grande azienda ti offre un contratto vero. Non è libertà, ma per la prima volta puoi prevedere il mese prossimo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed |
| Requisiti | skill ≥1 |
| Peso pesca | base **8** · +3 se flag `has_degree` · +2 se flag `practical_training` · +3 se flag `chose_stability_path` · +2 se flag `stability_preference` · +2 se flag `bowed_to_father` · +2 se flag `did_summer_job` · +2 se flag `early_saver` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | career, stability, income |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept` — "Accetti il contratto"

| | |
|---|---|
| Effetti diretti | +1M · +10P · +1S · 2y |
| Flag accesi | `corporate_job`, `stable_income` |
| Traiettorie | corporate: +3 |
| Nuovo status | `employee` |
| Feedback educativo | *« Il reddito stabile riduce fragilità e aumenta capacità di pianificazione. »* |

#### → Swipe destra (B) · `refuse` — "Rifiuti e cerchi altro"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · 1y |
| Flag accesi | `delayed_stability` |
| Traiettorie | founder: +1 · corporate: -1 |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Rifiutare stabilità può preservare opzioni, ma aumenta pressione economica. »* |

### `corporate_probation_period_01` — Periodo di prova

> I primi mesi decidono come verrai percepito. Puoi puntare tutto sulla performance o costruire alleanze interne.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | employee |
| Requisiti | — |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | career, skills, reputation |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `overdeliver` — "Fai più del richiesto"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 1y |
| Flag accesi | `overdelivered_early` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« La performance costruisce capitale di carriera, ma può creare aspettative difficili da sostenere. »* |

#### → Swipe destra (B) · `build_relations` — "Costruisci relazioni"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 1y |
| Flag accesi | `internal_network` |
| Traiettorie | corporate: +1 · reputation: +1 |
| Feedback educativo | *« Nelle organizzazioni, il capitale relazionale può valere quanto la performance tecnica. »* |

### `corporate_bad_manager_01` — Il capo tossico

> Il tuo responsabile pretende risultati impossibili e si prende il merito del lavoro. Restare insegna, ma consuma.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **6** · +5 se mentalHealth <= 4 · +2 se flag `overdelivered_early` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | career, mental_health, management |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `endure` — "Resisti per il curriculum"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +1S · 1y |
| Flag accesi | `toxic_boss_endured` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Alcuni ambienti aumentano competenze e reputazione, ma bruciano salute mentale. »* |

#### → Swipe destra (B) · `move_team` — "Cerchi un cambio team"

| | |
|---|---|
| Effetti diretti | +2M · -1R · 1y |
| Flag accesi | `requested_team_change` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Proteggere sostenibilità può avere un costo reputazionale nel breve periodo. »* |

### `corporate_first_promotion_01` — Prima promozione

> Il tuo nome entra nella lista delle promozioni. Devi decidere se giocare pulito o renderti indispensabile politicamente.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee |
| Requisiti | skill ≥2 |
| Peso pesca | base **7** · +3 se flag `internal_network` · +3 se flag `overdelivered_early` · +2 se reputation >= 6 · +2 se flag `chose_stability_path` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | career, promotion, management |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `merit` — "Punti sui risultati"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · +1S · 2y |
| Flag accesi | `merit_track` |
| Traiettorie | corporate: +2 |
| Nuovo status | `manager` |
| Feedback educativo | *« La promozione trasforma competenza in reddito e reputazione, ma aumenta responsabilità. »* |

#### → Swipe destra (B) · `politics` — "Costruisci alleanze"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +2R · 2y |
| Flag accesi | `political_operator`, `internal_network` |
| Traiettorie | corporate: +2 · reputation: +1 |
| Nuovo status | `manager` |
| Feedback educativo | *« La politica interna può accelerare carriera, ma crea dipendenza da alleanze instabili. »* |

### `corporate_salary_negotiation_01` — Negoziare lo stipendio

> L’azienda ti vuole tenere. Puoi accettare l’aumento standard o negoziare in modo aggressivo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **6** · +2 se skills >= 4 · +2 se flag `merit_track` · +2 se flag `political_operator` |
| Limiti | cooldown **6** · max occorrenze **3** · priorità **B** |
| Tag | salary, negotiation, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `standard_raise` — "Accetti l’aumento standard"

| | |
|---|---|
| Effetti diretti | +1M · +5P · 6m |
| Flag accesi | `safe_compensation` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Stabilità e prevedibilità riducono stress, anche se limitano upside. »* |

#### → Swipe destra (B) · `negotiate` — "Negozi forte"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -1R · 6m |
| Flag accesi | `negotiated_salary` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Negoziare può aumentare il valore catturato, ma va gestito senza bruciare fiducia. »* |

### `corporate_stock_options_01` — Stock option

> La società ti offre meno stipendio immediato, ma più stock option. Il valore futuro potrebbe essere enorme, o nullo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | rep. ≥4 |
| Peso pesca | base **6** · +2 se flag `first_job` · +2 se patrimony <= 25 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | equity, stock_options, risk |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_options` — "Accetti più stock option"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +1R · 1y |
| Flag accesi | `stock_options`, `equity_compensation` |
| Traiettorie | corporate: +2 · leverage: +1 |
| Feedback educativo | *« L’equity aumenta potenziale ma sposta il rischio dal datore al lavoratore. »* |

#### → Swipe destra (B) · `take_salary` — "Chiedi stipendio fisso"

| | |
|---|---|
| Effetti diretti | +1M · +6P · -1R · 1y |
| Flag accesi | `salary_first` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Lo stipendio fisso riduce incertezza e rende più semplice pianificare. »* |

### `corporate_vesting_cliff_01` — Il vesting cliff

> Tra un anno maturerà una parte importante delle tue stock option. Proprio ora arriva un’altra opportunità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | almeno uno: `equity_compensation`, `stock_options` |
| Peso pesca | base **7** · +5 se flag `stock_options` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | vesting, equity, opportunity_cost |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_until_vest` — "Resti fino al vesting"

| | |
|---|---|
| Effetti diretti | -1M · +10P · 1y |
| Flag accesi | `vested_equity` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Il vesting premia la permanenza, ma può trattenerti anche quando vorresti cambiare. »* |

#### → Swipe destra (B) · `leave_now` — "Lasci subito"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 6m |
| Flag accesi | `left_before_vesting` |
| Traiettorie | founder: +1 · corporate: -1 |
| Feedback educativo | *« Uscire prima può costare capitale già quasi maturato, ma preserva libertà e tempo. »* |

### `corporate_mba_offer_01` — MBA serale

> Un MBA serale potrebbe aprirti ruoli migliori. Per due anni, però, lavorerai di giorno e studierai di notte.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | patr. ≥15 |
| Peso pesca | base **5** · +2 se flag `has_degree` · +2 se skills <= 5 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | mba, skills, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `enroll_mba` — "Ti iscrivi"

| | |
|---|---|
| Effetti diretti | -2M · -10P · +1R · +2S · 2y |
| Flag accesi | `mba` |
| Traiettorie | corporate: +3 |
| Feedback educativo | *« Investire sul capitale umano può aumentare reddito futuro, ma consuma tempo, denaro ed energia. »* |

#### → Swipe destra (B) · `skip_mba` — "Rimandi"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 1y |
| Flag accesi | `mba_skipped` |
| Traiettorie | corporate: -1 |
| Feedback educativo | *« Rimandare formazione protegge il presente, ma può limitare opzioni future. »* |

### `corporate_high_visibility_project_01` — Progetto visibile

> Un progetto strategico è in cerca di qualcuno che si esponga. Se riesce, tutti sapranno il tuo nome. Se fallisce, anche.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **7** · +3 se status manager · +3 se reputation >= 6 · +2 se flag `internal_network` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | career, reputation, risk |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_project` — "Ti esponi"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 1y |
| Flag accesi | `visible_project` |
| Traiettorie | corporate: +2 · reputation: +1 |
| Success check | base 27% · mod stat: skills×5, reputation×2, socialClass×1 · mod flag: `internal_network`+8, `merit_track`+8 · clamp 5-95% |
| ↳ Se riesce | +5P · +2R · 0m · flag: `project_success` |
| ↳ Se fallisce | -1M · -2R · 0m · flag: `project_failure` |
| Feedback educativo | *« Visibilità aumenta upside e downside: reputazione e rischio crescono insieme. »* |

#### → Swipe destra (B) · `support_role` — "Resti dietro le quinte"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 1y |
| Flag accesi | `behind_the_scenes` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Non ogni opportunità deve essere massimizzata: anche proteggere stabilità è una strategia. »* |

### `corporate_reorg_01` — Riorganizzazione

> La società annuncia una riorganizzazione. Nessuno dice la parola licenziamenti, ma tutti la pensano.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **5** · +2 se flag `salary_first` · +3 se patrimony <= 25 · +6 se flag `layoff_risk` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | career, layoff, risk |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `make_indispensable` — "Ti rendi indispensabile"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +1S · 1y |
| Flag accesi | `survived_reorg_attempt` |
| Traiettorie | corporate: +1 |
| Success check | base 30% · mod stat: skills×5, reputation×3, socialClass×1 · mod flag: `internal_network`+10, `visible_project`+5 · clamp 5-95% |
| ↳ Se riesce | +3P · +1R · 0m · flag: `survived_reorg` |
| ↳ Se fallisce | -5P · -1R · 0m · flag: `layoff_risk` |
| Feedback educativo | *« La sicurezza del lavoro non è assoluta: dipende da valore percepito e contesto. »* |

#### → Swipe destra (B) · `prepare_exit` — "Prepari un piano B"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1S · 1y |
| Flag accesi | `career_optionalities` |
| Traiettorie | corporate: +1 · founder: +1 |
| Feedback educativo | *« Costruire opzioni riduce la dipendenza da una sola fonte di reddito. »* |

### `corporate_layoff_01` — Taglio del personale

> Arriva la mail. Alcuni ruoli vengono eliminati. Il tuo è tra quelli a rischio.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | almeno uno: `layoff_risk`, `project_failure`, `survived_reorg_attempt` |
| Peso pesca | base **6** · +8 se flag `layoff_risk` · +3 se reputation <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | layoff, crisis, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_severance` — "Accetti la buonuscita"

| | |
|---|---|
| Effetti diretti | -1M · +5P · 6m |
| Flag accesi | `severance_package` |
| Traiettorie | corporate: -1 |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Una buonuscita è liquidità temporanea, non una nuova fonte di reddito. »* |

#### → Swipe destra (B) · `fight_for_role` — "Combatti per restare"

| | |
|---|---|
| Effetti diretti | -2M · -1R · 6m |
| Flag accesi | `fought_layoff` |
| Traiettorie | corporate: +1 |
| Success check | base 15% · mod stat: skills×5, reputation×4, socialClass×1 · mod flag: `survived_reorg`+15, `internal_network`+10, `project_failure`-10 · clamp 5-95% |
| ↳ Se riesce | +3P · +1R · 0m · flag: `retained_after_layoff` |
| ↳ Se fallisce | -1M · -5P · 0m · flag: `laid_off` |
| Feedback educativo | *« In crisi aziendale, reputazione e network possono proteggere, ma non garantire. »* |

### `corporate_internal_politics_01` — Riunione senza di te

> Scopri che decisioni importanti vengono prese in riunioni a cui non sei invitato. Il lavoro non basta più.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **6** · +3 se status manager · +3 se flag `project_failure` · +2 se reputation <= 5 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **B** |
| Tag | politics, reputation, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `enter_politics` — "Entri nel gioco politico"

| | |
|---|---|
| Effetti diretti | -1M · +2R · 1y |
| Flag accesi | `political_operator`, `internal_network` |
| Traiettorie | corporate: +2 · reputation: +1 |
| Feedback educativo | *« La politica interna può aumentare accesso, ma richiede energia e compromessi. »* |

#### → Swipe destra (B) · `stay_technical` — "Resti sulla competenza"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +2S · 1y |
| Flag accesi | `technical_specialist` |
| Traiettorie | corporate: +1 · ethical: +1 |
| Feedback educativo | *« Essere bravo non basta sempre per avanzare, ma costruisce capitale tecnico trasferibile. »* |

### `corporate_transfer_abroad_01` — Trasferimento internazionale

> Ti propongono un trasferimento internazionale. È una porta verso ruoli più alti, ma taglia legami e stabilità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | rep. ≥5 |
| Peso pesca | base **5** · +2 se flag `internal_network` · +2 se skills >= 4 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | career, mobility, family |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `move_abroad` — "Accetti il trasferimento"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +2R · +1S · 3y |
| Flag accesi | `international_experience` |
| Traiettorie | corporate: +3 · reputation: +1 |
| Feedback educativo | *« La mobilità può aumentare capitale di carriera, ma ha costi personali e familiari. »* |

#### → Swipe destra (B) · `stay_home` — "Resti vicino alla famiglia"

| | |
|---|---|
| Effetti diretti | +1M · +2P · -1R · 2y |
| Flag accesi | `rooted_life` |
| Traiettorie | heir: +1 · ethical: +1 |
| Feedback educativo | *« Rinunciare a un’opportunità può proteggere relazioni e sostenibilità. »* |

### `corporate_team_lead_01` — Il tuo primo team

> Non devi più solo produrre risultati. Ora devi far produrre risultati agli altri.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager |
| Requisiti | — |
| Peso pesca | base **7** · +2 se flag `merit_track` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | management, leadership, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `micromanage` — "Controlli ogni dettaglio"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +1S · 1y |
| Flag accesi | `micromanager` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Il controllo diretto funziona nel breve, ma non scala e consuma lucidità. »* |

#### → Swipe destra (B) · `delegate` — "Impari a delegare"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +2S · 1y |
| Flag accesi | `delegated_management` |
| Traiettorie | corporate: +2 · ethical: +1 |
| Feedback educativo | *« Delegare trasforma competenza individuale in sistema. »* |

### `corporate_bonus_season_01` — Bonus annuale

> Arriva un bonus importante. Puoi usarlo per respirare, per mostrarti arrivato, o per creare opzioni future.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **6** · +2 se patrimony >= 20 · +2 se flag `negotiated_salary` |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **B** |
| Tag | bonus, finance, lifestyle |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `spend_status` — "Aumenti il tenore di vita"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 6m |
| Flag accesi | `lifestyle_inflation` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Aumentare spese quando aumenta reddito può impedire al patrimonio di crescere. »* |

#### → Swipe destra (B) · `save_bonus` — "Lo investi in riserva"

| | |
|---|---|
| Effetti diretti | +1M · +6P · 6m |
| Flag accesi | `emergency_fund` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Trasformare reddito extra in riserva aumenta resilienza futura. »* |

### `corporate_golden_handcuffs_01` — Gabbia dorata

> Il reddito è buono, le stock option maturano, il ruolo è rispettato. Proprio per questo andarsene sembra impossibile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | almeno uno: `manager_track`, `negotiated_salary`, `stock_options`, `vested_equity` |
| Peso pesca | base **7** · +4 se flag `stock_options` · +5 se flag `vested_equity` · +3 se patrimony >= 40 · +3 se mentalHealth <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | golden_handcuffs, opportunity_cost, startup |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_safe` — "Resti nel sistema"

| | |
|---|---|
| Effetti diretti | -1M · +10P · +1R · 3y |
| Flag accesi | `golden_handcuffs` |
| Traiettorie | corporate: +3 |
| Feedback educativo | *« La sicurezza può diventare vincolo quando il costo di cambiare cresce ogni anno. »* |

#### → Swipe destra (B) · `break_out` — "Lasci per costruire qualcosa"

| | |
|---|---|
| Effetti diretti | -1M · -10P · +1R · 1y |
| Flag accesi | `late_founder`, `corporate_to_founder` |
| Traiettorie | founder: +4 · corporate: -2 |
| Nuovo status | `founder` |
| Feedback educativo | *« Cambiare percorso tardi aumenta il costo opportunità, ma può liberare upside imprenditoriale. »* |

### `corporate_intrapreneur_project_01` — Startup interna

> L’azienda finanzia un progetto interno. Puoi guidarlo come fosse una startup, ma il prodotto non sarà davvero tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | rep. ≥5 · skill ≥3 |
| Peso pesca | base **5** · +3 se flag `visible_project` · +2 se flag `technical_specialist` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | intrapreneurship, startup, control |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `lead_internal_startup` — "Guidi il progetto"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +2R · +2S · 2y |
| Flag accesi | `intrapreneur_project` |
| Traiettorie | corporate: +2 · founder: +1 |
| Success check | base 25% · mod stat: skills×5, reputation×3, socialClass×1 · mod flag: `internal_network`+8, `delegated_management`+6 · clamp 5-95% |
| ↳ Se riesce | +5P · +2R · 0m · flag: `intrapreneur_success` |
| ↳ Se fallisce | -1M · -1R · 0m · flag: `intrapreneur_failure` |
| Feedback educativo | *« Innovare dentro una struttura riduce rischio personale, ma limita proprietà e controllo. »* |

#### → Swipe destra (B) · `stay_core_role` — "Rimani nel ruolo centrale"

| | |
|---|---|
| Effetti diretti | +1M · +5P · 2y |
| Flag accesi | `core_role_focus` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Restare nel core business può essere meno eccitante, ma più prevedibile. »* |

### `corporate_ex_colleague_startup_01` — L’ex collega fonda

> Un ex collega lascia l’azienda e ti propone di unirti come co-founder. Hai competenze, network e molto da perdere.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | skill ≥3 |
| Peso pesca | base **6** · +3 se flag `career_optionalities` · +3 se flag `golden_handcuffs` · +2 se mentalHealth >= 6 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | startup, bridge, opportunity |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_startup` — "Ti unisci"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · +1S · 1y |
| Flag accesi | `corporate_to_founder`, `startup_founded`, `cofounder_start` |
| Traiettorie | founder: +4 · corporate: -2 |
| Nuovo status | `founder` |
| Feedback educativo | *« Il capitale di carriera può essere convertito in rischio imprenditoriale. »* |

#### → Swipe destra (B) · `decline_startup` — "Rifiuti"

| | |
|---|---|
| Effetti diretti | +1M · +5P · -1R · 6m |
| Flag accesi | `rejected_startup_from_corporate` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Proteggere stabilità può significare rinunciare a un upside non ripetibile. »* |

### `corporate_executive_sponsor_01` — Sponsor interno

> Un dirigente senior nota il tuo lavoro. Potrebbe diventare uno sponsor, ma vorrà lealtà.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | rep. ≥5 |
| Peso pesca | base **6** · +3 se flag `visible_project` · +2 se flag `political_operator` |
| Limiti | cooldown **7** · max occorrenze **1** · priorità **B** |
| Tag | sponsor, network, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `align_sponsor` — "Ti allinei"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +2R · 1y |
| Flag accesi | `executive_sponsor` |
| Traiettorie | corporate: +3 · reputation: +1 |
| Feedback educativo | *« Uno sponsor può accelerare carriera, ma crea dipendenza politica. »* |

#### → Swipe destra (B) · `stay_independent` — "Resti indipendente"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 1y |
| Flag accesi | `independent_operator` |
| Traiettorie | ethical: +1 · corporate: -1 |
| Feedback educativo | *« L’indipendenza riduce vincoli, ma può rallentare accesso a decisioni importanti. »* |

### `corporate_sponsor_falls_01` — Lo sponsor cade

> Il dirigente che ti protegge viene rimosso. All’improvviso, la tua posizione sembra meno solida.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | almeno uno: `executive_sponsor` |
| Peso pesca | base **6** · +6 se flag `executive_sponsor` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | sponsor, politics, risk |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `distance` — "Prendi le distanze"

| | |
|---|---|
| Effetti diretti | -1M · -1R · 6m |
| Flag accesi | `distanced_from_sponsor` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Dipendere da una sola alleanza politica crea rischio concentrato. »* |

#### → Swipe destra (B) · `defend` — "Lo difendi pubblicamente"

| | |
|---|---|
| Effetti diretti | -1M · -2R · 6m |
| Flag accesi | `loyal_to_fallen_sponsor` |
| Traiettorie | ethical: +1 |
| Success check | base 17% · mod stat: reputation×3, skills×2, socialClass×1 · mod flag: `internal_network`+8 · clamp 5-95% |
| ↳ Se riesce | +2R · 0m · flag: `loyalty_respected` |
| ↳ Se fallisce | -2R · 0m · flag: `political_damage` |
| Feedback educativo | *« La lealtà può rafforzare reputazione morale o bruciare capitale politico. »* |

### `corporate_burnout_office_01` — Burnout da ufficio

> Non è il caos di una startup. È peggio: un logoramento lento, ordinato, perfettamente calendarizzato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **6** · +7 se mentalHealth <= 4 · +2 se flag `toxic_boss_endured` · +4 se flag `golden_handcuffs` · +4 se flag `micromanager` |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **A** |
| Tag | burnout, mental_health, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `push_through` — "Stringi i denti"

| | |
|---|---|
| Effetti diretti | -2M · +6P · +1R · 1y |
| Flag accesi | `office_burnout_risk` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Il reddito ottenuto sacrificando salute mentale può diventare un costo futuro. »* |

#### → Swipe destra (B) · `set_boundaries` — "Metti confini"

| | |
|---|---|
| Effetti diretti | +2M · -2P · -1R · 1y |
| Flag accesi | `work_boundaries` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Difendere confini può ridurre crescita immediata ma aumenta sostenibilità. »* |

### `corporate_compliance_issue_01` — Scorciatoia contabile

> Il tuo reparto può raggiungere il target spostando alcune voci nel trimestre giusto. È legale? Dipende da chi lo chiede.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager |
| Requisiti | rep. ≥4 |
| Peso pesca | base **5** · +2 se flag `political_operator` · +2 se reputation >= 7 · +2 se flag `copied_in_school` · +2 se flag `learned_to_deflect_young` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | ethics, reputation, compliance |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `approve_shift` — "Approvi la manovra"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 6m |
| Flag accesi | `corporate_gray_area` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Ottimizzare numeri può produrre bonus oggi e rischio reputazionale domani. »* |

#### → Swipe destra (B) · `refuse_shift` — "Ti opponi"

| | |
|---|---|
| Effetti diretti | +1M · -2P · -1R · 6m |
| Flag accesi | `ethical_stand_corporate` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« L’etica può costare carriera nel breve, ma protegge reputazione di lungo periodo. »* |

### `corporate_performance_review_01` — Performance review

> Arriva la valutazione annuale. Quello che hai fatto conta, ma conta anche come viene raccontato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **7** · +2 se flag `visible_project` · +3 se flag `project_success` · +2 se flag `understated_impact` |
| Limiti | cooldown **3** · max occorrenze **4** · priorità **B** |
| Tag | career, negotiation, reputation |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `document_results` — "Documenti i risultati"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 6m |
| Flag accesi | `documented_impact` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Misurare e comunicare impatto aumenta potere negoziale. »* |

#### → Swipe destra (B) · `stay_modest` — "Rimani modesto"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `understated_impact` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Fare bene senza rendere visibile il valore può ridurre opportunità future. »* |

### `corporate_headhunter_01` — Chiamata dell’headhunter

> Un headhunter ti contatta per un ruolo migliore. Non sai se è un salto reale o solo una distrazione ben vestita.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | rep. ≥5 |
| Peso pesca | base **6** · +3 se flag `documented_impact` · +2 se skills >= 5 · +3 se flag `golden_handcuffs` |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **A** |
| Tag | career, optionalities, reputation |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_interview` — "Fai il colloquio"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 6m |
| Flag accesi | `market_tested` |
| Traiettorie | corporate: +1 |
| Success check | base 27% · mod stat: skills×5, reputation×3, socialClass×1 · mod flag: `documented_impact`+10, `executive_sponsor`+5 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m · flag: `external_offer` |
| ↳ Se fallisce | -1M · 0m · flag: `market_rejection` |
| Feedback educativo | *« Testare il mercato aumenta informazioni sul proprio valore reale. »* |

#### → Swipe destra (B) · `ignore` — "Ignori la chiamata"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 6m |
| Flag accesi | `stayed_put` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Non ogni opportunità merita attenzione: anche il focus ha valore. »* |

### `corporate_take_external_offer_01` — Offerta esterna

> L’offerta arriva davvero. Più soldi, titolo migliore, cultura ignota. Restare è sicuro. Muoversi può cambiare traiettoria.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | almeno uno: `external_offer` |
| Peso pesca | base **8** · +10 se flag `external_offer` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | career, salary, risk |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_offer` — "Accetti l’offerta"

| | |
|---|---|
| Effetti diretti | -1M · +12P · +1R · 1y |
| Flag accesi | `changed_company`, `market_value_up` |
| Traiettorie | corporate: +2 · reputation: +1 |
| Feedback educativo | *« Cambiare azienda spesso accelera reddito e titolo più della progressione interna. »* |

#### → Swipe destra (B) · `stay_loyal` — "Resti"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +1R · 1y |
| Flag accesi | `loyal_employee` |
| Traiettorie | corporate: +1 · ethical: +1 |
| Feedback educativo | *« La lealtà può costruire fiducia, ma non sempre massimizza valore economico. »* |

### `corporate_family_tradeoff_01` — La cena saltata

> Una cena importante in famiglia cade la stessa sera di una presentazione decisiva. Nessuna delle due parti capirà del tutto l’altra.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | — |
| Peso pesca | base **5** · +2 se flag `family_pressure` · +4 se flag `has_heir` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **3** · max occorrenze **4** · priorità **B** |
| Tag | family, career, mental_health |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `choose_work` — "Scegli il lavoro"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +1R · 2m |
| Flag accesi | `family_neglected` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« La carriera può crescere anche consumando capitale relazionale. »* |

#### → Swipe destra (B) · `choose_family` — "Scegli la famiglia"

| | |
|---|---|
| Effetti diretti | +2M · -2P · -1R · 2m |
| Flag accesi | `family_prioritized` |
| Traiettorie | heir: +1 · ethical: +1 |
| Feedback educativo | *« Le relazioni non sono fuori dal sistema: influenzano salute mentale e successione. »* |

### `corporate_become_executive_01` — Comitato esecutivo

> Il comitato esecutivo valuta il tuo ingresso. Non sarai più solo un manager: diventerai parte della macchina che decide.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | manager |
| Requisiti | rep. ≥6 · skill ≥5 |
| Peso pesca | base **5** · +4 se flag `executive_sponsor` · +3 se flag `project_success` · +2 se flag `mba` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | executive, leadership, reputation |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_exec` — "Accetti il ruolo"

| | |
|---|---|
| Effetti diretti | -2M · +15P · +2R · +1S · 3y |
| Flag accesi | `executive_role`, `manager_track` |
| Traiettorie | corporate: +4 · reputation: +1 |
| Nuovo status | `manager` |
| Feedback educativo | *« Più potere organizzativo significa più reddito e reputazione, ma anche più pressione sistemica. »* |

#### → Swipe destra (B) · `decline_exec` — "Rinunci al salto"

| | |
|---|---|
| Effetti diretti | +2M · +3P · -1R · 2y |
| Flag accesi | `declined_executive_role` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Non ogni promozione aumenta qualità di vita: responsabilità e compenso crescono insieme. »* |

### `corporate_professional_ceo_offer_01` — CEO assunto

> Una società in crisi cerca un CEO professionista. Non sarai founder, ma potresti guidare un’azienda vera.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | manager |
| Requisiti | rep. ≥7 · skill ≥6 |
| Peso pesca | base **5** · +6 se flag `executive_role` · +2 se flag `turnaround_success` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | ceo, leadership, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_ceo_role` — "Accetti il ruolo"

| | |
|---|---|
| Effetti diretti | -2M · +15P · +2R · +1S · 3y |
| Flag accesi | `professional_ceo`, `turnaround_mandate` |
| Traiettorie | corporate: +4 · reputation: +1 |
| Nuovo status | `ceo` |
| Success check | base 18% · mod stat: skills×5, reputation×3, socialClass×2 · mod flag: `delegated_management`+8, `executive_role`+10, `political_operator`+5 · clamp 5-95% |
| ↳ Se riesce | +15P · +2R · 0m · flag: `turnaround_success` |
| ↳ Se fallisce | -2M · -2R · 0m · flag: `turnaround_failure` |
| Feedback educativo | *« Essere CEO professionista richiede gestione, reputazione e capacità di sopportare pressione senza controllo proprietario. »* |

#### → Swipe destra (B) · `stay_executive` — "Resti dirigente"

| | |
|---|---|
| Effetti diretti | +1M · +8P · 2y |
| Flag accesi | `safe_executive_path` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« A volte il percorso con minore upside ha probabilità molto più alta di successo. »* |

### `corporate_turnaround_pressure_01` — Azienda in crisi

> L’azienda che guidi brucia margini e fiducia. Puoi tagliare subito o tentare una trasformazione più lenta.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | ceo |
| Requisiti | almeno uno: `professional_ceo`, `turnaround_mandate` |
| Peso pesca | base **8** · +8 se flag `turnaround_mandate` · +3 se mentalHealth <= 4 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | ceo, crisis, management |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `cut_costs` — "Tagli duramente"

| | |
|---|---|
| Effetti diretti | -2M · +10P · -1R · 1y |
| Flag accesi | `hard_restructuring` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Tagliare costi salva cassa, ma può distruggere fiducia e cultura. »* |

#### → Swipe destra (B) · `transform` — "Investi nella trasformazione"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · +1S · 2y |
| Flag accesi | `long_turnaround` |
| Traiettorie | ethical: +1 · corporate: +1 |
| Success check | base 18% · mod stat: skills×5, reputation×3, socialClass×2 · mod flag: `delegated_management`+8, `turnaround_mandate`+5 · clamp 5-95% |
| ↳ Se riesce | +15P · +2R · 0m · flag: `turnaround_success` |
| ↳ Se fallisce | -1M · -10P · -2R · 0m · flag: `turnaround_failure` |
| Feedback educativo | *« Le trasformazioni richiedono capitale, tempo e fiducia: non basta una visione. »* |

### `corporate_pension_plan_01` — Piano pensionistico

> Il consulente HR ti mostra il piano pensionistico aziendale. Non è eccitante, ma il tempo potrebbe fare la parte più difficile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, ceo |
| Requisiti | — |
| Peso pesca | base **4** · +2 se status employee · +3 se status manager · +2 se patrimony >= 30 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **C** |
| Tag | pension, finance, legacy |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `contribute` — "Contribuisci regolarmente"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 2y |
| Flag accesi | `pension_planning` |
| Traiettorie | corporate: +1 · ethical: +1 |
| Feedback educativo | *« La pianificazione di lungo periodo trasforma reddito ricorrente in sicurezza futura. »* |

#### → Swipe destra (B) · `ignore_pension` — "Rimandi ancora"

| | |
|---|---|
| Effetti diretti | +2P · 1y |
| Flag accesi | `pension_ignored` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Rimandare sembra indolore, ma riduce il tempo disponibile per comporre valore. »* |

### `corporate_buy_company_shares_01` — Azioni dell’azienda

> Puoi comprare azioni dell’azienda per cui lavori. Conosci il business, ma il tuo stipendio dipende già da quella società.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, ceo |
| Requisiti | patr. ≥20 |
| Peso pesca | base **5** · +3 se flag `stock_options` · +2 se skills >= 4 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | stock, concentration_risk, finance |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_company_stock` — "Compri molte azioni"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 1y |
| Flag accesi | `company_stock_concentration` |
| Traiettorie | leverage: +1 |
| Success check | base 27% · mod stat: skills×3, reputation×1, socialClass×1 · mod flag: `project_success`+5, `turnaround_success`+8 · clamp 5-95% |
| ↳ Se riesce | +10P · 0m · flag: `company_stock_gain` |
| ↳ Se fallisce | -1M · -10P · 0m · flag: `company_stock_loss` |
| Feedback educativo | *« Investire dove lavori aumenta concentrazione: reddito e patrimonio dipendono dallo stesso rischio. »* |

#### → Swipe destra (B) · `diversify_elsewhere` — "Diversifichi fuori"

| | |
|---|---|
| Effetti diretti | +1M · +4P · 1y |
| Flag accesi | `diversified` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Diversificare riduce il rischio che un singolo evento colpisca insieme lavoro e patrimonio. »* |

### `corporate_public_speaking_01` — Conferenza di settore

> Ti invitano a parlare a una conferenza. Puoi restare tecnico o trasformarti in volto pubblico del settore.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, ceo |
| Requisiti | rep. ≥5 |
| Peso pesca | base **5** · +3 se flag `visible_project` · +3 se flag `professional_ceo` · +2 se skills >= 5 |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **B** |
| Tag | reputation, personal_brand, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `technical_talk` — "Fai un intervento tecnico"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 6m |
| Flag accesi | `industry_talk` |
| Traiettorie | corporate: +1 · reputation: +1 |
| Feedback educativo | *« Condividere competenza aumenta reputazione trasferibile oltre l’azienda. »* |

#### → Swipe destra (B) · `personal_brand` — "Costruisci il tuo brand"

| | |
|---|---|
| Effetti diretti | -1M · +2P · +2R · 1y |
| Flag accesi | `personal_brand_seed`, `public_operator` |
| Traiettorie | reputation: +3 |
| Feedback educativo | *« La visibilità può diventare patrimonio, ma aumenta esposizione al giudizio pubblico. »* |

### `corporate_exit_to_investor_01` — Da dirigente a investitore

> Dopo anni di redditi alti, puoi ridurre l’operatività e iniziare a gestire capitale. Guadagnare e allocare sono due mestieri diversi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, ceo |
| Requisiti | patr. ≥50 · skill ≥5 |
| Peso pesca | base **5** · +4 se flag `vested_equity` · +4 se flag `turnaround_success` · +3 se age >= 45 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | investor, wealth, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `become_investor` — "Diventi investitore attivo"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · +1S · 2y |
| Flag accesi | `investor_transition`, `capital_allocator` |
| Traiettorie | leverage: +1 · reputation: +1 |
| Nuovo status | `investor` |
| Feedback educativo | *« Passare da reddito da lavoro a gestione capitale richiede competenze diverse. »* |

#### → Swipe destra (B) · `stay_operator` — "Resti operativo"

| | |
|---|---|
| Effetti diretti | -1M · +10P · +1R · 2y |
| Flag accesi | `operator_identity` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Continuare a lavorare può aumentare patrimonio, ma riduce tempo per strutturarlo. »* |

### `corporate_late_regret_01` — La vita in riunione

> Guardando indietro, molti anni sono finiti in riunioni. Il patrimonio è cresciuto, ma non tutto quello che cresce resta tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, ceo, employee |
| Requisiti | — |
| Peso pesca | base **5** · +5 se age >= 55 · +3 se flag `golden_handcuffs` · +4 se mentalHealth <= 4 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | legacy, mental_health, career |
| Storyline | `corporate_climber` |

**Scelte:**

#### ← Swipe sinistra (A) · `double_down` — "Continui fino alla fine"

| | |
|---|---|
| Effetti diretti | -2M · +8P · +1R · 3y |
| Flag accesi | `career_lifer` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Massimizzare reddito tardi nella vita può costare salute e tempo non recuperabile. »* |

#### → Swipe destra (B) · `rebalance_life` — "Ribilanci la vita"

| | |
|---|---|
| Effetti diretti | +2M · -3P · -1R · 2y |
| Flag accesi | `late_life_rebalance` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Ridurre ambizione può essere una scelta patrimoniale se protegge lucidità e successione. »* |

### `debt_credit_offer_01` — Credito facile

> Una banca ti offre una linea di credito. Potresti accelerare il prossimo passo, ma da quel momento il tempo avrà un costo mensile.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥18 · rep. ≥4 |
| Peso pesca | base **7** · +3 se flag `stable_income` · +2 se flag `startup_founded` · +2 se flag `chose_high_growth_path` · +3 se flag `early_spender` · +2 se flag `tried_everything_young` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | debt, credit, leverage, risk |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_credit` — "Accetti il credito"

| | |
|---|---|
| Effetti diretti | -1M · +10P · +1R · 6m |
| Flag accesi | `credit_line`, `leveraged` |
| Traiettorie | leverage: +3 |
| Feedback educativo | *« Il credito aumenta la capacità di azione, ma trasforma il futuro in un obbligo. »* |

#### → Swipe destra (B) · `refuse_credit` — "Rifiuti e cresci più lentamente"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 1y |
| Flag accesi | `debt_averse` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Evitare il debito riduce il rischio, ma può rallentare la crescita. »* |

### `debt_first_property_01` — Il primo immobile

> Un piccolo immobile è in vendita. Non ti renderà ricco subito, ma potrebbe generare rendita o assorbire anni di capitale.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥20 · almeno uno: `credit_line`, `liquidity_event`, `stable_income` |
| Peso pesca | base **7** · +2 se flag `emergency_fund` · +2 se flag `income_first` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | real_estate, asset, debt, cash_flow |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_with_mortgage` — "Lo compri con mutuo"

| | |
|---|---|
| Effetti diretti | -1M · +8P · 1y |
| Flag accesi | `first_property`, `mortgage`, `asset_illiquid` |
| Traiettorie | leverage: +3 |
| Feedback educativo | *« Un asset illiquido può aumentare patrimonio, ma riduce flessibilità. »* |

#### → Swipe destra (B) · `keep_liquid` — "Resti liquido"

| | |
|---|---|
| Effetti diretti | +1M · +1P · 6m |
| Flag accesi | `liquidity_preserved` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La liquidità non dà prestigio, ma aumenta capacità di reagire. »* |

### `debt_rent_cashflow_01` — Affitto positivo

> Il primo immobile inizia a produrre affitto. Per la prima volta il patrimonio lavora mentre tu dormi, ma richiede gestione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | investor, employee, manager, founder, ceo |
| Requisiti | tutti: `first_property` |
| Peso pesca | base **6** · +5 se flag `first_property` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | cash_flow, real_estate, management |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `manage_carefully` — "Gestisci con disciplina"

| | |
|---|---|
| Effetti diretti | -1M · +6P · +1S · 1y |
| Flag accesi | `cashflow_positive`, `landlord_experience` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Il cash flow positivo rende il debito più sostenibile. »* |

#### → Swipe destra (B) · `outsource_management` — "Deleghi tutto a un gestore"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 1y |
| Flag accesi | `property_manager` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Delegare riduce stress, ma anche margine economico. »* |

### `debt_second_property_01` — Il secondo immobile

> Il primo investimento ha funzionato. La banca ora è più disponibile e ti propone di replicare il modello.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥25 · tutti: `cashflow_positive` |
| Peso pesca | base **6** · +5 se flag `cashflow_positive` · +2 se skills >= 5 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | real_estate, leverage, concentration |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_second` — "Compri il secondo immobile"

| | |
|---|---|
| Effetti diretti | -2M · +12P · +1R · 1y |
| Flag accesi | `second_property`, `more_leverage`, `wealth_concentrated` |
| Traiettorie | leverage: +3 |
| Feedback educativo | *« Ripetere una strategia vincente aumenta rendimento, ma concentra il rischio. »* |

#### → Swipe destra (B) · `pause_and_learn` — "Ti fermi e studi i numeri"

| | |
|---|---|
| Effetti diretti | +1M · +2S · 1y |
| Flag accesi | `risk_review_done` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Capire il modello prima di scalarlo riduce errori costosi. »* |

### `debt_variable_rate_01` — Tasso variabile

> Puoi scegliere un tasso più basso oggi, ma variabile. La rata sembra leggera, almeno finché il mondo resta calmo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `credit_line`, `more_leverage`, `mortgage` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | interest_rate, debt, risk |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `choose_variable` — "Scegli il variabile"

| | |
|---|---|
| Effetti diretti | -1M · +5P · 6m |
| Flag accesi | `variable_rate_exposure` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Un costo basso oggi può nascondere rischio futuro. »* |

#### → Swipe destra (B) · `choose_fixed` — "Scegli il fisso"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 6m |
| Flag accesi | `fixed_rate_protection` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Pagare di più per ridurre incertezza può essere una forma di assicurazione. »* |

### `debt_interest_shock_01` — Tassi in aumento

> I tassi salgono. Quello che sembrava sostenibile inizia a comprimere il cash flow.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `more_leverage`, `overleveraged`, `variable_rate_exposure` |
| Peso pesca | base **8** · +6 se flag `variable_rate_exposure` · +8 se flag `overleveraged` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | interest_rate, crisis, cash_flow |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_asset` — "Vendi un asset"

| | |
|---|---|
| Effetti diretti | +1M · -8P · -1R · 1y |
| Flag accesi | `deleveraged_partial` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ridurre leva può essere doloroso, ma salva dalla vendita forzata. »* |

#### → Swipe destra (B) · `ignore_shock` — "Ignori il problema"

| | |
|---|---|
| Effetti diretti | -2M · +2P · 6m |
| Flag accesi | `overleveraged`, `cashflow_pressure` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Ignorare una rata crescente trasforma un problema gestibile in una crisi. »* |

### `debt_renovation_budget_01` — Ristrutturazione fuori budget

> Una ristrutturazione costa più del previsto. Il rendimento dell’investimento dipende da quanto riesci a controllare i dettagli.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `first_property`, `second_property` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | real_estate, cost_overrun, planning |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_quality` — "Paghi per finire bene"

| | |
|---|---|
| Effetti diretti | -6P · +1R · +1S · 1y |
| Flag accesi | `quality_asset` |
| Feedback educativo | *« Tagliare costi non è sempre efficienza: a volte distrugge valore futuro. »* |

#### → Swipe destra (B) · `cut_corners` — "Tagli i costi"

| | |
|---|---|
| Effetti diretti | -1M · +1P · 6m |
| Flag accesi | `deferred_maintenance` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Rimandare manutenzione può trasformarsi in debito nascosto. »* |

### `debt_tenant_default_01` — Inquilino moroso

> L’inquilino smette di pagare. L’asset esiste, ma la rata continua.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | investor, employee, manager, founder, ceo |
| Requisiti | almeno uno: `first_property`, `second_property` |
| Peso pesca | base **5** · +3 se flag `overleveraged` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | cash_flow, real_estate, crisis |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `negotiate_plan` — "Negozia un piano"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · 1y |
| Flag accesi | `humane_landlord` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Proteggere il cash flow non significa ignorare relazioni e reputazione. »* |

#### → Swipe destra (B) · `evict_fast` — "Procedi duramente"

| | |
|---|---|
| Effetti diretti | -1M · +1P · -1R · 6m |
| Flag accesi | `aggressive_asset_management` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Una decisione economicamente rapida può avere costo reputazionale. »* |

### `debt_asset_illiquidity_01` — Ricco sulla carta

> Il patrimonio è cresciuto, ma quasi tutto è bloccato. Hai ricchezza, ma poca cassa quando serve.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | patr. ≥45 · almeno uno: `asset_illiquid`, `first_property`, `second_property`, `wealth_concentrated` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | liquidity, asset, risk |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_liquidity` — "Costruisci liquidità"

| | |
|---|---|
| Effetti diretti | +2M · -4P · 1y |
| Flag accesi | `liquidity_buffer` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La liquidità sembra inefficiente finché non diventa necessaria. »* |

#### → Swipe destra (B) · `stay_invested` — "Rimani investito al massimo"

| | |
|---|---|
| Effetti diretti | -1M · +6P · 1y |
| Flag accesi | `illiquidity_risk` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Massimizzare esposizione aumenta potenziale, ma riduce margine di manovra. »* |

### `debt_bridge_loan_01` — Prestito ponte

> Ti serve tempo. Un prestito ponte può evitare una vendita pessima, ma se il piano non funziona peggiora tutto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | rep. ≥4 · almeno uno: `cashflow_pressure`, `illiquidity_risk`, `overleveraged`, `startup_founded` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | bridge_loan, debt, runway |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_bridge` — "Accetti il ponte"

| | |
|---|---|
| Effetti diretti | -2M · +8P · 1y |
| Flag accesi | `bridge_loan`, `overleveraged` |
| Traiettorie | leverage: +3 |
| Feedback educativo | *« Il debito ponte è utile solo se porta a una soluzione reale, non se rimanda il problema. »* |

#### → Swipe destra (B) · `sell_now` — "Vendi subito qualcosa"

| | |
|---|---|
| Effetti diretti | +1M · -7P · -1R · 6m |
| Flag accesi | `forced_simplification` |
| Feedback educativo | *« Accettare una perdita oggi può evitare una perdita più grande domani. »* |

### `debt_acquire_competitor_01` — Comprare il concorrente

> Un concorrente più piccolo è in difficoltà. Puoi comprarlo usando leva, ma l’integrazione non sarà gratis.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor |
| Requisiti | patr. ≥35 · rep. ≥5 |
| Peso pesca | base **5** · +3 se flag `cashflow_positive` · +2 se flag `vc_backed` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | acquisition, leverage, business |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `leveraged_acquisition` — "Lo compri a debito"

| | |
|---|---|
| Effetti diretti | -2M · +15P · +2R · 2y |
| Flag accesi | `leveraged_acquisition`, `integration_risk`, `overleveraged` |
| Traiettorie | leverage: +4 |
| Feedback educativo | *« Le acquisizioni a leva amplificano crescita e rischio operativo. »* |

#### → Swipe destra (B) · `partnership_instead` — "Proponi partnership"

| | |
|---|---|
| Effetti diretti | +4P · +1R · +1S · 1y |
| Flag accesi | `strategic_partnership` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Collaborare può creare valore senza concentrare tutto il rischio sul bilancio. »* |

### `debt_integration_mess_01` — Integrazione difficile

> L’azienda acquisita non si integra: sistemi diversi, culture diverse, costi doppi. Sulla carta eri più grande. Nella realtà sei più fragile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | ceo, investor, founder |
| Requisiti | tutti: `integration_risk` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | acquisition, management, crisis |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `invest_integration` — "Investi nell’integrazione"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +2S · 2y |
| Flag accesi | `integration_fixed` |
| Feedback educativo | *« Un’acquisizione non finisce alla firma: il valore nasce dall’integrazione. »* |

#### → Swipe destra (B) · `force_synergies` — "Tagli brutalmente i costi"

| | |
|---|---|
| Effetti diretti | -1M · +5P · -2R · 1y |
| Flag accesi | `layoff_reputation_damage` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Le sinergie rapide possono salvare cassa e distruggere fiducia. »* |

### `debt_market_downturn_01` — Mercato in discesa

> Il mercato scende. Per chi ha liquidità è un’occasione. Per chi è troppo esposto è una minaccia.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | — |
| Peso pesca | base **5** · +4 se flag `overleveraged` · +3 se flag `liquidity_buffer` |
| Limiti | cooldown **6** · max occorrenze **3** · priorità **A** |
| Tag | market_cycle, risk, debt |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_discount` — "Compri asset scontati"

| | |
|---|---|
| Effetti diretti | -1M · +8P · 1y |
| Flag accesi | `bought_dip` |
| Traiettorie | leverage: +1 |
| Success check | base 25% · mod stat: skills×4, reputation×1, socialClass×2 · mod flag: `liquidity_buffer`+20, `emergency_fund`+10, `overleveraged`-25 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m |
| ↳ Se fallisce | -1M · -8P · 0m |
| Feedback educativo | *« Le crisi premiano chi ha liquidità e disciplina. »* |

#### → Swipe destra (B) · `defend_cash` — "Proteggi la cassa"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 1y |
| Flag accesi | `capital_preserved` |
| Feedback educativo | *« Non perdere può essere una strategia quando il rischio sistemico aumenta. »* |

### `debt_margin_call_01` — La banca chiede garanzie

> La banca non guarda il tuo sogno, guarda le garanzie. Ti chiede capitale aggiuntivo o rientro parziale.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | almeno uno: `bridge_loan`, `leveraged_acquisition`, `overleveraged` |
| Peso pesca | base **8** · +8 se flag `overleveraged` · +5 se flag `family_guarantee` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | debt, collateral, crisis |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `delever_hard` — "Riduci debito drasticamente"

| | |
|---|---|
| Effetti diretti | +1M · -12P · -1R · 1y |
| Flag accesi | `deleveraged` |
| Feedback educativo | *« Tagliare leva in emergenza costa caro, ma può evitare il collasso. »* |

#### → Swipe destra (B) · `miss_payment` — "Salti il pagamento"

| | |
|---|---|
| Effetti diretti | -2M · -15P · -2R · 6m |
| Flag accesi | `default_warning` |
| Feedback educativo | *« Saltare una scadenza danneggia patrimonio e credibilità finanziaria. »* |

### `debt_forced_sale_01` — Vendita forzata

> Devi vendere in fretta. Il prezzo non lo decide il valore dell’asset, ma la tua urgenza.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | almeno uno: `cashflow_pressure`, `default_warning`, `illiquidity_risk` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | forced_sale, liquidity, debt |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_low_offer` — "Accetti un’offerta bassa"

| | |
|---|---|
| Effetti diretti | +1M · -15P · -1R · 6m |
| Flag accesi | `forced_sale_done`, `debt_relief` |
| Feedback educativo | *« Vendere sotto pressione è il costo della mancanza di liquidità. »* |

#### → Swipe destra (B) · `hold_out` — "Rifiuti e aspetti"

| | |
|---|---|
| Effetti diretti | -2M · -5P · 1y |
| Flag accesi | `default_warning`, `gambling_recovery` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Aspettare può salvare valore o trasformare una perdita in collasso. »* |

### `debt_default_01` — Default

> Il debito supera la tua capacità di reggerlo. Non è solo una perdita: è una rottura di fiducia con il sistema che ti finanziava.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager, employee |
| Requisiti | patr. ≤15 · tutti: `default_warning` |
| Peso pesca | base **10** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | default, economic_collapse, debt |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `negotiate_restructuring` — "Negozia una ristrutturazione"

| | |
|---|---|
| Effetti diretti | -2M · -8P · -2R · 2y |
| Flag accesi | `debt_restructured`, `reputation_damaged` |
| Success check | base 20% · mod stat: skills×4, reputation×3, socialClass×1 · mod flag: `transparent_with_lenders`+15, `personal_guarantee`-10 · clamp 5-95% |
| ↳ Se riesce | +1M · +10P · 0m |
| ↳ Se fallisce | -20P · -2R · 0m |
| Feedback educativo | *« Ristrutturare può evitare il collasso, ma lascia cicatrici reputazionali. »* |

#### → Swipe destra (B) · `collapse` — "Lasci crollare tutto"

| | |
|---|---|
| Effetti diretti | -3M · -30P · -3R · 1y |
| Flag accesi | `economic_collapse_path` |
| Feedback educativo | *« Il collasso finanziario raramente resta solo finanziario. »* |

### `debt_family_guarantee_01` — Firma di famiglia

> Per ottenere condizioni migliori potresti coinvolgere la famiglia come garante. Il rischio non sarebbe più solo tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | rep. ≥4 · almeno uno: `bridge_loan`, `credit_line`, `mortgage` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, guarantee, debt |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `ask_family` — "Chiedi la garanzia"

| | |
|---|---|
| Effetti diretti | -2M · +6P · +1R · 6m |
| Flag accesi | `family_guarantee`, `family_risk_shared` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Coinvolgere la famiglia aumenta accesso al capitale, ma trasferisce rischio alla dinastia. »* |

#### → Swipe destra (B) · `protect_family` — "Proteggi la famiglia"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 6m |
| Flag accesi | `family_protected_from_debt` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Separare rischio personale e familiare protegge la continuità dinastica. »* |

### `debt_family_asset_at_risk_01` — La casa dei tuoi genitori

> Il debito ora minaccia anche chi ti ha garantito. La crescita che prometteva riscatto può diventare danno generazionale.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | tutti: `family_guarantee` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, collateral, crisis |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_personal_assets` — "Vendi asset tuoi per proteggerli"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +1R · 1y |
| Flag accesi | `family_protected_after_risk` |
| Feedback educativo | *« Proteggere il capitale familiare può valere più del rendimento personale. »* |

#### → Swipe destra (B) · `prioritize_business` — "Proteggi il business prima"

| | |
|---|---|
| Effetti diretti | -2M · +4P · -2R · 1y |
| Flag accesi | `family_betrayal_debt` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Quando il debito coinvolge altri, il rischio finanziario diventa rischio relazionale. »* |

### `debt_refinance_hype_01` — Rifinanziamento euforico

> Il valore degli asset è salito. Puoi rifinanziare, estrarre capitale e ripartire più grande.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | patr. ≥35 · almeno uno: `cashflow_positive`, `credit_line`, `first_property` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | refinancing, leverage, growth |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `cash_out_refi` — "Estrai capitale"

| | |
|---|---|
| Effetti diretti | -1M · +12P · 1y |
| Flag accesi | `cash_out_refinance`, `overleveraged` |
| Traiettorie | leverage: +3 |
| Feedback educativo | *« Estrarre capitale da asset rivalutati amplifica crescita e vulnerabilità. »* |

#### → Swipe destra (B) · `leave_equity` — "Lasci margine di sicurezza"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 1y |
| Flag accesi | `equity_cushion` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Il margine di sicurezza è rendimento a cui rinunci per sopravvivere meglio. »* |

### `debt_insurance_choice_01` — Assicurazione noiosa

> Una polizza protegge asset, salute o responsabilità. Non produce crescita, e proprio per questo sembra inutile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥20 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | insurance, risk, protection |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_insurance` — "La compri"

| | |
|---|---|
| Effetti diretti | +1M · -3P · 6m |
| Flag accesi | `insured_assets` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« L’assicurazione trasferisce rischi rari ma devastanti. »* |

#### → Swipe destra (B) · `skip_insurance` — "La salti"

| | |
|---|---|
| Effetti diretti | +2P · 6m |
| Flag accesi | `uninsured_risk` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Risparmiare su protezioni può sembrare efficienza finché non arriva l’evento raro. »* |

### `debt_liability_event_01` — Evento raro

> Accade qualcosa di improbabile ma costoso: un danno, una causa, una responsabilità inattesa.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `insured_assets`, `uninsured_risk` |
| Peso pesca | base **4** · +8 se flag `uninsured_risk` · +2 se flag `insured_assets` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | insurance, tail_risk, crisis |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_insurance` — "Attivi le protezioni"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 6m |
| Flag accesi | `insurance_validated` |
| Feedback educativo | *« Le protezioni sembrano costi finché assorbono una perdita asimmetrica. »* |

#### → Swipe destra (B) · `pay_out_of_pocket` — "Paghi tutto direttamente"

| | |
|---|---|
| Effetti diretti | -2M · -12P · 1y |
| Flag accesi | `tail_loss_paid` |
| Feedback educativo | *« Un evento raro può cancellare anni di rendimento non protetto. »* |

### `debt_partner_with_capital_01` — Socio con capitale

> Un socio propone capitale senza debito, ma vuole una quota e voce nelle decisioni.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | rep. ≥5 · skill ≥3 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | partnership, equity, debt_alternative |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_partner` — "Accetti il socio"

| | |
|---|---|
| Effetti diretti | -1M · +8P · +1R · 1y |
| Flag accesi | `equity_partner`, `shared_control` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Equity e debito sono entrambi capitali, ma distribuiscono il rischio in modo diverso. »* |

#### → Swipe destra (B) · `prefer_debt` — "Preferisci debito e controllo"

| | |
|---|---|
| Effetti diretti | -2M · +10P · 1y |
| Flag accesi | `control_over_leverage`, `overleveraged` |
| Traiettorie | leverage: +3 |
| Feedback educativo | *« Mantenere controllo spesso significa assumersi più rischio personale. »* |

### `debt_cashflow_dashboard_01` — Il cruscotto dei flussi

> Qualcuno ti mostra un cruscotto semplice: entrate, uscite, debiti, liquidità. Per la prima volta il patrimonio diventa leggibile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥20 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | cash_flow, management, financial_literacy |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `track_cashflow` — "Lo usi davvero"

| | |
|---|---|
| Effetti diretti | +1M · +2S · 1y |
| Flag accesi | `cashflow_dashboard`, `financial_literacy` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Misurare i flussi è il primo passo per controllarli. »* |

#### → Swipe destra (B) · `trust_instinct` — "Vai a istinto"

| | |
|---|---|
| Effetti diretti | +2P · 6m |
| Flag accesi | `intuition_finance` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« L’istinto può bastare finché la complessità resta bassa. »* |

### `debt_tax_bill_01` — La tassa dimenticata

> Un guadagno passato genera una tassa più alta del previsto. Il problema non è il profitto, è non averne tenuto conto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | patr. ≥35 |
| Peso pesca | base **5** · -2 se flag `liquidity_buffer` · +4 se flag `illiquidity_risk` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | tax, liquidity, planning |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_from_reserve` — "Paghi dalla riserva"

| | |
|---|---|
| Effetti diretti | +1M · -4P · 6m |
| Flag accesi | `tax_planned` |
| Feedback educativo | *« Pianificare le tasse trasforma una sorpresa in un costo gestibile. »* |

#### → Swipe destra (B) · `sell_asset_for_tax` — "Vendi asset per pagare"

| | |
|---|---|
| Effetti diretti | -1M · -9P · 1y |
| Flag accesi | `tax_liquidity_issue` |
| Feedback educativo | *« La mancanza di liquidità può costringere a vendere nel momento sbagliato. »* |

### `debt_black_swan_01` — Cigno nero

> Un evento esterno colpisce mercati, clienti e fiducia. Non potevi prevederlo, ma potevi decidere quanto fragile essere.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥30 |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **2** · priorità **A** |
| Tag | black_swan, risk, resilience |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `absorb_shock` — "Assorbi il colpo"

| | |
|---|---|
| Effetti diretti | -1M · -8P · 1y |
| Flag accesi | `survived_black_swan` |
| Success check | base 35% · mod stat: skills×3, reputation×1, socialClass×1 · mod flag: `emergency_fund`+15, `liquidity_buffer`+20, `diversified`+15, `overleveraged`-25, `uninsured_risk`-10 · clamp 5-95% |
| ↳ Se riesce | +1M · +1R · 0m |
| ↳ Se fallisce | -2M · -12P · -1R · 0m |
| Feedback educativo | *« La resilienza si costruisce prima della crisi, non durante. »* |

#### → Swipe destra (B) · `double_down` — "Raddoppi il rischio"

| | |
|---|---|
| Effetti diretti | -2M · +5P · 1y |
| Flag accesi | `crisis_gambit` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Alcune fortune nascono nelle crisi, ma anche molti collassi. »* |

### `debt_deleveraging_plan_01` — Piano di rientro

> Puoi creare un piano di rientro: meno crescita, più disciplina, meno rischio. Non farà notizia, ma potrebbe salvare tutto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `bridge_loan`, `cashflow_pressure`, `default_warning`, `overleveraged` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | deleveraging, discipline, recovery |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `commit_plan` — "Segui il piano"

| | |
|---|---|
| Effetti diretti | +2M · -4P · +1S · 2y |
| Flag accesi | `deleveraging_plan`, `overleveraged_resolved` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ridurre debito è spesso noioso, ma aumenta sopravvivenza. »* |

#### → Swipe destra (B) · `avoid_plan` — "Lo rimandi"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 6m |
| Flag accesi | `overleveraged` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Rimandare la disciplina mantiene il potenziale, ma anche il rischio. »* |

### `debt_from_employee_to_investor_01` — Il salto da stipendio a asset

> Il lavoro ti ha dato capitale e competenze. Ora puoi restare solo salariato o iniziare a costruire asset.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive |
| Requisiti | patr. ≥30 · skill ≥3 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | employee, investing, asset_building |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `start_asset_path` — "Costruisci asset"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +1S · 1y |
| Flag accesi | `asset_builder` |
| Traiettorie | leverage: +1 · corporate: -1 |
| Nuovo status | `investor` |
| Feedback educativo | *« Passare da reddito da lavoro ad asset cambia il tipo di rischio che affronti. »* |

#### → Swipe destra (B) · `focus_career` — "Rimani sulla carriera"

| | |
|---|---|
| Effetti diretti | +1M · +6P · 2y |
| Flag accesi | `career_focus_reinforced` |
| Traiettorie | corporate: +2 |
| Feedback educativo | *« Il reddito stabile può essere una strategia valida, ma resta dipendente dal tempo venduto. »* |

### `debt_financial_advisor_01` — Consulente finanziario

> Un consulente offre di strutturare investimenti, debito e protezioni. Non sai ancora se sta vendendo competenza o commissioni.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥40 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | advisor, trust, financial_literacy |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_fee_only` — "Paghi consulenza trasparente"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1S · 1y |
| Flag accesi | `trusted_advisor`, `wealth_planning` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Un buon consulente riduce errori, ma va scelto capendo incentivi e costi. »* |

#### → Swipe destra (B) · `follow_commission_advisor` — "Accetti prodotti consigliati"

| | |
|---|---|
| Effetti diretti | +4P · 6m |
| Flag accesi | `commission_products`, `advisor_conflict_risk` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Quando gli incentivi non sono chiari, il consiglio può non essere allineato ai tuoi interessi. »* |

### `debt_advisor_conflict_01` — Commissioni nascoste

> Scopri che molti prodotti consigliati avevano commissioni alte. Il patrimonio è cresciuto meno del previsto, ma il consulente ha guadagnato comunque.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | tutti: `advisor_conflict_risk` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | fees, advisor, trust |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `change_advisor` — "Cambi struttura"

| | |
|---|---|
| Effetti diretti | -3P · +1R · +1S · 1y |
| Flag accesi | `advisor_conflict_resolved`, `trusted_advisor` |
| Feedback educativo | *« Capire gli incentivi protegge dalle asimmetrie informative. »* |

#### → Swipe destra (B) · `ignore_fees` — "Ignori la cosa"

| | |
|---|---|
| Effetti diretti | -1M · -5P · 6m |
| Flag accesi | `fee_drag` |
| Feedback educativo | *« Costi piccoli e ricorrenti possono mangiare rendimento per anni. »* |

### `debt_child_expensive_school_01` — Scuola dell’erede

> Puoi mandare tuo figlio in una scuola costosa. Non è solo educazione: è network, aspettative e pressione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥25 · erede SÌ |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | heir, education, opportunity_cost |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_heir_school` — "Paghi la scuola"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · 1y |
| Flag accesi | `heir_elite_education` |
| Feedback educativo | *« Investire nell’erede può aumentare capitale umano dinastico, ma riduce capitale disponibile. »* |

#### → Swipe destra (B) · `protect_capital` — "Proteggi il capitale"

| | |
|---|---|
| Effetti diretti | +1M · +4P · -1R · 1y |
| Flag accesi | `heir_standard_education` |
| Feedback educativo | *« Non ogni investimento educativo è sostenibile per ogni patrimonio. »* |

### `debt_succession_debt_burden_01` — Eredità con debiti

> Ti accorgi che non lascerai solo asset. Lascerai anche obblighi, garanzie e scadenze che l’erede dovrà capire.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | founder, ceo, investor, manager, retired |
| Requisiti | erede SÌ · almeno uno: `bridge_loan`, `mortgage`, `overleveraged`, `family_guarantee` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | succession, debt, heir |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `simplify_before_succession` — "Semplifichi il patrimonio"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +1R · 2y |
| Flag accesi | `succession_simplified`, `debt_map_prepared` |
| Feedback educativo | *« Un patrimonio semplice è più facile da trasferire e gestire. »* |

#### → Swipe destra (B) · `leave_complexity` — "Lasci tutto com’è"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 1y |
| Flag accesi | `heir_inherits_complex_debt` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« La complessità non gestita diventa rischio per la generazione successiva. »* |

### `debt_bank_relationship_01` — Rapporto con la banca

> La banca ti osserva. Pagamenti puntuali e comunicazione chiara valgono quasi quanto i numeri.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | rep. ≥4 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | banking, reputation, credit |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `transparent_with_bank` — "Sei trasparente"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 6m |
| Flag accesi | `transparent_with_lenders` |
| Feedback educativo | *« Nel credito, la fiducia abbassa il rischio percepito. »* |

#### → Swipe destra (B) · `hide_problems` — "Nascondi i problemi"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -1R · 6m |
| Flag accesi | `lender_trust_eroded` |
| Feedback educativo | *« Nascondere problemi compra tempo ma riduce credibilità quando serve supporto. »* |

### `debt_credit_score_damage_01` — Fiducia creditizia rovinata

> Un ritardo o una comunicazione sbagliata danneggia la fiducia creditizia. Il denaro non sparisce, ma diventa più caro.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `default_warning`, `lender_trust_eroded`, `short_term_debt` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | credit, reputation, crisis |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `repair_credit` — "Ricostruisci fiducia"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · 2y |
| Flag accesi | `credit_repaired` |
| Feedback educativo | *« La reputazione finanziaria si ripara lentamente, con coerenza. »* |

#### → Swipe destra (B) · `seek_expensive_credit` — "Accetti credito costoso"

| | |
|---|---|
| Effetti diretti | -2M · +6P · 6m |
| Flag accesi | `expensive_credit`, `overleveraged` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Quando perdi fiducia, il capitale costa di più proprio quando ne hai più bisogno. »* |

### `debt_empire_stabilized_01` — Impero stabilizzato

> Il patrimonio non dipende più da una sola scommessa. Flussi, asset e rischi iniziano a stare in equilibrio.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, manager, retired |
| Requisiti | patr. ≥70 · almeno uno: `cashflow_positive`, `deleveraging_plan`, `diversified`, `family_office` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | cash_flow, deleveraging, wealth |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `institutionalize` — "Istituzionalizzi la gestione"

| | |
|---|---|
| Effetti diretti | +1M · +8P · +2R · 2y |
| Flag accesi | `debt_empire_stabilized`, `institutional_wealth` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La ricchezza duratura nasce quando il sistema non dipende più solo da te. »* |

#### → Swipe destra (B) · `push_further` — "Spingi ancora più leva"

| | |
|---|---|
| Effetti diretti | -2M · +15P · +1R · 2y |
| Flag accesi | `late_overleverage`, `overleveraged` |
| Traiettorie | leverage: +3 |
| Success check | base 15% · mod stat: skills×4, reputation×2, socialClass×2 · mod flag: `cashflow_dashboard`+10, `deleveraging_plan`+10, `overleveraged`-15 · clamp 5-95% |
| ↳ Se riesce | +10P · 0m |
| ↳ Se fallisce | -2M · -18P · 0m |
| Feedback educativo | *« Anche dopo aver vinto, l’avidità può riaprire il rischio di collasso. »* |

### `debt_teach_heir_finance_01` — Spiegare i debiti all’erede

> Potresti insegnare all’erede come leggere debiti, flussi e asset. Non erediterà le tue skills, ma può ereditare metodo.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager, retired |
| Requisiti | skill ≥4 · erede SÌ |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | heir, financial_literacy, succession |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `teach_heir` — "Lo formi"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 2y |
| Flag accesi | `heir_financially_trained`, `heir_prepared` |
| Feedback educativo | *« Trasmettere metodo è diverso dal trasferire denaro. »* |

#### → Swipe destra (B) · `not_now` — "Rimandi"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 1y |
| Flag accesi | `heir_unaware_finance` |
| Feedback educativo | *« Un erede impreparato trasforma complessità patrimoniale in rischio. »* |

### `debt_recovery_after_default_01` — Ricostruzione dopo il debito

> Dopo il colpo, non sei tornato al punto di partenza: sei più povero, ma sai leggere rischi che prima ignoravi.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | unemployed, employee, manager, founder |
| Requisiti | almeno uno: `debt_restructured`, `economic_collapse_path`, `forced_sale_done` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | recovery, debt, resilience |
| Storyline | `debt_empire` |

**Scelte:**

#### ← Swipe sinistra (A) · `rebuild_slowly` — "Ricostruisci lentamente"

| | |
|---|---|
| Effetti diretti | +1M · +3P · +2S · 3y |
| Flag accesi | `debt_wisdom`, `slow_rebuild` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Una crisi elaborata diventa competenza gestionale. »* |

#### → Swipe destra (B) · `chase_comeback` — "Cerchi il grande ritorno"

| | |
|---|---|
| Effetti diretti | -2M · +6P · 1y |
| Flag accesi | `revenge_leverage` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Il desiderio di recuperare in fretta può riprodurre lo stesso rischio. »* |

### `rep_first_public_post_01` — Il primo post pubblico

> Scrivi un post sul tuo percorso. Non è ancora una strategia, ma per la prima volta sconosciuti iniziano ad associare il tuo nome a un’idea.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, founder, manager |
| Requisiti | skill ≥1 |
| Peso pesca | base **6** · +4 se flag `teen_content_creator` · +3 se flag `stage_confident_kid` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | reputation, personal_brand, media |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `publish_authentic` — "Lo pubblichi con tono autentico"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 6m |
| Flag accesi | `first_public_post`, `authentic_voice` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Esporsi pubblicamente può creare capitale reputazionale, ma aumenta vulnerabilità. »* |

#### → Swipe destra (B) · `stay_private` — "Resti privato"

| | |
|---|---|
| Effetti diretti | +1M · 6m |
| Flag accesi | `privacy_preference` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La privacy riduce il rischio reputazionale, ma limita alcune opportunità sociali. »* |

### `rep_conference_invite_01` — Invito a parlare

> Un piccolo evento ti invita a raccontare cosa stai costruendo. Il pubblico è limitato, ma ci saranno persone giuste.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | rep. ≥5 · skill ≥2 |
| Peso pesca | base **5** · +3 se flag `first_public_post` · +2 se flag `elite_school` · +2 se flag `stage_confident_kid` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | public_speaking, network, reputation |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_stage` — "Accetti il palco"

| | |
|---|---|
| Effetti diretti | -1M · +2R · +1S · 6m |
| Flag accesi | `public_speaker` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Parlare in pubblico trasforma competenza in fiducia visibile. »* |

#### → Swipe destra (B) · `decline_stage` — "Rifiuti l’esposizione"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 3m |
| Flag accesi | `avoids_public_stage` |
| Feedback educativo | *« Evitare esposizione protegge energia, ma può rallentare il capitale sociale. »* |

### `rep_newsletter_01` — Newsletter personale

> Potresti aprire una newsletter. Non paga subito, ma ti obbliga a chiarire le idee e costruire fiducia nel tempo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, manager, founder, ceo, investor |
| Requisiti | skill ≥2 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | newsletter, audience, trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_consistently` — "Scrivi con costanza"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +2S · 1y |
| Flag accesi | `newsletter_started`, `consistent_content` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« La fiducia pubblica si accumula lentamente, come interesse composto. »* |

#### → Swipe destra (B) · `wait_for_bigger_stage` — "Aspetti un’occasione più grande"

| | |
|---|---|
| Effetti diretti | +1M · 6m |
| Flag accesi | `delayed_public_platform` |
| Feedback educativo | *« Aspettare il momento perfetto spesso ritarda l’accumulo di reputazione. »* |

### `rep_viral_thread_01` — Thread virale

> Un contenuto esplode. In poche ore il tuo nome circola tra investitori, colleghi e critici che non avevi mai incontrato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | rep. ≥5 · almeno uno: `first_public_post`, `newsletter_started`, `public_speaker` |
| Peso pesca | base **5** |
| Limiti | cooldown **3** · max occorrenze **1** · priorità **A** |
| Tag | viral, media, risk |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `monetize_attention` — "Monetizzi subito l’attenzione"

| | |
|---|---|
| Effetti diretti | -2M · +8P · +1R · 6m |
| Flag accesi | `attention_monetized`, `media_attention` |
| Traiettorie | reputation: +2 |
| Success check | base 23% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `authentic_voice`+8, `media_attention`-5 · clamp 5-95% |
| ↳ Se riesce | +5P · +1R · 0m |
| ↳ Se fallisce | -2R · 0m · flag: `audience_skepticism` |
| Feedback educativo | *« La visibilità può diventare denaro, ma monetizzarla troppo presto può indebolire la fiducia. »* |

#### → Swipe destra (B) · `build_trust_first` — "Costruisci fiducia prima"

| | |
|---|---|
| Effetti diretti | -1P · +2R · +1S · 1y |
| Flag accesi | `trust_first_strategy` |
| Traiettorie | ethical: +1 · reputation: +2 |
| Feedback educativo | *« Non tutta l’attenzione va convertita subito in ricavi. »* |

### `rep_monetize_audience_01` — Corso premium

> La tua audience chiede un corso a pagamento. Potrebbe generare capitale senza investitori, ma venderai fiducia, non solo contenuto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, employee, manager, investor |
| Requisiti | rep. ≥6 · almeno uno: `media_attention`, `newsletter_started`, `public_speaker`, `viral_visibility` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | audience, monetization, trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `launch_course` — "Lanci il corso"

| | |
|---|---|
| Effetti diretti | -1M · +12P · +1R · 1y |
| Flag accesi | `paid_course`, `audience_monetized` |
| Traiettorie | reputation: +2 |
| Success check | base 23% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `consistent_content`+10, `audience_skepticism`-15 · clamp 5-95% |
| ↳ Se riesce | +8P · +1R · 0m |
| ↳ Se fallisce | -1M · -2R · 0m · flag: `overpromised_course` |
| Feedback educativo | *« Monetizzare competenza funziona solo se il valore percepito resta superiore alla promessa. »* |

#### → Swipe destra (B) · `offer_free_value` — "Offri valore gratuito ancora un po’"

| | |
|---|---|
| Effetti diretti | -2P · +2R · +1S · 1y |
| Flag accesi | `free_value_strategy` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ritardare la monetizzazione può aumentare fiducia e pricing power futuri. »* |

### `rep_premium_community_01` — Community a pagamento

> Potresti creare una community a pagamento. Entrate ricorrenti, accesso diretto al tuo nome e aspettative continue.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | rep. ≥6 · almeno uno: `media_attention`, `newsletter_started`, `paid_course` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | community, recurring_revenue, reputation |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `open_community` — "Apri la community"

| | |
|---|---|
| Effetti diretti | -2M · +10P · +1R · 1y |
| Flag accesi | `premium_community`, `recurring_revenue` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Le entrate ricorrenti sono potenti, ma creano obblighi ricorrenti. »* |

#### → Swipe destra (B) · `keep_audience_open` — "Mantieni la community aperta"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +2R · 1y |
| Flag accesi | `open_community_trust` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Accessibilità e monetizzazione sono spesso in tensione. »* |

### `rep_sponsor_offer_01` — Sponsor ambiguo

> Uno sponsor offre una cifra importante. Il prodotto però è mediocre e la tua audience si fida del tuo giudizio.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | rep. ≥6 · almeno uno: `newsletter_started`, `paid_course`, `premium_community`, `public_speaker` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | sponsor, ethics, trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_sponsor` — "Accetti lo sponsor"

| | |
|---|---|
| Effetti diretti | -1M · +12P · -1R · 6m |
| Flag accesi | `questionable_sponsor` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Vendere fiducia per ricavi immediati può danneggiare l’asset che genera quei ricavi. »* |

#### → Swipe destra (B) · `reject_sponsor` — "Rifiuti"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +2R · 6m |
| Flag accesi | `sponsor_integrity` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« Rinunciare a ricavi può rafforzare il valore reputazionale di lungo periodo. »* |

### `rep_fake_followers_01` — Crescita artificiale

> Un’agenzia propone di far crescere i tuoi numeri pubblici. Sembrerai più influente, ma sarà una reputazione senza fondamenta.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, founder, ceo, manager |
| Requisiti | rep. ≥4 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | metrics, fraud, reputation |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_growth` — "Compri crescita artificiale"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +2R · 3m |
| Flag accesi | `fake_followers`, `fragile_reputation` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Le metriche di vanità possono aprire porte, ma aumentano il rischio di crollo reputazionale. »* |

#### → Swipe destra (B) · `grow_organically` — "Cresci organicamente"

| | |
|---|---|
| Effetti diretti | +1R · +1S · 1y |
| Flag accesi | `organic_growth` |
| Traiettorie | ethical: +1 · reputation: +1 |
| Feedback educativo | *« La crescita organica è lenta, ma più resiliente agli shock. »* |

### `rep_public_error_01` — Errore pubblico

> Una tua frase viene interpretata male. Il contesto sparisce, restano screenshot e giudizi rapidi.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `fake_followers`, `media_attention`, `newsletter_started`, `personal_brand`, `public_founder`, `public_speaker` |
| Peso pesca | base **7** |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | mistake, public_reaction, trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `admit_error` — "Ammetti l’errore"

| | |
|---|---|
| Effetti diretti | +1M · -1P · -1R · 6m |
| Flag accesi | `public_accountability` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ammettere un errore costa reputazione breve, ma può proteggere fiducia lunga. »* |

#### → Swipe destra (B) · `attack_critics` — "Attacchi i critici"

| | |
|---|---|
| Effetti diretti | -2M · -2P · 6m |
| Flag accesi | `aggressive_public_defense` |
| Traiettorie | reputation: +1 |
| Success check | base 23% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `loyal_audience`+12, `fragile_reputation`-12 · clamp 5-95% |
| ↳ Se riesce | +1R · 0m · flag: `polarized_audience` |
| ↳ Se fallisce | -1M · -3R · 0m · flag: `public_backlash` |
| Feedback educativo | *« La difesa aggressiva può mobilitare sostenitori, ma aumenta polarizzazione e rischio di morte sociale. »* |

### `rep_crisis_pr_agency_01` — Agenzia di crisi

> Un’agenzia di PR propone un piano per contenere il danno. Costa molto, ma il silenzio potrebbe costare di più.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | almeno uno: `overpromised_course`, `private_life_leak`, `public_backlash`, `public_scandal`, `questionable_sponsor` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | pr, crisis, reputation |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_pr` — "Assumi l’agenzia"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · 6m |
| Flag accesi | `crisis_pr_hired` |
| Feedback educativo | *« La reputazione è un asset: in crisi, proteggerla può richiedere capitale reale. »* |

#### → Swipe destra (B) · `handle_alone` — "Gestisci da solo"

| | |
|---|---|
| Effetti diretti | -2M · +2P · 6m |
| Flag accesi | `amateur_crisis_management` |
| Success check | base 23% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `public_accountability`+10, `amateur_crisis_management`-10 · clamp 5-95% |
| ↳ Se riesce | +1R · 0m |
| ↳ Se fallisce | -2R · 0m · flag: `reputation_damage_deepens` |
| Feedback educativo | *« Risparmiare sul contenimento può amplificare il costo reputazionale. »* |

### `rep_transparency_report_01` — Trasparenza radicale

> Puoi pubblicare dati, errori e decisioni difficili. La trasparenza non cancella il danno, ma cambia il terreno della conversazione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | almeno uno: `audience_skepticism`, `legal_risk_open`, `public_backlash`, `questionable_sponsor`, `unethical_growth` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | transparency, trust, ethics |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `publish_report` — "Pubblica il report"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +2R · 1y |
| Flag accesi | `transparency_report`, `trust_repaired` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La trasparenza riduce asimmetria informativa e può ricostruire fiducia. »* |

#### → Swipe destra (B) · `keep_controlled_message` — "Mantieni messaggi controllati"

| | |
|---|---|
| Effetti diretti | +1M · +1P · 6m |
| Flag accesi | `controlled_narrative` |
| Feedback educativo | *« Controllare il messaggio protegge breve termine, ma può sembrare opacità. »* |

### `rep_book_deal_01` — Contratto per un libro

> Un editore vuole trasformare la tua storia in un libro. Potrebbe consolidare il tuo nome oltre la tua azienda.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor, retired |
| Requisiti | rep. ≥7 · skill ≥4 · almeno uno: `debt_empire_stabilized`, `exit_done`, `newsletter_started`, `professional_ceo`, `public_speaker` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | book, legacy, public_figure |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_honestly` — "Scrivi con onestà"

| | |
|---|---|
| Effetti diretti | -1M · +2R · +1S · 2y |
| Flag accesi | `book_deal`, `authored_book` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Rendere esplicita la propria esperienza può trasformarla in capitale reputazionale trasferibile. »* |

#### → Swipe destra (B) · `ghostwrite_myth` — "Costruisci il mito"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +2R · 1y |
| Flag accesi | `founder_mythology` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Il mito può aumentare status, ma crea aspettative difficili da sostenere. »* |

### `rep_podcast_tour_01` — Tour di podcast

> Una serie di podcast ti invita. Ogni intervista può portare contatti, clienti o critiche.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | rep. ≥6 · almeno uno: `book_deal`, `first_public_post`, `public_speaker`, `viral_visibility` |
| Peso pesca | base **5** |
| Limiti | cooldown **3** · max occorrenze **1** · priorità **A** |
| Tag | podcast, media, network |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_tour` — "Accetti il tour"

| | |
|---|---|
| Effetti diretti | -2M · +3P · +2R · 1y |
| Flag accesi | `podcast_tour`, `media_attention` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« La distribuzione della reputazione aumenta opportunità, ma consuma energia e controllo. »* |

#### → Swipe destra (B) · `select_few` — "Scegli pochi canali"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 6m |
| Flag accesi | `selective_media` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Selezionare i canali preserva coerenza e riduce esposizione inutile. »* |

### `rep_investors_from_brand_01` — Investitori attratti dal nome

> Alcuni investitori non conoscono bene il prodotto, ma conoscono te. Il tuo nome sta diventando garanzia implicita.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor |
| Requisiti | rep. ≥7 · almeno uno: `book_deal`, `media_attention`, `newsletter_started`, `public_founder` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | investors, social_capital, fundraising |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_brand_to_raise` — "Usi il brand per raccogliere capitale"

| | |
|---|---|
| Effetti diretti | -2M · +15P · +1R · 1y |
| Flag accesi | `brand_fundraising`, `investor_pressure` |
| Traiettorie | reputation: +2 · founder: +1 |
| Feedback educativo | *« La reputazione può abbassare il costo di accesso al capitale, ma aumenta responsabilità verso chi si fida. »* |

#### → Swipe destra (B) · `separate_brand_business` — "Separi nome e business"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · +1S · 1y |
| Flag accesi | `brand_business_boundary` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Separare reputazione personale e rischio aziendale protegge entrambi gli asset. »* |

### `rep_advisory_board_01` — Advisory board

> Una società ti offre un posto in advisory board. Non è operativo, ma il tuo nome vale abbastanza da essere pagato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | manager, founder, ceo, investor, retired |
| Requisiti | rep. ≥7 · skill ≥5 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | advisory, network, status |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_board` — "Accetti"

| | |
|---|---|
| Effetti diretti | +6P · +1R · +1S · 1y |
| Flag accesi | `advisory_board_member` |
| Traiettorie | reputation: +2 · corporate: +1 |
| Feedback educativo | *« A un certo livello, la reputazione diventa un asset produttivo anche senza lavoro operativo. »* |

#### → Swipe destra (B) · `decline_conflict` — "Rifiuti per evitare conflitti"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 6m |
| Flag accesi | `avoids_conflict_of_interest` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Non ogni incarico prestigioso migliora il profilo di rischio. »* |

### `rep_private_life_leak_01` — Vita privata esposta

> Una parte della tua vita privata diventa pubblica. Non riguarda direttamente il lavoro, ma il pubblico non distingue più le due cose.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | almeno uno: `book_deal`, `media_attention`, `personal_brand`, `premium_community`, `public_speaker` |
| Peso pesca | base **5** |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | privacy, media, mental_health |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `draw_boundary` — "Tracci un confine netto"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 6m |
| Flag accesi | `privacy_boundary` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La reputazione pubblica richiede confini chiari tra persona, famiglia e mercato. »* |

#### → Swipe destra (B) · `turn_into_content` — "Lo trasformi in contenuto"

| | |
|---|---|
| Effetti diretti | -2M · +6P · +1R · 6m |
| Flag accesi | `personal_life_monetized`, `private_life_leak` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Monetizzare la vulnerabilità può funzionare, ma rende la vita privata parte del business. »* |

### `rep_community_backlash_01` — La community si rivolta

> Le persone che ti sostenevano iniziano a chiedere conto delle promesse. Il problema non sono gli hater: sono quelli che ti credevano.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | almeno uno: `overpromised_course`, `paid_course`, `premium_community`, `questionable_sponsor` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | community, backlash, trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `refund_and_reset` — "Rimborsi e resetti le promesse"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +2R · 1y |
| Flag accesi | `audience_repaired` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Proteggere fiducia può costare capitale immediato. »* |

#### → Swipe destra (B) · `blame_audience` — "Accusi la community di non capire"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -3R · 6m |
| Flag accesi | `audience_betrayed`, `public_backlash` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Quando il modello economico dipende dalla fiducia, tradire la community distrugge il canale. »* |

### `rep_public_scandal_01` — Scandalo pubblico

> Lo scandalo supera la tua cerchia. Non è più una critica: è una narrazione pubblica che rischia di definire il tuo nome.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor, retired |
| Requisiti | almeno uno: `aggressive_public_defense`, `audience_betrayed`, `fake_followers`, `private_life_leak`, `questionable_sponsor`, `unethical_growth` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | scandal, social_death, media |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `full_accountability` — "Assumi responsabilità totale"

| | |
|---|---|
| Effetti diretti | -1M · -6P · -1R · 1y |
| Flag accesi | `public_scandal`, `accountability_path` |
| Traiettorie | ethical: +2 |
| Success check | base 23% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `transparency_report`+15, `crisis_pr_hired`+10 · clamp 5-95% |
| ↳ Se riesce | +2R · 0m · flag: `reputation_recovery_path` |
| ↳ Se fallisce | -1M · -2R · 0m |
| Feedback educativo | *« La responsabilità non elimina il costo reputazionale, ma può evitare la morte sociale. »* |

#### → Swipe destra (B) · `deny_everything` — "Nega tutto"

| | |
|---|---|
| Effetti diretti | -2M · -4P · 6m |
| Flag accesi | `denial_strategy`, `public_scandal` |
| Success check | base 23% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `loyal_audience`+8, `fragile_reputation`-15, `public_backlash`-10 · clamp 5-95% |
| ↳ Se riesce | +1R · 0m |
| ↳ Se fallisce | -4R · 0m · flag: `social_death_risk` |
| Feedback educativo | *« Negare può funzionare solo se hai prove e fiducia residue. Altrimenti accelera il collasso. »* |

### `rep_foundation_signal_01` — Fondazione filantropica

> Puoi creare una fondazione. Potrebbe generare impatto reale o sembrare solo un modo elegante per ripulire il nome.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired, founder |
| Requisiti | patr. ≥60 · rep. ≥6 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | foundation, philanthropy, legacy |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `real_foundation` — "La finanzi seriamente"

| | |
|---|---|
| Effetti diretti | +1M · -12P · +3R · 2y |
| Flag accesi | `real_philanthropy`, `dynasty_respected` |
| Traiettorie | ethical: +3 · reputation: +2 |
| Feedback educativo | *« La filantropia costruisce reputazione solo se il costo è reale e coerente. »* |

#### → Swipe destra (B) · `symbolic_foundation` — "Crei una fondazione simbolica"

| | |
|---|---|
| Effetti diretti | -3P · +1R · 1y |
| Flag accesi | `symbolic_philanthropy` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Il reputation washing può funzionare nel breve, ma è fragile se viene esposto. »* |

### `rep_political_invite_01` — Invito politico

> Un gruppo influente ti propone di entrare nel dibattito pubblico. La reputazione economica può diventare potere politico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥50 · rep. ≥8 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | politics, power, public_trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `enter_public_policy` — "Entri nel dibattito"

| | |
|---|---|
| Effetti diretti | -2M · -5P · +2R · 2y |
| Flag accesi | `policy_public_figure` |
| Traiettorie | reputation: +3 |
| Feedback educativo | *« Quando la reputazione diventa potere pubblico, il rischio non è più solo economico. »* |

#### → Swipe destra (B) · `stay_market_focused` — "Resti fuori dalla politica"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 1y |
| Flag accesi | `politics_avoided` |
| Feedback educativo | *« Evitare arene politiche protegge focus e riduce esposizione sistemica. »* |

### `rep_cancel_wave_01` — Ondata di cancellazione

> La conversazione non riguarda più ciò che hai fatto, ma ciò che rappresenti. Partner e clienti iniziano a prendere distanza.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor, retired |
| Requisiti | almeno uno: `audience_betrayed`, `public_scandal`, `reputation_damage_deepens`, `social_death_risk` |
| Peso pesca | base **8** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | cancel_wave, social_death, crisis |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `retreat_and_rebuild` — "Ti ritiri e ricostruisci"

| | |
|---|---|
| Effetti diretti | +2M · -8P · -1R · 3y |
| Flag accesi | `public_retreat`, `rebuild_reputation` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« A volte il recupero reputazionale richiede tempo, silenzio e perdita economica. »* |

#### → Swipe destra (B) · `counterattack` — "Contrattacchi pubblicamente"

| | |
|---|---|
| Effetti diretti | -2M · -5P · 1y |
| Flag accesi | `polarization_strategy` |
| Traiettorie | reputation: +2 |
| Success check | base 17% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `loyal_audience`+15, `crisis_pr_hired`+5, `public_backlash`-15 · clamp 5-95% |
| ↳ Se riesce | +3P · +1R · 0m · flag: `polarized_but_survived` |
| ↳ Se fallisce | -1M · -5R · 0m · flag: `social_death_triggered` |
| Feedback educativo | *« Polarizzare può salvare una nicchia, ma spesso chiude porte istituzionali. »* |

### `rep_loyal_audience_01` — Nucleo fedele

> Una parte della community non ti segue per moda. Ti difende perché ha visto coerenza nel tempo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | almeno uno: `consistent_content`, `open_community_trust`, `premium_community`, `trust_first_strategy` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | audience, trust, resilience |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `nurture_core` — "Nutri il nucleo fedele"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +2R · 1y |
| Flag accesi | `loyal_audience` |
| Traiettorie | reputation: +2 · ethical: +1 |
| Feedback educativo | *« La fiducia accumulata diventa una riserva reputazionale durante le crisi. »* |

#### → Swipe destra (B) · `scale_beyond_core` — "Cerchi pubblico più grande"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 1y |
| Flag accesi | `broad_audience_push` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Allargare il pubblico aumenta opportunità ma riduce intimità e controllo del messaggio. »* |

### `rep_institutional_brand_01` — Marchio istituzionale

> Il tuo nome può diventare un marchio istituzionale: meno dipendente dalla tua persona, più utile alla dinastia.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired, manager |
| Requisiti | rep. ≥8 · almeno uno: `advisory_board_member`, `authored_book`, `dynasty_respected`, `policy_public_figure`, `real_philanthropy` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | brand, institutional, legacy |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `institutionalize_brand` — "Istituzionalizzi il marchio"

| | |
|---|---|
| Effetti diretti | +1M · +6P · +3R · 2y |
| Flag accesi | `institutional_brand`, `dynasty_reputation_asset` |
| Traiettorie | reputation: +3 |
| Feedback educativo | *« Una reputazione istituzionalizzata è più trasferibile tra generazioni. »* |

#### → Swipe destra (B) · `keep_personal_control` — "Mantieni controllo personale"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +1R · 1y |
| Flag accesi | `brand_depends_on_you` |
| Feedback educativo | *« Un brand troppo legato a una persona è potente, ma fragile alla successione. »* |

### `rep_personal_brand_dependency_01` — Tutto dipende da te

> Ogni opportunità passa dal tuo volto. È efficiente finché sei presente, ma la dinastia non può ereditare la tua energia.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, retired |
| Requisiti | almeno uno: `brand_depends_on_you`, `founder_mythology`, `personal_life_monetized`, `public_founder` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | personal_brand, succession, risk |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_team_brand` — "Costruisci un sistema intorno al nome"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +2R · 2y |
| Flag accesi | `team_brand`, `succession_brand_ready` |
| Traiettorie | ethical: +1 · reputation: +2 |
| Feedback educativo | *« Rendere il brand meno personale lo rende più ereditabile. »* |

#### → Swipe destra (B) · `double_down_persona` — "Raddoppi sulla tua immagine"

| | |
|---|---|
| Effetti diretti | -2M · +8P · +2R · 1y |
| Flag accesi | `persona_overexposed` |
| Traiettorie | reputation: +3 |
| Feedback educativo | *« La massima monetizzazione personale può ridurre la trasferibilità dinastica. »* |

### `rep_heir_public_shadow_01` — L’erede nella tua ombra

> L’erede viene invitato accanto a te. Potrebbe iniziare a ereditare capitale sociale, o restare per sempre “il figlio di”.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, retired |
| Requisiti | rep. ≥7 · erede SÌ |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | heir, reputation, legacy |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `introduce_heir` — "Lo introduci gradualmente"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 2y |
| Flag accesi | `heir_publicly_introduced`, `heir_prepared` |
| Traiettorie | heir: +2 · reputation: +1 |
| Feedback educativo | *« Il capitale reputazionale si trasferisce meglio se l’erede costruisce credibilità prima della successione. »* |

#### → Swipe destra (B) · `protect_heir_privacy` — "Proteggi la sua privacy"

| | |
|---|---|
| Effetti diretti | +1M · 1y |
| Flag accesi | `heir_kept_private` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« Proteggere l’erede riduce esposizione, ma rallenta l’accumulo di capitale sociale. »* |

### `rep_reputation_compound_01` — Interesse composto della fiducia

> Le opportunità arrivano prima che tu le cerchi. Non perché sei più bravo ogni giorno, ma perché il sistema si fida del tuo nome.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | rep. ≥8 · almeno uno: `consistent_content`, `loyal_audience`, `real_philanthropy`, `sponsor_integrity`, `trust_repaired` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | trust, compound, opportunity |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_trust_selectively` — "Usi la fiducia con disciplina"

| | |
|---|---|
| Effetti diretti | +1M · +8P · +2R · 1y |
| Flag accesi | `trust_compound_asset` |
| Traiettorie | reputation: +2 · ethical: +1 |
| Feedback educativo | *« La fiducia accumulata riduce attrito, costo di acquisizione e costo del capitale. »* |

#### → Swipe destra (B) · `cash_in_aggressively` — "La monetizzi aggressivamente"

| | |
|---|---|
| Effetti diretti | -1M · +15P · -1R · 1y |
| Flag accesi | `trust_over_monetized` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Estrarre troppo valore dalla fiducia può consumarla. »* |

### `rep_rebrand_after_damage_01` — Rebranding personale

> Il vecchio racconto non funziona più. Puoi provare a cambiare posizionamento, ma non puoi cancellare la memoria pubblica.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `audience_skepticism`, `family_name_exposed`, `public_retreat`, `public_scandal`, `reputation_damage_deepens` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | rebrand, recovery, identity |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `slow_rebrand` — "Ricostruisci lentamente"

| | |
|---|---|
| Effetti diretti | -4P · +2R · +1S · 2y |
| Flag accesi | `rebranded_reputation` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Il rebranding credibile richiede tempo, prove e coerenza. »* |

#### → Swipe destra (B) · `instant_rebrand` — "Cambi immagine in fretta"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +1R · 6m |
| Flag accesi | `shallow_rebrand` |
| Feedback educativo | *« Un cambio superficiale può sembrare manipolazione se non cambia il comportamento. »* |

### `rep_media_trap_01` — Domanda trappola

> Durante un’intervista ti fanno una domanda pensata per produrre titolo, non comprensione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | almeno uno: `media_attention`, `podcast_tour`, `policy_public_figure`, `public_speaker` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | media, interview, risk |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `answer_carefully` — "Rispondi con cautela"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 3m |
| Flag accesi | `media_trained` |
| Feedback educativo | *« La comunicazione pubblica è una competenza gestionale, non solo carisma. »* |

#### → Swipe destra (B) · `give_strong_quote` — "Dai una frase forte"

| | |
|---|---|
| Effetti diretti | -1M · +2R · 3m |
| Flag accesi | `controversial_quote` |
| Traiettorie | reputation: +2 |
| Success check | base 22% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `media_trained`+10, `aggressive_public_defense`-8 · clamp 5-95% |
| ↳ Se riesce | +1R · 0m · flag: `viral_visibility` |
| ↳ Se fallisce | -2R · 0m · flag: `public_backlash` |
| Feedback educativo | *« Le frasi forti generano attenzione, ma possono separarsi dal contesto. »* |

### `rep_consistency_test_01` — Test di coerenza

> Ti offrono un vantaggio che contraddice ciò che dici pubblicamente. Nessuno lo saprà subito, ma prima o poi qualcuno potrebbe accorgersene.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | rep. ≥6 · almeno uno: `authentic_voice`, `mission_driven_start`, `newsletter_started`, `sponsor_integrity`, `trust_first_strategy` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | consistency, trust, ethics |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_consistent` — "Resti coerente"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +2R · 6m |
| Flag accesi | `consistency_proven` |
| Traiettorie | ethical: +3 · reputation: +1 |
| Feedback educativo | *« La coerenza riduce rischio reputazionale futuro e rafforza fiducia. »* |

#### → Swipe destra (B) · `take_hidden_advantage` — "Prendi il vantaggio"

| | |
|---|---|
| Effetti diretti | -1M · +8P · 6m |
| Flag accesi | `hidden_inconsistency` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Le incoerenze nascoste sono passività reputazionali: non pesano finché non emergono. »* |

### `rep_hidden_inconsistency_exposed_01` — L’incoerenza emerge

> Qualcuno collega le tue parole pubbliche a una scelta privata. La critica non è l’errore: è l’ipocrisia.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor |
| Requisiti | tutti: `hidden_inconsistency` |
| Peso pesca | base **7** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | scandal, integrity, trust |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `own_inconsistency` — "Ammetti l’incoerenza"

| | |
|---|---|
| Effetti diretti | +1M · -2P · -1R · 1y |
| Flag accesi | `integrity_repair` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ammettere incoerenza protegge la possibilità di ricostruire fiducia. »* |

#### → Swipe destra (B) · `spin_story` — "Provi a riscrivere la storia"

| | |
|---|---|
| Effetti diretti | -1M · -3P · 6m |
| Flag accesi | `narrative_manipulation` |
| Success check | base 17% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `loyal_audience`+8, `transparency_report`-8 · clamp 5-95% |
| ↳ Se riesce | +1R · 0m |
| ↳ Se fallisce | -3R · 0m · flag: `public_backlash` |
| Feedback educativo | *« Manipolare il racconto può funzionare nel breve, ma aumenta danno se smentito. »* |

### `rep_social_death_or_recovery_01` — Ultima soglia pubblica

> Se perdi ancora fiducia, non sarà un problema di immagine: nessuno vorrà più lavorare, investire o essere associato a te.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor, retired |
| Requisiti | rep. ≤2 · almeno uno: `public_scandal`, `reputation_damage_deepens`, `social_death_risk`, `social_death_triggered` |
| Peso pesca | base **10** |
| Limiti | cooldown **2** · max occorrenze **1** · priorità **A** |
| Tag | social_death, recovery, crisis |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_long_exile` — "Accetti un lungo esilio pubblico"

| | |
|---|---|
| Effetti diretti | +2M · -10P · +2R · 5y |
| Flag accesi | `reputation_exile`, `survived_social_death` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Alcuni recuperi richiedono anni e perdita economica reale. »* |

#### → Swipe destra (B) · `gamble_on_comeback` — "Tentativo disperato di comeback"

| | |
|---|---|
| Effetti diretti | -2M · -5P · 1y |
| Flag accesi | `desperate_comeback` |
| Traiettorie | reputation: +2 |
| Success check | base 13% · mod stat: skills×4, reputation×4, socialClass×1 · mod flag: `loyal_audience`+12, `public_retreat`+8, `crisis_pr_hired`+5 · clamp 5-95% |
| ↳ Se riesce | +3R · 0m · flag: `comeback_story` |
| ↳ Se fallisce | -1M · -5R · 0m · flag: `social_death_triggered` |
| Feedback educativo | *« Quando la reputazione è quasi a zero, la volatilità domina ogni scelta. »* |

### `rep_success_as_institution_01` — Il nome lavora per te

> Il cognome apre porte anche quando non sei presente. La reputazione è diventata infrastruttura dinastica.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, consolidation |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥70 · rep. ≥9 · almeno uno: `dynasty_reputation_asset`, `institutional_brand`, `real_philanthropy`, `trust_compound_asset` |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | institutional, trust, dynasty |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `transfer_to_dynasty` — "La trasferisci alla dinastia"

| | |
|---|---|
| Effetti diretti | +1M · +8P · +2R · 2y |
| Flag accesi | `reputation_dinasty_asset`, `succession_brand_ready` |
| Traiettorie | heir: +2 · reputation: +2 |
| Feedback educativo | *« Il massimo valore della reputazione è quando diventa trasferibile e non dipende da una sola persona. »* |

#### → Swipe destra (B) · `use_for_personal_power` — "La usi per potere personale"

| | |
|---|---|
| Effetti diretti | -2M · +12P · +1R · 1y |
| Flag accesi | `personal_power_peak` |
| Traiettorie | reputation: +3 |
| Feedback educativo | *« Il potere personale può crescere più velocemente del capitale dinastico, ma resta meno ereditabile. »* |

### `rep_bridge_from_corporate_01` — Volto della compagnia

> L’azienda vuole che tu diventi il volto pubblico di una nuova iniziativa. Il progetto è corporate, ma il nome che crescerà sarà il tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, ceo, employee |
| Requisiti | rep. ≥5 · almeno uno: `executive_role`, `visible_project`, `professional_ceo`, `industry_talk` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | corporate, media, public_profile |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `become_face` — "Accetti visibilità"

| | |
|---|---|
| Effetti diretti | -1M · +2R · +1S · 1y |
| Flag accesi | `corporate_public_face`, `personal_brand` |
| Traiettorie | reputation: +3 · corporate: +1 |
| Feedback educativo | *« La reputazione costruita dentro un’organizzazione può diventare capitale personale. »* |

#### → Swipe destra (B) · `stay_operator` — "Resti operativo dietro le quinte"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 1y |
| Flag accesi | `operator_identity` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Non ogni carriera di valore richiede esposizione pubblica. »* |

### `rep_bridge_from_founder_01` — Founder mediatico

> I media non raccontano più solo l’azienda: raccontano te. La startup diventa una parte della tua identità pubblica.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | rep. ≥6 · almeno uno: `exit_done`, `media_attention`, `public_founder`, `startup_success`, `vc_backed` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | founder, media, personal_brand |
| Storyline | `reputation_as_capital` |

**Scelte:**

#### ← Swipe sinistra (A) · `embrace_media_founder` — "Abbracci il ruolo pubblico"

| | |
|---|---|
| Effetti diretti | -2M · +4P · +2R · 1y |
| Flag accesi | `personal_brand`, `public_founder`, `media_attention` |
| Traiettorie | reputation: +3 · founder: +1 |
| Feedback educativo | *« Il founder mediatico raccoglie più capitale sociale, ma diventa più esposto agli errori. »* |

#### → Swipe destra (B) · `keep_company_center` — "Metti l’azienda al centro"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 1y |
| Flag accesi | `company_over_persona` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ridurre la personalizzazione può rendere l’azienda meno fragile al tuo destino pubblico. »* |

### `heir_inheritance_shock_01` — Il capitale arriva prima delle competenze

> Ti ritrovi con un patrimonio che non hai costruito. Tutti ti trattano come adulto, ma nessuno ti ha spiegato davvero cosa possiedi.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee |
| Requisiti | patr. ≥60 · skill ≤2 |
| Peso pesca | base **8** · +5 se flag `succession_recent` · +3 se patrimony >= 80 · +4 se flag `sheltered_inheritor` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | inheritance, privilege, skills |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `act_like_owner` — "Ti comporti subito da proprietario"

| | |
|---|---|
| Effetti diretti | -1M · +1R · 1y |
| Flag accesi | `wealthy_heir_identity`, `unearned_confidence` |
| Traiettorie | heir: +3 |
| Feedback educativo | *« Il controllo formale di un patrimonio non equivale alla capacità di gestirlo. »* |

#### → Swipe destra (B) · `ask_for_map` — "Chiedi una mappa completa del patrimonio"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1S · 1y |
| Flag accesi | `asset_map_requested`, `humble_heir` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« Capire cosa possiedi è il primo passo per non distruggerlo. »* |

### `heir_asset_map_01` — La mappa del patrimonio

> Scopri che la famiglia è ricca, ma non tutta la ricchezza è disponibile: immobili, quote, società, debiti, vincoli.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, investor, unemployed |
| Requisiti | patr. ≥60 · almeno uno: `asset_map_requested`, `wealthy_heir_identity` |
| Peso pesca | base **7** · +5 se flag `asset_map_requested` · +3 se skills <= 2 · +3 se flag `well_prepared_inheritor` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | assets, liquidity, illiquidity |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `study_structure` — "Studi la struttura prima di muoverti"

| | |
|---|---|
| Effetti diretti | -1M · +2S · 1y |
| Flag accesi | `understands_asset_structure` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« La ricchezza illiquida può sembrare sicurezza, ma non paga spese urgenti. »* |

#### → Swipe destra (B) · `focus_number` — "Guardiamo solo il totale"

| | |
|---|---|
| Effetti diretti | +1M · +1R · -1S · 6m |
| Flag accesi | `headline_wealth_focus` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Guardare solo il patrimonio totale nasconde liquidità, debiti e rischi. »* |

### `heir_living_off_capital_01` — Vivere di rendita

> Il patrimonio produce abbastanza da non farti sentire urgenza. Per la prima volta puoi scegliere di non fare nulla.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee, investor |
| Requisiti | patr. ≥60 · skill ≤4 · almeno uno: `wealthy_heir_identity`, `humble_heir`, `headline_wealth_focus`, `asset_map_requested` |
| Peso pesca | base **7** · +4 se flag `wealthy_heir_identity` · +3 se flag `headline_wealth_focus` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | lifestyle, privilege, cashflow |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `enjoy_rent` — "Ti godi la rendita"

| | |
|---|---|
| Effetti diretti | +2M · -6P · -1S · 2y |
| Flag accesi | `passive_heir`, `lifestyle_inflation` |
| Traiettorie | heir: +3 |
| Feedback educativo | *« Vivere di patrimonio senza disciplina può trasformare il capitale in consumo. »* |

#### → Swipe destra (B) · `set_allowance` — "Ti imponi un budget personale"

| | |
|---|---|
| Effetti diretti | -1M · +2P · +1S · 1y |
| Flag accesi | `personal_budget`, `stewardship_mindset` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« Un budget non limita la ricchezza: protegge la libertà futura. »* |

### `heir_elite_education_01` — Educazione d’élite tardiva

> Puoi entrare in un programma riservato a eredi, manager e giovani proprietari. Costa molto, ma ti mette davanti a persone che parlano la lingua del capitale.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee |
| Requisiti | patr. ≥50 · skill ≤4 · almeno uno: `humble_heir`, `asset_map_requested`, `wealthy_heir_identity`, `unprepared_successor` |
| Peso pesca | base **6** · +3 se flag `humble_heir` · +3 se flag `heir_prepared` · +2 se reputation >= 6 · +3 se flag `well_prepared_inheritor` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | education, class, skills |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `attend_program` — "Frequenta il programma"

| | |
|---|---|
| Effetti diretti | -1M · -10P · +1R · +3S · 2y |
| Flag accesi | `elite_wealth_education`, `financially_literate` |
| Traiettorie | heir: +1 · corporate: +1 |
| Feedback educativo | *« Il capitale umano è una forma di protezione patrimoniale. »* |

#### → Swipe destra (B) · `skip_school` — "Rifiuti: non vuoi tornare studente"

| | |
|---|---|
| Effetti diretti | +1M · +2P · -1S · 1y |
| Flag accesi | `education_avoided`, `unprepared_successor` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Rimandare la formazione può rendere più costosi gli errori futuri. »* |

### `heir_family_advisor_01` — Il consulente storico

> Il consulente che seguiva la famiglia da anni ti offre continuità. Sa tutto del patrimonio, forse anche troppo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, investor, unemployed |
| Requisiti | patr. ≥50 |
| Peso pesca | base **6** · +4 se flag `succession_recent` · +3 se flag `asset_map_requested` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | advisor, trust, governance |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `keep_advisor` — "Lo confermi"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 1y |
| Flag accesi | `legacy_advisor_kept` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« La continuità riduce il caos, ma può nascondere dipendenze e costi non discussi. »* |

#### → Swipe destra (B) · `audit_advisor` — "Chiedi una verifica indipendente"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1S · 1y |
| Flag accesi | `advisor_audited` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La fiducia non esclude il controllo: una verifica può prevenire conflitti d’interesse. »* |

### `heir_expensive_friends_01` — Amici costosi

> Il tuo nuovo giro considera normale spendere molto per essere nel posto giusto. La reputazione cresce, ma il conto si svuota.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee, investor |
| Requisiti | patr. ≥50 · almeno uno: `wealthy_heir_identity`, `passive_heir`, `lifestyle_inflation`, `headline_wealth_focus` |
| Peso pesca | base **6** · +4 se flag `lifestyle_inflation` · +2 se reputation >= 6 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **B** |
| Tag | status_consumption, social_capital |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `follow_circle` — "Segui il ritmo"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · 1y |
| Flag accesi | `status_circle`, `status_consumption` |
| Traiettorie | reputation: +1 · heir: +2 |
| Feedback educativo | *« Lo status può sembrare investimento sociale, ma spesso è consumo mascherato. »* |

#### → Swipe destra (B) · `set_boundaries` — "Metti dei limiti"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -1R · +1S · 1y |
| Flag accesi | `social_boundaries` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Proteggere il capitale può costare appartenenza sociale. »* |

### `heir_illiquid_rich_01` — Ricco sulla carta

> Il patrimonio familiare è alto, ma una spesa urgente rivela un problema: possiedi molto, hai poca liquidità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo, unemployed |
| Requisiti | patr. ≥70 · almeno uno: `headline_wealth_focus`, `wealth_concentrated`, `passive_heir`, `expensive_traditions`, `status_home` |
| Peso pesca | base **8** · +5 se flag `headline_wealth_focus` · +4 se flag `wealth_concentrated` · +3 se flag `passive_heir` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | illiquidity, cashflow, wealth |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_quickly` — "Vendi un asset in fretta"

| | |
|---|---|
| Effetti diretti | +1M · -8P · -1R · 6m |
| Flag accesi | `forced_asset_sale` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« Vendere in fretta trasforma l’illiquidità in perdita. »* |

#### → Swipe destra (B) · `build_liquidity_plan` — "Costruisci un piano di liquidità"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1S · 1y |
| Flag accesi | `liquidity_plan` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La liquidità pianificata costa meno della liquidità cercata in emergenza. »* |

### `heir_trust_restrictions_01` — Il patrimonio non è tutto tuo

> Scopri che parte del patrimonio è vincolata da patti familiari. Puoi usarlo, ma non liberamente.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, investor, unemployed |
| Requisiti | patr. ≥60 |
| Peso pesca | base **5** · +4 se flag `succession_recent` · +3 se flag `family_office` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | trust, governance, inheritance |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `respect_rules` — "Rispetti i vincoli"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 1y |
| Flag accesi | `respects_family_governance` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« I vincoli possono sembrare limiti, ma proteggono il patrimonio da decisioni impulsive. »* |

#### → Swipe destra (B) · `challenge_rules` — "Provi a forzarli"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -2R · 1y |
| Flag accesi | `governance_conflict` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Rendere liquido il capitale può danneggiare fiducia e governance familiare. »* |

### `heir_first_investment_choice_01` — La prima decisione d’investimento

> Devi decidere dove allocare una parte del capitale. Per la prima volta il rischio non è teorico.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, investor, unemployed |
| Requisiti | patr. ≥40 · almeno uno: `wealthy_heir_identity`, `humble_heir`, `asset_map_requested`, `elite_wealth_education`, `education_avoided` |
| Peso pesca | base **7** · +2 se flag `financially_literate` · +3 se flag `unprepared_successor` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | risk, financial_literacy, advisor |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `simple_portfolio` — "Scegli strumenti semplici e diversificati"

| | |
|---|---|
| Effetti diretti | +3P · +1S · 1y |
| Flag accesi | `simple_diversified_portfolio`, `diversified` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La semplicità spesso batte la sofisticazione quando le competenze sono ancora basse. »* |

#### → Swipe destra (B) · `complex_deal` — "Scegli l’investimento più sofisticato"

| | |
|---|---|
| Effetti diretti | -1M · 1y |
| Flag accesi | `complex_investment_attempt` |
| Traiettorie | heir: +2 · leverage: +1 |
| Success check | base 5% · mod stat: skills×5, reputation×2, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +12P · +1R · 0m |
| ↳ Se fallisce | -1M · -12P · -1R · 0m · flag: `burned_by_complexity` |
| Feedback educativo | *« Complessità e rendimento promesso non sono la stessa cosa. »* |

### `heir_aggressive_advisor_01` — Il gestore brillante

> Un gestore patrimoniale ti propone un prodotto esclusivo. Usa parole tecniche, rendimenti passati e accesso limitato.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, investor, unemployed |
| Requisiti | patr. ≥60 · skill ≤5 · almeno uno: `headline_wealth_focus`, `unprepared_successor`, `complex_investment_attempt`, `legacy_advisor_kept`, `passive_heir` |
| Peso pesca | base **7** · +4 se flag `complex_investment_attempt` · +5 se flag `unprepared_successor` · +2 se reputation >= 6 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | advisor, risk, complexity |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `sign_private_deal` — "Firmi"

| | |
|---|---|
| Effetti diretti | +1M · 1y |
| Flag accesi | `advisor_dependent`, `opaque_product` |
| Traiettorie | heir: +2 |
| Success check | base 5% · mod stat: skills×5, reputation×1, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m |
| ↳ Se fallisce | -2M · -18P · -1R · 0m · flag: `advisor_loss` |
| Feedback educativo | *« Delegare senza capire può trasformare il consulente nel vero proprietario del rischio. »* |

#### → Swipe destra (B) · `ask_for_plain_terms` — "Chiedi spiegazioni semplici"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 6m |
| Flag accesi | `demands_plain_terms` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Se un investimento non può essere spiegato chiaramente, il rischio probabilmente non è chiaro neanche a te. »* |

### `heir_private_tutor_01` — Mentore severo

> Un vecchio imprenditore di famiglia accetta di farti da mentore, ma non ha intenzione di trattarti come speciale.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed, investor |
| Requisiti | patr. ≥50 · almeno uno: `burned_by_complexity`, `advisor_loss`, `humble_heir`, `learned_from_wealth_mistake` |
| Peso pesca | base **6** · +3 se flag `humble_heir` · +4 se flag `burned_by_complexity` · +5 se flag `advisor_loss` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | mentor, skills, discipline |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_mentor` — "Accetti disciplina e umiliazione"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +3S · 2y |
| Flag accesi | `strict_mentor`, `earned_competence` |
| Traiettorie | heir: +1 · corporate: +1 |
| Feedback educativo | *« Il capitale più difficile da ereditare è la disciplina. »* |

#### → Swipe destra (B) · `reject_mentor` — "Rifiuti: non devi dimostrare nulla"

| | |
|---|---|
| Effetti diretti | +2M · -1R · -1S · 1y |
| Flag accesi | `rejects_discipline`, `entitlement_risk` |
| Traiettorie | heir: +3 |
| Feedback educativo | *« Evitare feedback duri protegge l’ego, ma può lasciare intatta l’incompetenza. »* |

### `heir_family_board_01` — Il consiglio di famiglia

> La famiglia propone un consiglio per decidere investimenti, distribuzioni e regole. Perderesti libertà, ma guadagneresti struttura.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥70 · almeno uno: `governance_conflict`, `family_tension`, `succession_recent`, `hidden_wealth_loss` |
| Peso pesca | base **7** · +5 se flag `governance_conflict` · +3 se flag `succession_recent` · +3 se flag `family_office` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | family_governance, succession, conflict |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_family_board` — "Accetti il consiglio"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · +1S · 1y |
| Flag accesi | `family_board`, `governance_culture` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« La governance riduce arbitrio individuale e aumenta continuità. »* |

#### → Swipe destra (B) · `keep_control` — "Mantieni controllo personale"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `centralized_heir_control` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Il controllo totale accelera decisioni e concentra errori. »* |

### `heir_lifestyle_inflation_01` — La casa giusta

> Comprare una casa simbolica ti metterebbe finalmente allo stesso livello degli altri. È un asset, certo. Ma soprattutto è un messaggio.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo, unemployed |
| Requisiti | patr. ≥50 · almeno uno: `status_circle`, `status_consumption`, `passive_heir`, `lifestyle_inflation` |
| Peso pesca | base **6** · +5 se flag `status_circle` · +3 se flag `passive_heir` · +2 se reputation >= 7 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **B** |
| Tag | lifestyle_inflation, status_consumption |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_status_home` — "Comprala"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +2R · 1y |
| Flag accesi | `status_home`, `lifestyle_inflation` |
| Traiettorie | reputation: +1 · heir: +2 |
| Feedback educativo | *« Non ogni acquisto grande è investimento: a volte è consumo di status travestito da asset. »* |

#### → Swipe destra (B) · `avoid_status_purchase` — "Rimani liquido"

| | |
|---|---|
| Effetti diretti | -1M · +3P · -1R · +1S · 6m |
| Flag accesi | `status_purchase_avoided`, `liquidity_plan` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Rinunciare allo status può aumentare opzioni future. »* |

### `heir_concentrated_company_01` — Tutto nell’azienda di famiglia

> Gran parte del patrimonio dipende da una sola azienda. Finché va bene sembri invincibile. Se cade, cade tutto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, ceo, founder |
| Requisiti | patr. ≥70 · almeno uno: `family_business_inherited`, `wealth_concentrated`, `headline_wealth_focus` |
| Peso pesca | base **8** · +5 se flag `wealth_concentrated` · +3 se flag `headline_wealth_focus` · +4 se flag `family_business_inherited` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | concentration, family_business, risk |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `diversify_family_wealth` — "Vendi una quota e diversifichi"

| | |
|---|---|
| Effetti diretti | +1M · -4P · -1R · +1S · 1y |
| Flag accesi | `diversified`, `reduced_concentration` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Diversificare può sembrare rinunciare a potenziale, ma protegge la sopravvivenza. »* |

#### → Swipe destra (B) · `double_down_family_business` — "Raddoppi sull’azienda"

| | |
|---|---|
| Effetti diretti | -1M · +1R · 1y |
| Flag accesi | `wealth_concentrated`, `family_business_bet` |
| Traiettorie | heir: +2 · founder: +1 |
| Success check | base 15% · mod stat: skills×5, reputation×2, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +18P · +1R · 0m |
| ↳ Se fallisce | -2M · -22P · -2R · 0m · flag: `concentration_loss` |
| Feedback educativo | *« La concentrazione può creare dinastie, ma anche distruggerle. »* |

### `heir_status_maintenance_01` — Mantenere il tenore di famiglia

> La famiglia si aspetta vacanze, scuole, eventi, donazioni e abitudini da classe alta. Nessuno le chiama spese: le chiamano tradizione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo, unemployed |
| Requisiti | patr. ≥50 · almeno uno: `status_home`, `status_circle`, `lifestyle_inflation`, `family_pressure` |
| Peso pesca | base **5** · +3 se flag `family_pressure` · +4 se flag `lifestyle_inflation` · +3 se flag `status_home` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **B** |
| Tag | family_expectations, lifestyle, cashflow |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `maintain_lifestyle` — "Mantieni tutto"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +1R · 1y |
| Flag accesi | `expensive_traditions` |
| Traiettorie | heir: +2 · reputation: +1 |
| Feedback educativo | *« Le spese ricorrenti di status possono diventare obblighi invisibili. »* |

#### → Swipe destra (B) · `cut_traditions` — "Tagli le tradizioni costose"

| | |
|---|---|
| Effetti diretti | -1M · +4P · -2R · 1y |
| Flag accesi | `traditions_cut` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ridurre costi fissi protegge capitale, ma può ferire identità e reputazione. »* |

### `heir_sell_sentimental_asset_01` — L’asset sentimentale

> Una proprietà storica della famiglia potrebbe essere venduta. Libererebbe capitale, ma per alcuni sarebbe un tradimento.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥40 · almeno uno: `cashflow_pressure`, `forced_asset_sale`, `headline_wealth_focus`, `liquidity_plan` |
| Peso pesca | base **5** · +5 se flag `forced_asset_sale` · +3 se patrimony <= 50 |
| Limiti | cooldown **7** · max occorrenze **1** · priorità **C** |
| Tag | illiquidity, family, sentiment |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_asset` — "La vendi"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -2R · 1y |
| Flag accesi | `sentimental_asset_sold` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« La liquidità può salvare una dinastia, ma non ogni asset ha solo valore economico. »* |

#### → Swipe destra (B) · `keep_asset` — "La tieni"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · 1y |
| Flag accesi | `sentimental_asset_kept` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Mantenere asset illiquidi protegge identità, ma può ridurre flessibilità finanziaria. »* |

### `heir_dynastic_emergency_liquidity_01` — Riserva dinastica

> Puoi destinare parte del patrimonio a una riserva intoccabile per crisi familiari, tasse, cause e transizioni.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo |
| Requisiti | patr. ≥50 · almeno uno: `liquidity_plan`, `family_board`, `emergency_fund`, `forced_asset_sale`, `tax_handled` |
| Peso pesca | base **6** · +4 se flag `liquidity_plan` · +3 se flag `family_board` · +3 se flag `emergency_fund` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | emergency_fund, liquidity, governance |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_reserve` — "Crea la riserva"

| | |
|---|---|
| Effetti diretti | +2M · -5P · +1S · 1y |
| Flag accesi | `dynastic_reserve`, `emergency_fund` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una riserva riduce rendimento immediato, ma aumenta sopravvivenza intergenerazionale. »* |

#### → Swipe destra (B) · `keep_all_invested` — "Tieni tutto investito"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 6m |
| Flag accesi | `no_dynastic_reserve` |
| Traiettorie | heir: +1 · leverage: +1 |
| Feedback educativo | *« Restare sempre investiti massimizza rendimento atteso, ma riduce capacità di assorbire shock. »* |

### `heir_family_office_seed_01` — Il family office embrionale

> Il patrimonio è abbastanza grande da richiedere una struttura. Non basta più decidere bene: serve un sistema che decida bene anche senza di te.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, founder, retired |
| Requisiti | patr. ≥80 · skill ≥4 |
| Peso pesca | base **7** · +4 se flag `family_board` · +4 se flag `earned_competence` · +3 se flag `diversified` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family_office, governance, wealth_structure |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_family_office` — "Crei un family office"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · +1S · 2y |
| Flag accesi | `family_office`, `institutionalized_wealth` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« La ricchezza estrema richiede processi, non solo intuito individuale. »* |

#### → Swipe destra (B) · `stay_personal_control` — "Continui a gestire personalmente"

| | |
|---|---|
| Effetti diretti | -2M · +3P · 1y |
| Flag accesi | `key_person_wealth_risk` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Quando tutto dipende da una sola persona, la successione resta fragile. »* |

### `heir_public_expectation_01` — L’erede sul palco

> Ti invitano a parlare non per ciò che hai fatto, ma per il cognome che porti. Può essere un trampolino o una trappola.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, investor, founder, ceo |
| Requisiti | patr. ≥60 · rep. ≥5 |
| Peso pesca | base **5** · +4 se flag `dynasty_respected` · +4 se flag `family_name_exposed` · +2 se flag `public_founder` |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **B** |
| Tag | reputation, inheritance, public_role |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_stage` — "Accetti il palco"

| | |
|---|---|
| Effetti diretti | -1M · +2R · 6m |
| Flag accesi | `heir_public_role` |
| Traiettorie | reputation: +2 · heir: +1 |
| Feedback educativo | *« La reputazione ereditata può aprire porte, ma espone alla domanda: cosa hai fatto tu? »* |

#### → Swipe destra (B) · `decline_stage` — "Rifiuti finché non hai risultati tuoi"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 1y |
| Flag accesi | `private_competence_building` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Rinunciare alla visibilità può proteggere credibilità futura. »* |

### `heir_work_contempt_01` — Il lavoro sembra opzionale

> Quando il denaro non manca, il lavoro può sembrare una scelta da persone meno fortunate. Ma senza lavoro, le competenze non crescono.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee |
| Requisiti | patr. ≥60 · skill ≤3 · almeno uno: `passive_heir`, `rejects_discipline`, `wealthy_heir_identity` |
| Peso pesca | base **6** · +5 se flag `passive_heir` · +4 se flag `rejects_discipline` · +3 se flag `sheltered_inheritor` |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **B** |
| Tag | privilege_trap, work, skills |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `avoid_work` — "Eviti lavori ordinari"

| | |
|---|---|
| Effetti diretti | +1M · -3P · -1R · -1S · 2y |
| Flag accesi | `work_avoidance`, `privilege_trap` |
| Traiettorie | heir: +3 |
| Feedback educativo | *« Il privilegio può proteggerti dal bisogno, ma anche dalla crescita. »* |

#### → Swipe destra (B) · `take_real_role` — "Accetti un ruolo reale"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +2S · 2y |
| Flag accesi | `earned_role` |
| Traiettorie | corporate: +1 · ethical: +1 |
| Feedback educativo | *« Assumere responsabilità trasforma capitale ereditato in competenza. »* |

### `heir_first_big_mistake_01` — Il primo errore grosso

> Una decisione presa con troppa sicurezza produce una perdita che non puoi più ignorare.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo, unemployed |
| Requisiti | patr. ≥40 · almeno uno: `advisor_dependent`, `complex_investment_attempt`, `passive_heir`, `unearned_confidence` |
| Peso pesca | base **8** · +5 se flag `advisor_dependent` · +4 se flag `passive_heir` · +4 se flag `unprepared_successor` · +3 se skills <= 3 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | failure, learning, wealth |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `admit_mistake` — "Ammetti l’errore e studi"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +2S · 1y |
| Flag accesi | `learned_from_wealth_mistake` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una perdita può diventare competenza solo se viene studiata. »* |

#### → Swipe destra (B) · `hide_loss` — "Nascondi la perdita alla famiglia"

| | |
|---|---|
| Effetti diretti | -2M · -4P · -1R · 6m |
| Flag accesi | `hidden_wealth_loss` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Nascondere perdite protegge l’immagine nel breve, ma aumenta fragilità futura. »* |

### `heir_recovery_study_01` — Ricostruire l’autorità

> Dopo l’errore, puoi fingere che sia stato un incidente o costruire davvero la competenza che ti mancava.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo, unemployed |
| Requisiti | almeno uno: `advisor_loss`, `concentration_loss`, `hidden_wealth_loss`, `learned_from_wealth_mistake` |
| Peso pesca | base **7** · +5 se flag `learned_from_wealth_mistake` · +3 se flag `hidden_wealth_loss` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | learning, credibility, stewardship |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `structured_learning` — "Segui un percorso strutturato"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +3S · 2y |
| Flag accesi | `financially_literate`, `earned_competence` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La competenza finanziaria riduce dipendenza da fortuna e consulenti. »* |

#### → Swipe destra (B) · `move_on_fast` — "Vai avanti senza pensarci"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `unprocessed_wealth_mistake` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Non elaborare un errore aumenta la probabilità di ripeterlo. »* |

### `heir_tax_bill_01` — La tassa dimenticata

> Una tassa o un costo successorio arriva quando pensavi che il passaggio fosse chiuso. La ricchezza lorda non era ricchezza disponibile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥50 |
| Peso pesca | base **6** · +3 se flag `headline_wealth_focus` · +5 se flag `no_dynastic_reserve` · +4 se flag `succession_recent` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | taxes, liquidity, inheritance |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_from_reserve` — "Usi la riserva"

| | |
|---|---|
| Effetti diretti | +1M · -3P · 6m |
| Flag accesi | `tax_handled` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le riserve esistono per evitare vendite forzate nei momenti peggiori. »* |

#### → Swipe destra (B) · `sell_under_pressure` — "Vendi in fretta"

| | |
|---|---|
| Effetti diretti | -1M · -8P · -1R · 6m |
| Flag accesi | `forced_asset_sale` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« I costi non pianificati trasformano patrimoni illiquidi in perdite reali. »* |

### `heir_inheritance_dispute_01` — Eredità contesa

> Un ramo della famiglia contesta la gestione. Non è solo una disputa legale: è una lotta per definire chi possiede il futuro.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥60 · almeno uno: `succession_recent`, `governance_conflict`, `centralized_heir_control`, `excluded_family_members` |
| Peso pesca | base **7** · +5 se flag `succession_ignored` · +4 se flag `governance_conflict` · +3 se flag `centralized_heir_control` |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **A** |
| Tag | inheritance, family_conflict, governance |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `mediate_family` — "Medi con concessioni"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · 2y |
| Flag accesi | `family_conflict_mediated` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Conflitti familiari risolti presto costano, ma proteggono continuità. »* |

#### → Swipe destra (B) · `fight_in_court` — "Vai allo scontro legale"

| | |
|---|---|
| Effetti diretti | -2M · -4P · -2R · 2y |
| Flag accesi | `family_legal_war` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« La ricchezza senza governance può essere consumata dalla famiglia stessa. »* |

### `heir_strategic_marriage_01` — Matrimonio strategico

> Una relazione entra anche nelle conversazioni di famiglia. Non è solo amore: è network, patrimonio, reputazione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo |
| Requisiti | patr. ≥50 · rep. ≥5 |
| Peso pesca | base **4** · +3 se flag `status_circle` · +3 se flag `social_capital` · +3 se reputation >= 7 |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **C** |
| Tag | marriage, social_capital, reputation |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `strategic_match` — "Accetti la logica dell’alleanza"

| | |
|---|---|
| Effetti diretti | -2M · +4P · +2R · 2y |
| Flag accesi | `strategic_marriage` |
| Traiettorie | reputation: +1 · heir: +1 |
| Feedback educativo | *« Le alleanze sociali possono aumentare capitale, ma trasformano vita privata in infrastruttura dinastica. »* |

#### → Swipe destra (B) · `keep_personal_life_private` — "Proteggi la scelta personale"

| | |
|---|---|
| Effetti diretti | +2M · -1R · 1y |
| Flag accesi | `private_family_choice` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Separare vita privata e capitale protegge salute mentale ma riduce vantaggi sociali. »* |

### `heir_divorce_cost_01` — Separazione costosa

> La relazione si rompe. Ora sentimenti, reputazione e patrimonio entrano nello stesso fascicolo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo |
| Requisiti | patr. ≥40 · almeno uno: `private_family_choice`, `strategic_marriage` |
| Peso pesca | base **4** · +4 se flag `strategic_marriage` · +3 se flag `family_neglected` · +3 se mentalHealth <= 3 |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **C** |
| Tag | divorce, legal_risk, wealth |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `settle_fairly` — "Chiudi con un accordo equo"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +1R · 1y |
| Flag accesi | `fair_separation` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Un accordo costoso può essere meno distruttivo di una guerra lunga. »* |

#### → Swipe destra (B) · `fight_publicly` — "Combatti pubblicamente"

| | |
|---|---|
| Effetti diretti | -2M · -5P · -2R · 2y |
| Flag accesi | `public_family_conflict` |
| Traiettorie | reputation: -1 |
| Feedback educativo | *« Il costo reputazionale di un conflitto può superare il costo economico. »* |

### `heir_name_funded_startup_01` — Startup col cognome

> Puoi fondare una startup con capitale familiare. Gli altri devono convincere investitori; tu puoi iniziare domani.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed, investor |
| Requisiti | patr. ≥50 · skill ≤5 |
| Peso pesca | base **6** · +3 se flag `early_founder_intent` · +2 se flag `status_circle` · +3 se flag `earned_competence` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | founder, privilege, capital |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `fund_with_family_money` — "La finanzi con soldi di famiglia"

| | |
|---|---|
| Effetti diretti | -1M · -12P · +1R · 2y |
| Flag accesi | `startup_founded`, `family_funded_startup` |
| Traiettorie | founder: +3 · heir: +1 |
| Nuovo status | `founder` |
| Feedback educativo | *« Il capitale familiare riduce attrito iniziale, ma può nascondere assenza di validazione. »* |

#### → Swipe destra (B) · `validate_before_money` — "Validi prima il problema"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +2S · 1y |
| Flag accesi | `customer_validation_first` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Il denaro accelera solo ciò che è già orientato nella direzione giusta. »* |

### `heir_family_funded_failure_01` — Il fallimento pagato dalla famiglia

> La startup non cresce. Il problema non è solo fallire: è aver bruciato capitale che non era davvero tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | skill ≤5 · almeno uno: `family_funded_startup` |
| Peso pesca | base **7** · +5 se flag `family_funded_startup` · -2 se flag `customer_validation_first` · +4 se skills <= 3 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | startup, failure, family_capital |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `close_and_report` — "Chiudi e rendiconti alla famiglia"

| | |
|---|---|
| Effetti diretti | -1M · -8P · -1R · +2S · 1y |
| Flag accesi | `failed_startup`, `accountable_failure`, `learned_from_failure` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Rendicontare un fallimento trasforma perdita economica in apprendimento istituzionale. »* |

#### → Swipe destra (B) · `raise_more_family_money` — "Chiedi altri fondi"

| | |
|---|---|
| Effetti diretti | -1M · 1y |
| Flag accesi | `family_capital_at_risk` |
| Traiettorie | founder: +2 · heir: +2 |
| Success check | base 5% · mod stat: skills×5, reputation×2, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m |
| ↳ Se fallisce | -2M · -18P · -2R · 0m · flag: `family_funded_loss` |
| Feedback educativo | *« Raddoppiare su un errore può salvare un progetto o amplificare la perdita. »* |

### `heir_renounce_privilege_01` — Rinunciare al vantaggio

> Ti chiedi se tutto ciò che ottieni sia davvero tuo. Puoi rifiutare parte del vantaggio e costruirti una traiettoria più autonoma.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed |
| Requisiti | patr. ≥50 |
| Peso pesca | base **4** · +4 se flag `rebellious_identity` · +3 se flag `humble_heir` · +3 se flag `private_competence_building` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | privilege, ethics, skills |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `step_out` — "Esci dal perimetro familiare"

| | |
|---|---|
| Effetti diretti | +1M · -10P · -1R · +2S · 2y |
| Flag accesi | `self_made_attempt` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Ridurre il privilegio può aumentare competenza e identità, ma costa sicurezza. »* |

#### → Swipe destra (B) · `use_privilege_consciously` — "Usi il vantaggio con consapevolezza"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 1y |
| Flag accesi | `conscious_privilege_use`, `stewardship_mindset` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« Il privilegio non sparisce: può essere negato, sprecato o gestito responsabilmente. »* |

### `heir_elegant_decline_01` — Decadenza elegante

> Nessun singolo errore ha distrutto la famiglia. Solo anni di spese, rinvii e sicurezza apparente.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, unemployed, retired |
| Requisiti | patr. ≥30 · almeno uno: `expensive_traditions`, `lifestyle_inflation`, `passive_heir`, `status_home` |
| Peso pesca | base **7** · +5 se flag `passive_heir` · +4 se flag `expensive_traditions` · +3 se flag `no_dynastic_reserve` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | decadence, lifestyle, wealth_loss |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_and_reset` — "Vendi molto e riparti più piccolo"

| | |
|---|---|
| Effetti diretti | +1M · -10P · -2R · +1S · 1y |
| Flag accesi | `downsized_lifestyle`, `decline_acknowledged` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ridurre il tenore di vita può essere l’unico modo per salvare il capitale restante. »* |

#### → Swipe destra (B) · `pretend_still_rich` — "Mantieni l’immagine"

| | |
|---|---|
| Effetti diretti | -1M · -12P · +1R · 1y |
| Flag accesi | `prestige_mask`, `decadence_accelerated` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Nascondere la decadenza consuma capitale per difendere una reputazione fragile. »* |

### `heir_stewardship_turn_01` — Da proprietario a custode

> Inizi a vedere il patrimonio non come qualcosa da usare, ma come qualcosa da custodire e migliorare per chi verrà dopo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥50 · almeno uno: `conscious_privilege_use`, `decline_acknowledged`, `earned_competence`, `family_board` |
| Peso pesca | base **8** · +5 se flag `earned_competence` · +4 se flag `family_board` · +3 se flag `decline_acknowledged` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | stewardship, legacy, governance |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_family_policy` — "Scrivi una politica patrimoniale"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · +1S · 1y |
| Flag accesi | `stewardship_policy`, `succession_culture` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Una politica patrimoniale trasforma valori vaghi in regole applicabili. »* |

#### → Swipe destra (B) · `keep_values_informal` — "Ti affidi al buon senso"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 6m |
| Flag accesi | `informal_values` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« Il buon senso funziona finché le persone sono allineate; la successione mette alla prova quell’allineamento. »* |

### `heir_preserve_or_bet_01` — Preservare o rischiare

> La dinastia è vicina al massimo potere. Puoi proteggere ciò che esiste o fare una grande scommessa per accelerare la storia.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, founder, retired |
| Requisiti | patr. ≥80 |
| Peso pesca | base **7** · +3 se flag `family_office` · +3 se flag `stewardship_policy` · +4 se flag `wealth_concentrated` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | risk, preservation, growth |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `preserve_capital` — "Proteggi il capitale"

| | |
|---|---|
| Effetti diretti | +2M · +2P · +1R · 2y |
| Flag accesi | `capital_preservation_mode` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« La conservazione può sembrare lenta, ma permette al patrimonio di attraversare generazioni. »* |

#### → Swipe destra (B) · `make_dynastic_bet` — "Fai la grande scommessa"

| | |
|---|---|
| Effetti diretti | -2M · 2y |
| Flag accesi | `dynastic_big_bet` |
| Traiettorie | heir: +2 · founder: +1 · leverage: +1 |
| Success check | base 0% · mod stat: skills×5, reputation×2, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +20P · +2R · 0m |
| ↳ Se fallisce | -2M · -25P · -2R · 0m · flag: `dynastic_bet_failed` |
| Feedback educativo | *« Quando il patrimonio è già alto, il rischio principale non è perdere opportunità: è perdere ciò che non serve più rischiare. »* |

### `heir_wealth_as_guarantee_01` — Il cognome come garanzia

> Una banca ti offre credito a condizioni favorevoli perché il cognome è considerato garanzia. La porta si apre prima ancora che tu dimostri capacità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, investor, founder, ceo |
| Requisiti | patr. ≥60 · rep. ≥5 |
| Peso pesca | base **5** · +3 se flag `family_business_bet` · +2 se flag `status_circle` · +4 se flag `dynastic_big_bet` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | debt, collateral, privilege |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_family_credit` — "Usi la linea di credito"

| | |
|---|---|
| Effetti diretti | -1M · +8P · 1y |
| Flag accesi | `family_credit_line`, `leveraged` |
| Traiettorie | leverage: +3 · heir: +1 |
| Feedback educativo | *« Il capitale reputazionale può abbassare il costo del debito, ma non elimina il rischio. »* |

#### → Swipe destra (B) · `avoid_debt_privilege` — "Rifiuti il debito facile"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 1y |
| Flag accesi | `debt_restraint` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Non usare una leva disponibile è una scelta strategica, non mancanza di ambizione. »* |

### `heir_sibling_shadow_01` — Fratelli nell’ombra

> Altri membri della famiglia iniziano a contestare il tuo ruolo. Non vogliono distruggere il patrimonio: vogliono una parte della voce.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥50 · almeno uno: `centralized_heir_control`, `excluded_family_members`, `family_board`, `succession_recent` |
| Peso pesca | base **4** · +4 se flag `centralized_heir_control` · +2 se flag `family_board` · +2 se flag `heir_prepared` |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **C** |
| Tag | family_conflict, governance, succession |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `include_family` — "Li includi in ruoli chiari"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · 1y |
| Flag accesi | `family_roles_defined` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ruoli chiari riducono conflitti e aumentano responsabilità. »* |

#### → Swipe destra (B) · `exclude_family` — "Li tieni fuori"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `excluded_family_members` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Escludere velocizza il controllo, ma può trasformare famiglia in opposizione. »* |

### `heir_philanthropy_or_vanity_01` — Fondazione o vanità

> Una fondazione familiare potrebbe dare continuità al nome. Ma può essere impatto reale o solo reputazione confezionata.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥70 · rep. ≥5 |
| Peso pesca | base **5** · +3 se flag `stewardship_mindset` · +3 se flag `prestige_mask` · +2 se flag `public_founder` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | philanthropy, reputation, stewardship |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `real_foundation` — "Finanzi impatto misurabile"

| | |
|---|---|
| Effetti diretti | -8P · +2R · +1S · 2y |
| Flag accesi | `real_philanthropy`, `dynasty_respected` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« La filantropia può trasformare capitale privato in reputazione istituzionale. »* |

#### → Swipe destra (B) · `vanity_foundation` — "Costruisci immagine"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 1y |
| Flag accesi | `vanity_philanthropy` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« La reputazione comprata senza sostanza resta vulnerabile a critica e scandali. »* |

### `heir_heir_education_next_01` — Educare il prossimo erede

> Ora sei tu a dover decidere come formare chi verrà dopo. Puoi proteggerlo da ogni difficoltà o prepararlo a gestirla.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, investor, founder, ceo, retired |
| Requisiti | patr. ≥50 · almeno uno: `has_heir`, `heir_prepared` |
| Peso pesca | base **6** · +4 se flag `stewardship_policy` · +3 se flag `family_office` · +3 se flag `passive_heir` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, education, succession |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `train_next_heir` — "Lo formi alla responsabilità"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · 2y |
| Flag accesi | `heir_prepared`, `next_heir_financial_training` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« Un erede preparato eredita meno illusioni e più strumenti. »* |

#### → Swipe destra (B) · `protect_next_heir` — "Lo proteggi dal peso"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 1y |
| Flag accesi | `next_heir_sheltered` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Proteggere un erede da ogni pressione può lasciarlo impreparato alla realtà. »* |

### `heir_public_failure_of_heir_01` — Il pubblico non perdona il privilegio

> La stampa racconta la tua perdita come il solito errore di un erede privilegiato. Non stai perdendo solo soldi: stai perdendo legittimità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, investor, employee |
| Requisiti | patr. ≥60 · almeno uno: `advisor_loss`, `family_funded_loss`, `public_family_conflict`, `vanity_philanthropy` |
| Peso pesca | base **7** · +5 se flag `family_funded_loss` · +3 se flag `vanity_philanthropy` · +2 se reputation >= 6 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | reputation, privilege, public_scrutiny |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `radical_transparency` — "Rendi pubblici errori e correzioni"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +1S · 1y |
| Flag accesi | `transparent_recovery` |
| Traiettorie | reputation: +1 · ethical: +1 |
| Feedback educativo | *« La trasparenza può trasformare un errore in reputazione di maturità, ma costa esposizione. »* |

#### → Swipe destra (B) · `silence_critics` — "Provi a zittire le critiche"

| | |
|---|---|
| Effetti diretti | -1M · -4P · -2R · 1y |
| Flag accesi | `aggressive_reputation_defense` |
| Traiettorie | reputation: -1 |
| Feedback educativo | *« Usare potere contro critica può confermare la narrativa negativa. »* |

### `heir_mature_capital_allocator_01` — Allocatore di capitale

> Per la prima volta non ti chiedono solo di proteggere il capitale, ma di allocarlo meglio di chi lo ha creato.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥70 · skill ≥6 |
| Peso pesca | base **7** · +4 se flag `earned_competence` · +3 se flag `family_office` · +2 se flag `simple_diversified_portfolio` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | capital_allocation, skills, stewardship |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `disciplined_allocation` — "Allochi con disciplina"

| | |
|---|---|
| Effetti diretti | +1M · +8P · +1R · 2y |
| Flag accesi | `mature_allocator`, `dynasty_respected` |
| Traiettorie | heir: +1 · ethical: +1 |
| Feedback educativo | *« Allocare capitale significa scegliere dove il futuro della famiglia può crescere senza dipendere da una sola scommessa. »* |

#### → Swipe destra (B) · `chase_legacy_return` — "Cerchi il colpo storico"

| | |
|---|---|
| Effetti diretti | -1M · 1y |
| Flag accesi | `legacy_return_chase` |
| Traiettorie | heir: +2 |
| Success check | base 10% · mod stat: skills×5, reputation×2, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +15P · +2R · 0m |
| ↳ Se fallisce | -1M · -18P · -1R · 0m · flag: `legacy_chase_loss` |
| Feedback educativo | *« Anche chi ha competenze può essere sedotto dal bisogno di superare la generazione precedente. »* |

### `heir_final_branch_decay_or_steward_01` — Il giudizio della generazione

> Guardando indietro, capisci se sei stato l’erede che ha consumato il patrimonio o quello che gli ha dato una struttura.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥40 |
| Peso pesca | base **8** · +5 se flag `stewardship_policy` · +5 se flag `decadence_accelerated` · +4 se flag `family_office` · +3 se flag `prestige_mask` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | legacy, stewardship, decadence |
| Storyline | `wealthy_heir_incompetent` |

**Scelte:**

#### ← Swipe sinistra (A) · `formalize_legacy` — "Formalizzi una cultura dinastica"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +2R · 2y |
| Flag accesi | `succession_culture`, `dynasty_respected` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Una dinastia sopravvive quando trasferisce regole, non solo ricchezza. »* |

#### → Swipe destra (B) · `take_last_distribution` — "Prendi l’ultima grande distribuzione"

| | |
|---|---|
| Effetti diretti | +2M · -10P · -1R · 1y |
| Flag accesi | `last_distribution`, `decadence_accelerated` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Consumare l’ultimo margine può chiudere una vita serenamente e aprire una successione fragile. »* |

### `ethical_mission_choice_01` — La missione prima del margine

> Hai trovato un problema reale da risolvere. Puoi costruire un prodotto utile anche se meno redditizio, oppure inseguire subito il segmento più profittevole.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | founder, employee, student |
| Requisiti | skill ≥2 |
| Peso pesca | base **7** · +4 se traj.ethical > 0 · +2 se traj.founder > 0 · +2 se flag `befriended_outsider_kid` · +2 se flag `chose_solidarity_young` · +2 se flag `returned_money_kid` · +2 se flag `stood_up_for_others` · +2 se flag `learned_honesty_young` · +2 se flag `resisted_peer_pressure` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | ethical_growth, mission, opportunity_cost |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_useful` — "Parti dal bisogno reale"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · +1S · 1y |
| Flag accesi | `mission_driven_start` |
| Traiettorie | ethical: +3 · founder: +1 |
| Nuovo status | `founder` |
| Feedback educativo | *« Un prodotto utile può crescere più lentamente, ma costruisce fiducia e apprendimento reale. »* |

#### → Swipe destra (B) · `follow_margin` — "Segui il margine più alto"

| | |
|---|---|
| Effetti diretti | -1M · +6P · 1y |
| Flag accesi | `margin_first_start` |
| Traiettorie | founder: +2 · ethical: -1 |
| Nuovo status | `founder` |
| Feedback educativo | *« Il margine immediato può accelerare la crescita, ma non sempre costruisce fiducia duratura. »* |

### `ethical_fair_hiring_01` — Il primo contratto giusto

> Stai assumendo la prima persona chiave. Puoi pagarla poco promettendo futuro, oppure offrire condizioni più eque e rallentare la cassa.

| Campo | Valore |
|---|---|
| Fasi di vita | building |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≥15 · almeno uno: `mission_driven_start`, `margin_first_start` |
| Peso pesca | base **6** · +4 se traj.ethical > 0 · +3 se flag `mission_driven_start` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | employee_retention, ethical_growth, cash_flow |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `fair_terms` — "Offri condizioni eque"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +1R · +1S · 1y |
| Flag accesi | `fair_employment_culture` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Pagare bene riduce la cassa oggi, ma può aumentare lealtà, qualità e reputazione. »* |

#### → Swipe destra (B) · `cheap_terms` — "Massimizzi il risparmio"

| | |
|---|---|
| Effetti diretti | -1M · +5P · -1R · 1y |
| Flag accesi | `underpaid_team` |
| Traiettorie | founder: +1 · ethical: -2 |
| Feedback educativo | *« Risparmiare sul capitale umano può aumentare fragilità organizzativa e turnover. »* |

### `ethical_dark_pattern_01` — La metrica facile

> Una modifica all’interfaccia aumenta conversione e retention, ma sfrutta confusione e dipendenza. I numeri migliorerebbero subito.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | rep. ≥4 · almeno uno: `mission_driven_start`, `margin_first_start` |
| Peso pesca | base **8** · +4 se traj.ethical > 0 · +4 se flag `investor_pressure` · +3 se flag `margin_first_start` · +2 se flag `learned_to_deflect_young` · +2 se flag `copied_in_school` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | ethical_growth, reputation_risk, mission_drift |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `refuse_dark` — "Rifiuti il dark pattern"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · +1S · 1y |
| Flag accesi | `refused_dark_pattern`, `trusted_product` |
| Traiettorie | ethical: +4 |
| Feedback educativo | *« Rinunciare a crescita manipolativa può proteggere fiducia e reputazione nel lungo periodo. »* |

#### → Swipe destra (B) · `ship_dark` — "Lo lanci comunque"

| | |
|---|---|
| Effetti diretti | -2M · +10P · +1R · 1y |
| Flag accesi | `dark_pattern_used`, `mission_drift` |
| Traiettorie | founder: +2 · ethical: -3 · reputation: +1 |
| Feedback educativo | *« Le pratiche manipolative possono creare crescita rapida, ma aprono rischio reputazionale e regolatorio. »* |

### `ethical_patient_capital_01` — Capitale paziente

> Un investitore meno aggressivo offre meno soldi, ma più tempo e meno pressione. Un fondo tradizionale offre una cifra più alta e obiettivi duri.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | rep. ≥5 · skill ≥3 · almeno uno: `mission_driven_start`, `fair_employment_culture`, `trusted_product`, `refused_dark_pattern` |
| Peso pesca | base **6** · +4 se traj.ethical > 0 · +3 se flag `startup_success` · +3 se flag `mission_driven_start` |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **A** |
| Tag | patient_capital, governance, ethical_growth |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `choose_patient` — "Scegli capitale paziente"

| | |
|---|---|
| Effetti diretti | +1M · +8P · +1R · 1y |
| Flag accesi | `patient_capital`, `mission_protected` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Non tutto il capitale è uguale: anche le condizioni influenzano la direzione dell’azienda. »* |

#### → Swipe destra (B) · `choose_fast_vc` — "Accetti il fondo aggressivo"

| | |
|---|---|
| Effetti diretti | -2M · +18P · +2R · 1y |
| Flag accesi | `aggressive_capital`, `investor_pressure` |
| Traiettorie | founder: +3 · ethical: -1 |
| Feedback educativo | *« Capitale più veloce può accelerare, ma aumenta pressione e rischio di mission drift. »* |

### `ethical_supplier_choice_01` — Il fornitore invisibile

> Un fornitore economico riduce i costi, ma circolano dubbi sulle sue pratiche. L’alternativa è più cara e trasparente.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | patr. ≥20 · almeno uno: `mission_driven_start`, `margin_first_start` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 · +2 se flag `margin_first_start` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **B** |
| Tag | supplier_risk, reputation_risk, ethical_growth |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `transparent_supplier` — "Scegli il fornitore trasparente"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 1y |
| Flag accesi | `ethical_supply_chain` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« La catena di fornitura è parte della reputazione: anche ciò che non si vede può emergere. »* |

#### → Swipe destra (B) · `cheap_supplier` — "Scegli il fornitore economico"

| | |
|---|---|
| Effetti diretti | -1M · +7P · 1y |
| Flag accesi | `supplier_risk_open` |
| Traiettorie | ethical: -1 |
| Feedback educativo | *« Il risparmio operativo può nascondere rischi reputazionali futuri. »* |

### `ethical_transparency_report_01` — Report di trasparenza

> La tua crescita inizia a interessare clienti, dipendenti e media. Puoi pubblicare dati scomodi o continuare a raccontare solo successi.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | rep. ≥5 · almeno uno: `trusted_product`, `fair_employment_culture`, `mission_driven_start`, `dark_pattern_used` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 · +3 se traj.reputation > 0 · +3 se flag `refused_dark_pattern` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | stakeholder_trust, community_trust, reputation_risk |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `publish_report` — "Pubblici il report completo"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +2R · +1S · 1y |
| Flag accesi | `transparency_culture` |
| Traiettorie | ethical: +3 · reputation: +1 |
| Feedback educativo | *« La trasparenza costa, ma può trasformare fiducia in capitale reputazionale. »* |

#### → Swipe destra (B) · `success_story_only` — "Racconti solo i successi"

| | |
|---|---|
| Effetti diretti | +2P · +1R · 6m |
| Flag accesi | `selective_transparency` |
| Traiettorie | reputation: +1 · ethical: -1 |
| Feedback educativo | *« Nascondere le fragilità può funzionare a breve, ma aumenta il rischio di incoerenza pubblica. »* |

### `ethical_benefit_status_01` — Società benefit

> Un consulente propone di formalizzare l’impegno sociale dell’azienda. Sarà più costoso e vincolante, ma renderà la missione credibile.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≥30 · rep. ≥5 · almeno uno: `mission_protected`, `transparency_culture`, `mission_driven_start` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 · +3 se flag `patient_capital` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | governance, ethical_growth, stakeholder_trust |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `become_benefit` — "Formalizzi la missione"

| | |
|---|---|
| Effetti diretti | -6P · +2R · +1S · 1y |
| Flag accesi | `benefit_company`, `mission_locked` |
| Traiettorie | ethical: +4 |
| Feedback educativo | *« La governance può proteggere la missione quando arrivano pressioni economiche. »* |

#### → Swipe destra (B) · `stay_flexible` — "Rimani flessibile"

| | |
|---|---|
| Effetti diretti | +1M · +4P · 6m |
| Flag accesi | `mission_flexible` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« La flessibilità preserva opzioni, ma può rendere i principi meno credibili. »* |

### `ethical_competitor_aggressive_01` — Il concorrente spietato

> Un concorrente copia il prodotto e usa pratiche aggressive. Il mercato sembra premiarlo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | rep. ≥4 · almeno uno: `mission_driven_start`, `trusted_product`, `accessible_pricing`, `margin_first_start` |
| Peso pesca | base **7** · +4 se traj.ethical > 0 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | ethical_growth, reputation_risk, pricing_power |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `match_aggression` — "Rispondi allo stesso modo"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -1R · 1y |
| Flag accesi | `competitive_aggression`, `mission_drift` |
| Traiettorie | founder: +2 · ethical: -2 |
| Feedback educativo | *« Imitare pratiche aggressive può proteggere quote di mercato, ma erode differenziazione e fiducia. »* |

#### → Swipe destra (B) · `double_trust` — "Raddoppi sulla fiducia"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +2R · +1S · 1y |
| Flag accesi | `trusted_brand` |
| Traiettorie | ethical: +3 · reputation: +1 |
| Feedback educativo | *« La reputazione può diventare vantaggio competitivo, ma richiede tempo per accumularsi. »* |

### `ethical_team_burnout_01` — Il team sta cedendo

> Il team regge ancora, ma i messaggi notturni e le scadenze continue stanno consumando tutti.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | mente ≤6 · almeno uno: `underpaid_team`, `growth_pressure_accepted`, `aggressive_capital`, `investor_pressure`, `fair_employment_culture` |
| Peso pesca | base **8** · +4 se traj.ethical > 0 · +3 se flag `investor_pressure` · +5 se flag `underpaid_team` |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **A** |
| Tag | employee_retention, sustainability, delegation |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `slow_down_team` — "Rallenti il ritmo"

| | |
|---|---|
| Effetti diretti | +2M · -6P · +1R · 1y |
| Flag accesi | `sustainable_team_culture` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« La sostenibilità del team è parte della capacità produttiva, non un premio morale. »* |

#### → Swipe destra (B) · `push_team` — "Spingi ancora"

| | |
|---|---|
| Effetti diretti | -2M · +9P · +1R · 1y |
| Flag accesi | `team_burnout_risk` |
| Traiettorie | founder: +2 · ethical: -2 |
| Feedback educativo | *« Consumare il team può produrre risultati immediati, ma aumenta turnover e fragilità. »* |

### `ethical_employee_leaves_01` — Una persona chiave se ne va

> Una persona chiave lascia l’azienda. Dice che non è una questione di stipendio: è il modo in cui si lavora.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | almeno uno: `team_burnout_risk`, `underpaid_team`, `ignored_culture_warning` |
| Peso pesca | base **5** · +8 se flag `team_burnout_risk` · +5 se flag `underpaid_team` |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **A** |
| Tag | employee_retention, sustainability, reputation_risk |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `listen_exit` — "Trasformi l’uscita in audit interno"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · +1S · 1y |
| Flag accesi | `culture_audit_done` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le uscite volontarie possono rivelare rischi organizzativi prima che diventino crisi. »* |

#### → Swipe destra (B) · `replace_fast` — "La sostituisci in fretta"

| | |
|---|---|
| Effetti diretti | -1M · -2P · 6m |
| Flag accesi | `ignored_culture_warning` |
| Traiettorie | ethical: -1 |
| Feedback educativo | *« Sostituire persone senza capire perché se ne vanno può riprodurre il problema. »* |

### `ethical_customer_trust_01` — Clienti che restano

> I clienti non crescono in modo esplosivo, ma restano. La fiducia inizia a generare ricavi prevedibili.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | rep. ≥6 · almeno uno: `trusted_brand`, `trusted_product`, `fair_employment_culture`, `transparency_culture`, `accessible_pricing` |
| Peso pesca | base **5** · +5 se flag `trusted_brand` · +2 se flag `sustainable_team_culture` |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **B** |
| Tag | community_trust, long_term_compounding, cash_flow |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `reinvest_service` — "Reinvesti nel servizio"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +1R · +1S · 1y |
| Flag accesi | `loyal_customer_base` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ricavi prevedibili e fiducia riducono dipendenza da hype e capitale esterno. »* |

#### → Swipe destra (B) · `monetize_harder` — "Alzi i prezzi aggressivamente"

| | |
|---|---|
| Effetti diretti | +8P · -1R · 1y |
| Flag accesi | `pricing_backlash_risk` |
| Traiettorie | founder: +1 · ethical: -1 |
| Feedback educativo | *« La fiducia accumulata può essere monetizzata, ma abusarne può distruggerla. »* |

### `ethical_accessibility_choice_01` — Prezzo accessibile

> Il prodotto funziona. Puoi prezzarlo per massimizzare margine o mantenerlo accessibile a più persone.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `mission_driven_start`, `margin_first_start` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **B** |
| Tag | pricing_power, ethical_growth, cash_flow |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `accessible_price` — "Mantieni prezzo accessibile"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +2R · 1y |
| Flag accesi | `accessible_pricing` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Il prezzo comunica valori: accessibilità e margine spingono il business in direzioni diverse. »* |

#### → Swipe destra (B) · `premium_price` — "Massimizzi il margine"

| | |
|---|---|
| Effetti diretti | +8P · 1y |
| Flag accesi | `premium_positioning` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Prezzi più alti possono creare sostenibilità, ma cambiano pubblico e responsabilità. »* |

### `ethical_privacy_data_01` — Dati che potresti usare

> I dati degli utenti permetterebbero targeting più preciso. Legalmente puoi farlo. Eticamente è meno chiaro.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | skill ≥3 · almeno uno: `mission_driven_start`, `margin_first_start` |
| Peso pesca | base **6** · +4 se traj.ethical > 0 · +3 se flag `dark_pattern_used` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | privacy_principles, reputation_risk, ethical_growth |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `limit_data` — "Limiti l’uso dei dati"

| | |
|---|---|
| Effetti diretti | -5P · +2R · +1S · 1y |
| Flag accesi | `privacy_first` |
| Traiettorie | ethical: +4 |
| Feedback educativo | *« La fiducia sulla privacy può diventare asset reputazionale, anche se limita monetizzazione. »* |

#### → Swipe destra (B) · `exploit_data` — "Sfrutti i dati al massimo"

| | |
|---|---|
| Effetti diretti | -1M · +10P · -1R · 1y |
| Flag accesi | `privacy_risk_open` |
| Traiettorie | founder: +2 · ethical: -3 |
| Feedback educativo | *« Usare dati in modo aggressivo può aumentare ricavi, ma espone a perdita di fiducia e regolazione. »* |

### `ethical_impact_measurement_01` — Misurare l’impatto

> Tutti parlano del tuo impatto, ma pochi numeri lo dimostrano. Puoi misurarlo seriamente o continuare con storytelling.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, executive |
| Requisiti | rep. ≥6 · almeno uno: `transparency_culture`, `benefit_company`, `mission_protected`, `selective_transparency` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **B** |
| Tag | impact_measurement, stakeholder_trust, governance |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `measure_impact` — "Misuri seriamente"

| | |
|---|---|
| Effetti diretti | -5P · +2R · +1S · 1y |
| Flag accesi | `impact_measured` |
| Traiettorie | ethical: +3 · reputation: +1 |
| Feedback educativo | *« Misurare l’impatto riduce retorica e aumenta credibilità. »* |

#### → Swipe destra (B) · `storytelling_only` — "Continui con storytelling"

| | |
|---|---|
| Effetti diretti | +1P · +1R · 6m |
| Flag accesi | `impact_washing_risk` |
| Traiettorie | reputation: +1 · ethical: -1 |
| Feedback educativo | *« Raccontare impatto senza misurarlo crea rischio di incoerenza pubblica. »* |

### `ethical_greenwashing_accusation_01` — Accusa di facciata

> Un giornalista sostiene che il tuo impegno etico sia solo marketing. La storia inizia a circolare.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor |
| Requisiti | almeno uno: `impact_washing_risk`, `selective_transparency`, `vanity_foundation`, `ethics_marketing_overused`, `mission_drift_confirmed` |
| Peso pesca | base **5** · +8 se flag `impact_washing_risk` · +4 se flag `selective_transparency` · -3 se flag `impact_measured` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | reputation_risk, stakeholder_trust, impact_measurement |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `open_books` — "Apri i dati"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · +1S · 1y |
| Flag accesi | `public_accountability` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La trasparenza può contenere una crisi se esistono dati reali a supporto. »* |

#### → Swipe destra (B) · `dismiss_attack` — "Liquidala come attacco"

| | |
|---|---|
| Effetti diretti | -1M · -1R · 6m |
| Flag accesi | `defensive_pr_crisis` |
| Traiettorie | ethical: -1 |
| Feedback educativo | *« Negare senza prove può trasformare una critica in crisi reputazionale. »* |

### `ethical_community_support_01` — La community ti difende

> Durante una critica pubblica, alcuni clienti e dipendenti difendono spontaneamente il tuo lavoro. La fiducia accumulata parla per te.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, public_figure |
| Requisiti | rep. ≥6 · almeno uno: `trusted_brand`, `transparency_culture`, `accessible_pricing`, `loyal_customer_base` |
| Peso pesca | base **4** · +5 se flag `trusted_brand` · +3 se flag `transparency_culture` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | community_trust, stakeholder_trust, long_term_compounding |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `thank_community` — "Ringrazi e resti coerente"

| | |
|---|---|
| Effetti diretti | +1M · +1P · +2R · 6m |
| Flag accesi | `community_advocates` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« La fiducia accumulata nel tempo può funzionare come protezione reputazionale. »* |

#### → Swipe destra (B) · `exploit_moment` — "Usi il momento per vendere"

| | |
|---|---|
| Effetti diretti | +6P · -1R · 6m |
| Flag accesi | `trust_monetized_too_fast` |
| Traiettorie | reputation: +1 · ethical: -1 |
| Feedback educativo | *« Monetizzare troppo rapidamente la fiducia può trasformare alleati in pubblico cinico. »* |

### `ethical_slow_growth_pressure_01` — Troppo lento per il mercato

> La crescita sostenibile funziona, ma un concorrente più aggressivo sta attirando capitale e attenzione. Il mercato premia la velocità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `patient_capital`, `mission_driven_start`, `accessible_pricing` |
| Peso pesca | base **6** · +4 se traj.ethical > 0 · +3 se flag `patient_capital` |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **A** |
| Tag | patient_capital, opportunity_cost, sustainability |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_slow` — "Rimani sostenibile"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · +1S · 1y |
| Flag accesi | `slow_growth_committed` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« La sostenibilità può ridurre velocità e visibilità, ma aumenta resilienza. »* |

#### → Swipe destra (B) · `accelerate_now` — "Acceleri la crescita"

| | |
|---|---|
| Effetti diretti | -2M · +9P · +1R · 1y |
| Flag accesi | `growth_pressure_accepted` |
| Traiettorie | founder: +2 · ethical: -1 |
| Feedback educativo | *« Accelerare sotto pressione può funzionare, ma spesso importa fragilità nel sistema. »* |

### `ethical_mission_drift_01` — La missione si piega

> Le decisioni quotidiane stanno allontanando l’azienda dalla missione iniziale. Nessun singolo passo sembra grave, ma la direzione è cambiata.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | almeno uno: `mission_drift`, `aggressive_capital`, `growth_pressure_accepted`, `margin_first_start` |
| Peso pesca | base **6** · +6 se flag `mission_drift` · +4 se flag `aggressive_capital` · +3 se flag `growth_pressure_accepted` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | mission_drift, governance, reputation_risk |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `correct_course` — "Correggi la rotta"

| | |
|---|---|
| Effetti diretti | +1M · -7P · +1R · +1S · 1y |
| Flag accesi | `mission_recentered` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Le derive strategiche si correggono prima che diventino identità aziendale. »* |

#### → Swipe destra (B) · `accept_drift` — "Accetti la nuova direzione"

| | |
|---|---|
| Effetti diretti | -1M · +8P · 1y |
| Flag accesi | `mission_drift_confirmed` |
| Traiettorie | founder: +2 · ethical: -2 |
| Feedback educativo | *« Quando la missione cambia senza ammetterlo, la fiducia diventa fragile. »* |

### `ethical_certification_burden_01` — Certificazione costosa

> Una certificazione indipendente potrebbe aumentare fiducia, ma assorbe tempo, denaro e attenzione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | patr. ≥25 · almeno uno: `transparency_culture`, `ethical_supply_chain`, `mission_driven_start` |
| Peso pesca | base **4** · +4 se traj.ethical > 0 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **C** |
| Tag | governance, stakeholder_trust, cash_flow |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `certify` — "Ottieni la certificazione"

| | |
|---|---|
| Effetti diretti | -7P · +2R · +1S · 1y |
| Flag accesi | `certified_ethics` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Le certificazioni non sostituiscono l’etica, ma rendono verificabili alcune promesse. »* |

#### → Swipe destra (B) · `skip_certify` — "Rimandi"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 6m |
| Flag accesi | `certification_delayed` |
| Traiettorie | ethical: +0 |
| Feedback educativo | *« Rimandare controlli esterni preserva cassa, ma lascia la fiducia più dipendente dalla parola. »* |

### `ethical_stakeholder_board_01` — Un consiglio scomodo

> Ti propongono un advisory board con clienti, dipendenti e investitori pazienti. Potrebbe rallentare decisioni, ma ridurre errori ciechi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, executive, investor |
| Requisiti | patr. ≥40 · rep. ≥6 · almeno uno: `transparency_culture`, `benefit_company`, `patient_capital`, `employee_ownership` |
| Peso pesca | base **4** · +4 se traj.ethical > 0 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | governance, stakeholder_trust, sustainability |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_board` — "Crei il consiglio"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +2R · +1S · 1y |
| Flag accesi | `stakeholder_board` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Una governance più ampia riduce velocità, ma aumenta qualità delle decisioni. »* |

#### → Swipe destra (B) · `keep_control` — "Mantieni controllo diretto"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 6m |
| Flag accesi | `centralized_control` |
| Traiettorie | founder: +1 · ethical: -1 |
| Feedback educativo | *« Il controllo totale accelera, ma concentra il rischio decisionale su una sola persona. »* |

### `ethical_responsible_ai_01` — Automazione responsabile

> Una nuova automazione ridurrebbe costi e personale. Puoi implementarla in silenzio o accompagnarla con formazione e transizione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | skill ≥4 · almeno uno: `mission_driven_start`, `fair_employment_culture`, `margin_first_start` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | responsible_ai, employee_retention, reputation_risk |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `responsible_transition` — "Accompagni la transizione"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · +1S · 1y |
| Flag accesi | `responsible_automation` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Automazione e capitale umano non sono opposti se la transizione viene progettata. »* |

#### → Swipe destra (B) · `silent_cut` — "Tagli rapidamente"

| | |
|---|---|
| Effetti diretti | -1M · +9P · -1R · 6m |
| Flag accesi | `automation_backlash_risk` |
| Traiettorie | founder: +1 · ethical: -2 |
| Feedback educativo | *« Automatizzare senza gestire le conseguenze può produrre efficienza e backlash. »* |

### `ethical_employee_ownership_01` — Quote ai dipendenti

> Puoi riservare una quota reale al team. Ti diluisce, ma rende le persone parte del risultato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≥30 · almeno uno: `fair_employment_culture`, `sustainable_team_culture`, `mission_driven_start` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **B** |
| Tag | employee_retention, governance, long_term_compounding |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `share_equity` — "Condividi equity"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +2R · +1S · 1y |
| Flag accesi | `employee_ownership` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Condividere valore riduce quota individuale, ma può aumentare allineamento e permanenza. »* |

#### → Swipe destra (B) · `keep_equity` — "Mantieni le quote"

| | |
|---|---|
| Effetti diretti | +5P · -1R · 6m |
| Flag accesi | `founder_kept_equity` |
| Traiettorie | founder: +1 · ethical: -1 |
| Feedback educativo | *« Massimizzare la quota personale può aumentare rendimento, ma riduce allineamento collettivo. »* |

### `ethical_profit_sharing_01` — Bonus trasparente

> L’anno è andato bene. Puoi distribuire parte del risultato o tenerlo per accelerare la crescita.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, founder, ceo |
| Requisiti | patr. ≥25 · almeno uno: `fair_employment_culture`, `employee_ownership`, `sustainable_team_culture`, `mission_driven_start` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **B** |
| Tag | employee_retention, stakeholder_trust, cash_flow |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `share_profit` — "Condividi il risultato"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 6m |
| Flag accesi | `profit_sharing` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La distribuzione del valore può rafforzare fiducia interna e reputazione. »* |

#### → Swipe destra (B) · `retain_all` — "Reinvesti tutto"

| | |
|---|---|
| Effetti diretti | -1M · +7P · 6m |
| Flag accesi | `retained_all_profits` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Reinvestire massimizza crescita, ma può generare distanza tra leadership e team. »* |

### `ethical_regenerative_exit_01` — Acquisizione con condizioni

> Un acquirente vuole comprare l’azienda. Offre molto, ma potrebbe smantellare cultura e missione.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | ceo, founder |
| Requisiti | patr. ≥50 · rep. ≥6 · almeno uno: `trusted_brand`, `benefit_company`, `mission_protected`, `loyal_customer_base` |
| Peso pesca | base **4** · +4 se flag `trusted_brand` · +3 se flag `benefit_company` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | governance, stakeholder_trust, mission_drift |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_with_terms` — "Vendi con condizioni"

| | |
|---|---|
| Effetti diretti | +1M · +18P · +2R · 1y |
| Flag accesi | `mission_safe_exit`, `exit_done` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Un’exit può preservare valore non finanziario se le condizioni sono negoziate. »* |

#### → Swipe destra (B) · `sell_max_price` — "Massimizzi il prezzo"

| | |
|---|---|
| Effetti diretti | +28P · -1R · 1y |
| Flag accesi | `max_price_exit`, `exit_done`, `mission_sold` |
| Traiettorie | founder: +2 · ethical: -2 |
| Feedback educativo | *« Massimizzare il prezzo può sacrificare cultura, team e reputazione futura. »* |

### `ethical_impact_investor_01` — Investitore a impatto

> Dopo anni di lavoro, puoi investire in aziende coerenti con i tuoi principi. Il rendimento atteso è più lento ma più stabile.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥60 · skill ≥5 · almeno uno: `exit_done`, `impact_measured`, `real_foundation`, `mission_safe_exit` |
| Peso pesca | base **5** · +4 se traj.ethical > 0 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | impact_measurement, patient_capital, downside_protection |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `impact_portfolio` — "Costruisci portafoglio a impatto"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +2R · 1y |
| Flag accesi | `impact_portfolio` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Investire non significa solo cercare rendimento massimo: anche rischio, orizzonte e valori contano. »* |

#### → Swipe destra (B) · `highest_yield` — "Cerca rendimento massimo"

| | |
|---|---|
| Effetti diretti | -1M · +8P · 1y |
| Flag accesi | `yield_first_portfolio` |
| Traiettorie | leverage: +1 · ethical: -1 |
| Feedback educativo | *« Rendimento più alto spesso porta rischi meno visibili. »* |

### `ethical_foundation_real_01` — Fondazione o vanità

> Puoi creare una fondazione familiare. Può essere uno strumento reale di impatto o solo una targa col tuo nome.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥70 · rep. ≥6 |
| Peso pesca | base **5** · +4 se traj.ethical > 0 · +3 se flag `mission_safe_exit` · +2 se flag `max_price_exit` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | impact_measurement, community_trust, reputation_risk |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `real_foundation` — "La rendi operativa e misurabile"

| | |
|---|---|
| Effetti diretti | -8P · +2R · +1S · 2y |
| Flag accesi | `real_foundation`, `impact_measured` |
| Traiettorie | ethical: +3 · reputation: +1 |
| Feedback educativo | *« Una fondazione credibile richiede governance, metriche e capitale dedicato. »* |

#### → Swipe destra (B) · `vanity_foundation` — "La usi come immagine"

| | |
|---|---|
| Effetti diretti | -3P · +1R · 1y |
| Flag accesi | `vanity_foundation`, `impact_washing_risk` |
| Traiettorie | reputation: +1 · ethical: -1 |
| Feedback educativo | *« La filantropia cosmetica può aumentare visibilità ma espone a accuse di incoerenza. »* |

### `ethical_heir_values_01` — Trasmettere valori all’erede

> Hai costruito capitale e principi. Puoi insegnare all’erede come gestirli o lasciargli solo asset e racconti.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥40 · erede SÌ |
| Peso pesca | base **6** · +4 se traj.ethical > 0 · +2 se flag `heir_prepared` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | stewardship, governance, human_capital |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `teach_values` — "Lo coinvolgi nelle decisioni reali"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 2y |
| Flag accesi | `heir_ethics_educated`, `heir_prepared` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La cultura patrimoniale si trasmette con pratica, non con slogan. »* |

#### → Swipe destra (B) · `leave_assets` — "Gli lasci libertà completa"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 1y |
| Flag accesi | `heir_values_unstructured` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« Lasciare capitale senza criteri aumenta libertà, ma anche rischio di dispersione. »* |

### `ethical_public_policy_01` — Invito al tavolo pubblico

> Ti invitano a un tavolo pubblico su impresa responsabile. Puoi contribuire seriamente o usarlo come vetrina.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, executive, investor, public_figure |
| Requisiti | rep. ≥8 |
| Peso pesca | base **4** · +4 se traj.ethical > 0 · +3 se traj.reputation > 0 · +3 se flag `responsible_business_award` · +2 se flag `certified_ethics` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **C** |
| Tag | stakeholder_trust, governance, reputation_risk |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `contribute_policy` — "Contribuisci con dati e proposte"

| | |
|---|---|
| Effetti diretti | -2P · +2R · +1S · 1y |
| Flag accesi | `institutional_trust` |
| Traiettorie | ethical: +2 · reputation: +2 |
| Feedback educativo | *« La reputazione istituzionale richiede competenza verificabile, non solo visibilità. »* |

#### → Swipe destra (B) · `use_stage` — "Usi il palco per visibilità"

| | |
|---|---|
| Effetti diretti | +1P · +1R · 6m |
| Flag accesi | `policy_stage_used` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« La visibilità pubblica senza sostanza può diventare rischio reputazionale. »* |

### `ethical_whistleblower_internal_01` — Segnalazione interna

> Una segnalazione interna indica una pratica scorretta. Potresti gestirla davvero o chiuderla prima che diventi pubblica.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, founder, ceo, executive |
| Requisiti | almeno uno: `underpaid_team`, `supplier_risk_open`, `privacy_risk_open`, `dark_pattern_used`, `corporate_gray_area` |
| Peso pesca | base **5** · +4 se flag `underpaid_team` · +3 se flag `supplier_risk_open` · +3 se flag `privacy_risk_open` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | governance, reputation_risk, stakeholder_trust |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `investigate` — "Apri un’indagine vera"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · +1S · 1y |
| Flag accesi | `internal_accountability` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« I sistemi sani trattano le segnalazioni come informazioni, non come minacce. »* |

#### → Swipe destra (B) · `silence` — "La insabbi"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `whistleblower_risk` |
| Traiettorie | ethical: -3 |
| Feedback educativo | *« Insabbiare riduce danni immediati, ma crea rischio reputazionale esplosivo. »* |

### `ethical_scandal_prevented_01` — La crisi che non esplode

> Una possibile crisi viene intercettata prima di diventare pubblica. Le regole scomode che avevi creato funzionano.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor |
| Requisiti | almeno uno: `stakeholder_board`, `internal_accountability`, `transparency_culture`, `certified_ethics`, `governance_reinforced` |
| Peso pesca | base **4** · +4 se flag `stakeholder_board` · +4 se flag `internal_accountability` · +3 se flag `transparency_culture` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | governance, stakeholder_trust, downside_protection |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `reinforce_system` — "Rafforzi il sistema"

| | |
|---|---|
| Effetti diretti | +1M · +1P · +1R · +1S · 6m |
| Flag accesi | `governance_reinforced` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La prevenzione raramente fa notizia, ma protegge patrimonio e reputazione. »* |

#### → Swipe destra (B) · `take_credit` — "Ti prendi il merito pubblico"

| | |
|---|---|
| Effetti diretti | +2R · 6m |
| Flag accesi | `leader_took_credit` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Usare ogni successo come personal brand può indebolire la cultura collettiva. »* |

### `ethical_talent_attracted_01` — Talento che sceglie te

> Una persona molto competente accetta un’offerta più bassa della media perché crede nel modo in cui lavori.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | rep. ≥6 · almeno uno: `fair_employment_culture`, `trusted_brand`, `employee_ownership`, `profit_sharing`, `sustainable_team_culture` |
| Peso pesca | base **4** · +4 se flag `trusted_brand` · +4 se flag `fair_employment_culture` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **B** |
| Tag | employee_retention, stakeholder_trust, long_term_compounding |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `honor_trust` — "Onori la fiducia con autonomia"

| | |
|---|---|
| Effetti diretti | -3P · +1R · +2S · 1y |
| Flag accesi | `high_trust_team` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Una cultura credibile può attrarre capitale umano che il denaro da solo non compra. »* |

#### → Swipe destra (B) · `exploit_trust` — "Sfrutti il suo entusiasmo"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +1S · 1y |
| Flag accesi | `exploited_mission_talent` |
| Traiettorie | ethical: -2 |
| Feedback educativo | *« Sfruttare motivazione e ideali produce risparmio, ma distrugge fiducia quando emerge. »* |

### `ethical_board_conflict_01` — Il board vuole margini

> Il board chiede tagli e monetizzazione più aggressiva. I numeri migliorerebbero, ma cambierebbe la promessa fatta al mercato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | ceo, founder |
| Requisiti | patr. ≥30 · almeno uno: `aggressive_capital`, `investor_pressure`, `patient_capital` |
| Peso pesca | base **5** · +5 se flag `investor_pressure` · +4 se flag `aggressive_capital` · -2 se flag `patient_capital` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | patient_capital, governance, mission_drift |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `defend_mission` — "Difendi la missione con dati"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · +1S · 1y |
| Flag accesi | `mission_defended_to_board` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« I principi sopravvivono al board solo se sono collegati a metriche e strategia. »* |

#### → Swipe destra (B) · `accept_board` — "Accetti i tagli"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -1R · 1y |
| Flag accesi | `board_margin_shift`, `mission_drift` |
| Traiettorie | founder: +2 · ethical: -2 |
| Feedback educativo | *« Quando la governance non protegge la missione, il capitale detta la cultura. »* |

### `ethical_principled_layoff_01` — Licenziamenti inevitabili

> I conti non reggono. Evitare licenziamenti potrebbe mettere a rischio l’intera organizzazione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | ceo, founder, manager |
| Requisiti | patr. ≤45 · almeno uno: `cashflow_pressure`, `creditor_pressure`, `restructuring_plan` |
| Peso pesca | base **5** · +5 se flag `cashflow_pressure` · +4 se flag `creditor_pressure` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | employee_retention, reputation_risk, cash_flow |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `humane_layoff` — "Gestisci l’uscita con dignità"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · 1y |
| Flag accesi | `humane_layoff` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Anche una decisione negativa può essere gestita con criteri che proteggono dignità e reputazione. »* |

#### → Swipe destra (B) · `cut_fast` — "Tagli rapidamente e in silenzio"

| | |
|---|---|
| Effetti diretti | -1M · +5P · -2R · 6m |
| Flag accesi | `layoff_backlash_risk` |
| Traiettorie | ethical: -2 |
| Feedback educativo | *« Ridurre costi velocemente può salvare cassa ma distruggere fiducia interna ed esterna. »* |

### `ethical_values_under_crisis_01` — Valori sotto stress

> Finché tutto andava bene, i principi sembravano facili. Ora una crisi rende ogni valore costoso.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor |
| Requisiti | almeno uno: `mission_driven_start`, `trusted_brand`, `fair_employment_culture`, `refused_dark_pattern` |
| Peso pesca | base **5** · +3 se mentalHealth <= 3 · +3 se patrimony <= 25 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | sustainability, mission_drift, downside_protection |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `keep_values` — "Mantieni i principi minimi"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +2R · 1y |
| Flag accesi | `values_survived_crisis` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« I valori diventano credibili solo quando costano qualcosa. »* |

#### → Swipe destra (B) · `suspend_values` — "Li sospendi temporaneamente"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -1R · 1y |
| Flag accesi | `values_suspended`, `mission_drift` |
| Traiettorie | ethical: -2 |
| Feedback educativo | *« Sospendere principi in crisi può salvare cassa, ma spesso diventa nuova normalità. »* |

### `ethical_b_corp_publicity_01` — Premio per l’impresa responsabile

> Un premio pubblico celebra la tua impresa come esempio di crescita responsabile. La visibilità aumenta anche gli standard a cui sarai giudicato.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, executive, investor |
| Requisiti | rep. ≥7 · almeno uno: `benefit_company`, `certified_ethics`, `transparency_culture` |
| Peso pesca | base **4** · +3 se flag `benefit_company` · +3 se flag `trusted_brand` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **C** |
| Tag | stakeholder_trust, reputation_risk, ethical_growth |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_humbly` — "Accetti con sobrietà"

| | |
|---|---|
| Effetti diretti | +1M · +1P · +2R · 6m |
| Flag accesi | `responsible_business_award` |
| Traiettorie | ethical: +1 · reputation: +1 |
| Feedback educativo | *« Il riconoscimento aumenta valore reputazionale, ma anche responsabilità pubblica. »* |

#### → Swipe destra (B) · `turn_campaign` — "Lo trasformi in campagna aggressiva"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +2R · 6m |
| Flag accesi | `ethics_marketing_overused` |
| Traiettorie | reputation: +2 · ethical: -1 |
| Feedback educativo | *« Usare l’etica come marketing spinge crescita, ma può creare aspettative difficili da sostenere. »* |

### `ethical_final_respected_dynasty_01` — Una dinastia rispettata

> La famiglia non è la più aggressiva del mercato, ma il nome apre porte senza generare paura. Il potere è diventato affidabilità.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥80 · rep. ≥8 · erede SÌ · almeno uno: `real_foundation`, `benefit_company`, `institutional_trust`, `values_survived_crisis`, `heir_ethics_educated` |
| Peso pesca | base **4** · +5 se traj.ethical > 0 · +3 se flag `succession_culture` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | long_term_compounding, stakeholder_trust, stewardship |
| Storyline | `ethical_builder` |

**Scelte:**

#### ← Swipe sinistra (A) · `institutionalize_values` — "Istituzionalizzi i principi"

| | |
|---|---|
| Effetti diretti | +1M · +5P · +2R · 2y |
| Flag accesi | `respected_dynasty`, `succession_culture` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« La reputazione di lungo periodo può diventare infrastruttura dinastica. »* |

#### → Swipe destra (B) · `cash_out_legacy` — "Converti tutto in capitale privato"

| | |
|---|---|
| Effetti diretti | +1M · +12P · -1R · 1y |
| Flag accesi | `private_wealth_over_public_trust` |
| Traiettorie | heir: +1 · ethical: -1 |
| Feedback educativo | *« Privatizzare il valore massimizza patrimonio disponibile, ma può indebolire il capitale sociale della dinastia. »* |

### `crisis_mental_warning_01` — Il corpo manda il conto

> Da settimane dormi male, rispondi male e prendi decisioni impulsive. La tua produttività sembra alta, ma il corpo sta presentando il conto.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | mente ≤3 |
| Peso pesca | base **9** · +12 se mentalHealth <= 1 · +6 se mentalHealth <= 3 · +3 se flag `buried_first_breakup` · +2 se flag `first_grief_avoided` · +2 se flag `learned_to_observe_silent` · +4 se flag `burnout_risk` · +4 se flag `ignored_burnout_warning` · +3 se flag `wasted_second_chance` |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **A** |
| Tag | mental_health, burnout, warning |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `ignore_signals` — "Ignori i segnali"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 6m |
| Flag accesi | `mental_crisis_active` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Spingere ancora può produrre risultati immediati, ma aumenta il rischio di collasso. »* |

#### → Swipe destra (B) · `reduce_load` — "Riduci il carico"

| | |
|---|---|
| Effetti diretti | +2M · -4P · -1R · +1S · 1y |
| Flag accesi | `mental_health_plan` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La salute mentale è capitale produttivo: proteggerla può ridurre la crescita breve ma salvare la run. »* |

### `crisis_therapy_01` — Terapia o collasso

> Una persona vicina ti dice che non è più solo stress. Puoi fermarti davvero o continuare a trattarlo come rumore di fondo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | mente ≤2 |
| Peso pesca | base **8** · +12 se mentalHealth <= 1 · +6 se mentalHealth <= 3 · +2 se flag `first_grief_processed` · +2 se flag `processed_first_breakup` · +3 se flag `burnout_risk` · +2 se flag `buried_first_breakup` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | therapy, burnout, recovery |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `start_therapy` — "Inizi un percorso serio"

| | |
|---|---|
| Effetti diretti | +3M · -5P · +1S · 1y |
| Flag accesi | `therapy_started`, `mental_health_plan` |
| Flag spenti | `mental_crisis_active` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Chiedere aiuto ha un costo, ma spesso costa meno del collasso. »* |

#### → Swipe destra (B) · `perform_normality` — "Fingi normalità"

| | |
|---|---|
| Effetti diretti | -2M · +3P · +1R · 6m |
| Flag accesi | `hidden_mental_crisis` |
| Feedback educativo | *« Nascondere una crisi può proteggere immagine e reddito, ma aumenta il rischio sistemico. »* |

### `crisis_burnout_leave_01` — Fermarsi prima di rompersi

> La tua lucidità sta danneggiando lavoro e relazioni. Una pausa potrebbe salvarti, ma il sistema non aspetta volentieri.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | mente ≤2 |
| Peso pesca | base **7** · +12 se mentalHealth <= 1 · +6 se mentalHealth <= 3 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | burnout, leave, delegation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_leave` — "Prendi una pausa forzata"

| | |
|---|---|
| Effetti diretti | +3M · -6P · -1R · 1y |
| Flag accesi | `burnout_leave`, `recovered_from_crisis` |
| Flag spenti | `mental_crisis_active` |
| Feedback educativo | *« Rallentare può sembrare una sconfitta, ma evita perdite irreversibili. »* |

#### → Swipe destra (B) · `delegate_only` — "Deleghi senza fermarti"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1S · 6m |
| Flag accesi | `delegated_management`, `mental_health_plan` |
| Feedback educativo | *« Delegare riduce il carico, ma non sostituisce sempre il recupero reale. »* |

### `crisis_economic_warning_01` — Il conto si assottiglia

> Le uscite superano le entrate. Non sei ancora finito, ma ogni scelta sbagliata può rendere la crisi irreversibile.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤15 |
| Peso pesca | base **9** · +14 se patrimony <= 5 · +6 se patrimony <= 15 · +4 se flag `lifestyle_inflation` · +3 se flag `compulsive_lottery` |
| Limiti | cooldown **3** · max occorrenze **4** · priorità **A** |
| Tag | liquidity, cashflow, warning |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `cut_expenses` — "Tagli le spese"

| | |
|---|---|
| Effetti diretti | -1M · +4P · -1R · 6m |
| Flag accesi | `cash_control_mode` |
| Feedback educativo | *« Ridurre il tenore di vita può proteggere la sopravvivenza, anche se costa status. »* |

#### → Swipe destra (B) · `seek_income_fast` — "Cerchi entrate immediate"

| | |
|---|---|
| Effetti diretti | -2M · +6P · 1y |
| Flag accesi | `survival_mode` |
| Feedback educativo | *« Quando manca liquidità, il tempo diventa più costoso del denaro. »* |

### `crisis_forced_asset_sale_01` — Vendere prima che sia troppo tardi

> Hai ancora qualcosa da vendere. Farlo ora brucia orgoglio e potenziale, ma aspettare potrebbe obbligarti a vendere peggio.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy, decline |
| Status richiesto | employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤20 |
| Peso pesca | base **7** · +14 se patrimony <= 5 · +6 se patrimony <= 15 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | asset_sale, liquidity, downside_protection |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_now` — "Vendi in modo ordinato"

| | |
|---|---|
| Effetti diretti | +1M · +8P · -1R · 1y |
| Flag accesi | `bridge_sale_done`, `cash_control_mode` |
| Feedback educativo | *« Vendere presto può sembrare difensivo, ma evita la vendita forzata in panico. »* |

#### → Swipe destra (B) · `wait_rebound` — "Aspetti un recupero"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `delayed_asset_sale` |
| Success check | base 17% · mod stat: skills×4, reputation×1, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +1M · +10P · 0m |
| ↳ Se fallisce | -2M · -8P · -1R · 0m |
| Feedback educativo | *« Aspettare può salvare valore, ma solo se hai abbastanza liquidità per sopravvivere. »* |

### `crisis_creditor_pressure_01` — Creditori alla porta

> I creditori iniziano a chiamare con un tono diverso. Non è ancora default, ma la fiducia sta diventando condizionata.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, employee, manager |
| Requisiti | almeno uno: `creditor_pressure`, `education_debt`, `leveraged`, `overleveraged` |
| Peso pesca | base **8** · +6 se flag `overleveraged` · +5 se patrimony <= 15 · +4 se flag `emblem_indebted` |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **A** |
| Tag | debt, creditors, default_risk |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `negotiate_terms` — "Negozi nuove condizioni"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -1R · +1S · 1y |
| Flag accesi | `restructuring_plan`, `creditor_pressure` |
| Feedback educativo | *« Ristrutturare il debito costa reputazione, ma può comprare tempo. »* |

#### → Swipe destra (B) · `take_more_debt` — "Prendi altro debito"

| | |
|---|---|
| Effetti diretti | -2M · +8P · 6m |
| Flag accesi | `overleveraged`, `creditor_pressure` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Nuovo debito può coprire una crisi di liquidità, ma aumenta fragilità futura. »* |

### `crisis_reputation_warning_01` — La stanza diventa fredda

> Le persone rispondono più lentamente, gli inviti spariscono e vecchi contatti evitano di esporsi per te. La tua reputazione non è crollata, ma sta diventando tossica.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | rep. ≤3 |
| Peso pesca | base **9** · +14 se reputation <= 1 · +6 se reputation <= 3 · +4 se flag `dark_pattern_used` · +3 se flag `stonewalled_press` · +3 se flag `used_offshore_scheme` |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **A** |
| Tag | reputation, social_capital, warning |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `repair_quietly` — "Ricostruisci in silenzio"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +2R · +1S · 1y |
| Flag accesi | `reputation_rebuild_started` |
| Feedback educativo | *« La reputazione si ricostruisce con segnali coerenti, non con una singola dichiarazione. »* |

#### → Swipe destra (B) · `force_attention` — "Forzi l’attenzione pubblica"

| | |
|---|---|
| Effetti diretti | -1M · -2P · 6m |
| Flag accesi | `attention_gamble` |
| Traiettorie | reputation: +2 |
| Success check | base 14% · mod stat: skills×3, reputation×4, socialClass×1 · clamp 5-95% |
| ↳ Se riesce | +2P · +3R · 0m |
| ↳ Se fallisce | -2M · -3R · 0m |
| Feedback educativo | *« La visibilità può aiutare una reputazione sana, ma può peggiorarne una fragile. »* |

### `crisis_public_apology_01` — Scuse pubbliche

> Uno scandalo minore sta crescendo. Puoi chiedere scusa subito o provare a controllare la narrazione senza ammettere troppo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager, employee |
| Requisiti | rep. ≤4 |
| Peso pesca | base **7** · +14 se reputation <= 1 · +6 se reputation <= 3 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | pr, apology, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `apologize_clearly` — "Chiedi scusa in modo chiaro"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +2R · 6m |
| Flag accesi | `public_apology_made` |
| Flag spenti | `reputation_crisis_active` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una buona crisi PR riduce ambiguità e blocca l’escalation. »* |

#### → Swipe destra (B) · `legalistic_statement` — "Comunicato difensivo"

| | |
|---|---|
| Effetti diretti | -1M · -2P · 6m |
| Flag accesi | `defensive_pr_statement` |
| Success check | base 25% · mod stat: skills×2, reputation×3, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +2R · 0m |
| ↳ Se fallisce | -1M · -2R · 0m |
| Feedback educativo | *« Difendersi può proteggere responsabilità legali, ma spesso non ricostruisce fiducia. »* |

### `crisis_pr_agency_01` — Agenzia di crisi

> Un’agenzia specializzata propone di gestire la crisi. Costa molto, ma conosce giornalisti, timing e linguaggio pubblico.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, executive, manager |
| Requisiti | patr. ≥15 · rep. ≤5 |
| Peso pesca | base **5** · +6 se reputation <= 3 · +3 se patrimony >= 40 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | pr, reputation, cost |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_agency` — "Assumi l’agenzia"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +3R · 6m |
| Flag accesi | `pr_agency_hired` |
| Feedback educativo | *« Comprare competenza esterna può ridurre danni, ma non sostituisce coerenza futura. »* |

#### → Swipe destra (B) · `handle_alone` — "Gestisci da solo"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 6m |
| Flag accesi | `solo_crisis_management` |
| Success check | base 20% · mod stat: skills×5, reputation×2, socialClass×1 · clamp 5-95% |
| ↳ Se riesce | +2R · +1S · 0m |
| ↳ Se fallisce | -2M · -2R · 0m |
| Feedback educativo | *« Gestire una crisi da soli può insegnare molto, ma aumenta il rischio di errore. »* |

### `crisis_perfect_storm_01` — Tutto insieme

> Cassa bassa, testa stanca, fiducia fragile. Non puoi salvare tutto nello stesso momento: devi decidere cosa proteggere per primo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤20 · rep. ≤4 · mente ≤3 |
| Peso pesca | base **6** · +5 se mentalHealth <= 2 · +5 se patrimony <= 10 · +5 se reputation <= 2 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | triage, mental_health, liquidity, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `save_cash` — "Salva la cassa"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -2R · 1y |
| Flag accesi | `cash_control_mode` |
| Feedback educativo | *« In crisi, proteggere liquidità può comprare tempo ma bruciare fiducia. »* |

#### → Swipe destra (B) · `save_self` — "Salva te stesso"

| | |
|---|---|
| Effetti diretti | +3M · -5P · -1R · 1y |
| Flag accesi | `temporary_retreat`, `mental_health_plan` |
| Feedback educativo | *« Se il decisore collassa, anche le buone opzioni diventano inutilizzabili. »* |

### `crisis_family_rescue_01` — La famiglia può salvarti

> La famiglia può coprire parte del buco. Non sarà gratis: il denaro arriva sempre con memoria, aspettative e potere.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤12 |
| Peso pesca | base **6** · +4 se flag `family_support_given` · +3 se reputation >= 5 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | family, bailout, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_family_help` — "Accetti l’aiuto"

| | |
|---|---|
| Effetti diretti | +1M · +12P · -1R · 6m |
| Flag accesi | `family_rescue_used`, `family_expectations_debt` |
| Feedback educativo | *« Un salvataggio familiare protegge la continuità ma può creare dipendenza e pressione futura. »* |

#### → Swipe destra (B) · `refuse_family_help` — "Rifiuti per autonomia"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +1R · +1S · 6m |
| Flag accesi | `refused_family_bailout` |
| Feedback educativo | *« L’autonomia ha valore, ma in crisi può costare sopravvivenza. »* |

### `crisis_emergency_job_01` — Lavoro di emergenza

> Per stabilizzare la cassa puoi accettare un lavoro poco coerente con la tua immagine. Non è prestigioso, ma paga subito.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | unemployed, founder, investor |
| Requisiti | patr. ≤15 |
| Peso pesca | base **7** · +14 se patrimony <= 5 · +6 se patrimony <= 15 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | income, survival, status |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_emergency_job` — "Accetti"

| | |
|---|---|
| Effetti diretti | +1M · +8P · -1R · 1y |
| Flag accesi | `survival_job`, `cash_control_mode` |
| Traiettorie | corporate: +1 |
| Nuovo status | `employee` |
| Feedback educativo | *« Il reddito stabile può essere una strategia di sopravvivenza, non per forza una sconfitta. »* |

#### → Swipe destra (B) · `protect_image` — "Proteggi l’immagine"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · 6m |
| Flag accesi | `image_over_cash` |
| Feedback educativo | *« Difendere lo status mentre manca liquidità può peggiorare la fragilità finanziaria. »* |

### `crisis_downsize_lifestyle_01` — Ridurre il tenore di vita

> La tua vita costa troppo rispetto alla nuova realtà. Ridimensionarti sarebbe umiliante, ma continuare così consumerà il capitale rimasto.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤25 |
| Peso pesca | base **6** · +5 se flag `lifestyle_inflation` · +6 se patrimony <= 10 |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **B** |
| Tag | lifestyle, cashflow, humility |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `downsize` — "Ridimensioni tutto"

| | |
|---|---|
| Effetti diretti | +1M · +6P · -1R · 6m |
| Flag accesi | `humility_reset`, `cash_control_mode` |
| Feedback educativo | *« Ridurre spese fisse aumenta margine di sicurezza e libertà futura. »* |

#### → Swipe destra (B) · `maintain_status` — "Mantieni l’immagine"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · 6m |
| Flag accesi | `status_spending_pressure` |
| Feedback educativo | *« Il consumo di status può proteggere immagine nel breve ma distruggere liquidità. »* |

### `crisis_legal_threat_01` — Lettera dell’avvocato

> Una lettera formale trasforma il problema da reputazionale a legale. Ora ogni parola può costare denaro o fiducia.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager, executive |
| Requisiti | almeno uno: `aggressive_legal_strategy`, `legal_risk_open`, `public_scandal`, `unethical_growth`, `dark_pattern_used`, `opaque_tax_structure`, `corporate_gray_area`, `used_inside_info`, `whistleblower_risk` |
| Peso pesca | base **7** · +7 se flag `legal_risk_open` · +4 se flag `public_scandal` · +5 se flag `whistleblower_risk` · +4 se flag `dark_pattern_used` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | legal, reputation, cash |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `settle_quietly` — "Chiudi con un accordo"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +1R · 6m |
| Flag accesi | `legal_settlement_done` |
| Flag spenti | `legal_risk_open` |
| Feedback educativo | *« Pagare per chiudere può proteggere tempo, reputazione e focus. »* |

#### → Swipe destra (B) · `fight_publicly` — "Combatti pubblicamente"

| | |
|---|---|
| Effetti diretti | -2M · -4P · 1y |
| Flag accesi | `public_legal_fight` |
| Success check | base 15% · mod stat: skills×3, reputation×2, socialClass×3 · clamp 5-95% |
| ↳ Se riesce | +3P · +3R · 0m |
| ↳ Se fallisce | -2M · -8P · -4R · 0m |
| Feedback educativo | *« Vincere legalmente non significa sempre vincere reputazionalmente. »* |

### `crisis_blacklist_01` — Porte chiuse

> Le persone non dicono di odiarti. Semplicemente smettono di rispondere. La reputazione bassa sta diventando assenza di accesso.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, employee, manager, investor, unemployed |
| Requisiti | rep. ≤2 |
| Peso pesca | base **8** · +14 se reputation <= 1 · +6 se reputation <= 3 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | blacklist, network, recovery |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `rebuild_with_small_wins` — "Riparti da piccoli risultati"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +2R · +1S · 2y |
| Flag accesi | `reputation_rebuilt`, `crisis_lesson_learned` |
| Feedback educativo | *« Quando il capitale sociale è bruciato, risultati piccoli ma verificabili ricostruiscono fiducia. »* |

#### → Swipe destra (B) · `buy_access` — "Compri accesso"

| | |
|---|---|
| Effetti diretti | -1M · -8P · 6m |
| Flag accesi | `paid_access_attempt` |
| Success check | base 7% · mod stat: skills×2, reputation×2, socialClass×5 · clamp 5-95% |
| ↳ Se riesce | +2R · 0m |
| ↳ Se fallisce | -5P · -2R · 0m |
| Feedback educativo | *« Comprare accesso può aprire porte, ma se manca fiducia può sembrare disperazione. »* |

### `crisis_last_public_threshold_01` — Ultima soglia pubblica

> Se perdi ancora fiducia, non sarà solo uno scandalo: sarà la fine del tuo accesso al sistema. Hai una sola finestra per cambiare traiettoria.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager, public_figure, employee |
| Requisiti | rep. ≤1 |
| Peso pesca | base **10** · +14 se reputation <= 1 · +6 se reputation <= 3 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | social_death, public_scandal, last_chance |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `radical_transparency` — "Trasparenza radicale"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +3R · +1S · 1y |
| Flag accesi | `social_death_near_miss`, `radical_transparency_done`, `crisis_lesson_learned` |
| Flag spenti | `reputation_crisis_active` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La trasparenza costa nel breve, ma può essere l’unico modo per ricostruire fiducia. »* |

#### → Swipe destra (B) · `disappear_temporarily` — "Sparisci per un po’"

| | |
|---|---|
| Effetti diretti | +2M · -4P · +1R · 2y |
| Flag accesi | `temporary_retreat`, `social_death_near_miss` |
| Feedback educativo | *« Uscire dal rumore pubblico può evitare il collasso, ma consuma tempo e capitale. »* |

### `crisis_mental_last_chance_01` — Prima del buio

> Non stai più decidendo bene. Il prossimo sacrificio potrebbe non essere reversibile. Serve una scelta drastica.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy, decline |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | mente ≤1 |
| Peso pesca | base **10** · +12 se mentalHealth <= 1 · +6 se mentalHealth <= 3 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | mental_collapse, last_chance |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `full_stop` — "Fermi tutto"

| | |
|---|---|
| Effetti diretti | +4M · -10P · -2R · 2y |
| Flag accesi | `temporary_retreat`, `recovered_from_crisis`, `mental_health_plan` |
| Flag spenti | `mental_crisis_active` |
| Feedback educativo | *« A volte la scelta finanziariamente peggiore è l’unica che mantiene vivo il decisore. »* |

#### → Swipe destra (B) · `one_last_push` — "Ultimo sforzo"

| | |
|---|---|
| Effetti diretti | -1M · +8P · +1R · 6m |
| Flag accesi | `one_last_push` |
| Traiettorie | founder: +1 · corporate: +1 |
| Feedback educativo | *« L’ultimo sforzo può funzionare, ma quando sei a 1 salute mentale il margine di errore è quasi nullo. »* |

### `crisis_economic_last_chance_01` — Ultima liquidità

> La cassa è quasi finita. Da qui in poi non stai più ottimizzando: stai cercando di non uscire dalla simulazione.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy, decline |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤5 |
| Peso pesca | base **10** · +14 se patrimony <= 5 · +6 se patrimony <= 15 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | economic_collapse, last_chance, liquidity |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_fire_sale` — "Accetti una vendita forzata"

| | |
|---|---|
| Effetti diretti | -1M · +10P · -2R · 6m |
| Flag accesi | `forced_asset_sale`, `near_default_history` |
| Feedback educativo | *« Una vendita forzata è dolorosa, ma può evitare il collasso economico definitivo. »* |

#### → Swipe destra (B) · `gamble_recovery` — "Scommetti su un recupero"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `last_liquidity_gamble` |
| Success check | base 0% · mod stat: skills×5, reputation×2, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +14P · +1R · 0m |
| ↳ Se fallisce | -2M · -6P · 0m |
| Feedback educativo | *« Quando non hai margine, anche una buona scommessa può essere una cattiva gestione del rischio. »* |

### `crisis_restructuring_plan_01` — Piano di ristrutturazione

> Puoi smettere di rincorrere emergenze e costruire un piano: meno ambizione per qualche anno, più disciplina sui flussi.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, employee, manager |
| Requisiti | almeno uno: `creditor_pressure`, `near_default_history`, `overleveraged` |
| Peso pesca | base **7** · +5 se flag `creditor_pressure` · +4 se flag `near_default_history` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | restructuring, debt, discipline |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_plan` — "Accetti il piano"

| | |
|---|---|
| Effetti diretti | +1M · +5P · -1R · +1S · 2y |
| Flag accesi | `restructuring_plan`, `cash_control_mode`, `crisis_lesson_learned` |
| Flag spenti | `creditor_pressure` |
| Feedback educativo | *« La ristrutturazione riduce opzioni oggi per recuperare sostenibilità domani. »* |

#### → Swipe destra (B) · `keep_flexibility` — "Rimani flessibile"

| | |
|---|---|
| Effetti diretti | -1M · +1R · 6m |
| Flag accesi | `avoided_restructuring` |
| Feedback educativo | *« Evitare vincoli può proteggere libertà, ma lascia irrisolta la fragilità. »* |

### `crisis_recovery_mentor_01` — Qualcuno che ci è già passato

> Una persona con più esperienza riconosce il tuo errore prima che tu lo sappia spiegare. Può aiutarti, ma dovrai ascoltare cose scomode.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | almeno uno: `burnout_leave`, `failed_startup`, `near_default_history`, `recovered_from_crisis`, `social_death_near_miss` |
| Peso pesca | base **5** · +3 se flag `near_default_history` · +3 se flag `social_death_near_miss` · +3 se flag `burnout_leave` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | mentor, resilience, learning |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `listen` — "Ascolti davvero"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · +2S · 1y |
| Flag accesi | `crisis_lesson_learned`, `mentor_after_crisis` |
| Feedback educativo | *« Le crisi diventano capitale umano quando le trasformi in principi decisionali. »* |

#### → Swipe destra (B) · `reject_advice` — "Rifiuti la lezione"

| | |
|---|---|
| Effetti diretti | +1M · 6m |
| Flag accesi | `unprocessed_crisis` |
| Feedback educativo | *« Sentirsi meglio non significa aver imparato a evitare la prossima crisi. »* |

### `crisis_credit_reputation_damage_01` — Fiducia creditizia rovinata

> Anche se sei sopravvissuto, banche e partner ricordano il quasi-default. Il capitale ora costa più di prima.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `chaotic_default`, `forced_asset_sale`, `near_default_history`, `debt_restructured` |
| Peso pesca | base **5** · +5 se flag `near_default_history` · +8 se flag `chaotic_default` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | credit, debt, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `rebuild_credit` — "Ricostruisci con disciplina"

| | |
|---|---|
| Effetti diretti | -1M · +2P · +1R · +1S · 2y |
| Flag accesi | `credit_rebuilt`, `cash_control_mode` |
| Feedback educativo | *« La reputazione finanziaria si ricostruisce lentamente: pagamenti coerenti valgono più delle promesse. »* |

#### → Swipe destra (B) · `use_shadow_lenders` — "Usi credito più costoso"

| | |
|---|---|
| Effetti diretti | -2M · +8P · -1R · 6m |
| Flag accesi | `expensive_credit_used`, `overleveraged` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« Il capitale disperato è spesso il capitale più costoso. »* |

### `crisis_burnout_stigma_01` — Il ritorno dopo il burnout

> Torni più lucido, ma alcune persone ti guardano come se fossi diventato un rischio. Devi ridefinire la tua affidabilità.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `burnout_leave`, `temporary_retreat`, `therapy_started` |
| Peso pesca | base **5** · +5 se flag `burnout_leave` · +3 se flag `therapy_started` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | burnout, return, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `set_boundaries` — "Imposti nuovi limiti"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · +1S · 1y |
| Flag accesi | `sustainable_work_rules`, `recovered_from_crisis` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La sostenibilità può diventare reputazione se viene trasformata in regole e risultati. »* |

#### → Swipe destra (B) · `prove_by_overworking` — "Dimostri di essere tornato"

| | |
|---|---|
| Effetti diretti | -2M · +4P · +2R · 1y |
| Flag accesi | `burnout_risk_returns` |
| Feedback educativo | *« Dimostrare affidabilità consumandoti può riaprire il ciclo che ti ha rotto. »* |

### `crisis_honest_postmortem_01` — Post-mortem onesto

> Puoi raccontare cosa è andato storto. Ammettere errori ti espone, ma può trasformare il fallimento in esperienza credibile.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor, employee |
| Requisiti | almeno uno: `failed_startup`, `near_default_history`, `public_scandal`, `social_death_near_miss` |
| Peso pesca | base **5** · +3 se flag `failed_startup` · +4 se flag `public_scandal` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | failure, learning, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `publish_postmortem` — "Pubblica una spiegazione onesta"

| | |
|---|---|
| Effetti diretti | +1M · +2R · +1S · 6m |
| Flag accesi | `honest_postmortem`, `crisis_lesson_learned` |
| Traiettorie | reputation: +1 · ethical: +1 |
| Feedback educativo | *« Un fallimento spiegato bene può diventare capitale reputazionale e conoscenza condivisa. »* |

#### → Swipe destra (B) · `move_on_silently` — "Vai avanti in silenzio"

| | |
|---|---|
| Effetti diretti | +1M · 6m |
| Flag accesi | `silent_recovery` |
| Feedback educativo | *« Non tutto deve diventare contenuto, ma il silenzio lascia agli altri il controllo della narrativa. »* |

### `crisis_forced_acquisition_01` — Acquisizione di salvataggio

> Un concorrente offre di comprare quello che resta. Non è l’exit che sognavi, ma potrebbe evitare una chiusura disordinata.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≤20 · almeno uno: `cashflow_pressure`, `creditor_pressure`, `overleveraged`, `startup_founded` |
| Peso pesca | base **6** · +6 se flag `overleveraged` · +3 se mentalHealth <= 3 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | acquisition, runway, survival |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_rescue_acquisition` — "Accetti"

| | |
|---|---|
| Effetti diretti | +2M · +12P · -1R · +1S · 1y |
| Flag accesi | `rescue_acquisition_done`, `crisis_lesson_learned` |
| Nuovo status | `employee` |
| Feedback educativo | *« Un’uscita modesta può essere razionale se l’alternativa è perdere tutto. »* |

#### → Swipe destra (B) · `refuse_and_fight` — "Rifiuti e combatti"

| | |
|---|---|
| Effetti diretti | -2M · +1R · 1y |
| Flag accesi | `refused_rescue_acquisition` |
| Traiettorie | founder: +1 |
| Success check | base 5% · mod stat: skills×5, reputation×3, socialClass×2 · clamp 5-95% |
| ↳ Se riesce | +18P · +2R · 0m |
| ↳ Se fallisce | -3M · -12P · -2R · 0m |
| Feedback educativo | *« Rifiutare una cattiva offerta preserva upside, ma solo se hai runway per sopravvivere. »* |

### `crisis_team_intervention_01` — Il team interviene

> Il team ti chiede di cambiare modo di lavorare. Non è ribellione: è paura che tu stia diventando il rischio principale.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, manager |
| Requisiti | rep. ≥4 · mente ≤3 · almeno uno: `team_burnout_risk`, `micromanager`, `centralized_control`, `team_trust_broken`, `underpaid_team`, `ignored_culture_warning` |
| Peso pesca | base **6** · +5 se flag `team_burnout_risk` · +4 se flag `centralized_control` |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | team, burnout, governance |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_intervention` — "Accetti l’intervento"

| | |
|---|---|
| Effetti diretti | +2M · -3P · +1R · +1S · 1y |
| Flag accesi | `governance_improved`, `mental_health_plan` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una buona governance serve proprio quando il leader non è più lucido. »* |

#### → Swipe destra (B) · `reject_intervention` — "Lo vivi come tradimento"

| | |
|---|---|
| Effetti diretti | -2M · +2P · -1R · 6m |
| Flag accesi | `team_trust_broken`, `centralized_control` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Confondere controllo e leadership può trasformare un team in una fonte di rischio. »* |

### `crisis_partner_leaves_01` — Qualcuno se ne va

> Una persona importante non vuole più vivere dentro la tua ambizione. La perdita non è solo emotiva: cambia anche stabilità, reputazione e futuro dinastico.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | mente ≤4 |
| Peso pesca | base **5** · +6 se flag `family_neglected` · +4 se mentalHealth <= 2 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | family, mental_health, opportunity_cost |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `try_repair` — "Provi a riparare"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +1R · 1y |
| Flag accesi | `relationship_repair_attempt` |
| Flag spenti | `family_neglected` |
| Feedback educativo | *« Le relazioni sono infrastruttura invisibile: quando cedono, cedono anche opzioni future. »* |

#### → Swipe destra (B) · `let_go` — "Lasci andare"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 6m |
| Flag accesi | `relationship_loss`, `family_neglected` |
| Feedback educativo | *« Scegliere il lavoro sopra tutto può aumentare focus, ma riduce capitale relazionale e dinastico. »* |

### `crisis_lesson_unlock_01` — La lezione della crisi

> La crisi lascia un principio pratico: non era solo sfortuna, era una fragilità del sistema che avevi costruito.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | almeno uno: `crisis_lesson_learned`, `near_default_history`, `recovered_from_crisis`, `social_death_near_miss` |
| Peso pesca | base **4** · +5 se flag `crisis_lesson_learned` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **C** |
| Tag | education, reflection, resilience |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `formalize_rules` — "Trasformi la lezione in regole"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +2S · 6m |
| Flag accesi | `personal_risk_rules`, `recovered_from_crisis` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le regole riducono la dipendenza dall’umore del momento. »* |

#### → Swipe destra (B) · `trust_instinct` — "Ti fidi dell’istinto"

| | |
|---|---|
| Effetti diretti | +1M · 6m |
| Flag accesi | `unformalized_learning` |
| Feedback educativo | *« Sentirsi più forte dopo una crisi non equivale ad aver creato un sistema migliore. »* |

### `crisis_reputation_capital_rescue_01` — Qualcuno garantisce per te

> Una persona con credibilità è disposta a esporsi per te. Il suo nome può riaprire una porta, ma se sbagli ancora trascini anche lei.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, employee, manager, investor |
| Requisiti | rep. ≤3 · almeno uno: `community_advocates`, `vc_backed`, `social_capital`, `trusted_brand` |
| Peso pesca | base **5** · +4 se flag `social_capital` · +5 se flag `community_advocates` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | network, trust, social_capital |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_endorsement` — "Accetti la garanzia"

| | |
|---|---|
| Effetti diretti | +1M · +3R · 6m |
| Flag accesi | `endorsed_after_crisis`, `reputation_rebuilt` |
| Feedback educativo | *« Il capitale sociale funziona come garanzia: esiste solo se altri rischiano fiducia per te. »* |

#### → Swipe destra (B) · `decline_to_protect_them` — "Rifiuti per proteggerla"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 6m |
| Flag accesi | `protected_network_trust` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Proteggere chi ti dà fiducia può aumentare reputazione nel lungo periodo. »* |

### `crisis_health_scare_01` — Spavento medico

> Un controllo medico trasforma lo stress in numeri. Per la prima volta il corpo non è una variabile astratta.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy, decline |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | mente ≤4 |
| Peso pesca | base **5** · +5 se mentalHealth <= 2 · +3 in fase legacy · +5 in fase decline |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | health, stress, mortality |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `change_routine` — "Cambi routine"

| | |
|---|---|
| Effetti diretti | +2M · -3P · 1y |
| Flag accesi | `health_routine_changed`, `mental_health_plan` |
| Feedback educativo | *« Prevenzione e routine sono investimenti lenti ma riducono rischio di eventi estremi. »* |

#### → Swipe destra (B) · `minimize_scare` — "Minimizzi"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 6m |
| Flag accesi | `ignored_health_warning` |
| Feedback educativo | *« Ignorare segnali precoci conserva tempo oggi ma aumenta rischio futuro. »* |

### `crisis_heir_watches_01` — L’erede guarda

> L’erede ha visto la crisi da vicino. Puoi nasconderla per proteggere l’immagine o trasformarla in una lezione dinastica.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager, employee |
| Requisiti | erede SÌ · almeno uno: `burnout_leave`, `forced_asset_sale`, `near_default_history`, `public_scandal`, `social_death_near_miss` |
| Peso pesca | base **5** · +3 se flag `near_default_history` · +3 se flag `public_scandal` · +4 in fase legacy |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | heir, education, family |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `explain_crisis` — "Spieghi cosa è successo"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 6m |
| Flag accesi | `heir_learned_crisis`, `succession_culture` |
| Feedback educativo | *« Una crisi spiegata bene può diventare competenza ereditabile, anche se le skills si resetteranno. »* |

#### → Swipe destra (B) · `hide_from_heir` — "Nascondi tutto"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `heir_kept_in_dark` |
| Feedback educativo | *« Proteggere l’immagine familiare può lasciare l’erede senza strumenti per evitare lo stesso errore. »* |

### `crisis_emergency_fund_pays_01` — La riserva fa il suo lavoro

> Arriva un imprevisto pesante. Per una volta, la scelta prudente del passato diventa una porta d’uscita concreta.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | almeno uno: `emergency_fund` |
| Peso pesca | base **5** · +5 se patrimony <= 20 · +4 se flag `cashflow_pressure` |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **B** |
| Tag | emergency_fund, liquidity, resilience |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_reserve` — "Usi la riserva"

| | |
|---|---|
| Effetti diretti | +2M · +3P · +1S · 6m |
| Flag accesi | `emergency_fund_used_well`, `crisis_lesson_learned` |
| Feedback educativo | *« La liquidità sembra inefficiente finché non diventa l’unica ragione per cui non vendi in panico. »* |

#### → Swipe destra (B) · `preserve_reserve` — "Non la tocchi ancora"

| | |
|---|---|
| Effetti diretti | -1M · -2P · 6m |
| Flag accesi | `reserve_preserved_under_stress` |
| Feedback educativo | *« Anche una riserva va usata con criterio: proteggerla troppo può peggiorare la crisi attuale. »* |

### `crisis_no_emergency_fund_01` — Nessun cuscinetto

> L’imprevisto non è enorme, ma arriva quando non hai cuscinetti. Il problema non è la spesa: è la mancanza di margine.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | patr. ≤25 · almeno uno: `no_emergency_fund` |
| Peso pesca | base **6** · +6 se flag `no_emergency_fund` · +5 se patrimony <= 15 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | liquidity, emergency_fund, fragility |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_small_asset` — "Vendi qualcosa subito"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 6m |
| Flag accesi | `small_asset_sold` |
| Feedback educativo | *« Senza fondo di emergenza anche piccoli shock costringono a vendere male. »* |

#### → Swipe destra (B) · `borrow_short_term` — "Prendi credito breve"

| | |
|---|---|
| Effetti diretti | -1M · +5P · 6m |
| Flag accesi | `short_term_debt`, `creditor_pressure` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Il credito breve risolve cassa oggi ma può trasformare un imprevisto in ciclo di debito. »* |

### `crisis_break_promise_01` — Promessa da rompere

> Hai promesso qualcosa che ora non puoi permetterti. Mantenere la promessa salva fiducia ma mette a rischio la cassa.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, manager, investor, employee |
| Requisiti | patr. ≤20 |
| Peso pesca | base **5** · +5 se patrimony <= 10 · +2 se flag `investor_pressure` |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **B** |
| Tag | commitment, cash, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `keep_promise` — "Mantieni la promessa"

| | |
|---|---|
| Effetti diretti | -1M · -7P · +2R · 6m |
| Flag accesi | `kept_costly_promise` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La fiducia costa di più proprio quando sei fragile. »* |

#### → Swipe destra (B) · `break_promise` — "Rompi la promessa"

| | |
|---|---|
| Effetti diretti | -1M · +5P · -2R · 6m |
| Flag accesi | `broken_promise`, `reputation_crisis_active` |
| Feedback educativo | *« Proteggere cassa rompendo fiducia può spostare la crisi da economica a reputazionale. »* |

### `crisis_orderly_bankruptcy_01` — Fallire ordinatamente

> Il fallimento è vicino. Puoi gestirlo in modo ordinato, proteggendo ciò che resta, oppure negarlo fino all’ultimo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, employee, manager |
| Requisiti | patr. ≤8 |
| Peso pesca | base **6** · +4 se flag `overleveraged` · +6 se patrimony <= 5 |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **A** |
| Tag | bankruptcy, default, recovery |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `orderly_process` — "Procedura ordinata"

| | |
|---|---|
| Effetti diretti | +1M · +4P · -2R · +1S · 2y |
| Flag accesi | `orderly_bankruptcy`, `near_default_history`, `crisis_lesson_learned` |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Fallire bene è diverso da fallire nel caos: preserva più opzioni future. »* |

#### → Swipe destra (B) · `deny_until_end` — "Neghi fino all’ultimo"

| | |
|---|---|
| Effetti diretti | -2M · -4P · -3R · 6m |
| Flag accesi | `chaotic_default` |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Negare il fallimento spesso distrugge più valore del fallimento stesso. »* |

### `crisis_low_status_rebuild_01` — Ricominciare più in basso

> Un ruolo meno visibile potrebbe darti tempo per ricostruire. Non è all’altezza della tua immagine, ma forse è esattamente il punto.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | unemployed, employee, founder, manager |
| Requisiti | rep. ≤3 |
| Peso pesca | base **5** · +5 se flag `social_death_near_miss` · +4 se reputation <= 2 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | humility, career, reputation |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_lower_role` — "Accetti un ruolo più basso"

| | |
|---|---|
| Effetti diretti | +1M · +4P · +1R · +1S · 2y |
| Flag accesi | `humility_reset`, `reputation_rebuilt` |
| Traiettorie | corporate: +1 |
| Nuovo status | `employee` |
| Feedback educativo | *« Ridurre status può aumentare stabilità e ricostruire fiducia dal basso. »* |

#### → Swipe destra (B) · `refuse_lower_status` — "Rifiuti"

| | |
|---|---|
| Effetti diretti | -1M · -4P · 1y |
| Flag accesi | `status_blocked_recovery` |
| Feedback educativo | *« L’orgoglio può impedire la strategia più razionale di recupero. »* |

### `crisis_recovery_milestone_01` — Sopravvissuto

> Non sei tornato alla versione di prima. Sei meno ingenuo, più lento forse, ma con regole che prima non avevi.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor, retired |
| Requisiti | almeno uno: `credit_rebuilt`, `mental_health_plan`, `orderly_bankruptcy`, `recovered_from_crisis`, `reputation_rebuilt` |
| Peso pesca | base **3** · +4 se flag `recovered_from_crisis` · +4 se flag `reputation_rebuilt` · +4 se flag `credit_rebuilt` |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **C** |
| Tag | resilience, badge, learning |
| Storyline | `crisis_systems` |

**Scelte:**

#### ← Swipe sinistra (A) · `codify_system` — "Codifichi il nuovo sistema"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +2S · 1y |
| Flag accesi | `antifragile_mindset`, `personal_risk_rules` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una crisi superata può diventare vantaggio se produce regole migliori. »* |

#### → Swipe destra (B) · `move_fast_again` — "Torni a muoverti veloce"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 6m |
| Flag accesi | `growth_after_crisis` |
| Traiettorie | founder: +1 · leverage: +1 |
| Feedback educativo | *« La velocità dopo una crisi è potente, ma solo se non cancella la lezione appena imparata. »* |

### `family_partner_crossroads_01` — Una relazione seria

> Una relazione diventa abbastanza importante da cambiare il tuo futuro. Per la prima volta la tua vita non sembra più solo una sequenza di obiettivi personali.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor |
| Requisiti | — |
| Peso pesca | base **6** · +3 se flag `family_neglected` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | family, partner, heir, opportunity_cost |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `commit` — "Costruisci una famiglia con questa persona"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 2y |
| Flag accesi | `stable_partner`, `married` |
| Traiettorie | heir: +2 · ethical: +1 |
| Genera erede | **SÌ** |
| Feedback educativo | *« Le relazioni stabili possono ridurre fragilità mentale e aumentare continuità dinastica, ma richiedono tempo e risorse. »* |

#### → Swipe destra (B) · `keep_focus` — "Tieni il focus sulla carriera"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +1S · 1y |
| Flag accesi | `career_first_relationship` |

### `family_child_question_01` — Un figlio ora?

> L’idea di un erede inizia ad affiorare. Forse è il momento di trovare un partner, o di non rimandare oltre con chi è già al tuo fianco.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | età 24-55 · erede NO |
| Peso pesca | base **9** · +5 se age >= 35 · +3 se flag `career_first_relationship` |
| Limiti | cooldown **6** · max occorrenze **3** · priorità **A** |
| Tag | family, heir, succession, time |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `have_child` — "Costruisci una famiglia"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · 2y |
| Flag accesi | `has_heir`, `heir_born`, `family_responsibility` |
| Genera erede | **SÌ** |
| Feedback educativo | *« Un erede protegge la continuità della dinastia, ma consuma risorse nel presente. »* |

#### → Swipe destra (B) · `postpone_child` — "Rimanda"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1S · 1y |
| Flag accesi | `heir_postponed`, `career_before_heir` |

### `family_late_parenthood_01` — L’ultima finestra

> Il tempo non è più teorico. Avere un erede ora è ancora possibile, ma l’età renderà la successione più fragile.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | età 45-70 · erede NO |
| Peso pesca | base **8** · +8 se age >= 55 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | family, heir, aging, risk |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `late_heir` — "Accetti il rischio"

| | |
|---|---|
| Effetti diretti | -2M · -8P · +1R · 2y |
| Flag accesi | `has_heir`, `late_heir`, `family_responsibility` |
| Genera erede | **SÌ** |
| Feedback educativo | *« Un erede nato tardi protegge la stirpe, ma potrebbe iniziare la successione troppo giovane o impreparato. »* |

#### → Swipe destra (B) · `no_heir_focus` — "Rinunci e proteggi il patrimonio"

| | |
|---|---|
| Effetti diretti | +1M · +6P · -1R · 1y |
| Flag accesi | `no_heir_by_choice` |
| Feedback educativo | *« Senza erede, ogni uscita del personaggio diventa rischio di game over dinastico. »* |

### `family_parental_leave_01` — Il primo anno dell’erede

> L’erede è nato, ma la carriera non si ferma. Il primo anno richiede presenza, denaro e lucidità.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `has_heir`, `heir_born` |
| Peso pesca | base **7** · +2 se flag `burnout_risk` · +4 se mentalHealth <= 3 |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **A** |
| Tag | family, heir, time, mental_health |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `be_present` — "Ti rendi presente"

| | |
|---|---|
| Effetti diretti | +1M · -4P · -1R · 1y |
| Flag accesi | `present_parent`, `heir_attached` |
| Feedback educativo | *« Investire tempo nella famiglia può ridurre rendimento professionale immediato, ma aumenta stabilità dinastica. »* |

#### → Swipe destra (B) · `delegate_home` — "Delegi quasi tutto"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +1R · +1S · 6m |
| Flag accesi | `family_neglected`, `heir_distance` |

### `family_education_heir_01` — Educare l’erede

> L’erede cresce. Puoi trattarlo come una persona da formare o come un simbolo da esibire.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | erede SÌ |
| Peso pesca | base **8** · +4 se patrimony >= 50 |
| Limiti | cooldown **10** · max occorrenze **2** · priorità **A** |
| Tag | heir, education, human_capital, succession |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `educate_heir` — "Investi nella formazione"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · 3y |
| Flag accesi | `heir_prepared`, `heir_education_invested` |
| Feedback educativo | *« Il capitale umano dell’erede è parte del patrimonio dinastico. »* |

#### → Swipe destra (B) · `status_heir` — "Lo esponi allo status"

| | |
|---|---|
| Effetti diretti | -4P · +2R · 1y |
| Flag accesi | `heir_as_symbol`, `spoiled_heir` |

### `family_heir_business_shadow_01` — L’erede ti osserva lavorare

> Tuo figlio inizia a osservare il modo in cui prendi decisioni. Non stai solo gestendo un’azienda: stai insegnando un modello.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | erede SÌ |
| Peso pesca | base **7** · +3 se flag `heir_prepared` |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **A** |
| Tag | heir, skills, career, succession |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `explain_choices` — "Spieghi anche i compromessi"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 1y |
| Flag accesi | `heir_learns_tradeoffs`, `succession_culture` |
| Feedback educativo | *« Trasmettere il ragionamento dietro le decisioni è più utile che mostrare solo il risultato. »* |

#### → Swipe destra (B) · `show_only_power` — "Mostri solo il successo"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +1R · 6m |
| Flag accesi | `heir_learns_status`, `spoiled_heir` |
| Feedback educativo | *« Mostrare solo il potere può generare aspettative senza competenza. »* |

### `family_partner_neglected_01` — Il partner trascurato

> Il partner ti dice che la famiglia è diventata un reparto secondario della tua vita. Non chiede denaro, chiede presenza.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `career_before_heir`, `has_heir`, `stable_partner` |
| Peso pesca | base **6** · +7 se flag `family_neglected` · +3 se mentalHealth <= 3 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | family, partner, mental_health, opportunity_cost |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `repair` — "Ti fermi e ricostruisci"

| | |
|---|---|
| Effetti diretti | +2M · -5P · -1R · 1y |
| Flag accesi | `relationship_repaired`, `family_stability` |
| Feedback educativo | *« La stabilità familiare può ridurre rischio psicologico e successorio, ma costa tempo produttivo. »* |

#### → Swipe destra (B) · `ignore_partner` — "Rimandi ancora"

| | |
|---|---|
| Effetti diretti | -2M · +6P · +1R · 6m |
| Flag accesi | `family_neglected`, `partner_resentment` |

### `family_divorce_cost_01` — Separazione costosa

> La relazione si spezza. Non è solo una ferita privata: contratti, quote, casa, immagine pubblica e futuro dell’erede entrano nella stessa stanza.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | almeno uno: `family_neglected`, `partner_resentment` |
| Peso pesca | base **7** · +8 se flag `partner_resentment` · +3 se reputation >= 7 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | family, divorce, patrimony, reputation |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `fair_settlement` — "Chiudi in modo corretto"

| | |
|---|---|
| Effetti diretti | +1M · -12P · 2y |
| Flag accesi | `fair_separation`, `co_parenting_possible` |
| Feedback educativo | *« Un accordo ordinato può costare molto, ma limita danni reputazionali e successori. »* |

#### → Swipe destra (B) · `fight_everything` — "Combatti su tutto"

| | |
|---|---|
| Effetti diretti | -2M · -6P · -2R · 2y |
| Flag accesi | `family_conflict`, `heir_resentment` |
| Feedback educativo | *« Proteggere capitale nel breve può distruggere reputazione e stabilità familiare. »* |

### `family_heir_rebellion_01` — L’erede rifiuta il percorso

> L’erede ti dice che non vuole diventare una copia di te. Quello che per te è eredità, per lui sembra una gabbia.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, manager |
| Requisiti | erede SÌ · almeno uno: `family_neglected`, `heir_as_symbol`, `heir_distance`, `spoiled_heir` |
| Peso pesca | base **7** · +5 se flag `spoiled_heir` · -3 se flag `heir_prepared` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, identity, succession, mental_health |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `force_path` — "Forzi il percorso"

| | |
|---|---|
| Effetti diretti | -2M · +3P · +1R · 1y |
| Flag accesi | `heir_resentment`, `forced_heir_path` |
| Feedback educativo | *« Forzare una successione può preservare il controllo apparente, ma aumenta rischio di rottura futura. »* |

#### → Swipe destra (B) · `negotiate_path` — "Negozia un ruolo diverso"

| | |
|---|---|
| Effetti diretti | +1M · -4P · 2y |
| Flag accesi | `heir_independent_path`, `succession_flexible` |
| Feedback educativo | *« Una successione flessibile può mantenere continuità anche se l’erede non replica il fondatore. »* |

### `family_second_child_01` — Un secondo erede

> La possibilità di un secondo figlio cambia la geometria della dinastia. Più sicurezza, ma anche più complessità futura.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | età 28-50 · erede SÌ |
| Peso pesca | base **5** · +3 se patrimony >= 50 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | family, heir, succession, conflict |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `second_heir` — "Allarga la famiglia"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · 2y |
| Flag accesi | `multiple_heirs`, `succession_complexity` |
| Feedback educativo | *« Più eredi riducono rischio di estinzione, ma possono aumentare conflitti successori. »* |

#### → Swipe destra (B) · `one_line` — "Mantieni una linea semplice"

| | |
|---|---|
| Effetti diretti | +1M · +4P · 6m |
| Flag accesi | `single_heir_focus` |
| Feedback educativo | *« Una successione semplice è più gestibile, ma meno resiliente agli imprevisti. »* |

### `family_sibling_rivalry_01` — Fratelli in competizione

> Gli eredi iniziano a competere per attenzione, ruolo e quote. Il patrimonio sembra grande finché non deve essere diviso.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | almeno uno: `multiple_heirs`, `succession_complexity` |
| Peso pesca | base **7** · +6 se flag `succession_complexity` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | family, heir, conflict, governance |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `clear_roles` — "Definisci ruoli chiari"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 1y |
| Flag accesi | `heir_roles_defined`, `succession_culture` |
| Feedback educativo | *« La governance familiare riduce conflitti prima che diventino crisi patrimoniali. »* |

#### → Swipe destra (B) · `avoid_conflict` — "Eviti il conflitto"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `sibling_rivalry`, `succession_conflict_risk` |
| Feedback educativo | *« Rimandare conflitti familiari può trasformarli in costi di successione. »* |

### `family_will_first_draft_01` — Il primo testamento

> Per la prima volta scrivere il futuro sembra meno astratto. Il patrimonio può sopravviverti solo se qualcuno sa cosa farne.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired, manager |
| Requisiti | età ≥50 · erede SÌ |
| Peso pesca | base **8** · +5 se patrimony >= 60 · +8 se age >= 65 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | succession, legacy, planning |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_will` — "Prepari un testamento"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 1y |
| Flag accesi | `will_prepared`, `succession_planned` |
| Feedback educativo | *« Pianificare la successione riduce incertezza e dispersione di valore. »* |

#### → Swipe destra (B) · `delay_will` — "Rimandi"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `succession_ignored` |
| Feedback educativo | *« Rimandare non elimina il problema: lo trasferisce agli eredi. »* |

### `family_succession_planning_01` — Architettura della successione

> Commercialisti, avvocati e familiari siedono allo stesso tavolo. Per una volta la domanda non è come crescere, ma come trasferire senza distruggere.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥60 · patr. ≥40 · erede SÌ |
| Peso pesca | base **9** · +5 se flag `will_prepared` · +7 se flag `succession_ignored` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | succession, tax, liquidity, governance |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `structured_plan` — "Strutturi il passaggio"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +1R · 2y |
| Flag accesi | `succession_structured`, `succession_cost_reduced`, `family_governance` |
| Feedback educativo | *« Una successione pianificata costa oggi, ma può ridurre perdite e conflitti domani. »* |

#### → Swipe destra (B) · `informal_plan` — "Ti affidi alla fiducia familiare"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 6m |
| Flag accesi | `informal_succession`, `succession_conflict_risk` |
| Feedback educativo | *« La fiducia è utile, ma senza regole può diventare ambiguità costosa. »* |

### `family_liquidity_for_heir_01` — Liquidità per l’erede

> Il patrimonio è grande, ma non tutto è facilmente trasferibile. L’erede potrebbe ereditare valore sulla carta e problemi di cassa nella realtà.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥50 · erede SÌ |
| Peso pesca | base **7** · +5 se flag `wealth_concentrated` · +3 se flag `succession_structured` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | liquidity, succession, asset_allocation |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_liquidity` — "Crei liquidità"

| | |
|---|---|
| Effetti diretti | +1M · -4P · 1y |
| Flag accesi | `succession_liquidity_ready`, `liquidity_buffer` |
| Feedback educativo | *« La liquidità successoria evita vendite forzate nel momento peggiore. »* |

#### → Swipe destra (B) · `keep_assets_locked` — "Mantieni asset illiquidi"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 6m |
| Flag accesi | `illiquid_inheritance`, `wealth_concentrated` |
| Feedback educativo | *« Gli asset illiquidi possono conservare valore, ma complicano passaggi generazionali e crisi. »* |

### `family_heir_apprenticeship_01` — Apprendistato dell’erede

> L’erede può iniziare un apprendistato reale nella tua organizzazione. Non sarà simbolico: dovrà sbagliare dove gli errori costano.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, founder, ceo, investor |
| Requisiti | età ≥45 · erede SÌ |
| Peso pesca | base **8** · +4 se flag `heir_prepared` · +5 se flag `spoiled_heir` |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **A** |
| Tag | heir, skills, management, succession |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `real_responsibility` — "Gli dai responsabilità vere"

| | |
|---|---|
| Effetti diretti | -1M · -4P · 2y |
| Flag accesi | `heir_operational_training`, `heir_prepared` |
| Feedback educativo | *« Le competenze si sviluppano con responsabilità reali, non solo con titoli ereditati. »* |

#### → Swipe destra (B) · `protect_heir` — "Lo proteggi dagli errori"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +1R · 1y |
| Flag accesi | `heir_sheltered`, `spoiled_heir` |
| Feedback educativo | *« Proteggere troppo l’erede riduce errori immediati, ma aumenta fragilità futura. »* |

### `family_heir_public_role_01` — L’erede diventa pubblico

> I media iniziano a interessarsi all’erede. Puoi presentarlo come continuità della famiglia o lasciarlo crescere lontano dai riflettori.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | rep. ≥6 · erede SÌ |
| Peso pesca | base **6** · +4 se flag `public_founder` · +5 se reputation >= 8 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, reputation, public_life |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `public_introduction` — "Lo presenti pubblicamente"

| | |
|---|---|
| Effetti diretti | -1M · +2R · 1y |
| Flag accesi | `public_heir`, `dynastic_brand_visible` |

#### → Swipe destra (B) · `private_growth` — "Lo tieni privato"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 1y |
| Flag accesi | `heir_private_growth` |
| Feedback educativo | *« Crescere lontano dal pubblico può preservare autonomia e ridurre rischio reputazionale. »* |

### `family_heir_scandal_01` — L’erede sbaglia in pubblico

> L’erede commette un errore pubblico. Per molti non è un individuo: è il riflesso del tuo cognome.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | erede SÌ · almeno uno: `heir_as_symbol`, `public_heir`, `spoiled_heir` |
| Peso pesca | base **7** · +7 se flag `spoiled_heir` · +5 se flag `public_heir` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, reputation, scandal, crisis |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `protect_publicly` — "Lo proteggi pubblicamente"

| | |
|---|---|
| Effetti diretti | -1M · -5P · -1R · 1y |
| Flag accesi | `heir_protected_after_scandal`, `family_name_exposed` |
| Feedback educativo | *« Proteggere il nome può contenere il danno, ma rischia di non generare apprendimento. »* |

#### → Swipe destra (B) · `accountability` — "Gli fai assumere responsabilità"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 1y |
| Flag accesi | `heir_accountability`, `heir_matures` |
| Feedback educativo | *« La reputazione dinastica si preserva anche mostrando responsabilità, non solo negando problemi. »* |

### `family_dynasty_council_01` — Consiglio di famiglia

> Il patrimonio non è più una questione privata. Serve un luogo dove famiglia, ruoli e capitale possano essere discussi senza esplodere.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥60 · erede SÌ · almeno uno: `multiple_heirs`, `succession_conflict_risk`, `sibling_rivalry`, `governance_conflict` |
| Peso pesca | base **7** · +5 se flag `multiple_heirs` · +6 se flag `succession_conflict_risk` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | family_governance, succession, wealth_preservation |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_council` — "Crei un consiglio di famiglia"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +1R · 2y |
| Flag accesi | `family_council`, `family_governance`, `succession_culture` |
| Feedback educativo | *« La governance familiare trasforma relazioni emotive in processi più gestibili. »* |

#### → Swipe destra (B) · `keep_control` — "Mantieni controllo personale"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 6m |
| Flag accesi | `centralized_family_control` |
| Feedback educativo | *« Centralizzare è efficiente nel breve, ma rende la successione dipendente da una sola persona. »* |

### `family_power_of_attorney_01` — Deleghe prima del declino

> La lucidità oggi è ancora tua. Ma se domani non lo fosse? Qualcuno dovrà poter agire senza distruggere il patrimonio.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥65 · erede SÌ |
| Peso pesca | base **8** · +8 se age >= 80 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | legacy, health, succession, risk |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `prepare_delegations` — "Prepari deleghe chiare"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 1y |
| Flag accesi | `delegations_prepared`, `decline_prepared` |
| Feedback educativo | *« Preparare deleghe riduce il rischio che una crisi personale diventi crisi patrimoniale. »* |

#### → Swipe destra (B) · `trust_yourself` — "Ti fidi della tua lucidità"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `decline_unprepared` |
| Feedback educativo | *« Ignorare il declino è una forma di rischio operativo. »* |

### `family_health_succession_alarm_01` — Allarme medico

> Un problema medico rende improvvisamente concreta la domanda che hai rimandato: cosa succede alla famiglia se domani non puoi decidere?

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | manager, founder, ceo, investor, retired |
| Requisiti | età ≥60 |
| Peso pesca | base **6** · +3 se mentalHealth <= 3 · +5 se flag `succession_ignored` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | health, succession, mortality |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `accelerate_succession` — "Acceleri il passaggio"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 1y |
| Flag accesi | `succession_accelerated`, `heir_in_charge_test` |
| Feedback educativo | *« Una successione testata prima della morte riduce incertezza e shock. »* |

#### → Swipe destra (B) · `return_to_work` — "Torni a lavorare come prima"

| | |
|---|---|
| Effetti diretti | -2M · +5P · +1R · 6m |
| Flag accesi | `succession_ignored`, `health_warning_ignored` |
| Feedback educativo | *« Continuare può massimizzare il presente, ma aumenta il rischio di un passaggio improvviso e caotico. »* |

### `family_unprepared_heir_test_01` — Test dell’erede

> Decidi di lasciare all’erede una decisione reale. Non basta più parlare di futuro: deve scegliere sotto pressione.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥50 · erede SÌ |
| Peso pesca | base **7** · +6 se flag `heir_sheltered` · +4 se flag `heir_operational_training` |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **A** |
| Tag | heir, skills, governance, risk |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `let_heir_decide` — "Lasci decidere a lui"

| | |
|---|---|
| Effetti diretti | -1M · 1y |
| Flag accesi | `heir_tested` |
| Feedback educativo | *« Testare l’erede prima della successione rivela fragilità quando sono ancora correggibili. »* |

#### → Swipe destra (B) · `take_back_control` — "Riprendi il controllo"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +1R · 6m |
| Flag accesi | `heir_not_trusted`, `centralized_family_control` |
| Feedback educativo | *« Risolvere tutto personalmente può preservare il risultato, ma indebolisce la generazione successiva. »* |

### `family_heir_test_outcome_01` — L’esito del test

> La decisione dell’erede produce conseguenze. Non è solo un episodio: è un’anteprima della prossima generazione.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | almeno uno: `heir_tested` |
| Peso pesca | base **8** · +3 se flag `heir_sheltered` · +2 se flag `heir_prepared` |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | heir, skills, succession |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_mistake` — "Accetti l’errore e lo analizzi"

| | |
|---|---|
| Effetti diretti | +1M · -6P · 1y |
| Flag accesi | `heir_learned_from_error`, `heir_matures` |
| Feedback educativo | *« Gli errori controllati sono costosi, ma meno costosi degli errori dopo la successione. »* |

#### → Swipe destra (B) · `punish_mistake` — "Lo punisci pubblicamente"

| | |
|---|---|
| Effetti diretti | -2M · +2P · +1R · 6m |
| Flag accesi | `heir_resentment`, `family_conflict` |
| Feedback educativo | *« Punire protegge autorità immediata, ma può danneggiare fiducia e continuità. »* |

### `family_inheritance_conversation_01` — Conversazione sull’eredità

> Parlare di eredità sembra di cattivo gusto, finché non diventa necessario. L’erede conosce davvero il patrimonio che riceverà?

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired, manager |
| Requisiti | patr. ≥30 · erede SÌ |
| Peso pesca | base **7** · +4 se age >= 55 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | succession, education, financial_literacy |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `explain_wealth` — "Spieghi struttura, rischi e limiti"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 1y |
| Flag accesi | `heir_understands_wealth`, `financial_literacy_transfer` |
| Feedback educativo | *« Un’eredità spiegata è più gestibile di un’eredità semplicemente ricevuta. »* |

#### → Swipe destra (B) · `avoid_topic` — "Eviti l’argomento"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `heir_blind_inheritance` |
| Feedback educativo | *« Il silenzio protegge il comfort presente, ma aumenta rischio di gestione incompetente. »* |

### `family_dynastic_name_01` — Il cognome pesa

> Il tuo cognome inizia ad aprire alcune porte. La domanda è se usarlo come scorciatoia o proteggerlo come asset di lungo periodo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | patr. ≥40 · rep. ≥6 |
| Peso pesca | base **6** · +3 se flag `public_founder` · +4 se flag `dynasty_respected` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | reputation, legacy, family_name |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_name` — "Lo usi per accelerare"

| | |
|---|---|
| Effetti diretti | -1M · +6P · +1R · 6m |
| Flag accesi | `family_name_leveraged` |

#### → Swipe destra (B) · `protect_name` — "Lo proteggi con prudenza"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +2R · 1y |
| Flag accesi | `family_name_protected`, `dynasty_respected` |
| Feedback educativo | *« Un cognome rispettato può diventare capitale sociale trasferibile. »* |

### `family_secret_debt_01` — Debito nascosto in famiglia

> Una vecchia garanzia familiare riemerge. Non compare nelle foto di famiglia, ma compare nei documenti.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | almeno uno: `mortgage`, `family_guarantee`, `illiquid_inheritance`, `overleveraged` |
| Peso pesca | base **7** · +8 se flag `family_guarantee` · +5 se flag `succession_ignored` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | debt, family, succession, risk |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `settle_quietly` — "Chiudi la questione in silenzio"

| | |
|---|---|
| Effetti diretti | -1M · -10P · 1y |
| Flag accesi | `hidden_debt_settled` |
| Feedback educativo | *« Le passività nascoste riducono valore trasferibile più di quanto sembri. »* |

#### → Swipe destra (B) · `disclose_and_restructure` — "Rendi tutto trasparente"

| | |
|---|---|
| Effetti diretti | +1M · -6P · -1R · 2y |
| Flag accesi | `family_liabilities_disclosed`, `succession_cleaned` |
| Feedback educativo | *« La trasparenza può costare reputazione, ma riduce rischi successori futuri. »* |

### `family_legacy_project_01` — Progetto di legacy

> Puoi usare parte del patrimonio per lasciare un segno: fondazione, scuola, fondo, archivio, progetto pubblico. Non genera rendimento immediato.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥60 · patr. ≥60 |
| Peso pesca | base **6** · +3 se traj.ethical > 0 · +3 se flag `dynasty_respected` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | legacy, reputation, patrimony, meaning |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `fund_legacy` — "Finanzi il progetto"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +2R · 2y |
| Flag accesi | `legacy_project`, `dynasty_respected` |

#### → Swipe destra (B) · `preserve_capital` — "Conservi il capitale"

| | |
|---|---|
| Effetti diretti | +6P · -1R · 6m |
| Flag accesi | `capital_over_legacy` |
| Feedback educativo | *« Preservare capitale aumenta sicurezza, ma può ridurre significato e reputazione dinastica. »* |

### `family_succession_rehearsal_01` — Prova generale

> Per sei mesi l’erede gestirà una parte reale del patrimonio. Tu potrai intervenire, ma non subito.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥60 · erede SÌ · almeno uno: `family_governance`, `heir_prepared`, `succession_planned` |
| Peso pesca | base **8** · +6 se flag `succession_structured` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | succession, heir, governance |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `run_rehearsal` — "Fai la prova"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · 1y |
| Flag accesi | `succession_rehearsed`, `heir_tested` |
| Feedback educativo | *« Una prova generale riduce il rischio di scoprire i problemi solo dopo la successione. »* |

#### → Swipe destra (B) · `skip_rehearsal` — "Eviti instabilità"

| | |
|---|---|
| Effetti diretti | +1M · +3P · 6m |
| Flag accesi | `succession_not_rehearsed` |
| Feedback educativo | *« Evitare il test protegge il presente, ma lascia ignoto il comportamento dell’erede. »* |

### `family_chaotic_succession_warning_01` — Segnali di successione caotica

> Avvocati, eredi e collaboratori iniziano a muoversi come se il dopo fosse già iniziato. Nessuno lo dice apertamente, ma tutti fanno calcoli.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥65 · erede SÌ · almeno uno: `informal_succession`, `multiple_heirs`, `sibling_rivalry`, `succession_ignored` |
| Peso pesca | base **8** · +8 se flag `succession_ignored` · +5 se flag `multiple_heirs` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | succession, conflict, risk |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `call_family_meeting` — "Convoca tutti"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · 1y |
| Flag accesi | `family_meeting_called`, `succession_conflict_reduced` |
| Feedback educativo | *« Portare il conflitto alla luce può essere faticoso, ma riduce comportamenti opportunistici. »* |

#### → Swipe destra (B) · `pretend_control` — "Fingi controllo assoluto"

| | |
|---|---|
| Effetti diretti | -2M · +3P · 6m |
| Flag accesi | `succession_conflict_risk`, `centralized_family_control` |
| Feedback educativo | *« Negare tensioni successorie può farle esplodere quando il controllo scompare. »* |

### `family_premature_death_with_young_heir_01` — Erede troppo giovane

> Un evento improvviso rende chiaro che l’erede potrebbe non essere pronto. Se uscissi oggi dalla simulazione, chi proteggerebbe davvero la dinastia?

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | manager, founder, ceo, investor, retired |
| Requisiti | erede SÌ · almeno uno: `heir_born`, `late_heir` |
| Peso pesca | base **6** · +8 se flag `late_heir` · +5 se age >= 60 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, succession, risk, guardianship |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `appoint_guardian` — "Nomini un tutore patrimoniale"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 1y |
| Flag accesi | `guardian_appointed`, `young_heir_protected` |
| Feedback educativo | *« Un tutore o fiduciario riduce rischio quando l’erede non ha ancora età o competenza sufficienti. »* |

#### → Swipe destra (B) · `trust_family` — "Ti affidi alla famiglia allargata"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `young_heir_unprotected`, `succession_conflict_risk` |
| Feedback educativo | *« Affidarsi solo alla buona volontà può essere fragile quando il patrimonio è grande. »* |

### `family_heir_named_successor_01` — Nomina del successore

> Il mercato, la famiglia e il team vogliono sapere chi verrà dopo di te. Il silenzio protegge flessibilità, ma alimenta incertezza.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥60 · erede SÌ · almeno uno: `family_governance`, `heir_prepared`, `succession_planned` |
| Peso pesca | base **7** · +6 se flag `heir_prepared` · -4 se flag `heir_resentment` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | heir, succession, reputation, governance |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `name_successor` — "Nomini l’erede"

| | |
|---|---|
| Effetti diretti | +1M · +2R · 1y |
| Flag accesi | `successor_named`, `succession_public` |
| Feedback educativo | *« Una successione dichiarata riduce incertezza esterna e aumenta fiducia degli stakeholder. »* |

#### → Swipe destra (B) · `keep_unclear` — "Mantieni ambiguità"

| | |
|---|---|
| Effetti diretti | -1M · +3P · -1R · 6m |
| Flag accesi | `successor_unclear`, `succession_conflict_risk` |
| Feedback educativo | *« L’ambiguità può preservare potere personale, ma trasferisce rischio alla dinastia. »* |

### `family_transfer_while_alive_01` — Trasferire prima di morire

> Puoi trasferire una parte del patrimonio mentre sei ancora vivo. Riduce il controllo personale, ma rende il passaggio meno traumatico.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥60 · patr. ≥60 · erede SÌ |
| Peso pesca | base **6** · +4 se flag `family_governance` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | succession, tax, control, patrimony |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `early_transfer` — "Trasferisci gradualmente"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +1R · 2y |
| Flag accesi | `gradual_transfer`, `succession_cost_reduced` |
| Feedback educativo | *« Trasferire gradualmente può ridurre shock successori, ma richiede fiducia e perdita di controllo. »* |

#### → Swipe destra (B) · `hold_everything` — "Tieni tutto fino alla fine"

| | |
|---|---|
| Effetti diretti | -1M · +5P · 6m |
| Flag accesi | `control_until_death`, `succession_cost_risk` |
| Feedback educativo | *« Mantenere tutto massimizza controllo, ma può aumentare costi e conflitti alla successione. »* |

### `family_heir_spouse_01` — Il partner dell’erede

> L’erede porta nella famiglia una persona che potrebbe diventare parte della dinastia. Non stai scegliendo tu, ma il patrimonio sentirà comunque le conseguenze.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥45 · erede SÌ |
| Peso pesca | base **5** · +4 se flag `heir_resentment` · +3 se flag `family_governance` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | family, heir, marriage, succession |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `welcome_partner` — "Accogli e chiarisci regole"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 1y |
| Flag accesi | `heir_partner_integrated`, `family_rules_clear` |
| Feedback educativo | *« Regole chiare proteggono relazioni e patrimonio senza trasformare la famiglia in una guerra preventiva. »* |

#### → Swipe destra (B) · `control_partner` — "Provi a controllare la scelta"

| | |
|---|---|
| Effetti diretti | -2M · +2P · -1R · 1y |
| Flag accesi | `heir_partner_conflict`, `heir_resentment` |
| Feedback educativo | *« Controllare le relazioni dell’erede può preservare capitale, ma distrugge fiducia. »* |

### `family_dynasty_charter_01` — Carta della dinastia

> La famiglia può scrivere principi comuni: come investire, cosa non fare, come trattare eredi, partner e patrimonio. Sembra astratto, finché non arriva la crisi.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥70 · erede SÌ · almeno uno: `dynasty_respected`, `family_council`, `family_governance` |
| Peso pesca | base **6** · +6 se flag `family_governance` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | governance, values, succession, legacy |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_charter` — "Scrivi la carta"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +2R · 2y |
| Flag accesi | `dynasty_charter`, `succession_culture`, `dynasty_respected` |

#### → Swipe destra (B) · `avoid_formal_values` — "Eviti formalismi"

| | |
|---|---|
| Effetti diretti | +3P · 6m |
| Flag accesi | `values_unwritten` |
| Feedback educativo | *« Valori non scritti possono funzionare finché tutti li interpretano allo stesso modo. »* |

### `family_heir_takes_over_01` — L’erede prende il controllo

> Arriva il momento in cui l’erede può prendere il controllo operativo. Tu puoi restare come ombra o farti davvero da parte.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥65 · erede SÌ · almeno uno: `heir_prepared`, `succession_rehearsed`, `successor_named` |
| Peso pesca | base **8** · +5 se flag `heir_prepared` · +4 se flag `shadow_control` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, succession, transition |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `step_back` — "Ti fai da parte"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · 1y |
| Flag accesi | `heir_in_control`, `smooth_transition` |
| Feedback educativo | *« Una transizione reale richiede perdita di controllo, ma aumenta autonomia della generazione successiva. »* |

#### → Swipe destra (B) · `shadow_control` — "Resti nell’ombra"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 1y |
| Flag accesi | `shadow_control`, `heir_not_autonomous` |
| Feedback educativo | *« Il controllo informale mantiene efficienza, ma impedisce all’erede di diventare davvero responsabile. »* |

### `family_succession_ceremony_01` — Cerimonia di passaggio

> Puoi trasformare il passaggio in un evento pubblico. Non cambia i documenti, ma cambia il modo in cui il mondo percepisce la continuità.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | erede SÌ · almeno uno: `smooth_transition`, `succession_structured`, `successor_named` |
| Peso pesca | base **5** · +5 se reputation >= 7 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | succession, reputation, legacy |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `public_ceremony` — "Organizzi la cerimonia"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +2R · 1y |
| Flag accesi | `public_succession`, `dynasty_continuity_visible` |
| Feedback educativo | *« Il capitale reputazionale può stabilizzare una transizione se sostenuto da sostanza reale. »* |

#### → Swipe destra (B) · `private_transition` — "Transizione privata"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 6m |
| Flag accesi | `private_succession` |
| Feedback educativo | *« La discrezione riduce costi e esposizione, ma non costruisce reputazione pubblica. »* |

### `family_succession_aftermath_01` — Dopo il passaggio

> Dopo anni passati a costruire, osservi il sistema funzionare senza di te. È una vittoria strana: il segno che sei diventato sostituibile.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo |
| Requisiti | almeno uno: `heir_in_control`, `public_succession`, `smooth_transition` |
| Peso pesca | base **7** · +3 se flag `shadow_control` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | succession, legacy, outcome |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_legacy` — "Accetti di essere sostituibile"

| | |
|---|---|
| Effetti diretti | +2M · +2R · 1y |
| Flag accesi | `legacy_accepted`, `dynasty_respected` |
| Feedback educativo | *« Una dinastia funziona quando il sistema sopravvive al suo fondatore. »* |

#### → Swipe destra (B) · `return_control` — "Provi a rientrare"

| | |
|---|---|
| Effetti diretti | -2M · +4P · -1R · 1y |
| Flag accesi | `founder_returns`, `heir_confidence_damaged` |
| Feedback educativo | *« Riprendere controllo può salvare un risultato immediato, ma danneggia la legittimità dell’erede. »* |

### `family_gameover_warning_no_heir_01` — Nessuno dopo di te

> Per la prima volta il pensiero è netto: se uscissi dalla simulazione ora, il cognome finirebbe con te.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | età ≥45 · erede NO |
| Peso pesca | base **9** · +10 se age >= 65 |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **A** |
| Tag | heir, mortality, game_over_risk |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `search_heir_path` — "Adotti un successore e lo prepari"

| | |
|---|---|
| Effetti diretti | +2M · -8P · 3y |
| Flag accesi | `heir_search_active`, `adopted_successor` |
| Traiettorie | heir: +3 · ethical: +2 |
| Genera erede | **SÌ** |
| Feedback educativo | *« Quando manca un erede biologico, adottare un successore diventa l'unica via per evitare l'estinzione del cognome. »* |

#### → Swipe destra (B) · `accept_extinction_risk` — "Accetti il rischio"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 6m |
| Flag accesi | `extinction_risk_accepted` |
| Feedback educativo | *« Massimizzare la vita individuale può lasciare la dinastia senza continuità. »* |

### `family_adoption_successor_01` — Un successore non biologico

> Non ogni eredità passa per il sangue. Puoi scegliere una persona da preparare come successore, ma la società potrebbe non considerarla “vera dinastia”.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | età ≥45 · rep. ≥5 · erede NO |
| Peso pesca | base **6** · +8 se flag `heir_search_active` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, succession, legacy |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `adopt_successor` — "Lo prepari come erede"

| | |
|---|---|
| Effetti diretti | +1M · -8P · -1R · 3y |
| Flag accesi | `has_heir`, `chosen_successor`, `non_biological_heir` |
| Genera erede | **SÌ** |
| Feedback educativo | *« La continuità può essere costruita anche fuori dalla biologia, ma richiede legittimazione. »* |

#### → Swipe destra (B) · `keep_bloodline_only` — "Mantieni la linea biologica come vincolo"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +1R · 6m |
| Flag accesi | `bloodline_rigidity` |
| Feedback educativo | *« Vincoli identitari rigidi possono proteggere reputazione tradizionale, ma aumentano rischio di estinzione. »* |

### `family_orphaned_heir_support_01` — Erede senza guida

> Capisci che l’erede potrebbe ricevere molto quando tu non sarai più in grado di spiegare nulla. Serve una rete, non solo un testamento.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥60 · erede SÌ |
| Peso pesca | base **6** · +5 se flag `late_heir` · +4 se flag `heir_blind_inheritance` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | heir, succession, support |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_support_network` — "Costruisci una rete di supporto"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +1R · 2y |
| Flag accesi | `heir_support_network`, `guardian_appointed` |
| Feedback educativo | *« Una rete di supporto riduce il rischio che l’erede affronti patrimonio e potere da solo. »* |

#### → Swipe destra (B) · `leave_documents` — "Lasci solo documenti"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `paper_succession_only` |
| Feedback educativo | *« I documenti sono necessari, ma non sempre sufficienti a trasferire competenza. »* |

### `family_successor_confidence_01` — Fiducia del successore

> L’erede ha competenze, ma non fiducia. Crescere all’ombra di un cognome potente può rendere ogni decisione una prova pubblica.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired, manager |
| Requisiti | erede SÌ · almeno uno: `heir_operational_training`, `heir_prepared`, `heir_tested` |
| Peso pesca | base **6** · +2 se flag `family_pressure` |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **A** |
| Tag | heir, mental_health, succession |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `mentor_without_crushing` — "Lo affianchi senza schiacciarlo"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · 2y |
| Flag accesi | `heir_confidence_built`, `heir_prepared` |
| Feedback educativo | *« La fiducia decisionale è capitale umano: non si eredita, si costruisce. »* |

#### → Swipe destra (B) · `demand_results` — "Pretendi risultati subito"

| | |
|---|---|
| Effetti diretti | -2M · +4P · +1R · 1y |
| Flag accesi | `heir_pressure`, `heir_anxiety` |
| Feedback educativo | *« La pressione può accelerare performance apparente, ma riduce autonomia e resilienza. »* |

### `family_final_letters_01` — Lettere per dopo

> Puoi lasciare all’erede non solo istruzioni, ma anche ragioni: errori, paure, compromessi, cose che i numeri non raccontano.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | età ≥65 · erede SÌ |
| Peso pesca | base **5** · +6 se age >= 80 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | legacy, heir, mental_health |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_letters` — "Scrivi le lettere"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 1y |
| Flag accesi | `final_letters`, `emotional_succession` |
| Feedback educativo | *« Non tutto il patrimonio è finanziario: memoria e contesto riducono errori della generazione successiva. »* |

#### → Swipe destra (B) · `stay_practical` — "Lasci solo istruzioni operative"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag accesi | `operational_succession_only` |
| Feedback educativo | *« Le istruzioni operative aiutano, ma senza contesto possono essere interpretate male. »* |

### `family_dynasty_continuity_01` — Continuità dinastica

> Per la prima volta la famiglia sembra più forte della persona che la guida. Il patrimonio, il nome e l’erede iniziano a funzionare come un sistema.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥80 · rep. ≥7 · erede SÌ · almeno uno: `dynasty_respected`, `family_governance`, `heir_prepared`, `succession_structured` |
| Peso pesca | base **7** · +5 se flag `family_governance` · +5 se flag `heir_prepared` |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | succession, victory, legacy, dynasty |
| Storyline | `family_heir_succession` |

**Scelte:**

#### ← Swipe sinistra (A) · `institutionalize` — "Istituzionalizzi la dinastia"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +2R · 2y |
| Flag accesi | `dynasty_institutionalized`, `victory_path_ready` |
| Feedback educativo | *« Il massimo potere dinastico nasce quando capitale, reputazione e successione diventano sistemi, non decisioni individuali. »* |

#### → Swipe destra (B) · `keep_personal_empire` — "Resta il tuo impero personale"

| | |
|---|---|
| Effetti diretti | -1M · +6P · 1y |
| Flag accesi | `personal_empire`, `key_person_risk` |
| Feedback educativo | *« Un impero personale può essere enorme, ma resta fragile se dipende da una sola persona. »* |

### `wealth_family_office_01` — Il family office

> Il patrimonio è diventato troppo complesso per essere gestito a istinto. Una struttura dedicata potrebbe proteggere la dinastia, ma costerà molto.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥75 · skill ≥4 |
| Peso pesca | base **8** · +4 se flag `wealth_planning` · +3 se flag `succession_planned` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family_office, governance, wealth_management, delegation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_office` — "Crea un family office"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · +1S · 2y |
| Flag accesi | `family_office`, `professional_wealth_management` |
| Traiettorie | heir: +2 · ethical: +1 |
| Feedback educativo | *« Quando il patrimonio cresce, la gestione diventa un sistema: delega, controllo e governance riducono errori individuali. »* |

#### → Swipe destra (B) · `keep_personal_control` — "Gestisci tutto personalmente"

| | |
|---|---|
| Effetti diretti | -2M · +2P · +1S · 1y |
| Flag accesi | `personal_wealth_control` |
| Feedback educativo | *« Il controllo diretto sembra efficiente, ma aumenta il rischio di errori e sovraccarico quando il patrimonio diventa complesso. »* |

### `wealth_family_constitution_01` — La costituzione familiare

> La famiglia inizia a essere un’istituzione. Senza regole chiare, il prossimo conflitto potrebbe distruggere anni di accumulo.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥70 · erede SÌ · almeno uno: `family_office`, `personal_wealth_control`, `family_council`, `family_board` |
| Peso pesca | base **7** · +4 se flag `family_office` · +3 se flag `family_tension` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family_governance, succession, conflict |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_constitution` — "Scrivi regole dinastiche"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +2R · +1S · 2y |
| Flag accesi | `family_constitution`, `succession_culture` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« La governance familiare non aumenta subito il capitale, ma riduce conflitti e dispersione nel lungo periodo. »* |

#### → Swipe destra (B) · `leave_informal` — "Lascia tutto informale"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 1y |
| Flag accesi | `informal_dynasty` |
| Feedback educativo | *« L’informalità è economica nel presente, ma può diventare costosissima quando entrano eredi, asset e interessi divergenti. »* |

### `wealth_investment_committee_01` — Comitato investimenti

> Ogni grande investimento passa ancora da telefonate informali. Un comitato potrebbe rallentare tutto, ma impedire scommesse impulsive.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥75 · almeno uno: `family_office`, `professional_wealth_management`, `personal_wealth_control` |
| Peso pesca | base **6** · +5 se flag `family_office` · +2 se flag `personal_wealth_control` |
| Limiti | cooldown **—** · max occorrenze **2** · priorità **B** |
| Tag | portfolio, governance, capital_allocation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_committee` — "Crea un comitato"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · +1S · 1y |
| Flag accesi | `investment_committee`, `slower_but_safer_capital` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« Le procedure riducono velocità e spontaneità, ma aumentano disciplina e controllo del rischio. »* |

#### → Swipe destra (B) · `keep_fast_deals` — "Mantieni decisioni rapide"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · 1y |
| Flag accesi | `fast_capital_allocation` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« La velocità può generare rendimento, ma senza processo aumenta l’esposizione a errori costosi. »* |

### `wealth_concentration_alarm_01` — Troppo nello stesso asset

> La maggior parte del patrimonio dipende da un solo asset: l’azienda, un immobile o una partecipazione enorme. Sulla carta sei ricco, ma non sei protetto.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥70 · almeno uno: `concentrated_wealth`, `wealth_concentrated`, `exit_done`, `family_business_bet`, `fully_invested_dynasty` |
| Peso pesca | base **7** · +6 se flag `concentrated_wealth` · +4 se flag `exit_done` · -5 se flag `diversified` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | concentration_risk, portfolio, liquidity |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `diversify` — "Diversifica gradualmente"

| | |
|---|---|
| Effetti diretti | +2M · -4P · +1S · 2y |
| Flag accesi | `diversified`, `concentration_reduced` |
| Feedback educativo | *« La diversificazione spesso riduce il rendimento massimo, ma aumenta la sopravvivenza patrimoniale. »* |

#### → Swipe destra (B) · `stay_concentrated` — "Resta concentrato"

| | |
|---|---|
| Effetti diretti | -1M · +8P · +1R · 1y |
| Flag accesi | `concentrated_wealth` |
| Traiettorie | founder: +1 · leverage: +1 |
| Feedback educativo | *« Le grandi fortune spesso nascono concentrate; conservarle richiede capire quando ridurre il rischio. »* |

### `wealth_liquidity_ladder_01` — Scala di liquidità

> Il patrimonio è grande, ma non tutto è spendibile. Una crisi potrebbe costringerti a vendere nel momento peggiore.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥65 · almeno uno: `family_office`, `personal_wealth_control`, `illiquidity_risk`, `wealth_concentrated`, `forced_asset_sale` |
| Peso pesca | base **6** · +5 se flag `illiquidity_risk` · -4 se flag `dynastic_reserve` · +3 se flag `wealth_concentrated` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | liquidity, emergency_fund, wealth |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_liquidity` — "Costruisci una scala di liquidità"

| | |
|---|---|
| Effetti diretti | +2M · -5P · +1S · 1y |
| Flag accesi | `liquidity_ladder`, `dynastic_reserve` |
| Feedback educativo | *« La liquidità non serve solo a spendere: serve a non vendere asset buoni quando il mercato è contro di te. »* |

#### → Swipe destra (B) · `stay_fully_invested` — "Rimani completamente investito"

| | |
|---|---|
| Effetti diretti | -1M · +6P · +1R · 1y |
| Flag accesi | `fully_invested_dynasty` |
| Feedback educativo | *« Essere sempre investiti può aumentare rendimento atteso, ma riduce margine di manovra nelle crisi. »* |

### `wealth_private_bank_01` — La banca privata

> Una banca privata ti offre accesso a prodotti esclusivi, consulenti dedicati e commissioni difficili da leggere.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥60 · almeno uno: `family_office`, `personal_wealth_control`, `wealthy_heir_identity` |
| Peso pesca | base **5** · +4 se flag `wealthy_heir_identity` · +2 se flag `family_office` |
| Limiti | cooldown **—** · max occorrenze **2** · priorità **B** |
| Tag | private_bank, advisor_risk, fees |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_private_bank` — "Accetti il servizio"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +1R · 1y |
| Flag accesi | `private_bank_relationship` |
| Feedback educativo | *« I servizi premium possono semplificare la gestione, ma vanno valutati anche per costi, incentivi e conflitti di interesse. »* |

#### → Swipe destra (B) · `build_independent_review` — "Assumi revisione indipendente"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +2S · 1y |
| Flag accesi | `independent_advisor_review` |
| Feedback educativo | *« Un secondo parere indipendente riduce il rischio di comprare soluzioni più utili al venditore che alla famiglia. »* |

### `wealth_deal_club_01` — Il club delle operazioni private

> Un gruppo riservato ti invita in operazioni private non disponibili al pubblico. Accesso, status e rischio arrivano nello stesso pacchetto.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo |
| Requisiti | patr. ≥70 · rep. ≥6 · almeno uno: `private_bank_relationship`, `independent_advisor_review`, `social_capital`, `investment_committee` |
| Peso pesca | base **6** · +3 se flag `social_capital` · +2 se flag `public_founder` |
| Limiti | cooldown **—** · max occorrenze **2** · priorità **B** |
| Tag | private_deals, access, reputation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_club` — "Entri nel club"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +2R · +1S · 1y |
| Flag accesi | `private_deal_access` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« L’accesso esclusivo può creare opportunità, ma non sostituisce analisi, liquidità e controllo del rischio. »* |

#### → Swipe destra (B) · `decline_deals` — "Rimani selettivo"

| | |
|---|---|
| Effetti diretti | +1M · +1P · -1R · +1S · 1y |
| Flag accesi | `selective_capital` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Rinunciare a opportunità poco chiare è una forma di gestione del rischio, anche se può ridurre status sociale. »* |

### `wealth_systemic_crisis_buy_01` — Crisi sistemica

> I mercati crollano. Tutti parlano di fine ciclo, ma chi ha liquidità può comprare asset che ieri sembravano irraggiungibili.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥60 |
| Peso pesca | base **5** · +6 se flag `liquidity_ladder` · +4 se flag `fully_invested_dynasty` · +5 se flag `overleveraged` |
| Limiti | cooldown **10** · max occorrenze **2** · priorità **A** |
| Tag | market_crisis, liquidity, opportunity |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_distressed` — "Compra durante la crisi"

| | |
|---|---|
| Effetti diretti | -1M · +8P · +1R · +1S · 2y |
| Flag accesi | `distressed_buying` |
| Success check | base 24% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `liquidity_ladder`+15, `dynastic_reserve`+10, `overleveraged`-20 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m · flag: `crisis_alpha` |
| ↳ Se fallisce | -2M · -8P · 0m · flag: `mistimed_crisis_buy` |
| Feedback educativo | *« Le crisi premiano chi ha liquidità e disciplina, ma puniscono chi confonde prezzo basso con rischio basso. »* |

#### → Swipe destra (B) · `protect_capital` — "Proteggi il capitale"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1S · 1y |
| Flag accesi | `capital_preservation` |
| Feedback educativo | *« In certi momenti non perdere può valere quanto guadagnare. »* |

### `wealth_antitrust_inquiry_01` — Inchiesta antitrust

> La tua azienda o il tuo gruppo è diventato così grande da attirare l’attenzione dei regolatori. Il potere economico diventa un problema politico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor |
| Requisiti | patr. ≥85 · rep. ≥6 · almeno uno: `monopoly_position`, `regulatory_attention`, `aggressive_lobbying`, `too_big_to_fail_strategy` |
| Peso pesca | base **7** · +8 se flag `monopoly_position` · +4 se flag `public_backlash_privilege` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | antitrust, regulation, monopoly |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `cooperate` — "Collabori con i regolatori"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · +1S · 2y |
| Flag accesi | `regulatory_cooperation` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ridurre volontariamente alcuni vantaggi può proteggere la reputazione e la continuità di lungo periodo. »* |

#### → Swipe destra (B) · `fight_antitrust` — "Combatti frontalmente"

| | |
|---|---|
| Effetti diretti | -2M · +5P · -2R · 2y |
| Flag accesi | `antitrust_fight`, `political_risk_open` |
| Traiettorie | reputation: -1 |
| Success check | base 12% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `elite_legal_team`+10, `regulatory_cooperation`-5 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m · flag: `antitrust_survived` |
| ↳ Se fallisce | -15P · -3R · 0m · flag: `regulatory_defeat` |
| Feedback educativo | *« Quando il patrimonio diventa potere di mercato, il rischio non è più solo finanziario: diventa istituzionale. »* |

### `wealth_monopoly_acquisition_01` — L’ultimo concorrente

> Puoi acquisire l’ultimo grande concorrente. Sarebbe una vittoria industriale, ma il mercato inizierebbe a chiamarti monopolio.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | ceo, investor |
| Requisiti | patr. ≥85 · skill ≥5 |
| Peso pesca | base **6** · +4 se flag `antitrust_fight` · -2 se traj.ethical > 0 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | acquisition, monopoly, regulation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `acquire_competitor` — "Acquisisci"

| | |
|---|---|
| Effetti diretti | -1M · +12P · -2R · +1S · 2y |
| Flag accesi | `monopoly_position`, `regulatory_attention` |
| Traiettorie | founder: +1 · leverage: +1 |
| Feedback educativo | *« Aumentare potere di mercato può aumentare valore, ma anche esposizione regolatoria e reputazionale. »* |

#### → Swipe destra (B) · `walk_away` — "Rinunci al controllo totale"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +2R · 1y |
| Flag accesi | `voluntary_market_restraint` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Non tutte le crescite sono desiderabili: a volte rinunciare a potere protegge il sistema che ti permette di prosperare. »* |

### `wealth_political_invitation_01` — Invito al tavolo del potere

> Ministri, fondazioni e grandi imprenditori ti invitano a discutere il futuro economico del Paese. Il patrimonio diventa accesso politico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥80 · rep. ≥7 |
| Peso pesca | base **6** · +4 se flag `public_founder` · +3 se flag `dynasty_brand_protected` |
| Limiti | cooldown **—** · max occorrenze **2** · priorità **B** |
| Tag | politics, influence, reputation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_public_role` — "Accetti un ruolo pubblico"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +3R · +1S · 2y |
| Flag accesi | `public_power_role`, `political_visibility` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Il potere pubblico può amplificare la reputazione, ma aumenta scrutinio, responsabilità e rischio di conflitto d’interesse. »* |

#### → Swipe destra (B) · `stay_private` — "Rimani dietro le quinte"

| | |
|---|---|
| Effetti diretti | +1M · +4P · 1y |
| Flag accesi | `private_influence` |
| Feedback educativo | *« Restare privati riduce visibilità e prestigio, ma protegge dal rischio politico. »* |

### `wealth_lobbying_choice_01` — Lobbying o trasparenza

> Una nuova normativa potrebbe ridurre i margini del gruppo. I consulenti propongono una strategia di pressione silenziosa.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor |
| Requisiti | patr. ≥80 · almeno uno: `public_power_role`, `private_influence`, `political_visibility`, `regulatory_attention` |
| Peso pesca | base **5** · +4 se flag `political_visibility` · +4 se flag `antitrust_fight` |
| Limiti | cooldown **—** · max occorrenze **2** · priorità **B** |
| Tag | lobbying, transparency, regulation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `lobby_hard` — "Fai lobbying aggressivo"

| | |
|---|---|
| Effetti diretti | -1M · +6P · -2R · 1y |
| Flag accesi | `aggressive_lobbying`, `political_risk_open` |
| Traiettorie | reputation: -1 |
| Feedback educativo | *« Influenzare le regole può proteggere margini, ma se emerge può trasformare capitale economico in rischio reputazionale. »* |

#### → Swipe destra (B) · `transparent_policy` — "Sostieni regole trasparenti"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +2R · +1S · 1y |
| Flag accesi | `transparent_policy_stance` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« La trasparenza può costare denaro nel breve, ma riduce rischio politico e costruisce fiducia istituzionale. »* |

### `wealth_foundation_institutional_01` — La fondazione vera

> Una fondazione potrebbe trasformare parte del patrimonio in reputazione istituzionale. Può essere impatto reale o semplice monumento al cognome.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline, consolidation |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥75 · rep. ≥6 |
| Peso pesca | base **7** · +4 se traj.ethical > 0 · +3 se flag `public_scandal` · +3 se flag `legacy_project` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | foundation, philanthropy, reputation, legacy |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `real_foundation` — "Costruisci impatto reale"

| | |
|---|---|
| Effetti diretti | +2M · -10P · +3R · +1S · 3y |
| Flag accesi | `real_family_foundation`, `dynasty_respected` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« La filantropia credibile trasferisce reputazione e valori, ma richiede governance e capitale vero. »* |

#### → Swipe destra (B) · `vanity_foundation` — "Usala come vetrina"

| | |
|---|---|
| Effetti diretti | -4P · +1R · 1y |
| Flag accesi | `vanity_foundation` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« La reputazione comprata senza sostanza è fragile: funziona finché nessuno guarda troppo da vicino. »* |

### `wealth_university_chair_01` — Una cattedra col tuo nome

> Un’università propone di intitolare un centro di ricerca alla tua famiglia. Prestigio, influenza culturale e costi arrivano insieme.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥80 · rep. ≥6 |
| Peso pesca | base **4** · +3 se flag `real_family_foundation` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | education, philanthropy, reputation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `endow_chair` — "Finanzia il centro"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · +1S · 2y |
| Flag accesi | `education_legacy` |
| Feedback educativo | *« Investire in istituzioni culturali può trasformare ricchezza privata in capitale reputazionale di lungo periodo. »* |

#### → Swipe destra (B) · `decline_chair` — "Rifiuta il monumento"

| | |
|---|---|
| Effetti diretti | +1M · +3P · -1R · 1y |
| Flag accesi | `legacy_minimalism` |
| Feedback educativo | *« Non ogni iniziativa reputazionale merita capitale: anche dire no è allocazione del patrimonio. »* |

### `wealth_dynasty_brand_01` — Il cognome è un marchio

> Il cognome ormai apre porte prima ancora che qualcuno ascolti il progetto. Puoi proteggerlo come un asset o sfruttarlo finché rende.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥80 · rep. ≥7 · erede SÌ |
| Peso pesca | base **7** · +4 se flag `dynasty_respected` · +2 se flag `public_scandal` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | dynasty_brand, reputation, heirs |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `protect_brand` — "Proteggi il marchio familiare"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +3R · +1S · 2y |
| Flag accesi | `dynasty_brand_protected`, `brand_governance` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Un cognome potente è un asset reputazionale: va protetto con regole, coerenza e selezione delle opportunità. »* |

#### → Swipe destra (B) · `license_name` — "Monetizza il nome ovunque"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -1R · 1y |
| Flag accesi | `overused_family_name` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Monetizzare troppo un brand può generare reddito immediato, ma diluire fiducia e prestigio. »* |

### `wealth_security_privacy_01` — Il prezzo della visibilità

> La ricchezza ha reso la famiglia visibile. Indirizzi, abitudini e relazioni diventano informazioni preziose per altri.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥80 · almeno uno: `public_power_role`, `political_visibility`, `public_heir`, `dynasty_documentary` |
| Peso pesca | base **5** · +4 se flag `public_founder` · +3 se flag `political_visibility` |
| Limiti | cooldown **—** · max occorrenze **2** · priorità **B** |
| Tag | privacy, security, wealth_risk |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `increase_security` — "Aumenti sicurezza e privacy"

| | |
|---|---|
| Effetti diretti | +2M · -5P · 1y |
| Flag accesi | `security_protocols`, `privacy_protected` |
| Feedback educativo | *« Proteggere un grande patrimonio significa anche proteggere informazioni, routine e persone. »* |

#### → Swipe destra (B) · `stay_open` — "Rimani accessibile"

| | |
|---|---|
| Effetti diretti | -1M · +2P · +1R · 1y |
| Flag accesi | `wealth_visibility_risk` |
| Feedback educativo | *« La visibilità può aumentare reputazione, ma espone la famiglia a rischi non finanziari. »* |

### `wealth_investigative_journalist_01` — Il giornalista investigativo

> Un giornalista sta preparando un’inchiesta sulla crescita della famiglia. Alcune decisioni passate potrebbero tornare alla luce.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥75 · rep. ≥5 · almeno uno: `opaque_tax_structure`, `aggressive_lobbying`, `vanity_foundation`, `public_scandal`, `monopoly_position`, `denied_offshore_to_da` |
| Peso pesca | base **5** · +5 se flag `public_scandal` · +4 se flag `vanity_foundation` · +4 se flag `aggressive_lobbying` · +5 se flag `opaque_tax_structure` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | journalism, scandal, reputation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `cooperate_journalist` — "Collabori e apri gli archivi"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1R · +1S · 1y |
| Flag accesi | `transparent_archive` |
| Success check | base 35% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `public_scandal`-15, `ethical_builder`+10, `aggressive_lobbying`-10 · clamp 5-95% |
| ↳ Se riesce | +2R · 0m · flag: `journalistic_trust` |
| ↳ Se fallisce | -2M · -3R · 0m · flag: `investigation_damage` |
| Feedback educativo | *« La trasparenza funziona meglio quando le scelte passate sono difendibili. »* |

#### → Swipe destra (B) · `threaten_lawyers` — "Rispondi con gli avvocati"

| | |
|---|---|
| Effetti diretti | -1M · -6P · -1R · 1y |
| Flag accesi | `legal_intimidation_media` |
| Feedback educativo | *« Bloccare una storia può funzionare nel breve, ma spesso aumenta il rischio reputazionale se viene percepito come intimidazione. »* |

### `wealth_elite_legal_team_01` — Lo studio legale d’élite

> Le dimensioni del patrimonio rendono ogni errore legale più costoso. Uno studio d’élite può prevenire problemi, ma non è economico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥70 · almeno uno: `antitrust_fight`, `regulatory_attention`, `family_office`, `legal_intimidation_media` |
| Peso pesca | base **5** · +4 se flag `antitrust_fight` · +2 se flag `family_office` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | legal, risk, governance |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_elite_lawyers` — "Ingaggi lo studio migliore"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +1R · +1S · 1y |
| Flag accesi | `elite_legal_team` |
| Feedback educativo | *« La prevenzione legale è costosa, ma può valere molto meno del prezzo di una crisi non gestita. »* |

#### → Swipe destra (B) · `use_existing_lawyers` — "Rimani con consulenti ordinari"

| | |
|---|---|
| Effetti diretti | +2P · 1y |
| Flag accesi | `legal_underprepared` |
| Feedback educativo | *« Risparmiare sulla governance può sembrare efficiente finché la complessità non supera la struttura. »* |

### `wealth_heirs_want_liquidity_01` — Gli eredi vogliono liquidità

> Gli eredi non vogliono solo quote, immobili e governance. Vogliono liquidità, autonomia e una vita propria.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥75 · erede SÌ · almeno uno: `family_constitution`, `informal_dynasty`, `family_office`, `personal_wealth_control` |
| Peso pesca | base **7** · +3 se flag `family_constitution` · +5 se flag `family_tension` · +3 se flag `informal_dynasty` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | heirs, liquidity, conflict |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `create_liquidity_plan` — "Crei un piano di liquidità"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +1R · +1S · 2y |
| Flag accesi | `heir_liquidity_plan`, `succession_planned` |
| Traiettorie | heir: +2 |
| Feedback educativo | *« Una successione funziona meglio quando distingue tra controllo, reddito e liquidità per gli eredi. »* |

#### → Swipe destra (B) · `force_long_term_hold` — "Imponi vincoli lunghi"

| | |
|---|---|
| Effetti diretti | -2M · +3P · -1R · 1y |
| Flag accesi | `heir_liquidity_conflict` |
| Feedback educativo | *« Proteggere il patrimonio bloccandolo troppo può creare conflitti che riducono valore e continuità. »* |

### `wealth_next_gen_council_01` — Consiglio della nuova generazione

> Gli eredi iniziano a essere abbastanza adulti da capire il peso del patrimonio. Puoi coinvolgerli o tenerli lontani finché “saranno pronti”.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥70 · erede SÌ |
| Peso pesca | base **6** · +4 se flag `heir_prepared` · +4 se flag `spoiled_heir` · +3 se flag `family_office` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | heir_preparation, governance, education |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `involve_heirs` — "Li coinvolgi gradualmente"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · +1S · 2y |
| Flag accesi | `next_gen_council`, `heir_prepared` |
| Traiettorie | heir: +3 |
| Feedback educativo | *« Preparare gli eredi richiede tempo e pazienza, ma riduce il rischio che ricevano potere senza competenza. »* |

#### → Swipe destra (B) · `keep_away` — "Li tieni lontani"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 1y |
| Flag accesi | `heirs_kept_out` |
| Feedback educativo | *« Proteggere gli eredi dalla complessità può lasciarli impreparati quando la complessità diventa loro. »* |

### `wealth_offshore_temptation_01` — La scorciatoia opaca

> Un consulente propone una struttura internazionale molto efficiente e molto difficile da spiegare in pubblico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo |
| Requisiti | patr. ≥80 · almeno uno: `private_bank_relationship`, `family_office`, `private_deal_access` |
| Peso pesca | base **4** · +4 se flag `private_bank_relationship` · +5 se flag `political_visibility` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | tax, opacity, reputation, legal_risk |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_opaque_structure` — "Usa la struttura opaca"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -1R · 1y |
| Flag accesi | `opaque_tax_structure`, `reputation_risk_open` |
| Traiettorie | reputation: -1 |
| Feedback educativo | *« Ottimizzare fiscalmente può aumentare patrimonio, ma l’opacità trasforma un vantaggio economico in rischio reputazionale. »* |

#### → Swipe destra (B) · `choose_clear_structure` — "Scegli struttura difendibile"

| | |
|---|---|
| Effetti diretti | +1M · -4P · +2R · +1S · 1y |
| Flag accesi | `transparent_wealth_structure` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Una struttura meno aggressiva può costare, ma è più robusta quando arriva scrutinio pubblico o successorio. »* |

### `wealth_employee_profit_share_01` — Condividere il valore

> Il gruppo è cresciuto grazie a persone che non portano il tuo cognome. Puoi condividere parte del valore o mantenere pieno controllo.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | ceo, founder |
| Requisiti | patr. ≥70 · rep. ≥5 |
| Peso pesca | base **5** · +4 se traj.ethical > 0 · +3 se flag `team_burnout_risk` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | employee_ownership, reputation, culture |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `share_value` — "Crea piano di partecipazione"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +3R · +1S · 2y |
| Flag accesi | `employee_share_plan`, `culture_reinforced` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Condividere valore riduce patrimonio immediato, ma può aumentare fiducia, retention e reputazione. »* |

#### → Swipe destra (B) · `keep_value_family` — "Mantieni valore in famiglia"

| | |
|---|---|
| Effetti diretti | -1M · +6P · -1R · 1y |
| Flag accesi | `family_value_capture` |
| Feedback educativo | *« Concentrare valore protegge la dinastia, ma può indebolire cultura e legittimità pubblica. »* |

### `wealth_public_backlash_privilege_01` — Il pubblico non perdona più

> Un’ondata pubblica critica la tua famiglia: troppo ricca, troppo influente, troppo distante. Il patrimonio diventa bersaglio culturale.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥80 · almeno uno: `vanity_foundation`, `overused_family_name`, `opaque_tax_structure`, `aggressive_lobbying`, `monopoly_position`, `wealth_visibility_risk` |
| Peso pesca | base **5** · +5 se flag `vanity_foundation` · +4 se flag `overused_family_name` · -3 se flag `real_family_foundation` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | privilege, backlash, reputation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `acknowledge_privilege` — "Riconosci il privilegio"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +2R · +1S · 1y |
| Flag accesi | `privilege_acknowledged` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Riconoscere il privilegio non elimina le critiche, ma può ridurre distanza e costruire credibilità. »* |

#### → Swipe destra (B) · `dismiss_backlash` — "Liquidala come invidia"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -3R · 1y |
| Flag accesi | `public_backlash_privilege` |
| Traiettorie | reputation: -2 |
| Feedback educativo | *« La reputazione delle élite è fragile quando appare incapace di leggere il contesto sociale. »* |

### `wealth_family_documentary_01` — Il documentario sulla famiglia

> Una piattaforma vuole raccontare la storia della dinastia. Può diventare mito fondativo o autopsia pubblica.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥75 · rep. ≥5 · almeno uno: `public_power_role`, `dynasty_brand_protected`, `public_founder`, `dynastic_brand_visible` |
| Peso pesca | base **4** · +4 se flag `public_founder` · +3 se flag `dynasty_brand_protected` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | media, narrative, legacy |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `approve_documentary` — "Approvi il documentario"

| | |
|---|---|
| Effetti diretti | -1M · +1P · +2R · 1y |
| Flag accesi | `dynasty_documentary` |
| Success check | base 28% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `public_scandal`-20, `dynasty_respected`+15, `transparent_archive`+10 · clamp 5-95% |
| ↳ Se riesce | +2R · 0m · flag: `family_myth_strengthened` |
| ↳ Se fallisce | -1M · -3R · 0m · flag: `family_myth_damaged` |
| Feedback educativo | *« Controllare la narrativa è difficile: più una storia è pubblica, meno appartiene solo alla famiglia. »* |

#### → Swipe destra (B) · `refuse_documentary` — "Rifiuti esposizione"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 1y |
| Flag accesi | `media_silence` |
| Feedback educativo | *« La privacy protegge, ma può lasciare che altri raccontino la tua storia al posto tuo. »* |

### `wealth_dynastic_myth_01` — Il mito fondativo

> La famiglia ha bisogno di una storia condivisa. Non basta essere ricchi: serve spiegare perché la dinastia merita di continuare.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo |
| Requisiti | patr. ≥80 · rep. ≥7 · almeno uno: `dynasty_documentary`, `media_silence`, `family_myth_strengthened`, `family_myth_damaged`, `succession_culture` |
| Peso pesca | base **5** · +3 se flag `dynasty_documentary` · +3 se flag `succession_culture` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | myth, identity, dynasty |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_honest_myth` — "Costruisci una narrazione onesta"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +2R · +1S · 2y |
| Flag accesi | `family_myth_honest`, `dynasty_identity` |
| Feedback educativo | *« Una narrativa familiare credibile trasmette valori, non solo orgoglio. »* |

#### → Swipe destra (B) · `invent_glorious_myth` — "Costruisci propaganda familiare"

| | |
|---|---|
| Effetti diretti | -1M · +2R · 1y |
| Flag accesi | `family_propaganda` |
| Feedback educativo | *« Una mitologia esagerata può unire nel breve, ma diventa vulnerabile quando i fatti non la sostengono. »* |

### `wealth_breakup_order_01` — Ordine di separazione

> I regolatori valutano di spezzare il gruppo. La dinastia è diventata troppo grande per essere ignorata.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, consolidation |
| Status richiesto | ceo, investor |
| Requisiti | patr. ≥90 · almeno uno: `monopoly_position`, `antitrust_fight`, `regulatory_attention` |
| Peso pesca | base **4** · +8 se flag `monopoly_position` · +6 se flag `antitrust_fight` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | regulation, breakup, antitrust |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `negotiate_breakup` — "Negozia una separazione ordinata"

| | |
|---|---|
| Effetti diretti | +1M · -12P · +2R · +1S · 3y |
| Flag accesi | `orderly_breakup`, `regulatory_cooperation` |
| Feedback educativo | *« Perdere controllo in modo ordinato può preservare più valore rispetto a una battaglia totale. »* |

#### → Swipe destra (B) · `fight_breakup` — "Combatti fino in fondo"

| | |
|---|---|
| Effetti diretti | -2M · +4P · -2R · 2y |
| Flag accesi | `breakup_fight` |
| Success check | base 5% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `elite_legal_team`+12, `political_visibility`+8, `public_backlash_privilege`-10 · clamp 5-95% |
| ↳ Se riesce | +12P · +1R · 0m · flag: `breakup_avoided` |
| ↳ Se fallisce | -20P · -3R · 0m · flag: `forced_breakup` |
| Feedback educativo | *« Quando un gruppo diventa infrastruttura sociale, la proprietà privata incontra limiti politici. »* |

### `wealth_systemic_importance_01` — Troppo grande per cadere

> Il tuo gruppo è intrecciato con banche, lavoratori, fornitori e politica. Un tuo errore non sarebbe più solo tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, consolidation |
| Status richiesto | ceo, investor |
| Requisiti | patr. ≥90 · rep. ≥6 · almeno uno: `monopoly_position`, `cross_border_assets`, `too_big_to_fail_strategy`, `overleveraged` |
| Peso pesca | base **4** · +5 se flag `overleveraged` · +5 se flag `monopoly_position` · +2 se flag `family_office` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | systemic_risk, state, market |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `reduce_systemic_risk` — "Riduci esposizione sistemica"

| | |
|---|---|
| Effetti diretti | +2M · -10P · +3R · +1S · 3y |
| Flag accesi | `systemic_risk_reduced` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Ridurre leva e interconnessioni può sembrare meno efficiente, ma rende la dinastia meno pericolosa per sé e per gli altri. »* |

#### → Swipe destra (B) · `use_systemic_power` — "Usa il peso per ottenere protezione"

| | |
|---|---|
| Effetti diretti | -1M · +8P · -2R · 1y |
| Flag accesi | `too_big_to_fail_strategy`, `political_risk_open` |
| Traiettorie | reputation: -2 |
| Feedback educativo | *« Essere indispensabili dà potere, ma può distruggere legittimità pubblica. »* |

### `wealth_capital_preservation_vs_moonshot_01` — L’ultima grande scommessa

> Hai capitale sufficiente per consolidare la dinastia. Ma un’ultima scommessa potrebbe trasformarti in leggenda.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥85 |
| Peso pesca | base **5** · +4 se flag `fast_capital_allocation` · +3 se flag `capital_preservation` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | moonshot, preservation, risk |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `preserve_dynasty` — "Preserva la dinastia"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · +1S · 2y |
| Flag accesi | `capital_preservation_mandate` |
| Traiettorie | heir: +1 · ethical: +1 |
| Feedback educativo | *« Quando hai già abbastanza, la domanda cambia: non quanto puoi guadagnare, ma cosa puoi permetterti di perdere. »* |

#### → Swipe destra (B) · `take_final_bet` — "Fai l’ultima scommessa"

| | |
|---|---|
| Effetti diretti | -2M · +10P · +2R · 2y |
| Flag accesi | `final_moonshot` |
| Success check | base 7% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `investment_committee`+8, `concentrated_wealth`-8, `capital_preservation_mandate`-5 · clamp 5-95% |
| ↳ Se riesce | +15P · +2R · 0m · flag: `legendary_capital_bet` |
| ↳ Se fallisce | -2M · -25P · -2R · 0m · flag: `late_stage_capital_loss` |
| Feedback educativo | *« Una grande fortuna può essere distrutta più rapidamente quando l’ambizione non cambia scala. »* |

### `wealth_dynasty_scorecard_01` — Il cruscotto dinastico

> Il family office propone un cruscotto che non misura solo rendimento: reputazione, liquidità, salute degli eredi, rischio legale e concentrazione.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, consolidation |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥75 · tutti: `family_office` |
| Peso pesca | base **5** · +5 se flag `family_office` · +3 se flag `next_gen_council` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | metrics, family_office, stewardship |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `adopt_scorecard` — "Adotti il cruscotto"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · +2S · 1y |
| Flag accesi | `dynasty_scorecard`, `risk_dashboard` |
| Feedback educativo | *« Ciò che misuri orienta le decisioni. Un buon cruscotto impedisce di confondere patrimonio con salute dinastica. »* |

#### → Swipe destra (B) · `focus_net_worth` — "Guardi solo il patrimonio netto"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 1y |
| Flag accesi | `net_worth_tunnel_vision` |
| Feedback educativo | *« Il patrimonio netto è importante, ma non racconta liquidità, rischio, reputazione o capacità degli eredi. »* |

### `wealth_dynastic_audit_01` — Audit della dinastia

> Un audit indipendente potrebbe mostrare alla famiglia rischi nascosti: debiti, conflitti, asset illiquidi, promesse non mantenute.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, retired, ceo |
| Requisiti | patr. ≥80 · almeno uno: `family_office`, `informal_dynasty`, `personal_wealth_control` |
| Peso pesca | base **4** · +4 se flag `family_office` · +4 se flag `informal_dynasty` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | audit, transparency, risk |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `commission_audit` — "Commissioni l’audit"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · +2S · 1y |
| Flag accesi | `dynasty_audit` |
| Success check | base 35% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `family_constitution`+8, `opaque_tax_structure`-12, `overleveraged`-10 · clamp 5-95% |
| ↳ Se riesce | +1S · 0m · flag: `hidden_risks_mapped` |
| ↳ Se fallisce | -2M · -2R · 0m · flag: `audit_reveals_damage` |
| Feedback educativo | *« Misurare i rischi non li elimina, ma rende possibile gestirli prima che diventino crisi. »* |

#### → Swipe destra (B) · `avoid_audit` — "Eviti di aprire i cassetti"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 1y |
| Flag accesi | `audit_avoided` |
| Feedback educativo | *« Non vedere un rischio può ridurre ansia nel presente, ma non riduce il rischio reale. »* |

### `wealth_final_victory_gate_01` — Dinastia dominante

> La famiglia ha raggiunto il massimo potere economico e reputazionale. Resta una scelta: diventare istituzione o continuare a espandersi senza limite.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥100 · rep. ≥8 · erede SÌ |
| Peso pesca | base **10** · +5 se flag `has_heir` · +4 se flag `dynasty_respected` · +3 se flag `family_constitution` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | victory, dynasty_dominance, legacy |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `institutionalize_power` — "Istituzionalizza il potere"

| | |
|---|---|
| Effetti diretti | +2M · +2R · +1S · 2y |
| Flag accesi | `victory_dynasty_dominant`, `institutionalized_power` |
| Feedback educativo | *« La vittoria dinastica non è solo accumulare: è rendere il patrimonio trasferibile, governabile e legittimo. »* |

#### → Swipe destra (B) · `push_beyond` — "Spingi oltre il limite"

| | |
|---|---|
| Effetti diretti | -2M · +5P · -2R · 1y |
| Flag accesi | `post_victory_overreach` |
| Success check | base -2% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `systemic_risk_reduced`+10, `too_big_to_fail_strategy`-10 · clamp 5-95% |
| ↳ Se riesce | +10P · +1R · 0m · flag: `empire_beyond_dynasty` |
| ↳ Se fallisce | -2M · -20P · -4R · 0m · flag: `dynasty_overreach_crisis` |
| Feedback educativo | *« Oltre una certa soglia, l’ambizione non crea solo rendimento: crea instabilità sistemica. »* |

### `wealth_oligarch_label_01` — La parola “oligarchia”

> Un editoriale definisce la tua famiglia “un’oligarchia privata”. La parola entra nel dibattito pubblico e non puoi ignorarla.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, consolidation |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥90 · rep. ≥5 · almeno uno: `public_backlash_privilege`, `monopoly_position`, `aggressive_lobbying`, `too_big_to_fail_strategy` |
| Peso pesca | base **5** · +6 se flag `public_backlash_privilege` · +3 se flag `political_visibility` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | oligarchy, reputation, politics |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `open_governance` — "Apri parte della governance"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +2R · +1S · 2y |
| Flag accesi | `public_governance_reform` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Quando il potere privato diventa visibile, la legittimità può richiedere apertura, non solo efficienza. »* |

#### → Swipe destra (B) · `reject_label` — "Rifiuti l’etichetta"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -2R · 1y |
| Flag accesi | `oligarch_label_rejected` |
| Feedback educativo | *« Ignorare una percezione pubblica non la elimina: spesso la rafforza. »* |

### `wealth_cross_border_expansion_01` — Espansione internazionale

> La famiglia può espandere asset e società all’estero. Diversificazione geopolitica o complessità ingestibile?

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | ceo, investor |
| Requisiti | patr. ≥80 · skill ≥6 · almeno uno: `family_office`, `investment_committee`, `private_deal_access` |
| Peso pesca | base **5** · +4 se flag `family_office` · +3 se flag `investment_committee` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | international, tax, regulation |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `expand_abroad` — "Espandi all’estero"

| | |
|---|---|
| Effetti diretti | -1M · +8P · +1R · +1S · 2y |
| Flag accesi | `cross_border_assets` |
| Success check | base 24% · mod stat: skills×5, reputation×2, socialClass×2 · mod flag: `family_office`+10, `elite_legal_team`+8, `legal_underprepared`-12 · clamp 5-95% |
| ↳ Se riesce | +8P · +1R · 0m · flag: `global_dynasty` |
| ↳ Se fallisce | -10P · -1R · 0m · flag: `cross_border_complexity` |
| Feedback educativo | *« La diversificazione geografica riduce alcuni rischi, ma ne introduce altri: norme, tasse, governance e controllo. »* |

#### → Swipe destra (B) · `stay_domestic` — "Resta concentrato nel Paese"

| | |
|---|---|
| Effetti diretti | +1M · +2P · 1y |
| Flag accesi | `domestic_focus` |
| Feedback educativo | *« La semplicità è spesso sottovalutata: riduce rendimento potenziale, ma aumenta controllo. »* |

### `wealth_cultural_influence_01` — Possedere la cultura

> Puoi comprare media, eventi culturali o piattaforme educative. Non sarebbe solo investimento: sarebbe influenza sul racconto pubblico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo |
| Requisiti | patr. ≥85 · rep. ≥6 · almeno uno: `public_power_role`, `private_influence`, `dynasty_brand_protected` |
| Peso pesca | base **4** · +3 se flag `public_power_role` · +3 se flag `dynasty_brand_protected` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | media, culture, influence |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_cultural_assets` — "Compra asset culturali"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +1R · +1S · 2y |
| Flag accesi | `cultural_influence_assets` |
| Traiettorie | reputation: +2 |
| Feedback educativo | *« Gli asset culturali possono produrre ritorni economici e influenza, ma espongono a critiche sulla concentrazione del discorso pubblico. »* |

#### → Swipe destra (B) · `fund_independent_culture` — "Finanzia cultura indipendente"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +3R · 2y |
| Flag accesi | `independent_culture_funded` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Finanziare senza controllare può costruire legittimità più forte del possesso diretto. »* |

### `wealth_next_generation_revolt_01` — La nuova generazione si ribella

> Gli eredi non contestano il patrimonio, ma il modo in cui è stato costruito. Vogliono cambiare rotta.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo |
| Requisiti | patr. ≥80 · erede SÌ |
| Peso pesca | base **5** · +3 se flag `heir_prepared` · +3 se traj.ethical > 0 · +2 se flag `public_backlash_privilege` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | heirs, revolt, values |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `allow_reform` — "Permetti la riforma"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · +1S · 2y |
| Flag accesi | `next_gen_reform`, `values_transferred` |
| Traiettorie | ethical: +2 · heir: +2 |
| Feedback educativo | *« Lasciare spazio alla nuova generazione può ridurre controllo, ma aumentare continuità culturale. »* |

#### → Swipe destra (B) · `enforce_old_way` — "Imponi la vecchia linea"

| | |
|---|---|
| Effetti diretti | -2M · +4P · -1R · 1y |
| Flag accesi | `next_gen_revolt_suppressed`, `family_tension` |
| Feedback educativo | *« Preservare il modello passato può proteggere capitale nel breve, ma danneggiare motivazione e legittimità degli eredi. »* |

### `wealth_orderly_legacy_exit_01` — Uscire dal controllo

> Hai passato la vita a costruire. Ora il problema è smettere di controllare senza distruggere ciò che hai creato.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥75 · erede SÌ |
| Peso pesca | base **6** · +4 se flag `succession_planned` · +4 se flag `key_person_risk` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | retirement, transition, governance |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `step_back` — "Lasci il controllo operativo"

| | |
|---|---|
| Effetti diretti | +3M · -2P · +2R · 2y |
| Flag accesi | `founder_stepped_back`, `orderly_transition` |
| Traiettorie | heir: +2 |
| Nuovo status | `retired` |
| Feedback educativo | *« Una successione riuscita richiede anche la capacità del fondatore di diventare non indispensabile. »* |

#### → Swipe destra (B) · `stay_until_end` — "Resti al comando"

| | |
|---|---|
| Effetti diretti | -2M · +4P · 1y |
| Flag accesi | `control_until_end`, `key_person_risk` |
| Feedback educativo | *« Restare indispensabili può sembrare forza, ma crea rischio chiave per tutta la dinastia. »* |

### `wealth_dynasty_external_ceo_01` — CEO esterno alla famiglia

> Il miglior candidato per guidare il gruppo non porta il vostro cognome. Alcuni familiari lo vivono come un tradimento.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | investor, ceo, retired |
| Requisiti | patr. ≥75 · erede SÌ |
| Peso pesca | base **5** · +5 se flag `unprepared_successor` · +3 se flag `family_office` · +3 se flag `professional_wealth_management` · +4 se flag `heir_sheltered` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | professional_management, succession |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_external_ceo` — "Nomina il CEO esterno"

| | |
|---|---|
| Effetti diretti | +1M · +3P · +2R · +1S · 1y |
| Flag accesi | `external_ceo`, `professional_management` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Separare proprietà e gestione può proteggere il patrimonio quando gli eredi non sono i più competenti. »* |

#### → Swipe destra (B) · `keep_family_ceo` — "Mantieni guida familiare"

| | |
|---|---|
| Effetti diretti | -1M · +1P · -1R · 1y |
| Flag accesi | `family_ceo_over_merit` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« La continuità del cognome può essere simbolicamente potente, ma non sempre coincide con la migliore gestione. »* |

### `wealth_final_audit_of_life_01` — Il giudizio della dinastia

> Alla fine, il patrimonio è solo una parte della storia. Restano persone, istituzioni, conflitti, fiducia e il modo in cui gli eredi parleranno di te.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor, ceo |
| Requisiti | patr. ≥70 |
| Peso pesca | base **4** · +4 se flag `family_myth_honest` · +4 se flag `family_propaganda` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | ending, reflection, dynasty |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_complex_legacy` — "Accetti un’eredità complessa"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 1y |
| Flag accesi | `complex_legacy_accepted` |
| Feedback educativo | *« Una dinastia solida non è perfetta: conosce i propri errori e costruisce sistemi per non ripeterli. »* |

#### → Swipe destra (B) · `polish_legacy` — "Ripulisci solo l’immagine"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +2R · 1y |
| Flag accesi | `polished_legacy` |
| Feedback educativo | *« Una legacy curata senza verità può migliorare la superficie, ma non correggere i rischi che restano agli eredi. »* |

### `wealth_rebuild_after_breakup_01` — Ricostruire dopo lo smembramento

> Il gruppo non è più intero. Ma il capitale, le persone e il cognome esistono ancora. Puoi trasformare una perdita di controllo in una nuova architettura.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, consolidation |
| Status richiesto | investor, ceo |
| Requisiti | almeno uno: `forced_breakup`, `orderly_breakup` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | breakup, recovery, resilience |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `rebuild_portfolio` — "Ricostruisci come portafoglio"

| | |
|---|---|
| Effetti diretti | +1M · +4P · +1R · +2S · 3y |
| Flag accesi | `post_breakup_portfolio` |
| Feedback educativo | *« Perdere un conglomerato può diventare occasione per creare un portafoglio più diversificato e meno fragile. »* |

#### → Swipe destra (B) · `try_restore_empire` — "Provi a ricomporre l’impero"

| | |
|---|---|
| Effetti diretti | -2M · +6P · -2R · 2y |
| Flag accesi | `empire_restoration_attempt` |
| Feedback educativo | *« Cercare di tornare esattamente al modello precedente può riprodurre gli stessi rischi che hanno causato la rottura. »* |

### `wealth_dominance_without_heir_01` — Potere senza continuità

> La famiglia è vicina al massimo potere, ma non esiste un erede. Tutto ciò che hai costruito potrebbe finire con te.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, retired |
| Requisiti | patr. ≥95 · erede NO |
| Peso pesca | base **7** · -10 se flag `has_heir` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | heir, victory_risk, legacy |
| Storyline | `dynasty_dominance_family_office` |

**Scelte:**

#### ← Swipe sinistra (A) · `seek_successor` — "Cerchi un successore"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · 2y |
| Flag accesi | `successor_search`, `external_successor_possible` |
| Feedback educativo | *« La continuità non è solo biologica: può essere istituzionale, ma va costruita prima dell’ultimo momento. »* |

#### → Swipe destra (B) · `ignore_continuity` — "Ignori il problema"

| | |
|---|---|
| Effetti diretti | -2M · +4P · 1y |
| Flag accesi | `no_continuity_plan` |
| Feedback educativo | *« Una grande ricchezza senza continuità è più simile a un monumento che a una dinastia. »* |


---

## Pack 11 — Estensioni (debito + callback)

> Carte di sistema: estinzione debito + callback narrativi che chiudono cerchi piantati dieci o vent'anni prima.

**File:** `src/content/dynasty_ceo_block_11_extensions.json` · **3 carte**

### `ext_debt_repay_window_01` — La finestra per estinguere

> La banca ti chiama. C'è una finestra per chiudere parte del debito senza penali. Va valutato bene quanto liquidare.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, unemployed, retired |
| Requisiti | patr. ≥8 · almeno uno: `emblem_indebted` |
| Peso pesca | base **12** · +4 se patrimony >= 30 · +6 se patrimony >= 60 |
| Limiti | cooldown **5** · max occorrenze **∞** · priorità **A** |
| Tag | debt, liquidity, finance |
| Storyline | `debt` |

**Scelte:**

#### ← Swipe sinistra (A) · `repay_full` — "Estingui completamente"

| | |
|---|---|
| Effetti diretti | +3M · -20P · +1R · 1y |
| Flag accesi | `debt_repay_full` |
| Feedback educativo | *« Estinguere il debito libera flusso di cassa futuro: meno rendimento, più resilienza. »* |

#### → Swipe destra (B) · `repay_partial` — "Solo una parte"

| | |
|---|---|
| Effetti diretti | +1M · -10P · 1y |
| Flag accesi | `debt_repay_partial` |
| Feedback educativo | *« Ridurre il debito sopra le minime preserva ottica strategica e tempo. »* |

### `ext_seq_seed_help_kid_01` — Il ragazzo nel vicolo

> Un ragazzo viene umiliato sotto il tuo portone. Non lo conosci, non saprai mai se ne è valsa la pena.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, manager, founder, ceo, executive |
| Requisiti | — |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, ethical |
| Storyline | `callbacks` |

**Scelte:**

#### ← Swipe sinistra (A) · `help_kid` — "Lo aiuti senza chiedere niente"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · 1y |
| Flag accesi | `helped_unlucky_kid` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Alcuni capitali sociali maturano vent'anni dopo, senza preavviso. »* |

#### → Swipe destra (B) · `ignore_kid` — "Tiri dritto"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `ignored_unlucky_kid` |

### `ext_seq_callback_kid_returns_01` — Un volto familiare

> Un uomo elegante ti riconosce in aeroporto. « Lei non si ricorda di me. Io di lei sì. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired, unemployed |
| Requisiti | tutti: `helped_unlucky_kid` |
| Peso pesca | base **25** · +2 se patrimony >= 30 |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, ethical, reward |
| Storyline | `callbacks` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_gratitude` — "Accetti la sua gratitudine"

| | |
|---|---|
| Effetti diretti | +2M · +15P · +2R · 6m |
| Flag accesi | `kid_returned_reward` |
| Traiettorie | reputation: +1 · ethical: +1 |
| Feedback educativo | *« Le scelte etiche maturano interesse composto: a volte arriva tutto in un colpo solo. »* |

#### → Swipe destra (B) · `decline_gratitude` — "Declini con grazia"

| | |
|---|---|
| Effetti diretti | +2M · +2R · 6m |
| Flag accesi | `kid_returned_declined` |
| Traiettorie | ethical: +2 |


---

## Pack 12 — Incontri NPC

> Personaggi ricorrenti: ogni incontro è una mini-storyline di 2-3 carte legate da flag. Servono anche a generare eredi.

**File:** `src/content/dynasty_ceo_block_12_encounters.json` · **14 carte**

### `npc_duchess_meet_01` — L'invito della duchessa

**Eleonora di Castelbarco — duchessa** *(Aristocrazia)*

> Una busta crema, sigillata. Una cena privata a Villa Castelbarco. La duchessa, dicono, sceglie i suoi ospiti con maniacale precisione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età 26-45 · patr. ≥35 · rep. ≥4 · nessuno: `met_duchess`, `duchess_rejected`, `married`, `married_duchess` |
| Peso pesca | base **3** · +3 se patrimony >= 50 · +2 se reputation >= 6 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, romance, social |
| Storyline | `duchess` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_invitation` — "Accetti l'invito"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +2R · 6m |
| Flag accesi | `met_duchess` |
| Feedback educativo | *« Il capitale sociale spesso si gioca a tavola, non in ufficio. »* |

#### → Swipe destra (B) · `decline_invitation` — "Mandi le scuse"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `duchess_rejected` |

### `npc_duchess_chat_01` — La conversazione

**Eleonora** *(Aristocrazia)*

> « Lei mi divertiva di più quando era nervoso. » Sorride sopra il bicchiere. Sta decidendo qualcosa, e tu non sai cosa.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | tutti: `met_duchess` · nessuno: `duchess_interest`, `duchess_no_interest`, `married`, `married_duchess` |
| Peso pesca | base **6** |
| Limiti | cooldown **2** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, romance, social |
| Storyline | `duchess` |

**Scelte:**

#### ← Swipe sinistra (A) · `show_interest` — "Le mostri interesse"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 1y |
| Flag accesi | `duchess_interest` |
| Feedback educativo | *« Alcuni capitali familiari si fondono come holding: due dinastie, una governance. »* |

#### → Swipe destra (B) · `stay_neutral` — "Resti professionale"

| | |
|---|---|
| Effetti diretti | +1R · +1S · 1y |
| Flag accesi | `duchess_no_interest` |

### `npc_duchess_proposal_01` — La proposta

**Eleonora** *(Aristocrazia)*

> « Mio padre vorrebbe parlarle. Non per affari. » Una pausa lunghissima. « Per famiglia. »

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | tutti: `duchess_interest` · nessuno: `married`, `married_duchess` |
| Peso pesca | base **8** |
| Limiti | cooldown **3** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, romance, marriage, heir |
| Storyline | `duchess` |

**Scelte:**

#### ← Swipe sinistra (A) · `marry_her` — "Sposi la duchessa e fai un erede"

| | |
|---|---|
| Effetti diretti | +2M · +10P · +3R · 2y |
| Flag accesi | `married`, `married_duchess` |
| Traiettorie | reputation: +2 · heir: +3 |
| Genera erede | **SÌ** |
| Feedback educativo | *« Un matrimonio dinastico è un'operazione di M&A: si fondono nomi, patrimoni e legittimità. »* |

#### → Swipe destra (B) · `refuse_her` — "Rifiuti con tatto"

| | |
|---|---|
| Effetti diretti | -1M · -2R · 1y |
| Flag accesi | `duchess_refused_proposal` |

### `npc_uni_friend_meet_01` — Il compagno brillante

**Lorenzo Mariani** *(Compagno di università)*

> Siede sempre in prima fila, prende appunti meglio del docente. Ti propone di studiare insieme. Sembra una buona idea.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student |
| Requisiti | skill ≥1 · nessuno: `met_uni_friend` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, friendship, education |
| Storyline | `uni_friend` |

**Scelte:**

#### ← Swipe sinistra (A) · `befriend` — "Diventate amici"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 1y |
| Flag accesi | `met_uni_friend`, `uni_friend_bonded` |

#### → Swipe destra (B) · `keep_distance` — "Studi da solo"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 1y |
| Flag accesi | `met_uni_friend`, `uni_friend_ignored` |

### `npc_uni_friend_proposal_01` — L'idea folle di Lorenzo

**Lorenzo Mariani** *(Compagno di università)*

> « Ho un'idea. È folle. Mi servono due anni della tua vita. » Ti guarda dritto: non scherza.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, unemployed |
| Requisiti | tutti: `uni_friend_bonded` · nessuno: `uni_friend_proposed` |
| Peso pesca | base **5** |
| Limiti | cooldown **4** · max occorrenze **1** · priorità **A** |
| Tag | friendship, startup, callback |
| Storyline | `uni_friend` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_lorenzo` — "Lo segui nell'avventura"

| | |
|---|---|
| Effetti diretti | -1M · -5P · +1R · +2S · 2y |
| Flag accesi | `uni_friend_proposed`, `joined_lorenzo_startup` |
| Traiettorie | founder: +2 |
| Success check | base 28% · mod stat: skills×4, reputation×2 · clamp 10-85% |
| ↳ Se riesce | +18P · +2R · 0m · flag: `lorenzo_startup_win` |
| ↳ Se fallisce | -2M · -8P · 0m · flag: `lorenzo_startup_failed` |
| Feedback educativo | *« Gli amici dell'università sono il primo cofounder potenziale: bassi costi di fiducia, alti costi di rottura. »* |

#### → Swipe destra (B) · `decline_lorenzo` — "Devi pensare alla carriera"

| | |
|---|---|
| Effetti diretti | +2P · -1R · +1S · 1y |
| Flag accesi | `uni_friend_proposed`, `rejected_lorenzo` |

### `npc_colleague_rival_meet_01` — Il collega che mira al tuo posto

**Andrea Ferri** *(Collega)*

> Sorride troppo. Si offre per i tuoi straordinari. Sta studiando ogni tua riunione. Lo capisci al terzo mese.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive |
| Requisiti | nessuno: `met_rival` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, work, rivalry |
| Storyline | `rival` |

**Scelte:**

#### ← Swipe sinistra (A) · `mentor_him` — "Lo prendi sotto la tua ala"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 1y |
| Flag accesi | `met_rival`, `mentored_rival` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `isolate_him` — "Lo isoli con eleganza"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -1R · 1y |
| Flag accesi | `met_rival`, `blocked_rival` |

### `npc_colleague_rival_payback_01` — Carriere incrociate

**Andrea Ferri** *(Ora competitor)*

> È diventato CEO di un competitor. La sua segretaria chiama: vuole parlarti.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo |
| Requisiti | (blocco `any` ricorsivo) |
| Peso pesca | base **4** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, work, callback |
| Storyline | `rival` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_call` — "Accetti l'incontro"

| | |
|---|---|
| Effetti diretti | +1R · +1S · 6m |
| Flag accesi | `rival_resolved` |
| Success check | base 40% · mod stat: skills×3, reputation×3 · mod flag: `mentored_rival`+25, `blocked_rival`-20 · clamp 5-95% |
| ↳ Se riesce | +14P · +2R · 0m · flag: `rival_alliance` |
| ↳ Se fallisce | -8P · -2R · 0m · flag: `rival_war` |

#### → Swipe destra (B) · `ignore_call` — "Non rispondi"

| | |
|---|---|
| Effetti diretti | -1M · -1R · 6m |
| Flag accesi | `rival_ignored` |

### `npc_first_love_01` — Lei dal liceo

**Sofia** *(Compagna di liceo)*

> Vi siete sfiorati per tre anni. Una sera, fuori dal cinema, si gira e ti chiede se hai mai pensato a lei come lei a te.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence, formation |
| Status richiesto | student |
| Requisiti | nessuno: `met_first_love` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, romance |
| Storyline | `first_love` |

**Scelte:**

#### ← Swipe sinistra (A) · `embrace_her` — "Ti lasci coinvolgere"

| | |
|---|---|
| Effetti diretti | +3M · -1P · -1S · 2y |
| Flag accesi | `met_first_love`, `first_love_chose` |

#### → Swipe destra (B) · `study_first` — "Prima i libri"

| | |
|---|---|
| Effetti diretti | -2M · +2S · 1y |
| Flag accesi | `met_first_love`, `first_love_refused` |

### `npc_first_love_marriage_01` — Sofia ritorna

**Sofia** *(Sofia, oggi avvocata)*

> La incontri a una presentazione. Diversa, ferma. « Pensavo che ormai fossi sparito. » Ride. È ancora lei.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | tutti: `first_love_chose` · nessuno: `married` |
| Peso pesca | base **5** |
| Limiti | cooldown **6** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, romance, marriage, heir, callback |
| Storyline | `first_love` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_family` — "Costruite una vita insieme"

| | |
|---|---|
| Effetti diretti | +3M · -3P · +1R · 2y |
| Flag accesi | `married`, `first_love_married` |
| Traiettorie | heir: +2 · ethical: +1 |
| Genera erede | **SÌ** |
| Feedback educativo | *« Le decisioni rinviate per vent'anni a volte tornano in versione migliore. »* |

#### → Swipe destra (B) · `polite_goodbye` — "Resta un bel ricordo"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 6m |
| Flag accesi | `first_love_lost_again` |

### `npc_pragmatic_partner_01` — La partner pragmatica

**Marta** *(Una decisione di vita)*

> Marta non è la passione di una vita, ma è la persona giusta nel momento giusto. Ne parlate da settimane.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età 30-50 · nessuno: `married` |
| Peso pesca | base **4** · +2 se patrimony >= 25 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, romance, marriage, heir |
| Storyline | `pragmatic` |

**Scelte:**

#### ← Swipe sinistra (A) · `settle_down` — "Fate famiglia"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 2y |
| Flag accesi | `married`, `married_pragmatic` |
| Traiettorie | heir: +2 |
| Genera erede | **SÌ** |

#### → Swipe destra (B) · `single_path` — "Resti single"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -1R · +1S · 1y |
| Flag accesi | `chose_single_life` |

### `npc_old_swiss_mentor_01` — Il banchiere svizzero

**Herr Brunner** *(Private Banker, Zurigo)*

> « I miei clienti vivono cento anni. I miei nemici, molto meno. » Sorride sotto i baffi grigi. Sta valutando se prenderti come cliente.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | patr. ≥40 · nessuno: `met_swiss_mentor` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, mentorship, finance |
| Storyline | `swiss_mentor` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_brunner` — "Diventi suo cliente"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +1R · +2S · 1y |
| Flag accesi | `met_swiss_mentor`, `brunner_client` |
| Traiettorie | reputation: +1 |

#### → Swipe destra (B) · `polite_no_brunner` — "Non vuoi un consulente"

| | |
|---|---|
| Effetti diretti | +1P · -1R · 6m |
| Flag accesi | `met_swiss_mentor`, `brunner_declined` |

### `npc_swiss_mentor_callback_01` — La porta che apre

**Herr Brunner** *(Private Banker)*

> « Ho un'opportunità. Pochi clienti, ingresso ristretto. Non per tutti. » Ti sta facendo un favore o un test.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | tutti: `brunner_client` |
| Peso pesca | base **4** |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | chance_encounter, finance, callback |
| Storyline | `swiss_mentor` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_opportunity` — "Entri"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · +1S · 1y |
| Success check | base 45% · mod stat: skills×3, reputation×2, socialClass×2 · clamp 10-90% |
| ↳ Se riesce | +22P · +1R · 0m · flag: `brunner_win` |
| ↳ Se fallisce | -6P · 0m · flag: `brunner_loss` |

#### → Swipe destra (B) · `wait_safe` — "Lascia perdere stavolta"

| | |
|---|---|
| Effetti diretti | +1P · 6m |

### `npc_secret_lover_01` — L'amante segreta

**Camilla** *(Una stanza d'albergo)*

> Camilla è cinque anni più giovane di tua moglie. Per ora è solo una cena ogni due settimane, ma sai dove sta andando.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | tutti: `married` · nessuno: `met_secret_lover` |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | chance_encounter, romance, risk, scandal |
| Storyline | `lover` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_through` — "Lasci che succeda"

| | |
|---|---|
| Effetti diretti | +2M · -2P · -1R · 1y |
| Flag accesi | `met_secret_lover`, `has_affair` |

#### → Swipe destra (B) · `end_it_clean` — "Chiudi prima che cominci"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 6m |
| Flag accesi | `met_secret_lover`, `ended_affair_early` |
| Traiettorie | ethical: +1 |

### `npc_secret_lover_blackmail_01` — La busta a casa

**Numero sconosciuto** *(Ricatto)*

> Una busta gialla, recapitata al portone di casa. Foto. Numero di telefono. Una cifra. Quaranta minuti per decidere.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | tutti: `has_affair` |
| Peso pesca | base **6** |
| Limiti | cooldown **5** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, scandal, callback |
| Storyline | `lover` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_blackmail` — "Paghi"

| | |
|---|---|
| Effetti diretti | -3M · -15P · 6m |
| Flag accesi | `paid_blackmail` |

#### → Swipe destra (B) · `confess_to_family` — "Confessi a tua moglie"

| | |
|---|---|
| Effetti diretti | -2M · -5P · -3R · 1y |
| Flag accesi | `confessed_affair` |
| Traiettorie | ethical: +1 |


---

## Pack 13 — Varietà (slice of life)

> Carte che riempiono buchi narrativi: hobby, viaggi, salute, amicizie tardive, riflessione di fine vita. Effetti modesti, alto valore di mood.

**File:** `src/content/dynasty_ceo_block_13_variety.json` · **8 carte**

### `var_hobby_collection_01` — Una passione che cresce

> Hai iniziato a collezionare qualcosa — orologi, vini, libri rari. Non sai bene perché, ma ti calma.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | patr. ≥25 |
| Peso pesca | base **3** |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **C** |
| Tag | hobby, personal, mental_health |
| Storyline | `hobby` |

**Scelte:**

#### ← Swipe sinistra (A) · `invest_in_hobby` — "Investi nella passione"

| | |
|---|---|
| Effetti diretti | +3M · -4P · +1R · 1y |
| Flag accesi | `personal_passion` |
| Feedback educativo | *« Una passione protegge la mente meglio di tre settimane di ferie. »* |

#### → Swipe destra (B) · `let_it_die` — "Lasci che si spenga"

| | |
|---|---|
| Effetti diretti | -1M · +1P · 6m |

### `var_travel_01` — Un viaggio improvviso

> Un’offerta last minute, un volo per qualche posto che non hai mai visto. Le valigie sono ancora pronte.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, manager, executive, founder, ceo, investor, unemployed |
| Requisiti | patr. ≥8 |
| Peso pesca | base **4** |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **C** |
| Tag | travel, personal, mental_health |
| Storyline | `travel` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_travel` — "Parti senza pensarci"

| | |
|---|---|
| Effetti diretti | +3M · -3P · +1S · 1y |
| Flag accesi | `traveled_recently` |

#### → Swipe destra (B) · `stay_work` — "Resti a lavorare"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 1y |

### `var_health_checkup_01` — Il controllo che rimandavi

> Il medico di famiglia chiama. Insiste per gli esami. Tu hai mille cose da fare.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥45 |
| Peso pesca | base **5** · +3 se mentalHealth <= 4 · +2 se flag `first_grief_avoided` |
| Limiti | cooldown **7** · max occorrenze **3** · priorità **B** |
| Tag | health, personal |
| Storyline | `health` |

**Scelte:**

#### ← Swipe sinistra (A) · `do_checkup` — "Vai a fare gli esami"

| | |
|---|---|
| Effetti diretti | +2M · -2P · 6m |
| Flag accesi | `health_aware` |

#### → Swipe destra (B) · `postpone_checkup` — "Rimanda di nuovo"

| | |
|---|---|
| Effetti diretti | -2M · 6m |
| Flag accesi | `health_neglected` |

### `var_late_friend_01` — Un’amicizia tardiva

> Conosci una persona nuova, troppo tardi nella vita per le illusioni. Eppure ti chiama “amico” con disinvoltura.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥55 |
| Peso pesca | base **3** · +2 se flag `social_kid` · +2 se flag `befriended_outsider_kid` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | friendship, personal, chance_encounter |
| Storyline | `late_friend` |

**Scelte:**

#### ← Swipe sinistra (A) · `cultivate_friendship` — "Coltivi l’amicizia"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +1R · 1y |
| Flag accesi | `late_life_friend` |

#### → Swipe destra (B) · `keep_distance_late` — "Mantieni le distanze"

| | |
|---|---|
| Effetti diretti | +1P · +1S · 6m |

### `var_legacy_writing_01` — Le memorie

> Un editore ti propone di scrivere le tue memorie. Promette di rispettare ogni reticenza. Promette di darti la copertina rigida.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired, public_figure |
| Requisiti | età ≥65 · rep. ≥5 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | legacy, writing, reputation |
| Storyline | `memoir` |

**Scelte:**

#### ← Swipe sinistra (A) · `write_truth` — "Racconti la verità"

| | |
|---|---|
| Effetti diretti | +3M · +3P · -1R · +1S · 2y |
| Flag accesi | `wrote_memoir_truth` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `write_legend` — "Scrivi la leggenda"

| | |
|---|---|
| Effetti diretti | -1M · +6P · +3R · 2y |
| Flag accesi | `wrote_memoir_legend` |
| Traiettorie | reputation: +2 |

### `var_charity_local_01` — Un piccolo gesto

> Una scuola del quartiere chiede una donazione modesta. Niente fotografi, niente targhe. Nessuno saprebbe se rifiuti.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | patr. ≥15 |
| Peso pesca | base **3** · +2 se reputation >= 6 |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **C** |
| Tag | charity, ethical, reputation |
| Storyline | `small_charity` |

**Scelte:**

#### ← Swipe sinistra (A) · `give_quietly` — "Doni in silenzio"

| | |
|---|---|
| Effetti diretti | +2M · -2P · 6m |
| Flag accesi | `silent_giver` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Donare senza pubblicarlo costruisce un capitale interno diverso da quello reputazionale. »* |

#### → Swipe destra (B) · `skip_charity` — "Non è affar tuo"

| | |
|---|---|
| Effetti diretti | -1M · +1P · 6m |

### `var_old_age_quiet_01` — Un pomeriggio lento

> Una luce che taglia il salotto. Niente appuntamenti per oggi. La cosa più difficile è non sentirsi inutili.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo, executive |
| Requisiti | età ≥70 |
| Peso pesca | base **5** |
| Limiti | cooldown **3** · max occorrenze **5** · priorità **C** |
| Tag | personal, mental_health, old_age |
| Storyline | `old_age` |

**Scelte:**

#### ← Swipe sinistra (A) · `find_meaning` — "Cerchi un nuovo senso"

| | |
|---|---|
| Effetti diretti | +2M · +1S · 1y |

#### → Swipe destra (B) · `drift_into_emptiness` — "Ti lasci scivolare"

| | |
|---|---|
| Effetti diretti | -2M · 1y |

### `var_decline_visit_01` — La visita dell’erede

> L’erede passa di domenica. Vuole consigli su qualcosa che già ha deciso. È la sua maniera di onorarti.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo |
| Requisiti | età ≥72 · erede SÌ |
| Peso pesca | base **5** |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **B** |
| Tag | family, heir, old_age |
| Storyline | `old_age` |

**Scelte:**

#### ← Swipe sinistra (A) · `give_blessing` — "Lo benedici"

| | |
|---|---|
| Effetti diretti | +3M · +1R · 6m |
| Flag accesi | `blessed_heir` |
| Traiettorie | heir: +1 · ethical: +1 |

#### → Swipe destra (B) · `critique_him` — "Lo critichi duramente"

| | |
|---|---|
| Effetti diretti | -2M · -1R · +1S · 6m |
| Flag accesi | `criticized_heir` |


---

## Pack 14 — Bonus narrativi e callback

> Schede bonus pescate con probabilità modulata su flag, stat ed età. Servono a far sentire al giocatore che ogni scelta lascia una traccia: callback su decisioni prese 20 anni prima, slice of life inattesi, bivi morali con conseguenze visibili.

**File:** `src/content/dynasty_ceo_block_14_bonus_callbacks.json` · **17 carte**

### `bonus_first_paycheck_01` — La prima busta paga

> Bonifico accreditato. La cifra non cambia la vita, ma il fatto che sia tua sì. La fissi sullo schermo per un minuto buono.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | employee, manager |
| Requisiti | patr. ≤25 · nessuno: `had_first_paycheck` |
| Peso pesca | base **7** · +4 se patrimony <= 15 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | personal, money, milestone |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `celebrate_modest` — "Cena fuori con chi ti ha sostenuto"

| | |
|---|---|
| Effetti diretti | +3M · -2P · +1R · 6m |
| Flag accesi | `had_first_paycheck`, `celebrated_paycheck` |
| Feedback educativo | *« I primi soldi sono memoria collettiva: chi li condivide oggi ti aiuterà domani. »* |

#### → Swipe destra (B) · `save_it_all` — "Tutto sul conto, niente festeggiamenti"

| | |
|---|---|
| Effetti diretti | -1M · +3P · +1S · 6m |
| Flag accesi | `had_first_paycheck`, `saved_paycheck` |
| Traiettorie | corporate: +1 |

### `bonus_old_teacher_calls_01` — Il professore al telefono

**Prof. Ravelli** *(Vecchio docente)*

> « Sono in ospedale. Le chiedo un favore: parli ai miei studenti dell'ultimo corso. Non per me — per loro. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥48 · almeno uno: `has_degree`, `scholarship_student`, `elite_school`, `earned_competence` |
| Peso pesca | base **18** · +2 se reputation >= 6 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, callback, education |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_lecture` — "Vai a tenere la lezione"

| | |
|---|---|
| Effetti diretti | +4M · -1P · +2R · +1S · 6m |
| Flag accesi | `honored_old_teacher`, `mentored_students` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« Restituire ciò che si è ricevuto rafforza l'identità più di qualunque premio pubblico. »* |

#### → Swipe destra (B) · `send_money_instead` — "Manda denaro, non puoi prendere tempo"

| | |
|---|---|
| Effetti diretti | -1M · -3P · 2m |
| Flag accesi | `bought_off_old_teacher` |

### `bonus_startup_partner_returns_01` — Il co-founder che hai liquidato

**Marco — ex co-founder** *(Ora investor in tech)*

> « Ho costruito qualcosa, dopo. Mi servono due milioni e un nome credibile sul cap table. Il tuo nome. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, executive |
| Requisiti | almeno uno: `cofounder_bought_out`, `startup_founded`, `founder_kept_equity` |
| Peso pesca | base **18** · +3 se patrimony >= 50 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, callback, startup, rivalry |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `back_him` — "Lo sostieni come investor"

| | |
|---|---|
| Effetti diretti | +1M · -10P · +1R · 1y |
| Flag accesi | `backed_ex_cofounder` |
| Success check | base 38% · mod stat: skills×3, reputation×3, socialClass×2 · clamp 15-88% |
| ↳ Se riesce | +28P · +3R · 0m · flag: `ex_cofounder_win`, `reputation_capital_paid` |
| ↳ Se fallisce | -2M · -8P · 0m · flag: `ex_cofounder_loss` |
| Feedback educativo | *« Chiudere bene una porta vent'anni fa è uno dei pochi investimenti che rendono in fiducia. »* |

#### → Swipe destra (B) · `refuse_him_cold` — "Rifiuti con cortesia formale"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 6m |
| Flag accesi | `refused_ex_cofounder` |

### `bonus_kid_returns_dark_01` — Il ragazzo che hai ignorato

**Voce maschile, registrata** *(Telefonata anonima)*

> « Quel pomeriggio nel vicolo lo ricordo bene. Lei tirò dritto. Adesso siede in un Consiglio dove c'è anche mio padre. Volevo solo che lo sapesse. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | tutti: `ignored_unlucky_kid` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, callback, dark |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `acknowledge_dark` — "Riconosci di aver sbagliato"

| | |
|---|---|
| Effetti diretti | -3M · +1R · +1S · 6m |
| Flag accesi | `acknowledged_past_omission` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le omissioni hanno una memoria lunga. A volte tornano col nome di chi è cresciuto al posto tuo. »* |

#### → Swipe destra (B) · `deny_cold` — "Non ricordi niente"

| | |
|---|---|
| Effetti diretti | -2M · -1R · 6m |
| Flag accesi | `denied_past_omission` |

### `bonus_burnout_warning_01` — Il segnale del corpo

> Ti svegli alle 3:47 con tachicardia. È la terza volta questa settimana. Il referto del cardiologo dice: 'stress acuto, nessuna patologia — per ora'.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo |
| Requisiti | età ≥32 · mente ≤4 |
| Peso pesca | base **6** · +5 se mentalHealth <= 3 · +3 se flag `burnout_risk` |
| Limiti | cooldown **4** · max occorrenze **3** · priorità **A** |
| Tag | personal, health, warning |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_real_break` — "Tre mesi di stop. Per davvero."

| | |
|---|---|
| Effetti diretti | +5M · -8P · -1R · 1y |
| Flag accesi | `took_real_sabbatical`, `burnout_addressed` |
| Flag spenti | `burnout_risk` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una pausa di tre mesi a 40 anni costa meno di un infarto a 52. »* |

#### → Swipe destra (B) · `double_down` — "Niente pause. C'è troppo da fare."

| | |
|---|---|
| Effetti diretti | -3M · +3P · 1y |
| Flag accesi | `ignored_burnout_warning`, `burnout_risk` |

### `bonus_journalist_digging_01` — La giornalista che fa domande

**Chiara Vendrame** *(Giornalista d'inchiesta)*

> « Sto preparando un pezzo. Ho documenti. Posso dargliene una copia prima della pubblicazione: vorrei le sue parole, non solo le carte. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, public_figure |
| Requisiti | rep. ≥6 · almeno uno: `has_affair`, `paid_blackmail`, `aggressive_lobbying`, `dark_pattern_used`, `leveraged`, `hidden_wealth_loss`, `corporate_gray_area`, `opaque_tax_structure`, `used_inside_info` |
| Peso pesca | base **18** · +4 se reputation >= 8 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | scandal, media, callback, risk |
| Storyline | `bonus_scandal` |

**Scelte:**

#### ← Swipe sinistra (A) · `front_run` — "Anticipi tu la notizia con la tua versione"

| | |
|---|---|
| Effetti diretti | -2M · -6P · -1R · +2S · 1y |
| Flag accesi | `front_ran_scandal` |
| Traiettorie | ethical: +1 |
| Success check | base 45% · mod stat: skills×3, reputation×2 · clamp 20-90% |
| ↳ Se riesce | +2R · 0m · flag: `scandal_contained` |
| ↳ Se fallisce | -8P · -4R · 0m · flag: `public_scandal` |
| Feedback educativo | *« Chi anticipa lo scandalo lo riduce a metà del danno. Chi lo nega lo raddoppia. »* |

#### → Swipe destra (B) · `stonewall_press` — "« No comment » e avvocati"

| | |
|---|---|
| Effetti diretti | -2M · -3P · -3R · 1y |
| Flag accesi | `stonewalled_press`, `public_scandal` |

### `bonus_anonymous_donor_01` — Una donazione anonima sul tuo nome

> Un benefattore anonimo ti ha intestato 200.000 €. C'è solo una nota: « Grazie. Lei sa per cosa. » Niente vincoli, niente fondazioni: il denaro è tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | almeno uno: `silent_giver`, `helped_unlucky_kid`, `honored_old_teacher`, `mentored_students` |
| Peso pesca | base **18** · +2 se reputation >= 7 |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **A** |
| Tag | charity, callback, reputation |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_quiet_thanks` — "Accetti il dono in silenzio"

| | |
|---|---|
| Effetti diretti | +4M · +18P · +1R · 6m |
| Flag accesi | `received_quiet_gratitude` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `publicize_it` — "Lo racconti in una intervista"

| | |
|---|---|
| Effetti diretti | -1M · +18P · +3R · 6m |
| Flag accesi | `publicized_quiet_gratitude` |

### `bonus_market_crash_warning_01` — Il segnale prima del crollo

**Analista esterno** *(Soffiata informale)*

> Una chiamata fuori orario. Cifre, grafici, un nome di banca: « Hai sei mesi prima che si veda. Decidi tu se vuoi sapere altro. »

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | patr. ≥40 · skill ≥4 |
| Peso pesca | base **4** · +3 se patrimony >= 70 · +4 se flag `brunner_client` |
| Limiti | cooldown **12** · max occorrenze **2** · priorità **B** |
| Tag | finance, warning, risk, macro |
| Storyline | `bonus_finance` |

**Scelte:**

#### ← Swipe sinistra (A) · `derisk_now` — "Riduci il rischio: liquidi 30%"

| | |
|---|---|
| Effetti diretti | +1M · -5P · +2S · 1y |
| Flag accesi | `derisked_pre_crash` |
| Traiettorie | corporate: +1 |
| Success check | base 60% · mod stat: skills×4, socialClass×1 · clamp 30-92% |
| ↳ Se riesce | +18P · 0m · flag: `avoided_market_crash` |
| ↳ Se fallisce | -3P · 0m · flag: `mistimed_derisk` |
| Feedback educativo | *« Il segnale non è la certezza. Chi decide su un'asimmetria informativa vince anche quando perde un po'. »* |

#### → Swipe destra (B) · `ignore_tip` — "Ignori. Il mercato è imprevedibile."

| | |
|---|---|
| Effetti diretti | -1M · +2P · 1y |
| Flag accesi | `ignored_market_warning` |

### `bonus_ex_spouse_returns_01` — Il messaggio dell'ex

> Un messaggio breve, firmato. Niente urgenza. « Ho saputo di te. Mi farebbe piacere un caffè. Solo se ti va. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥50 · almeno uno: `first_love_refused`, `duchess_refused_proposal`, `first_love_lost_again`, `rejected_lorenzo` |
| Peso pesca | base **18** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, romance |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `meet_for_coffee` — "Ci vai. Niente aspettative."

| | |
|---|---|
| Effetti diretti | +3M · 6m |
| Flag accesi | `had_closure_meeting` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `leave_it_be` — "Lascia perdere. Cose passate."

| | |
|---|---|
| Effetti diretti | -1M · +1S · 2m |
| Flag accesi | `refused_closure_meeting` |

### `bonus_neighborhood_change_01` — Il quartiere che non riconosci

> Torni nel quartiere dove sei cresciuto. Il bar è una caffetteria di catena. La tabaccheria è un coworking. Nessuno ti riconosce.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, ceo, executive, retired |
| Requisiti | età ≥60 |
| Peso pesca | base **4** |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **C** |
| Tag | personal, place, memory |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_back_place` — "Compri il vecchio palazzo della tua infanzia"

| | |
|---|---|
| Effetti diretti | +3M · -12P · +1R · 1y |
| Flag accesi | `bought_childhood_home` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« Il denaro può ricomprare i muri della memoria, non le persone che ci abitavano. »* |

#### → Swipe destra (B) · `walk_away_quiet` — "Cammini via senza voltarti"

| | |
|---|---|
| Effetti diretti | -2M · +1S · 6m |
| Flag accesi | `accepted_neighborhood_loss` |

### `bonus_ethical_temptation_01` — L'opportunità sporca

**Avvocato d'affari** *(Schema fiscale aggressivo)*

> « Una struttura offshore impeccabile sulla carta. Risparmio del 40% in tasse. Tre clienti come lei la stanno già usando. Decida in 48 ore. »

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥30 · patr. ≥35 |
| Peso pesca | base **3** · +4 se flag `emblem_indebted` · +2 se patrimony <= 25 · +2 se flag `did_peer_pressure_dare` · +2 se flag `kept_found_money_kid` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | moral, risk, finance, scandal |
| Storyline | `bonus_moral` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_offshore` — "Aderisci allo schema"

| | |
|---|---|
| Effetti diretti | -2M · +14P · +1S · 1y |
| Flag accesi | `used_offshore_scheme`, `audit_risk` |
| Traiettorie | leverage: +1 |
| Feedback educativo | *« Il rendimento sicuro di oggi è il rischio di reputazione di domani. »* |

#### → Swipe destra (B) · `refuse_offshore` — "Rifiuti. Paghi il pieno."

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · 6m |
| Flag accesi | `refused_offshore_scheme` |
| Traiettorie | ethical: +2 |

### `bonus_tax_audit_callback_01` — La verifica fiscale

**Agenzia delle Entrate** *(Lettera raccomandata)*

> Verifica fiscale aperta. Tre ispettori, sei mesi di documenti, niente preavviso oltre la raccomandata che hai in mano.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | almeno uno: `used_offshore_scheme`, `audit_risk`, `audit_avoided`, `leveraged` |
| Peso pesca | base **18** · +5 se flag `used_offshore_scheme` |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | finance, audit, callback, risk |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `collaborate_full` — "Collabori al 100%"

| | |
|---|---|
| Effetti diretti | -2M · -10P · +1R · +1S · 1y |
| Flag accesi | `audit_settled_clean` |
| Flag spenti | `audit_risk` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una verifica chiusa pulita vale dieci anni di tranquillità. »* |

#### → Swipe destra (B) · `fight_audit_hard` — "Combatti carta su carta"

| | |
|---|---|
| Effetti diretti | -3M · -5P · -1R · +2S · 2y |
| Flag accesi | `fought_audit` |
| Success check | base 17% · mod stat: skills×4, reputation×2 · mod flag: `used_offshore_scheme`-25, `elite_legal_team`+20 · clamp 5-80% |
| ↳ Se riesce | +8P · 0m · flag: `audit_won` |
| ↳ Se fallisce | -20P · -3R · 0m · flag: `audit_lost`, `public_scandal` |

### `bonus_lottery_ticket_01` — Il biglietto della lotteria

> La cassiera ti dà un gratta-e-vinci come resto. Lo gratti distrattamente. Tre simboli identici. Controlli tre volte.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, unemployed, employee, manager |
| Requisiti | patr. ≤30 |
| Peso pesca | base **2** · +3 se patrimony <= 12 |
| Limiti | cooldown **10** · max occorrenze **2** · priorità **C** |
| Tag | personal, chance, humor |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `claim_winnings` — "Vai a ritirare la vincita"

| | |
|---|---|
| Effetti diretti | +2M · +8P · 2m |
| Flag accesi | `small_lottery_win` |
| Feedback educativo | *« Un colpo di fortuna non è una strategia. Ma cambiata in capitale produttivo, dura. »* |

#### → Swipe destra (B) · `throw_it_away` — "Lo butti. « Non gioco. »"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 1m |
| Flag accesi | `refused_lottery_win` |
| Traiettorie | ethical: +1 |

### `bonus_dynasty_legacy_call_01` — Il ritratto in una biblioteca pubblica

> Una biblioteca pubblica della tua città vuole intitolarti la sala lettura. Niente cerimonia, niente discorso. Solo il tuo nome inciso.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired, public_figure |
| Requisiti | età ≥68 · patr. ≥60 · rep. ≥7 |
| Peso pesca | base **3** · +3 se flag `wrote_memoir_truth` · +2 se flag `dynasty_brand_protected` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | legacy, reputation, dynasty |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_quiet_legacy` — "Accetti. Niente fotografi."

| | |
|---|---|
| Effetti diretti | +4M · -8P · +3R · 6m |
| Flag accesi | `library_named_after`, `dynasty_continuity_visible` |
| Traiettorie | reputation: +2 · ethical: +1 · heir: +1 |

#### → Swipe destra (B) · `decline_modesty` — "Rifiuti per discrezione"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 2m |
| Flag accesi | `declined_library_honor` |
| Traiettorie | ethical: +1 |

### `bonus_old_employee_funeral_01` — Il funerale del tuo vecchio capo

> Il tuo primo capo è morto. La famiglia ti ha cercato per chiederti di parlare. Sei una delle poche persone che lui menzionava.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥55 · almeno uno: `first_job`, `earned_role`, `executive_role`, `corporate_job`, `career_lifer`, `career_focus_reinforced` |
| Peso pesca | base **18** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, memory |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `give_eulogy` — "Tieni l'elogio funebre"

| | |
|---|---|
| Effetti diretti | +3M · +1R · 6m |
| Flag accesi | `gave_eulogy_for_mentor` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« Le persone che ci hanno formato ci formano una seconda volta nel momento in cui le perdiamo. »* |

#### → Swipe destra (B) · `send_flowers` — "Mandi fiori, non vai"

| | |
|---|---|
| Effetti diretti | -2M · 2m |
| Flag accesi | `skipped_mentor_funeral` |

### `bonus_unexpected_visitor_01` — Una donna alla porta

**Una giovane donna** *(« Volevo solo vederti »)*

> Bussa al portone alle 19. « Mia madre era Camilla. Sono nata che lei se n'era già andato. Non voglio nulla. Volevo solo vederti. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥45 · tutti: `has_affair` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, dark, family |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `acknowledge_daughter` — "La inviti a entrare"

| | |
|---|---|
| Effetti diretti | +2M · -5P · -2R · 1y |
| Flag accesi | `acknowledged_secret_child` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Ci sono eredi che il sangue rivela e altri che la coscienza riconosce. Spesso costano di più i secondi. »* |

#### → Swipe destra (B) · `deny_existence` — "« Si è sbagliata. » Chiudi la porta."

| | |
|---|---|
| Effetti diretti | -4M · 6m |
| Flag accesi | `denied_secret_child` |

### `bonus_health_miracle_01` — Il referto sbagliato

> Il primo medico aveva sbagliato. Il secondo conferma: nessuna patologia. Tre settimane fra le due telefonate. Tre settimane di vita riavvolte.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy, decline |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥55 · almeno uno: `health_neglected`, `health_warning_ignored`, `ignored_health_warning` |
| Peso pesca | base **5** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | personal, health, perspective |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `change_priorities` — "Cambi le priorità. Per davvero."

| | |
|---|---|
| Effetti diretti | +5M · -6P · -1R · 1y |
| Flag accesi | `had_health_scare`, `second_chance_aware` |
| Flag spenti | `health_neglected`, `health_warning_ignored` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Una falsa diagnosi è il miglior business coach: ti fa rispondere alla domanda 'cosa cambieresti?' senza permetterti di rimandarla. »* |

#### → Swipe destra (B) · `back_to_work` — "Torni a lavorare come prima"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +1S · 1y |
| Flag accesi | `wasted_second_chance` |


---

## Pack 15 — Bonus estesi

> 20 carte bonus ad alta cura narrativa. Distribuite su tutte le fasi di vita per dare l'impressione di un'esistenza piena: piccoli eventi (incidente, vicino, libro), bivi morali rari, sliding doors che premiano coerenza di lungo periodo. Probabilità modulate su stat, flag, età, classe sociale.

**File:** `src/content/dynasty_ceo_block_15_bonus_extended.json` · **20 carte**

### `bonus_school_bully_01` — Il bullo in cortile

> Quattro ragazzi spingono un compagno contro il muro. Il prof è in sala insegnanti. Sei l'unico testimone.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 14-17 · nessuno: `faced_bully` |
| Peso pesca | base **5** · +2 se reputation <= 5 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | personal, youth, moral |
| Storyline | `bonus_youth` |

**Scelte:**

#### ← Swipe sinistra (A) · `intervene_bully` — "Intervieni a voce alta"

| | |
|---|---|
| Effetti diretti | +1M · +2R · +1S · 6m |
| Flag accesi | `faced_bully`, `stood_up_for_others` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« Il primo atto pubblico di coraggio a quindici anni traccia una soglia che ti porterai dietro per sempre. »* |

#### → Swipe destra (B) · `look_away_bully` — "Distogli lo sguardo"

| | |
|---|---|
| Effetti diretti | -2M · 6m |
| Flag accesi | `faced_bully`, `looked_away_bully` |

### `bonus_apartment_decision_01` — Centro o periferia

> Due appartamenti, stesso prezzo. Quello in centro ti consuma il 40% del reddito ma sei vicino a tutto. Quello in periferia ti lascia respiro e una macchina.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | employee, manager, founder |
| Requisiti | età 25-35 · patr. ≥18 · nessuno: `chose_apartment` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | personal, place, lifestyle |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `downtown_apt` — "Centro storico, vita densa"

| | |
|---|---|
| Effetti diretti | +2M · -5P · +2R · +1S · 1y |
| Flag accesi | `chose_apartment`, `lives_downtown` |
| Feedback educativo | *« Vivere dove succedono le cose costa, ma le occasioni casuali sono il vero affitto. »* |

#### → Swipe destra (B) · `suburb_apt` — "Periferia tranquilla, più soldi"

| | |
|---|---|
| Effetti diretti | +1M · +4P · -1R · 1y |
| Flag accesi | `chose_apartment`, `lives_suburb` |

### `bonus_random_encounter_train_01` — Lo sconosciuto sul Frecciarossa

**Vincenzo, 70 anni** *(Carrozza 4, posto 12A)*

> Un uomo anziano nel posto accanto. Parla poco, poi dice una frase che non te ne uscirà più dalla testa: « Il successo non è ciò che hai costruito. È ciò che resta quando smetti di sostenerlo. »

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età ≥30 · nessuno: `met_train_stranger` |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | chance_encounter, serendipity, bonus |
| Storyline | `bonus_serendipity` |

**Scelte:**

#### ← Swipe sinistra (A) · `exchange_cards` — "Scambiate il biglietto da visita"

| | |
|---|---|
| Effetti diretti | +2M · +2S · 2m |
| Flag accesi | `met_train_stranger`, `kept_stranger_contact` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Gli incontri casuali sono opzioni gratuite: non sai quale varrà oro. »* |

#### → Swipe destra (B) · `keep_quiet_train` — "Sorridi e basta"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 1m |
| Flag accesi | `met_train_stranger` |

### `bonus_train_stranger_callback_01` — L'eredità di Vincenzo

> Una notaia ti chiama. Vincenzo è morto. Nel testamento c'è il tuo nome: una piccola quota di una società immobiliare di provincia. « Ha detto che lei avrebbe capito perché. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | tutti: `kept_stranger_contact` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | chance_encounter, callback, bonus |
| Storyline | `bonus_serendipity` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_inheritance_quietly` — "Accetti, e onori la memoria"

| | |
|---|---|
| Effetti diretti | +3M · +22P · +1R · 6m |
| Flag accesi | `inherited_from_stranger` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `decline_inheritance` — "Declini in favore di una causa"

| | |
|---|---|
| Effetti diretti | +4M · +3R · 6m |
| Flag accesi | `declined_stranger_inheritance` |
| Traiettorie | ethical: +3 · reputation: +1 |

### `bonus_company_car_accident_01` — L'incidente all'incrocio

> Tamponi un'utilitaria al semaforo. La signora alla guida è in regola, tu un po' meno. Avete cinque minuti prima che arrivi la polizia.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥35 · patr. ≥30 |
| Peso pesca | base **3** |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **B** |
| Tag | personal, accident, moral |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_off_record` — "Le offri il doppio, fuori assicurazione"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · +1S · 2m |
| Flag accesi | `settled_accident_offrecord` |
| Traiettorie | leverage: +1 |

#### → Swipe destra (B) · `wait_for_police` — "Aspettate la polizia, va in ordine"

| | |
|---|---|
| Effetti diretti | +2M · -3P · +1R · 6m |
| Flag accesi | `handled_accident_clean` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Risolvere fuori procedura risparmia 200 € e regala due notti insonni vent'anni dopo. »* |

### `bonus_old_friend_in_trouble_01` — L'amico di sempre, in difficoltà

> Un amico di vecchia data ti scrive: « Ho bisogno di 15.000 entro fine mese. Non ti chiederei se avessi alternative. Te li rendo. »

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età ≥38 · patr. ≥30 |
| Peso pesca | base **4** · +3 se flag `uni_friend_bonded` |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | friendship, moral, money |
| Storyline | `bonus_friendship` |

**Scelte:**

#### ← Swipe sinistra (A) · `lend_money_friend` — "Glieli presti senza interesse"

| | |
|---|---|
| Effetti diretti | +2M · -10P · +1R · 1y |
| Flag accesi | `lent_to_friend` |
| Traiettorie | ethical: +2 |
| Success check | base 52% · mod stat: reputation×2 · mod flag: `uni_friend_bonded`+15 · clamp 20-90% |
| ↳ Se riesce | +12P · +1R · 0m · flag: `friend_repaid` |
| ↳ Se fallisce | -2M · -1R · 0m · flag: `friend_lost_money`, `broken_friendship` |
| Feedback educativo | *« Prestare a un amico è il modo più veloce per scoprire se era davvero un amico. »* |

#### → Swipe destra (B) · `refuse_to_lend` — "Spieghi che non puoi, in onestà"

| | |
|---|---|
| Effetti diretti | -2M · -1R · +1S · 6m |
| Flag accesi | `refused_friend_loan` |

### `bonus_anonymous_review_01` — La stroncatura su Glassdoor

> Una recensione anonima da ex-dipendente: dettagliata, plausibile, devastante. 23 commenti di conferma in 36 ore.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo |
| Requisiti | patr. ≥35 |
| Peso pesca | base **4** · +3 se mentalHealth <= 4 · +2 se flag `centralized_control` |
| Limiti | cooldown **10** · max occorrenze **2** · priorità **B** |
| Tag | work, reputation, leadership |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `open_listening` — "Apri un'inchiesta interna indipendente"

| | |
|---|---|
| Effetti diretti | -2M · -4P · +1R · +2S · 1y |
| Flag accesi | `culture_audit_done` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Una critica anonima vera è gratis. Una critica anonima negata costa il prossimo trimestre. »* |

#### → Swipe destra (B) · `legal_takedown` — "Avvocati e diffida al portale"

| | |
|---|---|
| Effetti diretti | -1M · -3P · -2R · 6m |
| Flag accesi | `streisand_effect` |

### `bonus_streisand_callback_01` — L'effetto Streisand

> La diffida l'hanno pubblicata. La recensione ora la cita anche il Corriere. Sei in tendenza per le ragioni sbagliate.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | tutti: `streisand_effect` |
| Peso pesca | base **25** |
| Limiti | cooldown **4** · max occorrenze **1** · priorità **A** |
| Tag | work, reputation, callback |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `public_apology` — "Scuse pubbliche, niente difensori"

| | |
|---|---|
| Effetti diretti | -2M · -8P · -1R · +2S · 1y |
| Flag accesi | `public_apology_done` |
| Flag spenti | `streisand_effect` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `double_legal` — "Raddoppi gli avvocati"

| | |
|---|---|
| Effetti diretti | -3M · -12P · -4R · 1y |
| Flag accesi | `public_scandal` |

### `bonus_charity_run_01` — La maratona benefica

> Una ONG organizza una mezza maratona. Iscrizione 100 €, raccolta per i pediatrici. Sei fuori forma da tre anni.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo |
| Requisiti | età 32-55 · mente ≥3 |
| Peso pesca | base **3** |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **C** |
| Tag | personal, sport, charity |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `train_and_run` — "Ti alleni e corri"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +1R · +1S · 6m |
| Flag accesi | `completed_charity_run` |
| Flag spenti | `burnout_risk` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Un obiettivo fisico ricorda al corpo cose che la mente aveva dimenticato di chiedere. »* |

#### → Swipe destra (B) · `donate_skip_run` — "Doni e basta"

| | |
|---|---|
| Effetti diretti | -2P · +1R · 1m |
| Flag accesi | `donated_charity_run` |
| Traiettorie | ethical: +1 |

### `bonus_kid_school_choice_01` — La scuola di tuo figlio

> Tuo figlio compie sei anni. C'è la scuola privata del cognome o il liceo pubblico del quartiere. La decisione segnerà i suoi prossimi vent'anni.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | patr. ≥35 · erede SÌ · nessuno: `chose_heir_school` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | family, education, heir |
| Storyline | `bonus_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `private_school_heir` — "Scuola privata, rete e disciplina"

| | |
|---|---|
| Effetti diretti | -10P · +1R · 1y |
| Flag accesi | `chose_heir_school`, `heir_private_school` |
| Traiettorie | heir: +2 · corporate: +1 |
| Feedback educativo | *« I network scolastici di élite valgono più del programma. È sia un vantaggio che una gabbia. »* |

#### → Swipe destra (B) · `public_school_heir` — "Scuola pubblica, vita vera"

| | |
|---|---|
| Effetti diretti | +1M · -1P · -1R · +1S · 1y |
| Flag accesi | `chose_heir_school`, `heir_public_school` |
| Traiettorie | heir: +1 · ethical: +2 |

### `bonus_heir_school_callback_01` — La pagella dell'erede

> Tuo figlio sta finendo la maturità. Vuole sentire la tua opinione su cosa fare adesso. È raro che la chieda.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥50 · erede SÌ · almeno uno: `heir_private_school`, `heir_public_school` |
| Peso pesca | base **18** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | family, heir, callback |
| Storyline | `bonus_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `push_to_business` — "Lo orienti verso la tua scuola business"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · 1y |
| Flag accesi | `pushed_heir_business` |
| Traiettorie | heir: +2 · corporate: +1 |

#### → Swipe destra (B) · `let_him_choose` — "Gli dici di seguire la sua testa"

| | |
|---|---|
| Effetti diretti | +3M · -2P · +1S · 1y |
| Flag accesi | `heir_chose_freely` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Imporre il proprio percorso a un erede ne triplica la fragilità a 40 anni. »* |

### `bonus_book_recommendation_01` — Il libro che ti regalano

> Un collega ti mette in mano un libro. « Cambia la prospettiva. Provaci. » Sai che richiede tempo.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, employee, manager, executive, founder, ceo, investor |
| Requisiti | nessuno: `read_recommended_book` |
| Peso pesca | base **4** |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **C** |
| Tag | personal, culture |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `read_book_fully` — "Lo leggi in tre settimane"

| | |
|---|---|
| Effetti diretti | +2M · +2S · 6m |
| Flag accesi | `read_recommended_book` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Un libro letto sul serio è il consulente più sottovalutato del mercato. »* |

#### → Swipe destra (B) · `shelf_it` — "Finisce sulla mensola"

| | |
|---|---|
| Effetti diretti | -1M · 1m |

### `bonus_landlord_dispute_01` — Il proprietario di casa

> Il proprietario di casa vuole alzare l'affitto del 30%, fuori contratto. Conosce un avvocato. Tu no.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, unemployed, employee, manager |
| Requisiti | patr. ≤35 · nessuno: `landlord_dispute_done` |
| Peso pesca | base **4** · +3 se patrimony <= 15 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | personal, moral, legal |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `fight_landlord` — "Resisti, paghi la causa"

| | |
|---|---|
| Effetti diretti | -2M · -3P · +2S · 1y |
| Flag accesi | `landlord_dispute_done`, `fought_landlord` |
| Traiettorie | ethical: +1 |
| Success check | base 38% · mod stat: skills×3 · clamp 15-85% |
| ↳ Se riesce | +4P · +1S · 0m · flag: `won_landlord_case` |
| ↳ Se fallisce | -1M · -6P · 0m · flag: `lost_landlord_case` |
| Feedback educativo | *« Le piccole battaglie legali a 28 anni insegnano più di un MBA: contratti, tempi, costi nascosti. »* |

#### → Swipe destra (B) · `accept_landlord` — "Paghi e cambi casa l'anno prossimo"

| | |
|---|---|
| Effetti diretti | -4P · 1y |
| Flag accesi | `landlord_dispute_done` |

### `bonus_pet_decision_01` — Il cane abbandonato

> Un cane meticcio ti segue per due isolati. Ha il collare ma nessun chip. Il veterinario dice: « Lo cerchiamo, ma intanto sta da lei? »

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | patr. ≥15 · nessuno: `adopted_pet` |
| Peso pesca | base **3** · +3 se mentalHealth <= 5 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, humor |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `adopt_dog` — "Lo adotti"

| | |
|---|---|
| Effetti diretti | +4M · -2P · 6m |
| Flag accesi | `adopted_pet` |
| Flag spenti | `burnout_risk` |
| Feedback educativo | *« Un cane non è un investimento. È un trattamento. »* |

#### → Swipe destra (B) · `give_to_shelter` — "Lo porti al canile"

| | |
|---|---|
| Effetti diretti | -1M · 1m |

### `bonus_political_donation_01` — Il consigliere comunale alla porta

**Avv. Ricciardelli** *(Procacciatore di consensi)*

> « Un contributo per la campagna. Cinquantamila. Tracciato, regolare, deducibile. Lui non lo dimentica. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, executive, public_figure |
| Requisiti | età ≥45 · patr. ≥55 |
| Peso pesca | base **3** · +2 se patrimony >= 75 |
| Limiti | cooldown **12** · max occorrenze **2** · priorità **B** |
| Tag | moral, political, risk, reputation |
| Storyline | `bonus_moral` |

**Scelte:**

#### ← Swipe sinistra (A) · `donate_political` — "Doni alla campagna"

| | |
|---|---|
| Effetti diretti | -1M · -8P · +1R · 6m |
| Flag accesi | `political_donor` |
| Traiettorie | leverage: +1 · reputation: +1 |
| Feedback educativo | *« Il favore politico ha un tasso d'interesse non scritto: si capisce solo a riscossione. »* |

#### → Swipe destra (B) · `refuse_political` — "Spieghi che non finanzi campagne"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 2m |
| Flag accesi | `refused_political_donor` |
| Traiettorie | ethical: +2 |

### `bonus_political_callback_01` — Il favore richiamato

> L'eletto adesso vuole il tuo voto in un Consiglio di Amministrazione su una delibera grigia. Niente in scritto. « Ricordi vero? »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, executive, public_figure |
| Requisiti | tutti: `political_donor` |
| Peso pesca | base **25** |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | moral, political, callback, risk |
| Storyline | `bonus_moral` |

**Scelte:**

#### ← Swipe sinistra (A) · `honor_favor` — "Voti come chiede"

| | |
|---|---|
| Effetti diretti | -3M · +16P · -2R · 1y |
| Flag accesi | `honored_political_favor`, `audit_risk` |
| Traiettorie | leverage: +2 |

#### → Swipe destra (B) · `refuse_favor` — "Voti contro, costi quel che costi"

| | |
|---|---|
| Effetti diretti | +2M · -8P · +3R · +1S · 1y |
| Flag accesi | `refused_political_favor` |
| Traiettorie | ethical: +3 · reputation: +2 |
| Feedback educativo | *« Restituire un favore quando costa è il momento in cui scopri quanto vali davvero. »* |

### `bonus_competitor_buyout_offer_01` — L'offerta del competitor

**CEO competitor** *(Cena al ristorante)*

> « Compriamo la sua azienda. Cifra equa, niente earn-out tossici, lei resta consulente strategico per due anni. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≥60 · almeno uno: `startup_founded`, `bootstrapped_company`, `cashflow_positive` |
| Peso pesca | base **4** |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | work, strategy, exit |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_company` — "Accetti l'offerta"

| | |
|---|---|
| Effetti diretti | -2M · +28P · +1R · 1y |
| Flag accesi | `sold_to_competitor`, `exit_done` |
| Traiettorie | corporate: +2 |
| Nuovo status | `investor` |
| Feedback educativo | *« Vendere al picco è raro. Vendere al picco senza pentimento, ancora di più. »* |

#### → Swipe destra (B) · `stay_independent` — "Rifiuti. Resti indipendente."

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · +1S · 1y |
| Flag accesi | `refused_competitor_buyout` |
| Traiettorie | founder: +2 |

### `bonus_unsung_employee_01` — L'impiegata silenziosa che si dimette

> L'assistente che tiene insieme la tua agenda da otto anni rassegna le dimissioni. Una mail di tre righe. Nessuna richiesta.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | executive, founder, ceo |
| Requisiti | età ≥42 · patr. ≥45 |
| Peso pesca | base **4** |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | work, leadership, moral |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `fight_for_her` — "Le offri ruolo nuovo e quota equity"

| | |
|---|---|
| Effetti diretti | +2M · -5P · +1R · +1S · 6m |
| Flag accesi | `retained_key_employee` |
| Traiettorie | ethical: +2 |
| Success check | base 57% · mod stat: reputation×2 · clamp 25-90% |
| ↳ Se riesce | +6P · 0m · flag: `employee_loyalty_built` |
| ↳ Se fallisce | -1M · 0m · flag: `key_employee_left` |
| Feedback educativo | *« Le persone che tengono insieme l'operatività non sono visibili nei KPI. Lo diventano solo quando se ne vanno. »* |

#### → Swipe destra (B) · `let_her_go` — "Accetti il preavviso, organizzi il subentro"

| | |
|---|---|
| Effetti diretti | -2M · -1P · +1S · 6m |
| Flag accesi | `key_employee_left` |

### `bonus_late_passion_01` — Le lezioni di pianoforte

> Hai sempre pensato che ti sarebbe piaciuto suonare il pianoforte. Ora hai i soldi, il tempo, e la consapevolezza che non sei più giovane.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, retired |
| Requisiti | età ≥55 · patr. ≥35 · nessuno: `learned_late_passion` |
| Peso pesca | base **3** · +3 se mentalHealth <= 5 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, passion, mental_health |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_lessons` — "Inizi le lezioni"

| | |
|---|---|
| Effetti diretti | +4M · -4P · +1S · 1y |
| Flag accesi | `learned_late_passion` |
| Feedback educativo | *« Imparare male a 60 anni vale più che fare bene a 30 ciò che non hai mai scelto. »* |

#### → Swipe destra (B) · `skip_lessons` — "« Troppo tardi », dici"

| | |
|---|---|
| Effetti diretti | -2M · 1m |

### `bonus_family_reunion_01` — La riunione di famiglia

> Tuo figlio organizza un weekend in campagna. Tre generazioni a tavola: tuoi nipoti, suoi cugini, vecchi soci. Vogliono che tu faccia un brindisi.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥65 · erede SÌ |
| Peso pesca | base **4** |
| Limiti | cooldown **6** · max occorrenze **3** · priorità **B** |
| Tag | family, personal, legacy |
| Storyline | `bonus_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `give_real_toast` — "Brindisi vero, racconti gli errori"

| | |
|---|---|
| Effetti diretti | +4M · -2P · +1R · 6m |
| Flag accesi | `honest_dynasty_toast` |
| Traiettorie | ethical: +2 · heir: +2 |
| Feedback educativo | *« I racconti onesti degli anziani sono l'unico patrimonio che si trasmette senza tasse. »* |

#### → Swipe destra (B) · `formal_speech` — "Discorso formale, dieci minuti, fine"

| | |
|---|---|
| Effetti diretti | -1M · +1R · 2m |
| Flag accesi | `formal_dynasty_speech` |


---

## Pack 16 — Varietà XL

> 30 carte bonus pensate per evitare la saturazione: ogni partita dovrebbe pescarne un sottoinsieme diverso. Coprono adolescenza, vita lavorativa quotidiana, decisioni morali grigie, eventi imprevisti, vita matura, vecchiaia. Pesi modulati su flag e stat.

**File:** `src/content/dynasty_ceo_block_16_variety_xl.json` · **31 carte**

### `v16_sport_team_choice_01` — La squadra del paese

> L'allenatore della squadra locale ti chiede di provare. Tre allenamenti a settimana, partita la domenica. Significa togliere tempo allo studio.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 14-18 · nessuno: `joined_sport_team` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, sport, youth |
| Storyline | `v16_youth` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_sport` — "Entri in squadra"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +1R · -1S · 1y |
| Flag accesi | `joined_sport_team` |
| Feedback educativo | *« Lo sport di squadra a 15 anni insegna negoziazione e fatica condivisa più di qualsiasi materia scolastica. »* |

#### → Swipe destra (B) · `stay_focused_study` — "Resti sui libri"

| | |
|---|---|
| Effetti diretti | -1M · +2S · 1y |
| Flag accesi | `studied_only_teen` |

### `v16_summer_job_01` — Il lavoretto estivo

> Un bar al mare offre stagione completa, paga modesta ma mance generose. Tre mesi senza weekend.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence, formation |
| Status richiesto | student |
| Requisiti | età 16-22 · nessuno: `had_summer_job` |
| Peso pesca | base **4** · +3 se patrimony <= 18 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, money, youth |
| Storyline | `v16_youth` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_summer_job` — "Accetti, fai la stagione"

| | |
|---|---|
| Effetti diretti | -1M · +5P · +2S · 6m |
| Flag accesi | `had_summer_job` |
| Feedback educativo | *« I primi soldi guadagnati con il corpo cambiano il modo in cui spendi tutto il resto della vita. »* |

#### → Swipe destra (B) · `skip_summer_job` — "Resti in città a studiare"

| | |
|---|---|
| Effetti diretti | +1M · -1P · +1S · 6m |

### `v16_university_choice_01` — Università locale o lontana

> Università sotto casa, costo zero. Oppure trasferimento in un'altra città, costo alto, network nuovo. La scadenza dell'iscrizione è dopodomani.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student |
| Requisiti | età 18-21 · nessuno: `chose_university` |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | education, youth, lifestyle |
| Storyline | `v16_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `move_for_uni` — "Te ne vai in un'altra città"

| | |
|---|---|
| Effetti diretti | -1M · -6P · +1R · +2S · 1y |
| Flag accesi | `chose_university`, `studied_away_from_home` |
| Feedback educativo | *« Cambiare città a 19 anni è il modo più efficace per scoprire chi sei senza l'aiuto delle abitudini. »* |

#### → Swipe destra (B) · `stay_local_uni` — "Studi sotto casa"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +1S · 1y |
| Flag accesi | `chose_university`, `studied_local` |

### `v16_first_apartment_lease_01` — La firma del contratto

> Primo appartamento da solo. L'agente ti spinge a firmare al volo, il contratto contiene una clausola che non hai capito bene.

| Campo | Valore |
|---|---|
| Fasi di vita | formation |
| Status richiesto | student, unemployed, employee |
| Requisiti | età 21-27 · nessuno: `first_apartment_signed` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, milestone |
| Storyline | `v16_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `read_before_signing` — "Chiedi 24 ore per leggerlo"

| | |
|---|---|
| Effetti diretti | +2M · +2S · 6m |
| Flag accesi | `first_apartment_signed`, `reads_contracts` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le clausole che non capisci sono esattamente quelle scritte per qualcuno che non sei tu. »* |

#### → Swipe destra (B) · `sign_blindly` — "Firmi al volo, vuoi le chiavi"

| | |
|---|---|
| Effetti diretti | +1M · -2P · 6m |
| Flag accesi | `first_apartment_signed` |

### `v16_open_source_contribution_01` — Il merge sul repo pubblico

> Un progetto open source di rilievo accetta la tua pull request. La community ti chiede se vuoi diventare maintainer.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building |
| Status richiesto | student, employee, manager |
| Requisiti | età 22-40 · skill ≥3 |
| Peso pesca | base **3** |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **C** |
| Tag | work, reputation, tech |
| Storyline | `v16_career` |

**Scelte:**

#### ← Swipe sinistra (A) · `become_maintainer` — "Accetti, due ore al giorno"

| | |
|---|---|
| Effetti diretti | -1M · -1P · +2R · +2S · 1y |
| Flag accesi | `oss_maintainer` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Il lavoro pubblico ben fatto è il CV che si scrive da solo. »* |

#### → Swipe destra (B) · `decline_maintainer` — "Declini, non hai tempo"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 2m |

### `v16_unjust_firing_01` — Il licenziamento ingiusto

> Un collega viene licenziato senza giusta causa. Ti chiedono di testimoniare nella causa contro l'azienda — dove lavori ancora.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | età ≥28 · nessuno: `was_fired_unjustly` |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | work, moral, legal |
| Storyline | `v16_career` |

**Scelte:**

#### ← Swipe sinistra (A) · `testify_for_colleague` — "Testimoni"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +2R · +1S · 6m |
| Flag accesi | `was_fired_unjustly`, `testified_for_colleague` |
| Traiettorie | ethical: +2 |
| Success check | base 50% · mod stat: reputation×2, skills×2 · clamp 20-88% |
| ↳ Se riesce | +1R · 0m · flag: `respected_for_courage` |
| ↳ Se fallisce | -6P · -1R · 0m · flag: `fired_for_testifying` |
| Feedback educativo | *« Le persone che testimoniano contro il proprio datore di lavoro raramente fanno carriera nello stesso posto. Ma raramente la fanno anche da altre parti se non lo fanno. »* |

#### → Swipe destra (B) · `stay_silent` — "Resti zitto"

| | |
|---|---|
| Effetti diretti | -2M · 2m |
| Flag accesi | `was_fired_unjustly`, `stayed_silent` |

### `v16_company_party_drunk_01` — La festa aziendale

> Festa di fine anno. Il CFO ubriaco ti racconta numeri che non dovresti sapere. Tre persone hanno sentito.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive |
| Requisiti | età 26-45 · nessuno: `had_party_incident` |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | work, reputation, humor |
| Storyline | `v16_career` |

**Scelte:**

#### ← Swipe sinistra (A) · `pretend_forget` — "Fingi di aver dimenticato"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 1m |
| Flag accesi | `had_party_incident`, `kept_confidence` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le carriere si decidono spesso nei dettagli che non racconti. »* |

#### → Swipe destra (B) · `use_info` — "Usi l'informazione"

| | |
|---|---|
| Effetti diretti | -2M · +6P · -2R · 6m |
| Flag accesi | `had_party_incident`, `used_inside_info`, `audit_risk` |

### `v16_burnout_resignation_01` — Vuoi mollare tutto

> Hai aperto il documento delle dimissioni tre volte questa settimana. Lo sguardo di tua moglie dice tutto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo |
| Requisiti | età ≥35 · mente ≤3 |
| Peso pesca | base **5** · +5 se mentalHealth <= 2 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **A** |
| Tag | work, health, moral |
| Storyline | `v16_career` |

**Scelte:**

#### ← Swipe sinistra (A) · `actually_resign` — "Lasci. Anno sabbatico vero."

| | |
|---|---|
| Effetti diretti | +5M · -12P · -2R · +1S · 2y |
| Flag accesi | `took_real_sabbatical`, `burnout_addressed` |
| Flag spenti | `burnout_risk` |
| Traiettorie | ethical: +2 |
| Nuovo status | `unemployed` |
| Feedback educativo | *« Tornare in carriera dopo un anno è possibile. Tornare in vita dopo un crollo è molto più difficile. »* |

#### → Swipe destra (B) · `push_through` — "Resisti, troppi obblighi"

| | |
|---|---|
| Effetti diretti | -3M · +2P · 1y |
| Flag accesi | `pushed_through_burnout` |

### `v16_buy_first_house_01` — Il mutuo della prima casa

> Il momento è arrivato. La banca ti propone tre opzioni: rata bassa lunga, rata media bilanciata, rata alta breve.

| Campo | Valore |
|---|---|
| Fasi di vita | building |
| Status richiesto | employee, manager, executive, founder, ceo |
| Requisiti | età 28-45 · patr. ≥25 · nessuno: `bought_first_house` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | personal, milestone, finance |
| Storyline | `v16_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `house_long_mortgage` — "30 anni, rata bassa"

| | |
|---|---|
| Effetti diretti | +1M · -12P · +1R · 1y |
| Flag accesi | `bought_first_house`, `long_mortgage`, `education_debt` |
| Feedback educativo | *« Il mutuo lungo costa di più ma compra libertà di cassa adesso. È un acquisto di tempo, non di pietra. »* |

#### → Swipe destra (B) · `house_short_mortgage` — "15 anni, rata pesante"

| | |
|---|---|
| Effetti diretti | -1M · -18P · +1R · +1S · 1y |
| Flag accesi | `bought_first_house`, `short_mortgage` |

### `v16_freelance_year_offer_01` — L'offerta freelance

> Un cliente importante ti offre un contratto da freelance per un anno: paga il triplo del tuo stipendio, ma zero rete di sicurezza.

| Campo | Valore |
|---|---|
| Fasi di vita | building |
| Status richiesto | employee, manager |
| Requisiti | età 28-42 · skill ≥4 |
| Peso pesca | base **3** |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **B** |
| Tag | work, career, risk |
| Storyline | `v16_career` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_freelance` — "Mandi le dimissioni"

| | |
|---|---|
| Effetti diretti | -1M · +4P · +1R · +3S · 1y |
| Flag accesi | `went_freelance` |
| Traiettorie | founder: +2 |
| Nuovo status | `founder` |
| Success check | base 43% · mod stat: skills×4, reputation×2 · clamp 20-85% |
| ↳ Se riesce | +15P · 0m · flag: `freelance_succeeded` |
| ↳ Se fallisce | -2M · -8P · 0m · flag: `freelance_failed` |
| Feedback educativo | *« Il primo anno da freelance ti dice se hai un'azienda o solo un lavoro più costoso. »* |

#### → Swipe destra (B) · `stay_employee` — "Resti dipendente"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +1S · 1y |
| Flag accesi | `stayed_employee` |

### `v16_chronic_back_pain_01` — Il mal di schiena cronico

> Il mal di schiena non passa più da otto mesi. Il fisiatra ti dice: o cambi sedia e routine, o passi al chirurgico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età 45-60 |
| Peso pesca | base **4** |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | health, personal |
| Storyline | `v16_health` |

**Scelte:**

#### ← Swipe sinistra (A) · `change_routine` — "Cambi sedia, palestra, riunioni in piedi"

| | |
|---|---|
| Effetti diretti | +2M · -3P · 1y |
| Flag accesi | `health_routine_changed` |
| Feedback educativo | *« A 50 anni il corpo manda i conti del decennio precedente. Pagarli a rate è meglio che ignorarli. »* |

#### → Swipe destra (B) · `go_surgical` — "Operazione, senza pause"

| | |
|---|---|
| Effetti diretti | -1M · -8P · 6m |
| Flag accesi | `had_back_surgery` |

### `v16_inheritance_distant_relative_01` — Lo zio d'America

> Un notaio ti scrive: uno zio che non hai mai conosciuto ti ha lasciato una quota di un'azienda agricola in Argentina. Vendibile, ma complicato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età 35-60 · nessuno: `got_distant_inheritance` |
| Peso pesca | base **2** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, family, windfall |
| Storyline | `v16_serendipity` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_inheritance` — "Liquidi tutto subito"

| | |
|---|---|
| Effetti diretti | +1M · +14P · +1S · 1y |
| Flag accesi | `got_distant_inheritance`, `sold_inheritance` |

#### → Swipe destra (B) · `keep_inheritance` — "Tieni la quota e impari il business"

| | |
|---|---|
| Effetti diretti | +4P · +1R · +3S · 2y |
| Flag accesi | `got_distant_inheritance`, `kept_inheritance` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Un asset ereditato è una scuola pagata: chi lo liquida subito non ha guardato la lezione. »* |

### `v16_neighbor_dispute_01` — La lite con il vicino

> Il vicino di pianerottolo ha messo la scarpiera fuori dalla porta. Tre settimane che non saluta più. Tua moglie dice di lasciar perdere.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥35 |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **2** · priorità **C** |
| Tag | personal, moral, humor |
| Storyline | `v16_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `knock_and_talk` — "Bussi e parli di persona"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 1m |
| Flag accesi | `resolved_neighbor` |
| Feedback educativo | *« Le piccole tensioni risolte di persona sono il vaccino contro le grandi liti legali. »* |

#### → Swipe destra (B) · `report_to_admin` — "Mail formale all'amministratore"

| | |
|---|---|
| Effetti diretti | -1M · -1R · 2m |
| Flag accesi | `escalated_neighbor` |

### `v16_cousin_business_proposal_01` — Il cugino che ha un'idea

> Tuo cugino di secondo grado ha aperto un'attività che parte male. Vuole 30.000 in prestito a tasso zero. Tua zia ti guarda con aspettativa.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥35 · patr. ≥35 |
| Peso pesca | base **4** |
| Limiti | cooldown **12** · max occorrenze **2** · priorità **B** |
| Tag | family, money, moral |
| Storyline | `v16_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `lend_cousin` — "Glieli presti, con contratto"

| | |
|---|---|
| Effetti diretti | -1M · -12P · +1R · 1y |
| Flag accesi | `lent_to_cousin` |
| Success check | base 27% · mod stat: reputation×1 · clamp 10-70% |
| ↳ Se riesce | +10P · 0m · flag: `cousin_repaid` |
| ↳ Se fallisce | -2M · -1R · 0m · flag: `cousin_lost_money`, `family_tension` |
| Feedback educativo | *« Prestare in famiglia significa accettare di perdere sia i soldi sia la persona. Sapere questo prima riduce la sorpresa, non il dolore. »* |

#### → Swipe destra (B) · `refuse_cousin` — "Spieghi che non puoi"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 2m |
| Flag accesi | `refused_cousin` |

### `v16_traffic_accident_witness_01` — L'incidente al semaforo

> Vedi un motociclista a terra dopo un tamponamento. Sei già in ritardo per una riunione. Nessuno si è fermato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età 30-65 |
| Peso pesca | base **2** |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **C** |
| Tag | personal, moral, chance_encounter |
| Storyline | `v16_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `stop_and_help` — "Ti fermi e chiami i soccorsi"

| | |
|---|---|
| Effetti diretti | +3M · +1R · 1m |
| Flag accesi | `stopped_at_accident` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le scelte morali quando nessuno ti vede sono le uniche che contano davvero. »* |

#### → Swipe destra (B) · `drive_past` — "Tiri dritto, ci pensano altri"

| | |
|---|---|
| Effetti diretti | -3M · +1P · +1S · 1m |
| Flag accesi | `drove_past_accident` |

### `v16_volunteering_request_01` — La parrocchia chiama

> Un'associazione di quartiere chiede aiuto manageriale per ristrutturare il loro doposcuola. Niente compenso, due ore alla settimana.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥48 · rep. ≥4 |
| Peso pesca | base **3** |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **C** |
| Tag | personal, community, ethical |
| Storyline | `v16_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `volunteer_skills` — "Ci vai, doni competenze"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +2R · +1S · 1y |
| Flag accesi | `community_volunteer` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« Donare competenze invece di denaro è più costoso ma costruisce capitale sociale localizzato. »* |

#### → Swipe destra (B) · `send_check` — "Mandi un assegno e basta"

| | |
|---|---|
| Effetti diretti | -3P · +1R · 1m |
| Flag accesi | `donated_to_parish` |

### `v16_old_pic_resurface_01` — La foto vecchia

> Una foto di vent'anni fa riemerge: tu, una festa privata, una posa che oggi sarebbe titolo di prima pagina. Un giornalista te la fa vedere come cortesia.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, public_figure |
| Requisiti | età ≥45 · rep. ≥6 |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | scandal, media, reputation |
| Storyline | `v16_scandal` |

**Scelte:**

#### ← Swipe sinistra (A) · `preempt_post` — "Posti tu la foto con un commento"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 6m |
| Flag accesi | `preempted_old_photo` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Una foto pubblicata da te vale 10% del danno. Una pubblicata da altri vale 100%. »* |

#### → Swipe destra (B) · `lawyer_takedown` — "Avvocati, blocco distribuzione"

| | |
|---|---|
| Effetti diretti | -1M · -4P · -2R · 6m |
| Flag accesi | `lawyered_old_photo`, `streisand_effect` |

### `v16_friend_in_government_01` — L'amico al ministero

> Un vecchio compagno di università è ora capo di gabinetto. Ti dice fuori cena: « Su quel bando, ho qualche margine. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, investor, executive |
| Requisiti | età ≥45 · patr. ≥50 |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | political, moral, risk |
| Storyline | `v16_moral` |

**Scelte:**

#### ← Swipe sinistra (A) · `ask_for_favor` — "Lasci che ti aiuti"

| | |
|---|---|
| Effetti diretti | -2M · +10P · +1R · 1y |
| Flag accesi | `used_government_friend`, `audit_risk` |
| Traiettorie | leverage: +2 |
| Feedback educativo | *« I favori non scritti hanno il peggior tasso d'interesse del mercato: zero costo iniziale, debito perenne. »* |

#### → Swipe destra (B) · `decline_help` — "« Grazie, ma vinco da solo o perdo »"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +2R · +1S · 6m |
| Flag accesi | `refused_government_help` |
| Traiettorie | ethical: +3 |

### `v16_secret_diagnosis_01` — La diagnosi che nasconde

> Diagnosi seria, prognosi incerta. Il mercato non lo sa. Il CFO non lo sa. Tua moglie sì, da ieri.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, founder, executive, investor |
| Requisiti | età ≥55 |
| Peso pesca | base **3** |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **A** |
| Tag | health, moral, personal |
| Storyline | `v16_health` |

**Scelte:**

#### ← Swipe sinistra (A) · `tell_board` — "Lo dici al board e prepari successione"

| | |
|---|---|
| Effetti diretti | +2M · -6P · +2R · 1y |
| Flag accesi | `disclosed_illness`, `succession_prepared` |
| Traiettorie | ethical: +3 · heir: +2 |
| Feedback educativo | *« Trasparenza sulla salute del leader è un patto di lungo periodo. Costa nel breve, salva nel lungo. »* |

#### → Swipe destra (B) · `hide_diagnosis` — "Tieni tutto privato"

| | |
|---|---|
| Effetti diretti | -3M · +2P · -1R · 1y |
| Flag accesi | `hidden_illness` |

### `v16_grandchild_birth_01` — Il primo nipote

> Tua nuora chiama dall'ospedale. È una bambina. Tre chili e due. La famiglia ha una terza generazione.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired, public_figure |
| Requisiti | età ≥60 · erede SÌ · nessuno: `first_grandchild_born` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | family, milestone, joy |
| Storyline | `v16_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `open_trust_fund` — "Apri un trust intestato a lei"

| | |
|---|---|
| Effetti diretti | +4M · -10P · +1R · 6m |
| Flag accesi | `first_grandchild_born`, `opened_trust_fund` |
| Traiettorie | heir: +3 · ethical: +1 |
| Feedback educativo | *« Un trust per un nipote è una lettera al futuro: dice 'ti ho pensato anche prima di conoscerti'. »* |

#### → Swipe destra (B) · `modest_celebration` — "Sei felice, ma niente strutture finanziarie"

| | |
|---|---|
| Effetti diretti | +3M · 2m |
| Flag accesi | `first_grandchild_born` |

### `v16_garden_project_01` — Il giardino abbandonato

> Hai comprato la casa con un giardino quarant'anni fa. Non l'hai mai curato davvero. Ora hai tempo, e una vaga idea di come sarebbe bello.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo, executive |
| Requisiti | età ≥65 · patr. ≥30 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, passion, place |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `redo_garden` — "Lo riprogetti da zero"

| | |
|---|---|
| Effetti diretti | +5M · -6P · +1S · 2y |
| Flag accesi | `restored_garden` |
| Feedback educativo | *« I giardini sono il modo più antico per pianificare a 10 anni: pianti adesso ciò che vedrai dopo. »* |

#### → Swipe destra (B) · `leave_garden_be` — "Lasci tutto com'è"

| | |
|---|---|
| Effetti diretti | -1M · 1m |

### `v16_old_grudge_letter_01` — Vuoi scrivere una lettera

> Pensi a una persona con cui hai rotto male trent'anni fa. Forse è ancora vivo. Forse no. Ti viene voglia di scrivere.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥68 |
| Peso pesca | base **3** · +3 se flag `broken_friendship` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, moral, legacy |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `send_letter` — "Scrivi e spedisci"

| | |
|---|---|
| Effetti diretti | +4M · 6m |
| Flag accesi | `sent_closure_letter` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Una lettera tardiva non aggiusta il passato. Aggiusta chi la scrive. »* |

#### → Swipe destra (B) · `write_dont_send` — "La scrivi e la chiudi nel cassetto"

| | |
|---|---|
| Effetti diretti | +2M · 2m |

### `v16_journalist_biographer_01` — Il biografo non autorizzato

> Una giornalista freelance sta scrivendo una biografia non autorizzata. Ha già intervistato 28 persone della tua vita.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, executive, retired, public_figure |
| Requisiti | età ≥70 · rep. ≥7 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | media, legacy, reputation |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `cooperate_biographer` — "La inviti, parli per tre giorni"

| | |
|---|---|
| Effetti diretti | +2M · -1P · +1R · 6m |
| Flag accesi | `cooperated_with_biographer` |
| Traiettorie | ethical: +1 · reputation: +1 |
| Feedback educativo | *« Una biografia con la tua voce dentro è metà autobiografia. Senza, è metà ritratto e metà arringa. »* |

#### → Swipe destra (B) · `refuse_biographer` — "Niente, esce comunque"

| | |
|---|---|
| Effetti diretti | -2M · -1R · 2m |
| Flag accesi | `refused_biographer` |

### `v16_old_employee_funeral_attend_01` — L'autista che ti accompagnava

> Il tuo autista per vent'anni è morto. La famiglia ti ha mandato un messaggio gentile, senza chiederti di venire. Sei l'unico a sapere quante volte ti ha aspettato fuori in macchina sotto la pioggia.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥72 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, memory, moral |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_to_driver_funeral` — "Vai al funerale, in fondo, in silenzio"

| | |
|---|---|
| Effetti diretti | +3M · -2P · +1R · 2m |
| Flag accesi | `honored_old_driver` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le persone che ci hanno servito in silenzio per decenni meritano un'ora di silenzio in cambio. »* |

#### → Swipe destra (B) · `send_flowers_only` — "Mandi fiori e una nota"

| | |
|---|---|
| Effetti diretti | -1M · -1P · 1m |

### `v16_pivot_company_01` — Il pivot della startup

> I dati dei primi 18 mesi dicono che il prodotto principale non funziona, ma una feature secondaria sì. Pivottare significa licenziare metà del team.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≥25 · skill ≥4 |
| Peso pesca | base **4** · +4 se flag `cashflow_pressure` |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | work, startup, strategy |
| Storyline | `v16_career` |

**Scelte:**

#### ← Swipe sinistra (A) · `pivot_aggressive` — "Pivot duro, tagli e velocità"

| | |
|---|---|
| Effetti diretti | -3M · -5P · -1R · +3S · 1y |
| Flag accesi | `pivoted_company` |
| Traiettorie | founder: +2 |
| Success check | base 35% · mod stat: skills×4, reputation×1 · clamp 15-85% |
| ↳ Se riesce | +25P · 0m · flag: `pivot_succeeded`, `founder_mythology` |
| ↳ Se fallisce | -2M · -15P · 0m · flag: `pivot_failed` |
| Feedback educativo | *« Un pivot fatto in tempo costa metà di un pivot fatto in ritardo. Un pivot non fatto costa l'azienda intera. »* |

#### → Swipe destra (B) · `stay_course` — "Tieni rotta, fai altri 6 mesi"

| | |
|---|---|
| Effetti diretti | -2M · -8P · 1y |
| Flag accesi | `stayed_course` |

### `v16_artist_request_portrait_01` — Il pittore che vuole ritrarti

> Un pittore di una certa fama ti propone di farti un ritratto. Tre mesi di sedute, e tu, dipinto, in qualche gallerie tra dieci anni.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, executive, public_figure |
| Requisiti | età ≥55 · patr. ≥50 · rep. ≥7 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | culture, legacy, reputation |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_portrait` — "Accetti, posi per il ritratto"

| | |
|---|---|
| Effetti diretti | +1M · -8P · +2R · 1y |
| Flag accesi | `had_portrait_painted` |
| Traiettorie | reputation: +2 · heir: +1 |
| Feedback educativo | *« Un ritratto è una scommessa: dura quanto chi lo guarda decide di guardarlo. »* |

#### → Swipe destra (B) · `refuse_portrait` — "Rifiuti, troppo vanitoso"

| | |
|---|---|
| Effetti diretti | +1M · 1m |
| Traiettorie | ethical: +1 |

### `v16_anonymous_threat_01` — La lettera anonima

> Lettera anonima recapitata in ufficio. Tre dettagli specifici sulla tua famiglia. Una richiesta vaga: « ci sentiamo presto ». Niente cifra.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, public_figure |
| Requisiti | età ≥45 · rep. ≥6 |
| Peso pesca | base **2** · +3 se flag `public_scandal` |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **A** |
| Tag | risk, scandal, moral |
| Storyline | `v16_scandal` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_to_police` — "Vai dalla polizia, denunci"

| | |
|---|---|
| Effetti diretti | -1M · -3P · +1S · 6m |
| Flag accesi | `reported_threat` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« I ricatti che cercano paura crescono in silenzio. Una denuncia li priva del nutrimento. »* |

#### → Swipe destra (B) · `hire_private_security` — "Sicurezza privata, niente denuncia"

| | |
|---|---|
| Effetti diretti | -2M · -10P · 1y |
| Flag accesi | `private_security_hired` |

### `v16_estate_planning_01` — Il notaio che insiste

> Il notaio ti chiama per la terza volta. Vuole strutturare il passaggio del patrimonio prima che diventi un problema fiscale per chi resta.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥68 · patr. ≥50 · nessuno: `estate_planned` |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | legacy, finance, family |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `do_estate_planning` — "Ti siedi e organizzi tutto"

| | |
|---|---|
| Effetti diretti | +2M · -8P · +1R · +1S · 1y |
| Flag accesi | `estate_planned` |
| Traiettorie | heir: +3 · ethical: +1 |
| Feedback educativo | *« Pianificare l'eredità è un atto d'amore travestito da pratica burocratica. »* |

#### → Swipe destra (B) · `delay_estate` — "« Più avanti, ho ancora tempo »"

| | |
|---|---|
| Effetti diretti | -1M · +1P · 1m |
| Flag accesi | `delayed_estate` |

### `v16_award_lifetime_01` — Premio alla carriera

> Un'associazione di settore ti ha scelto per il premio alla carriera. C'è la cena di gala. C'è il discorso da preparare.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, executive, retired, public_figure |
| Requisiti | età ≥68 · rep. ≥8 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | legacy, reputation, milestone |
| Storyline | `v16_legacy` |

**Scelte:**

#### ← Swipe sinistra (A) · `honest_speech` — "Discorso onesto, anche sugli errori"

| | |
|---|---|
| Effetti diretti | +3M · -2P · +3R · +1S · 6m |
| Flag accesi | `received_lifetime_award`, `honest_lifetime_speech` |
| Traiettorie | ethical: +2 · reputation: +2 |
| Feedback educativo | *« Un premio ricevuto con un discorso onesto vale dieci premi ricevuti con un discorso lucido. »* |

#### → Swipe destra (B) · `standard_speech` — "Ringraziamenti standard, niente rischi"

| | |
|---|---|
| Effetti diretti | +1M · -2P · +1R · 6m |
| Flag accesi | `received_lifetime_award` |

### `v16_old_advisor_warning_01` — L'avvertimento del vecchio consulente

> Il consulente che ti segue da trent'anni ti chiede un caffè fuori orario. « Stai accentrando troppo. Quando manchi tu, manca tutto. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | ceo, investor, executive |
| Requisiti | età ≥55 · patr. ≥60 · almeno uno: `centralized_control`, `centralized_family_control`, `centralized_heir_control` |
| Peso pesca | base **4** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | finance, warning, callback |
| Storyline | `v16_warning` |

**Scelte:**

#### ← Swipe sinistra (A) · `delegate_more` — "Mappi le tue funzioni e deleghi 40%"

| | |
|---|---|
| Effetti diretti | +3M · -4P · +1R · +1S · 1y |
| Flag accesi | `delegated_management` |
| Flag spenti | `centralized_control` |
| Traiettorie | ethical: +1 · heir: +2 |
| Feedback educativo | *« Delegare è il modo più adulto di costruire qualcosa che ti sopravviva. »* |

#### → Swipe destra (B) · `stay_centralized` — "« Funziona così, non si tocca »"

| | |
|---|---|
| Effetti diretti | -1M · +2P · -1R · 6m |
| Flag accesi | `doubled_down_control` |

### `v16_recurring_dream_01` — Il sogno che torna

> Un sogno che si ripete da tre mesi: una stanza che non ricordi, una porta che non apri. Ti svegli stanco anche dopo otto ore.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥50 |
| Peso pesca | base **2** · +3 se mentalHealth <= 5 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **C** |
| Tag | personal, mental_health, introspection |
| Storyline | `v16_introspection` |

**Scelte:**

#### ← Swipe sinistra (A) · `try_therapy` — "Prenoti uno psicanalista, mai fatto prima"

| | |
|---|---|
| Effetti diretti | +4M · -4P · +1S · 1y |
| Flag accesi | `started_therapy` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le cose che si ripetono di notte sono spesso scelte che hai rimandato di giorno. »* |

#### → Swipe destra (B) · `ignore_dream` — "« È solo un sogno, passerà »"

| | |
|---|---|
| Effetti diretti | -1M · 2m |


---

## Pack 17 — Infanzia espansa

> 18 carte per la fase dynastic_childhood (0-13 anni): piccole scelte che fondano il carattere, ricordi che torneranno come callback decenni dopo. Più 15 bonus di qualità per altre fasi, pensati per emergere solo nel contesto giusto.

**File:** `src/content/dynasty_ceo_block_17_childhood_bonus.json` · **32 carte**

### `child_first_lie_01` — La prima bugia

> Hai rotto un vaso. Hai sette anni. Tua madre chiede chi è stato. C'è il gatto in salotto.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 5-9 |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, moral, foundation |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `confess_truth` — "Confessi subito"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 6m |
| Flag accesi | `learned_honesty_young` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« I bambini che imparano a ammettere gli errori presto pagano meno scuse pubbliche a quarant'anni. »* |

#### → Swipe destra (B) · `blame_cat` — "« È stato il gatto »"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 6m |
| Flag accesi | `learned_to_deflect_young` |

### `child_sport_or_books_01` — Pomeriggio in campo o in biblioteca

> Ti iscrivono a un dopo-scuola. Devi scegliere: calcio con i compagni o biblioteca con la maestra del paese.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 7-12 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, formation |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `choose_sport` — "Calcio in oratorio"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 1y |
| Flag accesi | `sporty_kid`, `social_kid` |

#### → Swipe destra (B) · `choose_books` — "Biblioteca, ore tranquille"

| | |
|---|---|
| Effetti diretti | +1M · +2S · 1y |
| Flag accesi | `bookish_kid` |
| Traiettorie | founder: +1 |

### `child_sick_grandparent_01` — Il nonno in ospedale

> Il nonno è ricoverato. I tuoi ti chiedono se vuoi andare a trovarlo: dicono che potrebbe non riconoscerti più.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 8-13 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, family, moral |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `visit_grandpa` — "Vai a trovarlo"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 6m |
| Flag accesi | `visited_dying_grandpa` |
| Traiettorie | ethical: +1 · heir: +1 |
| Feedback educativo | *« I bambini che incontrano la morte da vicino imparano a misurare il tempo prima dei loro coetanei. »* |

#### → Swipe destra (B) · `stay_home` — "Resti a casa, hai paura"

| | |
|---|---|
| Effetti diretti | -1M · 2m |

### `child_school_play_01` — La recita scolastica

> La maestra cerca un protagonista per la recita di fine anno. Le scenografie sono piccole, i genitori in platea sono tanti.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 6-11 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | childhood, school, performance |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_lead_role` — "Alzi la mano"

| | |
|---|---|
| Effetti diretti | +1M · +2R · +1S · 6m |
| Flag accesi | `stage_confident_kid` |
| Traiettorie | reputation: +1 |

#### → Swipe destra (B) · `hide_in_chorus` — "Stai nel coro, dietro"

| | |
|---|---|
| Effetti diretti | +1S · 6m |
| Flag accesi | `shy_kid` |

### `child_summer_holiday_01` — L'estate dai parenti

> I tuoi partono per lavoro. Puoi passare l'estate dai nonni in campagna o dagli zii in città.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 6-12 |
| Peso pesca | base **5** |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **C** |
| Tag | childhood, family, summer |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `country_summer` — "Nonni in campagna"

| | |
|---|---|
| Effetti diretti | +3M · +1S · 6m |
| Flag accesi | `country_summers` |

#### → Swipe destra (B) · `city_summer` — "Zii in città"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +2S · 6m |
| Flag accesi | `urban_summers` |

### `child_money_pocket_01` — La paghetta

> I tuoi iniziano a darti una paghetta settimanale. Ti dicono: « Spendila o mettila da parte, ma decidi tu. »

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 8-13 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, money, foundation |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `save_pocket` — "La metti da parte in un barattolo"

| | |
|---|---|
| Effetti diretti | +2P · +2S · 1y |
| Flag accesi | `early_saver` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« Il primo barattolo di monete a otto anni è il primo esercizio di compounding della vita. »* |

#### → Swipe destra (B) · `spend_pocket` — "La spendi in figurine"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 6m |
| Flag accesi | `early_spender` |

### `child_father_business_visit_01` — L'ufficio di papà

> Tuo padre ti porta in ufficio per la prima volta. Telefoni, segretarie, riunioni che non capisci. Ti annoi o sei affascinato?

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 8-13 · patr. ≥18 |
| Peso pesca | base **4** · +3 se patrimony >= 35 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, family, business |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `fascinated_by_office` — "Resti incantato"

| | |
|---|---|
| Effetti diretti | +1R · +2S · 6m |
| Flag accesi | `business_curious_kid` |
| Traiettorie | founder: +1 · corporate: +1 |

#### → Swipe destra (B) · `bored_by_office` — "Ti annoi, vuoi andare via"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 6m |
| Flag accesi | `business_indifferent_kid` |

### `child_classroom_test_01` — Il compito in classe

> Verifica di matematica. Il tuo vicino di banco ha lasciato il foglio scoperto. Sai che ha studiato di più di te.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 9-13 |
| Peso pesca | base **5** |
| Limiti | cooldown **3** · max occorrenze **2** · priorità **C** |
| Tag | childhood, school, moral |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `do_your_test` — "Fai il tuo, anche se peggio"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 6m |
| Flag accesi | `honest_in_school` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `copy_test` — "Copi qualcosa"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `copied_in_school` |

### `child_new_kid_class_01` — La compagna nuova

> Una bambina arriva a metà anno. Parla con accento del sud, vestita male. Gli altri ridono. Lei aspetta che qualcuno la guardi.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 7-12 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | childhood, school, social |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `befriend_new_kid` — "Le offri il tuo panino"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 6m |
| Flag accesi | `befriended_outsider_kid` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `ignore_new_kid` — "Stai con gli altri"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `ignored_outsider_kid` |

### `child_fight_in_yard_01` — Botte in cortile

> Un compagno ti spinge. Cadi nel fango davanti a tutti. La maestra non ha visto.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 8-12 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | childhood, conflict |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `push_back` — "Lo spingi anche tu"

| | |
|---|---|
| Effetti diretti | +1M · -1R · +1S · 2m |
| Flag accesi | `stood_ground_young` |

#### → Swipe destra (B) · `let_it_go_kid` — "Ti rialzi e basta"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 2m |
| Flag accesi | `self_contained_kid` |

### `child_parents_argument_01` — Litigano in cucina

> Da camera tua senti i tuoi litigare. Voci alte, una porta sbattuta. Domani fingeranno che non sia successo.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 7-13 |
| Peso pesca | base **4** |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **B** |
| Tag | childhood, family, moral |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `pretend_sleeping` — "Fingi di dormire"

| | |
|---|---|
| Effetti diretti | -2M · +1S · 6m |
| Flag accesi | `learned_to_observe_silent` |

#### → Swipe destra (B) · `knock_on_door` — "Esci e li interrompi"

| | |
|---|---|
| Effetti diretti | +1S · 2m |
| Flag accesi | `dared_to_intervene_young` |
| Traiettorie | ethical: +1 |

### `child_birthday_party_01` — La festa di compleanno

> Festa di un compagno ricco. Casa grande, animatore, piscina. Un bambino della tua classe non è stato invitato. Lo sai.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 7-12 |
| Peso pesca | base **4** |
| Limiti | cooldown **3** · max occorrenze **2** · priorità **C** |
| Tag | childhood, social |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `tell_uninvited` — "Non dici niente, ti diverti"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 2m |

#### → Swipe destra (B) · `skip_party` — "Trovi una scusa, non ci vai"

| | |
|---|---|
| Effetti diretti | -1R · +1S · 2m |
| Flag accesi | `chose_solidarity_young` |
| Traiettorie | ethical: +2 |

### `child_lost_in_market_01` — Perso al mercato

> Distrazione di un attimo. Tua madre non c'è più. Il mercato è enorme, la mano vuota.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 5-10 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | childhood, fear |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `ask_stranger` — "Chiedi aiuto a una signora"

| | |
|---|---|
| Effetti diretti | +1M · +2S · 2m |
| Flag accesi | `learned_to_ask_help` |

#### → Swipe destra (B) · `stay_still` — "Resti fermo dove sei"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 2m |
| Flag accesi | `learned_patience_young` |

### `child_pet_death_01` — La morte del cane

> Il cane di casa è vecchio. Lo trovi steso vicino al divano una mattina. Non si muove.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 8-13 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, loss |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `ask_to_bury_pet` — "Chiedi di seppellirlo in giardino"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 2m |
| Flag accesi | `first_grief_processed` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La prima perdita ricordata fonda il modo in cui da adulti si guarda all'ineluttabile. »* |

#### → Swipe destra (B) · `hide_in_room_pet` — "Ti chiudi in camera"

| | |
|---|---|
| Effetti diretti | -2M · 2m |
| Flag accesi | `first_grief_avoided` |

### `child_neighborhood_kids_01` — I ragazzi del cortile

> I ragazzi più grandi del cortile ti propongono di entrare nel loro gruppo. Devi fare una cosa stupida per essere accettato: scrivere un insulto sul muro della scuola.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 10-13 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, social, moral |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `do_the_dare` — "Lo fai, ridi con loro"

| | |
|---|---|
| Effetti diretti | +1M · -1R · 2m |
| Flag accesi | `did_peer_pressure_dare` |

#### → Swipe destra (B) · `refuse_dare` — "Rifiuti, te ne vai"

| | |
|---|---|
| Effetti diretti | +1R · +1S · 2m |
| Flag accesi | `resisted_peer_pressure` |
| Traiettorie | ethical: +2 |

### `child_sibling_share_01` — L'ultimo biscotto

> Resta un biscotto al cioccolato. Tua sorella minore lo vuole. Tu anche.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 5-10 |
| Peso pesca | base **3** |
| Limiti | cooldown **4** · max occorrenze **2** · priorità **C** |
| Tag | childhood, family, moral |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `share_cookie` — "Lo dividete a metà"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 1m |
| Flag accesi | `learned_to_share_young` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `take_cookie` — "Lo prendi tutto"

| | |
|---|---|
| Effetti diretti | -1R · 1m |

### `child_grandma_recipe_01` — La ricetta della nonna

> La nonna ti chiama in cucina. Vuole insegnarti a fare la pasta a mano. Ti ricorderai questa scena per sempre, ma ora non lo sai.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 7-12 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | childhood, family |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_learn_pasta` — "Resti tutto il pomeriggio"

| | |
|---|---|
| Effetti diretti | +2M · +1S · 6m |
| Flag accesi | `learned_from_grandma` |
| Traiettorie | heir: +1 · ethical: +1 |

#### → Swipe destra (B) · `run_play_outside` — "Scappi a giocare fuori"

| | |
|---|---|
| Effetti diretti | +1M · 2m |

### `child_found_money_01` — I venti euro sul marciapiede

> Vedi una banconota da 20 € per terra, vicino al bancomat. Una signora si sta allontanando. Nessuno guarda.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood |
| Status richiesto | child |
| Requisiti | età 8-13 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | childhood, moral, money |
| Storyline | `child_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `return_money_lady` — "Corri dietro alla signora"

| | |
|---|---|
| Effetti diretti | +2M · +1R · +1S · 1m |
| Flag accesi | `returned_money_kid` |
| Traiettorie | ethical: +2 · reputation: +1 |

#### → Swipe destra (B) · `keep_money_kid` — "La metti in tasca"

| | |
|---|---|
| Effetti diretti | -1M · +1P · 1m |
| Flag accesi | `kept_found_money_kid` |

### `bonus_v17_old_friend_wedding_01` — Il matrimonio del vecchio amico

> Un amico storico si sposa. Ti ha chiesto di fare un discorso. Hai una settimana per prepararti — o per inventare una scusa.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo, investor |
| Requisiti | età 32-50 · almeno uno: `uni_friend_bonded`, `befriended_outsider_kid`, `had_first_paycheck`, `stable_partner` |
| Peso pesca | base **3** |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **C** |
| Tag | personal, friendship |
| Storyline | `bonus_friendship` |

**Scelte:**

#### ← Swipe sinistra (A) · `prepare_real_speech` — "Prepari un discorso vero"

| | |
|---|---|
| Effetti diretti | +3M · -2P · +2R · +1S · 6m |
| Flag accesi | `gave_wedding_speech` |
| Traiettorie | ethical: +1 · reputation: +1 |

#### → Swipe destra (B) · `skip_wedding` — "« Impegno di lavoro, perdonami »"

| | |
|---|---|
| Effetti diretti | -2M · +1P · -1R · +1S · 2m |
| Flag accesi | `skipped_friend_wedding` |

### `bonus_v17_aging_parent_care_01` — Tua madre non riconosce più i nomi

> Diagnosi confermata. Demenza degenerativa. Una RSA di livello, oppure tu che riduci gli impegni.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età 50-70 |
| Peso pesca | base **4** · +2 se patrimony >= 50 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **B** |
| Tag | family, moral, care |
| Storyline | `bonus_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `best_care_mother` — "RSA migliore, vai spesso"

| | |
|---|---|
| Effetti diretti | -1M · -14P · +1R · 2y |
| Flag accesi | `honored_aging_parent` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Curare un genitore che dimentica chi siamo è una delle poche cose che il denaro può rendere meno difficili. »* |

#### → Swipe destra (B) · `reduce_work_mother` — "Riduci lavoro, te ne occupi tu"

| | |
|---|---|
| Effetti diretti | +1M · -6P · +1R · -1S · 2y |
| Flag accesi | `caregiver_role`, `honored_aging_parent` |
| Traiettorie | ethical: +3 · heir: +1 |

### `bonus_v17_kid_callback_recipe_01` — La pasta della nonna, vent'anni dopo

> Sabato pomeriggio. Hai voglia di pasta fatta a mano. Ti scopri a impastare con gli stessi gesti di tua nonna. Le mani le hai imparate da lei, non sapevi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥45 · tutti: `learned_from_grandma` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, callback, memory |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `teach_heir_pasta` — "Chiami chi ami in cucina"

| | |
|---|---|
| Effetti diretti | +4M · +1S · 6m |
| Flag accesi | `passed_grandma_recipe` |
| Traiettorie | ethical: +2 · heir: +2 |
| Feedback educativo | *« Le ricette di famiglia sono il primo know-how che ogni dinastia trasmette, di solito senza accorgersene. »* |

#### → Swipe destra (B) · `cook_alone` — "Cucini in silenzio, da solo"

| | |
|---|---|
| Effetti diretti | +2M · 6m |

### `bonus_v17_callback_returned_money_01` — Il portafoglio del bambino

> Cammini in centro. Un bambino lascia cadere il portafoglio del padre, non se ne accorge. La signora di quarant'anni fa, quella delle 20 €, ti torna in mente.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥50 · tutti: `returned_money_kid` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, callback, moral |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `return_wallet_now` — "Corri dietro al bambino"

| | |
|---|---|
| Effetti diretti | +3M · +1R · 1m |
| Flag accesi | `closed_moral_circle` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Alcuni momenti chiudono cerchi che non sapevi di aver aperto. »* |

#### → Swipe destra (B) · `let_someone_else_handle` — "Continui a camminare"

| | |
|---|---|
| Effetti diretti | -2M · 1m |

### `bonus_v17_unexpected_gift_01` — Il regalo inaspettato

> Pacco a casa. Bottiglia di vino raro, scritta a mano: « Per averti incrociato anni fa. R. ». Non hai idea di chi sia R.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo |
| Requisiti | età 30-55 |
| Peso pesca | base **2** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **C** |
| Tag | personal, humor |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `open_and_enjoy` — "Apri la bottiglia stasera"

| | |
|---|---|
| Effetti diretti | +3M · 1m |
| Flag accesi | `mystery_gift_enjoyed` |

#### → Swipe destra (B) · `investigate_sender` — "Cerchi chi è R."

| | |
|---|---|
| Effetti diretti | +1M · +2S · 2m |
| Flag accesi | `mystery_gift_investigated` |

### `bonus_v17_morning_run_revelation_01` — La rivelazione delle 6 del mattino

> Corsa all'alba in un parco vuoto. Una cosa che cercavi di capire da mesi ti diventa chiarissima in cinque secondi. Lo sai cosa devi fare.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo |
| Requisiti | età 38-58 · skill ≥4 |
| Peso pesca | base **3** · +4 se mentalHealth <= 4 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | personal, epiphany |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `act_on_epiphany` — "Lo metti in pratica la settimana dopo"

| | |
|---|---|
| Effetti diretti | +3M · -3P · +1R · +2S · 1y |
| Flag accesi | `epiphany_executed` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Le decisioni che sembrano arrivare in cinque secondi sono il risultato di mesi di attenzione inconsapevole. »* |

#### → Swipe destra (B) · `shrug_off_epiphany` — "Pensi sia stato il caffè"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 2m |
| Flag accesi | `epiphany_ignored` |

### `bonus_v17_silent_partner_appears_01` — Il socio silenzioso si rivela

**Avvocato Brunner** *(Per conto di terzi)*

> « Esiste un socio occulto che detiene il 4% della sua società da quindici anni. Prestanome. Vuole rivelarsi. È un ex compagno di università. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, investor |
| Requisiti | età ≥45 · patr. ≥50 · almeno uno: `bootstrapped_company`, `startup_founded`, `cofounder_joined` |
| Peso pesca | base **3** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **B** |
| Tag | finance, trust, callback |
| Storyline | `bonus_finance` |

**Scelte:**

#### ← Swipe sinistra (A) · `welcome_silent_partner` — "Lo accogli ufficialmente"

| | |
|---|---|
| Effetti diretti | +1M · -3P · +2R · 1y |
| Flag accesi | `silent_partner_revealed` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `buyout_silent_partner` — "Lo liquidi al valore corrente"

| | |
|---|---|
| Effetti diretti | -1M · -12P · -1R · +1S · 6m |
| Flag accesi | `silent_partner_bought_out` |

### `bonus_v17_radio_interview_01` — L'intervista alla radio

> Radio nazionale, ora di punta. La conduttrice ti spara una domanda velenosa al terzo minuto. Hai tre secondi per scegliere il tono.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, public_figure |
| Requisiti | età ≥45 · rep. ≥6 |
| Peso pesca | base **4** |
| Limiti | cooldown **5** · max occorrenze **3** · priorità **C** |
| Tag | work, media, reputation |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `answer_honestly_radio` — "Rispondi con sincerità, anche se costa"

| | |
|---|---|
| Effetti diretti | +1M · +2R · +1S · 1m |
| Flag accesi | `honest_radio_interview` |
| Traiettorie | ethical: +2 · reputation: +2 |
| Success check | base 50% · mod stat: skills×3, reputation×3 · clamp 25-90% |
| ↳ Se riesce | +2R · 0m · flag: `went_viral_positive` |
| ↳ Se fallisce | -2R · 0m · flag: `controversial_quote` |

#### → Swipe destra (B) · `deflect_radio` — "Devii con frase preconfezionata"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 1m |
| Flag accesi | `deflected_interview` |

### `bonus_v17_tax_amnesty_01` — L'amnistia fiscale

> Il governo apre una voluntary disclosure: paghi il 25% di sanzione, rimetti tutto in chiaro, niente penale. La finestra dura tre mesi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | patr. ≥50 · almeno uno: `used_offshore_scheme`, `audit_risk`, `leveraged`, `hidden_wealth_loss` |
| Peso pesca | base **5** · +5 se flag `used_offshore_scheme` |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **B** |
| Tag | finance, tax, moral |
| Storyline | `bonus_finance` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_amnesty` — "Aderisci, paghi e regolarizzi"

| | |
|---|---|
| Effetti diretti | +4M · -16P · +1R · +1S · 1y |
| Flag accesi | `tax_regularized` |
| Flag spenti | `used_offshore_scheme`, `audit_risk`, `hidden_wealth_loss` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Le voluntary disclosure costano sull'istante e risparmiano nei vent'anni dopo. Quasi sempre il netto è positivo. »* |

#### → Swipe destra (B) · `skip_amnesty` — "Lasci passare la finestra"

| | |
|---|---|
| Effetti diretti | -2M · +5P · 2m |
| Flag accesi | `skipped_tax_amnesty` |

### `bonus_v17_kid_in_news_01` — L'erede sui giornali

> Tuo figlio finisce in un articolo di gossip: foto in una festa, accanto a una persona controversa. Niente di illegale, ma il cognome è il tuo.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | età ≥50 · rep. ≥6 · erede SÌ |
| Peso pesca | base **3** |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | family, heir, media |
| Storyline | `bonus_family` |

**Scelte:**

#### ← Swipe sinistra (A) · `protect_heir_publicly` — "Lo difendi in conferenza stampa"

| | |
|---|---|
| Effetti diretti | +1M · -3P · 6m |
| Flag accesi | `defended_heir_publicly` |
| Traiettorie | heir: +2 |

#### → Swipe destra (B) · `talk_to_heir_private` — "Lo affronti in privato"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +1S · 2m |
| Flag accesi | `spoke_heir_privately` |
| Traiettorie | heir: +1 · ethical: +1 |

### `bonus_v17_real_estate_temptation_01` — Il complesso turistico

> Un broker ti propone una quota in un complesso turistico in costruzione su una costa protetta. Rendimento promesso: 18% annuo. Il permesso edilizio è « in fase di accelerazione ».

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | età ≥42 · patr. ≥60 |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **B** |
| Tag | finance, real_estate, risk |
| Storyline | `bonus_finance` |

**Scelte:**

#### ← Swipe sinistra (A) · `invest_complex` — "Investi 15 quote"

| | |
|---|---|
| Effetti diretti | -1M · -15P · +1S · 1y |
| Flag accesi | `resort_investor` |
| Success check | base 20% · mod stat: skills×3, socialClass×2 · clamp 10-80% |
| ↳ Se riesce | +38P · +1R · 0m · flag: `resort_paid_off` |
| ↳ Se fallisce | -8P · -3R · 0m · flag: `resort_blocked`, `audit_risk` |

#### → Swipe destra (B) · `decline_complex` — "Rifiuti, le coste non si toccano"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 2m |
| Flag accesi | `refused_coastal_speculation` |
| Traiettorie | ethical: +2 |

### `bonus_v17_late_career_pivot_01` — L'occasione di cambiare tutto

> Una università di provincia ti propone una cattedra a tempo parziale. Stipendio dimezzato, prestigio diverso, gli inverni in pace.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | executive, manager |
| Requisiti | età 48-60 |
| Peso pesca | base **3** · +4 se mentalHealth <= 4 |
| Limiti | cooldown **15** · max occorrenze **1** · priorità **B** |
| Tag | work, career, pivot |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_chair` — "Accetti, prendi la cattedra"

| | |
|---|---|
| Effetti diretti | +4M · -8P · +2R · +2S · 2y |
| Flag accesi | `took_academic_pivot` |
| Flag spenti | `burnout_risk` |
| Traiettorie | ethical: +2 · reputation: +1 |
| Feedback educativo | *« Il pivot tardivo è raro perché richiede di amputare un'identità per costruirne un'altra. »* |

#### → Swipe destra (B) · `refuse_chair` — "Resti dove sei"

| | |
|---|---|
| Effetti diretti | -1M · +4P · 6m |

### `bonus_v17_old_letter_found_01` — La lettera mai spedita

> Riordinando lo studio trovi una busta intestata a una persona che non vedi da trent'anni. La scrivesti dopo un litigio, non la spedisti mai. La rileggi: avevi ragione, ma a metà.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥65 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | personal, memory |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `send_belated` — "La spedisci comunque"

| | |
|---|---|
| Effetti diretti | +3M · 2m |
| Flag accesi | `sent_belated_letter` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le scuse tardive valgono come quelle puntuali, solo che pesano di più per chi le riceve. »* |

#### → Swipe destra (B) · `burn_letter` — "La bruci nel caminetto"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 1m |
| Flag accesi | `burned_old_letter` |

### `bonus_v17_callback_train_widow_01` — Una donna in nero al funerale

> Funerale di una conoscente del Rotary. Una signora anziana ti si avvicina: « Sono la vedova di Vincenzo. Mio marito mi parlava di lei. Diceva che aveva la pazienza giusta. »

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥65 · tutti: `inherited_from_stranger` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, callback |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `spend_time_widow` — "Le offri un caffè dopo"

| | |
|---|---|
| Effetti diretti | +3M · +1R · 6m |
| Flag accesi | `met_vincenzo_widow` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `polite_goodbye_widow` — "Le stringi la mano e vai"

| | |
|---|---|
| Effetti diretti | 1m |


---

## Pack 18 — Adolescenza, declino, bonus

> Riempie le fasi più trascurate del gioco: 12 schede adolescenza (14-18) per dare densità alla formazione del carattere, 8 schede declino (80+) per non lasciare gli ultimi anni vuoti, e 15 schede bonus rare attivate da combinazioni di flag/stat specifiche.

**File:** `src/content/dynasty_ceo_block_18_adolescence_decline_bonus.json` · **34 carte**

### `adol_first_party_01` — La prima festa senza adulti

> Casa di un compagno, genitori fuori per il weekend. Birra, musica troppo alta, qualcuno con erba in tasca. Hai 15 anni e non sai cosa farne di queste tre ore.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 14-17 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, social |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_lucid` — "Resti lucido, parli con tutti"

| | |
|---|---|
| Effetti diretti | +2M · +1R · +1S · 2m |
| Flag accesi | `stayed_lucid_first_party` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Stare lucidi quando tutti gli altri si ottundono è una skill che a 40 anni vale un consiglio d'amministrazione. »* |

#### → Swipe destra (B) · `try_everything` — "Provi tutto, ridendo"

| | |
|---|---|
| Effetti diretti | +1M · +1R · 2m |
| Flag accesi | `tried_everything_young` |

### `adol_career_choice_pressure_01` — Liceo classico o scientifico

> Iscrizioni in chiusura. Tuo padre tifa scientifico, la nonna dice classico, tu non sai. La professoressa ti consiglia di fidarti del tuo stomaco.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 14-15 |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, school, foundation |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `choose_classico` — "Liceo classico"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +2S · 1y |
| Flag accesi | `did_classico` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `choose_scientifico` — "Liceo scientifico"

| | |
|---|---|
| Effetti diretti | +1M · +2S · 1y |
| Flag accesi | `did_scientifico` |
| Traiettorie | founder: +1 |

### `adol_first_kiss_01` — Il primo bacio

> Lui (o lei) ti aspetta fuori scuola. Quattro mesi di sguardi, poi un pomeriggio di pioggia.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 14-17 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | adolescence, romance |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_for_it` — "Ti lasci andare"

| | |
|---|---|
| Effetti diretti | +3M · +1R · 2m |
| Flag accesi | `first_kiss_done` |

#### → Swipe destra (B) · `hesitate_kiss` — "Esiti, perdi il momento"

| | |
|---|---|
| Effetti diretti | -2M · +1S · 2m |
| Flag accesi | `missed_first_kiss` |

### `adol_part_time_summer_01` — Il lavoretto estivo

> Estate. Un bar di paese cerca camerieri per due mesi. Paga sotto il minimo, mance buone, sveglia alle 7.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 15-18 |
| Peso pesca | base **5** |
| Limiti | cooldown **2** · max occorrenze **2** · priorità **C** |
| Tag | adolescence, work, money |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_summer_job` — "Accetti il lavoro"

| | |
|---|---|
| Effetti diretti | +4P · +2S · 6m |
| Flag accesi | `did_summer_job` |
| Feedback educativo | *« Il primo lavoro a 16 anni insegna la differenza fra prezzo e valore in modo che la teoria non riuscirà mai. »* |

#### → Swipe destra (B) · `study_summer` — "Studi per recuperare"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 6m |
| Flag accesi | `studied_summer` |

### `adol_social_media_01` — Il primo post virale

> Un tuo video casuale ha 47.000 visualizzazioni in 24 ore. I commenti sono per metà entusiasti, per metà cattivi. La scuola domani.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 14-18 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | adolescence, media, reputation |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `keep_creating` — "Continui, ne fai un'abitudine"

| | |
|---|---|
| Effetti diretti | +1M · +2R · +1S · 6m |
| Flag accesi | `teen_content_creator` |
| Traiettorie | reputation: +1 |

#### → Swipe destra (B) · `delete_post` — "Lo cancelli, vergognoso"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 2m |
| Flag accesi | `deleted_viral_post` |

### `adol_breakup_01` — La fine della prima storia

> Tre messaggi per dirti che è finita. Lo sapevi da settimane, ma sentirlo scritto fa più male di quanto pensassi.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 15-18 · almeno uno: `first_kiss_done` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, romance, loss |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `process_grief_teen` — "Pianti, ne parli con un amico"

| | |
|---|---|
| Effetti diretti | +2M · +1S · 6m |
| Flag accesi | `processed_first_breakup` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `bury_grief` — "Fai finta di niente, vai avanti"

| | |
|---|---|
| Effetti diretti | -2M · +1R · +1S · 2m |
| Flag accesi | `buried_first_breakup` |

### `adol_rebel_against_father_01` — Lo scontro con tuo padre

> Sei a tavola. Lui dice una cosa che ti fa scoppiare. Per la prima volta non abbassi gli occhi, gli rispondi a voce alta.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 15-18 |
| Peso pesca | base **5** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, family, conflict |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `stand_ground_father` — "Difendi la tua posizione"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +2S · 2m |
| Flag accesi | `confronted_father` |
| Traiettorie | ethical: +1 · founder: +1 |

#### → Swipe destra (B) · `apologize_to_father` — "Ti scusi, lasci stare"

| | |
|---|---|
| Effetti diretti | -2M · 2m |
| Flag accesi | `bowed_to_father` |

### `adol_failed_test_01` — Bocciato alla maturità simulata

> Simulazione di maturità. Hai studiato. Pensavi di andare bene. Voto sotto la sufficienza, davanti a tutti.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 17-18 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, school, failure |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `double_study` — "Tre mesi di studio matto"

| | |
|---|---|
| Effetti diretti | -1M · +1R · +3S · 6m |
| Flag accesi | `recovered_from_school_failure` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« La capacità di rispondere a un primo fallimento misurabile predice la traiettoria adulta meglio dei voti pre-fallimento. »* |

#### → Swipe destra (B) · `give_up_school` — "Mollare, tanto è andata"

| | |
|---|---|
| Effetti diretti | -2M · -1R · 6m |
| Flag accesi | `gave_up_after_failure` |

### `adol_political_awakening_01` — Il corteo per il clima

> Venerdì mattina, corteo studentesco. La preside ha annunciato assenze ingiustificate per chi va.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 15-18 |
| Peso pesca | base **3** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | adolescence, political, moral |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `join_march` — "Vai al corteo"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +1S · 1m |
| Flag accesi | `politically_active_teen` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `skip_march` — "Vai a scuola, è solo retorica"

| | |
|---|---|
| Effetti diretti | +1S · 1m |
| Flag accesi | `political_skeptic_teen` |

### `adol_friend_in_trouble_01` — L'amico nei guai

> Tuo migliore amico ti racconta che ha rubato qualcosa al supermercato per scommessa. Ora il padre lo sa e lo sta cercando.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 15-18 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, moral, friendship |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `hide_friend` — "Lo nascondi a casa tua"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 2m |
| Flag accesi | `protected_friend_teen` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `convince_to_confess` — "Lo convinci a confessare"

| | |
|---|---|
| Effetti diretti | +1M · +1R · +2S · 2m |
| Flag accesi | `uni_friend_bonded` |
| Traiettorie | ethical: +2 |

### `adol_driving_license_01` — La patente al primo colpo

> Esame di guida. Le mani sudate, l'istruttore con la matita sul foglio. Tre minuti d'esame valgono mille ore di lezioni.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 17-18 |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | adolescence, milestone |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `pass_calmly` — "Ti concentri e passi"

| | |
|---|---|
| Effetti diretti | +2M · -1P · +2S · 1m |
| Flag accesi | `got_license_first_try` |

#### → Swipe destra (B) · `panic_fail` — "Vai in panico, bocciato"

| | |
|---|---|
| Effetti diretti | -2M · -2P · -1R · +1S · 6m |
| Flag accesi | `failed_license_first` |
| Feedback educativo | *« Le bocciature alla guida insegnano una verità che il liceo non insegna: a volte sapere non basta, bisogna anche reggere la pressione. »* |

### `adol_choose_university_01` — La domanda di ammissione

> Domanda di iscrizione universitaria. La famiglia spinge per una facoltà solida. Tu hai in mano i pieghevoli di Ingegneria ed Economia. Oppure salti tutto e inizi a lavorare adesso.

| Campo | Valore |
|---|---|
| Fasi di vita | adolescence |
| Status richiesto | student |
| Requisiti | età 17-18 |
| Peso pesca | base **6** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | adolescence, school, future |
| Storyline | `adol_formation` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_university` — "Iscriviti, fai un percorso lungo"

| | |
|---|---|
| Effetti diretti | -3P · +1R · +3S · 6m |
| Flag accesi | `went_university` |
| Traiettorie | founder: +1 · corporate: +1 |

#### → Swipe destra (B) · `skip_university` — "Salti l'università, inizi a lavorare"

| | |
|---|---|
| Effetti diretti | -1M · +4P · -2R · +1S · 6m |
| Flag accesi | `skipped_university` |

### `decline_lucid_morning_01` — Una mattina lucida, a 82 anni

> Ti svegli, e oggi sei completamente lucido. Ti ricordi tutto: i nomi, le date, gli odori. È raro, ormai. Sai che durerà poche ore.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor |
| Requisiti | età ≥80 |
| Peso pesca | base **5** |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **B** |
| Tag | decline, old_age, memory |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `call_someone_important` — "Chiami qualcuno a cui devi parlare"

| | |
|---|---|
| Effetti diretti | +4M · +1R · 1m |
| Flag accesi | `used_lucid_morning` |
| Traiettorie | ethical: +2 · heir: +1 |
| Feedback educativo | *« Le finestre di lucidità in vecchiaia sono come finestre di liquidità: si capiscono solo quando si è già perso il momento. »* |

#### → Swipe destra (B) · `write_memory_decline` — "Scrivi un ricordo prima che sfumi"

| | |
|---|---|
| Effetti diretti | +3M · +1S · 2m |
| Flag accesi | `wrote_lucid_memory` |
| Traiettorie | ethical: +1 |

### `decline_old_employee_visit_01` — Il vecchio dipendente che torna

> Bussa alla porta una donna sessantenne. « Lei non si ricorderà di me. Sono Anna. Lavoravo nel suo ufficio. Volevo solo dirle che siamo riusciti grazie a quella conversazione del 1994. »

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired |
| Requisiti | età ≥80 · almeno uno: `retained_key_employee`, `honored_old_teacher`, `gave_eulogy_for_mentor` |
| Peso pesca | base **18** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | decline, old_age, callback |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `invite_anna_in` — "La inviti a entrare"

| | |
|---|---|
| Effetti diretti | +5M · +1R · 6m |
| Flag accesi | `received_old_thanks` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `polite_dismiss` — "Le sorridi, la congedi gentile"

| | |
|---|---|
| Effetti diretti | +1M · 1m |

### `decline_winter_solitude_01` — Inverno solo

> Le feste sono passate, le visite anche. Mese di gennaio, casa silenziosa, finestre chiuse. La tentazione di chiudere anche la mente.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor |
| Requisiti | età ≥82 |
| Peso pesca | base **4** |
| Limiti | cooldown **3** · max occorrenze **3** · priorità **C** |
| Tag | decline, old_age, solitude |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `fight_solitude` — "Esci ogni mattina, anche al freddo"

| | |
|---|---|
| Effetti diretti | +2M · -1P · +1R · +1S · 6m |
| Flag accesi | `fought_winter_solitude` |
| Feedback educativo | *« Il movimento giornaliero in vecchiaia è il singolo fattore che predice meglio la sopravvivenza dopo gli 80. »* |

#### → Swipe destra (B) · `surrender_solitude` — "Resti in poltrona"

| | |
|---|---|
| Effetti diretti | -3M · 6m |
| Flag accesi | `surrendered_winter` |

### `decline_great_grandchild_01` — Il primo bisnipote

> Te lo mettono in braccio. Pesa nulla. Tu hai conosciuto tre generazioni di questa famiglia, e adesso ne tieni una quarta.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor |
| Requisiti | età ≥80 · erede SÌ |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | decline, old_age, family |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `whisper_to_baby` — "Gli sussurri un consiglio"

| | |
|---|---|
| Effetti diretti | +5M · +1R · 1m |
| Flag accesi | `blessed_great_grandchild` |
| Traiettorie | heir: +3 · ethical: +1 |

#### → Swipe destra (B) · `just_hold_baby` — "Lo tieni in silenzio"

| | |
|---|---|
| Effetti diretti | +4M · 1m |
| Flag accesi | `held_great_grandchild` |
| Traiettorie | heir: +2 |

### `decline_lawyer_visit_01` — L'avvocato che porta carte

> Il tuo avvocato porta un fascicolo. Cose pratiche: deleghe sanitarie, testamento aggiornato, donazioni programmate. Niente di emotivo, ma tutto.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor |
| Requisiti | età ≥82 |
| Peso pesca | base **5** · +3 se patrimony >= 60 |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **B** |
| Tag | decline, succession, legal |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `sign_everything` — "Firmi tutto in un pomeriggio"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1S · 6m |
| Flag accesi | `finalized_legal_affairs` |
| Traiettorie | ethical: +2 · heir: +1 |

#### → Swipe destra (B) · `postpone_signing` — "Rimandi, hai bisogno di pensarci"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `postponed_succession_docs` |

### `decline_garden_chair_01` — La sedia in giardino

> Maggio. Una sedia, il sole obliquo, un caffè freddo. Per tre ore non pensi a niente. Non ti ricordi quando è successo l'ultima volta.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor |
| Requisiti | età ≥80 |
| Peso pesca | base **6** |
| Limiti | cooldown **2** · max occorrenze **5** · priorità **C** |
| Tag | decline, old_age, peace |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `just_be` — "Lasci passare il pomeriggio"

| | |
|---|---|
| Effetti diretti | +3M · 6m |

#### → Swipe destra (B) · `force_productivity` — "Ti alzi, hai cose da fare"

| | |
|---|---|
| Effetti diretti | -2M · 2m |
| Flag accesi | `restless_in_old_age` |

### `decline_last_pet_01` — Il gatto sotto la sedia

> Il gatto che hai adottato a 60 anni è vecchio quanto te in proporzione. Si è messo sotto la tua sedia, dorme. Sai che non si sveglierà.

| Campo | Valore |
|---|---|
| Fasi di vita | decline |
| Status richiesto | retired, investor |
| Requisiti | età ≥80 |
| Peso pesca | base **3** · +4 se flag `adopted_pet` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | decline, old_age, pet |
| Storyline | `decline_quiet` |

**Scelte:**

#### ← Swipe sinistra (A) · `let_him_go_pet` — "Lo lasci andare, gli accarezzi il muso"

| | |
|---|---|
| Effetti diretti | -1M · 1m |
| Flag accesi | `pet_died_with_dignity` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Accompagnare un essere vivente al confine senza disturbarlo è un esercizio che le vite indaffarate raramente concedono. »* |

#### → Swipe destra (B) · `rush_to_vet` — "Corri dal veterinario"

| | |
|---|---|
| Effetti diretti | -2M · -2P · 1m |
| Flag accesi | `tried_to_save_pet` |

### `bonus_v18_old_classmate_reunion_01` — Riunione di classe a 30 anni di distanza

> Un messaggio di gruppo che non sentivi da decenni: « Quest'anno facciamo la rimpatriata? Trent'anni sono troppi. » Quaranta nomi nella chat, metà non li ricordi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥48 · almeno uno: `did_classico`, `did_scientifico`, `went_university` |
| Peso pesca | base **18** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | friendship, callback, memory |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_reunion` — "Vai, anche se ti scoccia"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +1S · 2m |
| Flag accesi | `went_to_reunion` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le riunioni di classe a metà vita sono come specchi obliqui: mostrano traiettorie che non sapevi di confrontare. »* |

#### → Swipe destra (B) · `skip_reunion` — "Trovi una scusa"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 1m |

### `bonus_v18_employee_betrayal_01` — Il braccio destro ti ha venduto

**Consulente esterno** *(Indagine interna chiusa)*

> Il tuo braccio destro da otto anni ha passato dati riservati a un competitor in cambio di un'offerta di lavoro. La prova è incontestabile.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | età ≥45 · patr. ≥55 · rep. ≥6 |
| Peso pesca | base **3** |
| Limiti | cooldown **12** · max occorrenze **1** · priorità **A** |
| Tag | work, betrayal, moral |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `fire_publicly` — "Lo licenzi e fai causa"

| | |
|---|---|
| Effetti diretti | -3M · -4P · +1R · +1S · 1y |
| Flag accesi | `sued_betrayer` |

#### → Swipe destra (B) · `let_him_leave_quiet` — "Lo lasci andare in silenzio"

| | |
|---|---|
| Effetti diretti | -2M · -1R · +1S · 6m |
| Flag accesi | `quiet_betrayal` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le punizioni pubbliche soddisfano, ma raramente cambiano il comportamento futuro di chi ha tradito. »* |

### `bonus_v18_unexpected_inheritance_01` — Lo zio che non vedevi

> Una notaia ti scrive. Tuo zio paterno, che vedevi solo a Natale fino ai 15 anni, è morto. Ti ha lasciato una somma. Niente di colossale, ma niente di simbolico.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive, founder, ceo |
| Requisiti | età 35-60 |
| Peso pesca | base **2** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **C** |
| Tag | family, inheritance |
| Storyline | `bonus_finance` |

**Scelte:**

#### ← Swipe sinistra (A) · `invest_inheritance` — "Investi tutto a lungo termine"

| | |
|---|---|
| Effetti diretti | +1M · +9P · +1S · 6m |
| Flag accesi | `invested_inheritance` |
| Traiettorie | corporate: +1 |
| Feedback educativo | *« L'eredità inattesa è la peggior peggio per il consumismo: lo sai che non era tua, quindi la spendi come non lo fosse. »* |

#### → Swipe destra (B) · `splurge_inheritance` — "Te la godi: viaggio, auto, ristorante"

| | |
|---|---|
| Effetti diretti | +3M · +2P · +1R · 6m |
| Flag accesi | `splurged_inheritance` |

### `bonus_v18_health_routine_01` — Il personal trainer scientifico

> Un trainer con PhD ti propone un programma personalizzato basato su esami del sangue, sonno, micronutrienti. Costa caro, ma è seria. Niente miracoli, solo metodo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥40 · patr. ≥40 |
| Peso pesca | base **3** · +4 se mentalHealth <= 5 |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **C** |
| Tag | health, lifestyle |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `commit_to_program` — "Aderisci per 12 mesi"

| | |
|---|---|
| Effetti diretti | +4M · -8P · +1S · 1y |
| Flag accesi | `did_health_protocol` |
| Flag spenti | `burnout_risk` |
| Feedback educativo | *« Investire in salute a 45 anni è una delle pochissime cose che ha rendimento composto certo: ogni anno guadagnato ne porta in dote altri. »* |

#### → Swipe destra (B) · `diy_health` — "Fai da te, è uguale"

| | |
|---|---|
| Effetti diretti | 2m |

### `bonus_v18_first_assistant_01` — Il primo assistente personale

> Tre candidati per il tuo primo assistente personale. Tutti competenti, agende diverse. Una scelta che impatta i prossimi cinque anni della tua vita più di un comitato strategico.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | età ≥35 · patr. ≥40 · nessuno: `hired_first_assistant` |
| Peso pesca | base **4** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **B** |
| Tag | work, milestone, lifestyle |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_efficient` — "Assumi quella efficiente e fredda"

| | |
|---|---|
| Effetti diretti | -3P · +1R · +2S · 6m |
| Flag accesi | `hired_first_assistant`, `efficient_assistant` |

#### → Swipe destra (B) · `hire_warm` — "Assumi quello empatico, più lento"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · +1S · 6m |
| Flag accesi | `hired_first_assistant`, `warm_assistant` |
| Traiettorie | ethical: +1 |

### `bonus_v18_callback_lucid_voicemail_01` — La segreteria di tua madre

> Tua madre è morta da un anno. Trovi una segreteria salvata sul vecchio telefono: « Non lo dimenticherò mai cosa hai fatto per me. Sei stato il mio figlio. » Lucida. Tre mesi prima della fine.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥55 · tutti: `honored_aging_parent` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | family, callback, memory |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `save_voicemail` — "Salvi il file, lo ascolti spesso"

| | |
|---|---|
| Effetti diretti | +4M · 1m |
| Flag accesi | `kept_mother_voicemail` |
| Traiettorie | ethical: +2 · heir: +1 |

#### → Swipe destra (B) · `delete_voicemail` — "La cancelli, fa troppo male"

| | |
|---|---|
| Effetti diretti | -1M · 1m |
| Flag accesi | `deleted_mother_voicemail` |

### `bonus_v18_old_software_works_01` — Il codice che gira ancora

> Una mail da uno sconosciuto: « Sto manutenendo un sistema ospedaliero che usa una libreria che ha scritto lei nel 1998. Funziona ancora perfettamente. Volevo solo dirglielo. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, retired |
| Requisiti | età ≥55 · almeno uno: `went_university`, `oss_maintainer`, `startup_founded` |
| Peso pesca | base **18** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, tech |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `reply_warmly` — "Rispondi con orgoglio"

| | |
|---|---|
| Effetti diretti | +4M · +1R · +1S · 1m |
| Flag accesi | `legacy_code_recognized` |
| Traiettorie | founder: +1 · ethical: +1 |
| Feedback educativo | *« Il codice che resta è il monumento più sottovalutato che lasci un tecnico al mondo. »* |

#### → Swipe destra (B) · `polite_short_reply` — "Una riga di ringraziamento"

| | |
|---|---|
| Effetti diretti | +1M · 1m |

### `bonus_v18_secret_admirer_01` — La biografia non autorizzata, capitolo 7

> Un giovane biografo ha pubblicato un capitolo su di te. È onesto, severo, anche brutale in tre passaggi. Ma c'è una nota a piè di pagina: « Senza di lui, non avrei avuto il coraggio di fare il mio mestiere. »

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, public_figure, retired |
| Requisiti | età ≥65 · rep. ≥7 · almeno uno: `wrote_memoir_truth`, `wrote_memoir_legend`, `honest_radio_interview` |
| Peso pesca | base **18** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | reputation, callback, media |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `embrace_biography` — "Lo chiami, gli proponi un caffè"

| | |
|---|---|
| Effetti diretti | +3M · +2R · +1S · 6m |
| Flag accesi | `mentored_biographer` |
| Traiettorie | ethical: +2 · reputation: +2 |

#### → Swipe destra (B) · `silent_pride` — "Sorridi, non gli scrivi"

| | |
|---|---|
| Effetti diretti | +2M · +1S · 1m |

### `bonus_v18_first_employee_returns_01` — Il primo dipendente bussa, vent'anni dopo

> Una sessantenne sale i tuoi gradini. È la prima persona che hai mai assunto. La pagasti poco, lavorò tanto, se ne andò bene. Ora porta una scatola di vecchie foto.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, executive, retired |
| Requisiti | età ≥55 · almeno uno: `startup_founded`, `bootstrapped_company`, `retained_key_employee` |
| Peso pesca | base **18** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, loyalty |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `reminisce_employee` — "Spendete un pomeriggio sulle foto"

| | |
|---|---|
| Effetti diretti | +4M · +1R · +1S · 6m |
| Flag accesi | `honored_first_employee` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `polite_thanks_employee` — "Accetti la scatola, dieci minuti"

| | |
|---|---|
| Effetti diretti | +1M · 1m |

### `bonus_v18_quiet_quitting_01` — La voglia di smettere

> Mercoledì mattina. La riunione che si poteva fare via mail. Per la prima volta capisci cosa significa « quiet quitting »: continui a essere pagato, ma hai smesso di esserci.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | età 30-50 |
| Peso pesca | base **3** · +5 se mentalHealth <= 3 |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **B** |
| Tag | work, burnout, career |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `actually_quit` — "Te ne vai, dai 60 giorni"

| | |
|---|---|
| Effetti diretti | +4M · -4P · -1R · +1S · 6m |
| Flag accesi | `quit_for_sanity` |
| Flag spenti | `burnout_risk` |
| Traiettorie | ethical: +1 |
| Nuovo status | `unemployed` |

#### → Swipe destra (B) · `coast_quiet` — "Resti, ma stacchi alle 17:30"

| | |
|---|---|
| Effetti diretti | +1M · +1P · -1R · 1y |
| Flag accesi | `doing_quiet_quitting` |

### `bonus_v18_donation_request_01` — La fondazione bussa

> Una fondazione antica chiede una donazione importante. Ti propongono il tuo nome su un'ala dell'edificio. Il direttore ti guarda come se la cifra fosse già concordata.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | età ≥50 · patr. ≥65 |
| Peso pesca | base **3** |
| Limiti | cooldown **7** · max occorrenze **2** · priorità **C** |
| Tag | charity, moral, reputation |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `donate_with_name` — "Doni con il nome sull'ala"

| | |
|---|---|
| Effetti diretti | +1M · -15P · +3R · 6m |
| Flag accesi | `named_wing_donor` |
| Traiettorie | reputation: +2 |

#### → Swipe destra (B) · `donate_anonymous` — "Doni anonimamente"

| | |
|---|---|
| Effetti diretti | +3M · -12P · 6m |
| Flag accesi | `silent_giver`, `anonymous_major_donor` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Donare senza ricevere riconoscimento è il sintomo più affidabile di chi ha capito che la reputazione è già satura. »* |

### `bonus_v18_lottery_temptation_01` — Il jackpot da 80 milioni

> I giornali parlano di un jackpot da 80 milioni. Compri un biglietto al bar. La probabilità di vincita è 1 su 622 milioni. Lo sai, ma compri lo stesso.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, unemployed, employee, manager |
| Requisiti | patr. ≤40 |
| Peso pesca | base **2** |
| Limiti | cooldown **8** · max occorrenze **2** · priorità **C** |
| Tag | personal, humor, money |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_one_ticket` — "Un biglietto, una caffè, basta così"

| | |
|---|---|
| Effetti diretti | +1M · -1P · 1m |
| Flag accesi | `bought_lottery_ticket` |

#### → Swipe destra (B) · `buy_many_tickets` — "Cento biglietti, finalmente è il tuo turno"

| | |
|---|---|
| Effetti diretti | -1M · -3P · -1R · -1S · 1m |
| Flag accesi | `compulsive_lottery` |
| Feedback educativo | *« Il numero di biglietti comprati raddoppia l'aspettativa di perdita, non triplica le chance: l'aritmetica è una scienza triste. »* |

### `bonus_v18_journalism_intern_01` — Lo stagista del Sole 24 Ore

> Una ragazza di 22 anni, stagista, ti scrive: « Sto preparando un articolo sui CEO che non parlano alla stampa. Le faccio cinque domande veloci? » Nessuno l'ha mandata: si è candidata da sola.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, executive, investor, public_figure |
| Requisiti | età ≥50 · rep. ≥6 |
| Peso pesca | base **3** |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **C** |
| Tag | work, media, mentor |
| Storyline | `bonus_work` |

**Scelte:**

#### ← Swipe sinistra (A) · `answer_intern_fully` — "Le dedichi un'ora vera"

| | |
|---|---|
| Effetti diretti | +2M · -1P · +1R · +1S · 2m |
| Flag accesi | `helped_journalism_intern` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le persone che ti chiedono qualcosa quando non sono nessuno saranno quelle che ti ricorderanno quando saranno qualcuno. »* |

#### → Swipe destra (B) · `ignore_intern` — "Non rispondi, archivi la mail"

| | |
|---|---|
| Effetti diretti | 1m |

### `bonus_v18_neighbour_dispute_01` — La staccionata del vicino

> Il tuo vicino ha spostato la staccionata di 40 cm dentro la tua proprietà. La cosa più stupida del mondo. Vale 200 euro di terra. La causa ne costerebbe quattromila.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | manager, executive, founder, ceo, investor, retired |
| Requisiti | età ≥45 · patr. ≥50 |
| Peso pesca | base **3** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **C** |
| Tag | personal, moral, humor |
| Storyline | `bonus_life` |

**Scelte:**

#### ← Swipe sinistra (A) · `let_neighbor_have_it` — "Lasci correre, gli porti del vino"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +1R · +1S · 2m |
| Flag accesi | `mature_neighbor` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le piccole battaglie territoriali sono di solito vinte dal primo che decide che vincerle non vale la pena. »* |

#### → Swipe destra (B) · `sue_neighbor` — "Avvocato, riprenditi i 40 cm"

| | |
|---|---|
| Effetti diretti | -3M · -5P · -1R · +1S · 1y |
| Flag accesi | `sued_neighbor` |

### `bonus_v18_callback_classico_quote_01` — Una citazione greca, vent'anni dopo

> Riunione con un cliente difficile. A un tratto ti torna in mente un verso di Eraclito che ti era rimasto impresso al liceo. Lo citi. Il cliente cambia espressione.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | manager, executive, founder, ceo |
| Requisiti | età ≥35 · tutti: `did_classico` |
| Peso pesca | base **25** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | callback, memory, humor |
| Storyline | `bonus_callback` |

**Scelte:**

#### ← Swipe sinistra (A) · `use_classico_quote` — "Continui sul registro alto"

| | |
|---|---|
| Effetti diretti | +1M · +2P · +2R · +1S · 1m |
| Flag accesi | `closed_deal_with_classico` |
| Traiettorie | reputation: +1 |
| Feedback educativo | *« Le competenze apparentemente inutili a 18 anni diventano i marker più affidabili di originalità a 38. »* |

#### → Swipe destra (B) · `back_to_business` — "Torni rapidamente ai numeri"

| | |
|---|---|
| Effetti diretti | +1P · +1S · 1m |


---

## Pack 19 — Archi narrativi e seguiti

> Dà seguito ai personaggi e alle scelte rimaste sospese. Marco (ex co-founder) ritorna nel bene o nel male. Il regalo misterioso di R. ha un mittente. La giovane stagista del Sole 24 Ore non resta stagista. Il vicino con cui hai litigato ha figli. Ogni flag piantato nei pack bonus precedenti ora produce conseguenze concrete.

**File:** `src/content/dynasty_ceo_block_19_narrative_arcs.json` · **25 carte**

### `arc_marco_sabotage_01` — Tre clienti che non rispondono

**Capo vendite** *(Rapporto trimestrale)*

> « Tre dei nostri top client hanno cancellato meeting nell'ultimo mese. Una fonte mi ha detto: c'è qualcuno in giro che parla male di lei. Sembra qualcuno che la conosce bene. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, executive, investor |
| Requisiti | età ≥50 · tutti: `refused_ex_cofounder` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, rivalry |
| Storyline | `arc_cofounder` |

**Scelte:**

#### ← Swipe sinistra (A) · `investigate_sabotage` — "Indaghi: scopri che è Marco"

| | |
|---|---|
| Effetti diretti | -3M · -6P · -1R · +2S · 1y |
| Flag accesi | `uncovered_marco_sabotage` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Le persone congedate male tornano sempre. Mai sotto forma di scuse, spesso sotto forma di costi. »* |

#### → Swipe destra (B) · `absorb_loss` — "Assorbi la perdita, vai avanti"

| | |
|---|---|
| Effetti diretti | -2M · -10P · -2R · 1y |
| Flag accesi | `absorbed_marco_damage` |

### `arc_marco_gratitude_01` — Marco è in copertina di Forbes

**Marco — Forbes 40 under 40** *(Telefonata di sabato sera)*

> « Hai visto la copertina? Senza la tua firma sul cap table del 2018 non ce l'avrei fatta. Ho una cosa per te. Cinque punti percentuali della nuova holding. Non rifiutare. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor, retired |
| Requisiti | età ≥55 · tutti: `backed_ex_cofounder`, `ex_cofounder_win` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, reward |
| Storyline | `arc_cofounder` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_marco_equity` — "Accetti i 5 punti"

| | |
|---|---|
| Effetti diretti | +3M · +25P · +2R · 6m |
| Flag accesi | `received_marco_equity` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `refuse_marco_equity` — "Rifiuti: il regalo era già averti aiutato"

| | |
|---|---|
| Effetti diretti | +5M · +3R · +1S · 2m |
| Flag accesi | `refused_marco_equity` |
| Traiettorie | ethical: +3 · reputation: +2 |
| Feedback educativo | *« Rifiutare un dono giusto è il modo più raffinato di onorare il legame. »* |

### `arc_marco_betrayer_collapse_01` — Marco è caduto

> Un articolo di cronaca: il fondo di Marco è in liquidazione, indagini per false comunicazioni. È al verde. Una vecchia conoscenza ti chiede se vuoi commentare in pubblico.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor, retired |
| Requisiti | età ≥60 · tutti: `uncovered_marco_sabotage` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, moral |
| Storyline | `arc_cofounder` |

**Scelte:**

#### ← Swipe sinistra (A) · `stay_silent_marco` — "Resti in silenzio"

| | |
|---|---|
| Effetti diretti | +2M · +2R · +1S · 2m |
| Flag accesi | `dignified_silence_marco` |
| Traiettorie | ethical: +3 |

#### → Swipe destra (B) · `twist_knife_marco` — "Rilasci un'intervista al vetriolo"

| | |
|---|---|
| Effetti diretti | -3M · -2R · 2m |
| Flag accesi | `twisted_knife_marco` |
| Feedback educativo | *« Vendicarsi quando l'altro è già caduto raramente migliora la propria storia, spesso peggiora la propria immagine. »* |

### `arc_mysterious_gift_revealed_01` — R. si presenta

**Rebecca** *(Ex stagista, oggi imprenditrice)*

> Una donna sulla quarantina al tuo evento di settore. « Sono io quella che le mandò la bottiglia. Avevo 26 anni, lavoravo da un suo competitor. Lei mi fece scegliere fra restare lì o lanciare la mia idea: scelsi la mia. È andata bene. »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor, retired |
| Requisiti | età ≥55 · almeno uno: `mystery_gift_enjoyed`, `mystery_gift_investigated` |
| Peso pesca | base **18** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, memory |
| Storyline | `arc_mystery_gift` |

**Scelte:**

#### ← Swipe sinistra (A) · `invest_in_rebecca` — "Le proponi un investimento congiunto"

| | |
|---|---|
| Effetti diretti | +2M · -8P · +1R · +2S · 1y |
| Flag accesi | `partnered_with_rebecca` |
| Traiettorie | founder: +1 · ethical: +1 |

#### → Swipe destra (B) · `stay_distant_rebecca` — "Sorridi, le auguri il meglio"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 1m |
| Flag accesi | `polite_to_rebecca` |

### `arc_rebecca_offer_back_01` — Rebecca porta un'offerta

> Cinque anni dopo la partnership. Rebecca arriva con un'offerta dei cinesi per la holding congiunta. Cifra fuori scala. Lei vuole vendere. Tu decidi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, investor, retired |
| Requisiti | età ≥65 · tutti: `partnered_with_rebecca` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, exit |
| Storyline | `arc_mystery_gift` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_rebecca` — "Vendi insieme a lei"

| | |
|---|---|
| Effetti diretti | +1M · +45P · +1R · 1y |
| Flag accesi | `sold_rebecca_holding`, `exit_done` |
| Traiettorie | corporate: +2 |
| Nuovo status | `investor` |

#### → Swipe destra (B) · `buy_out_rebecca` — "La liquidi, tieni la holding"

| | |
|---|---|
| Effetti diretti | -1M · -20P · +2R · +2S · 1y |
| Flag accesi | `bought_out_rebecca` |
| Traiettorie | founder: +2 |

### `arc_journalism_intern_book_01` — Il libro della stagista

**La stagista di allora** *(Ora penna nota)*

> Una lettera con dentro le bozze di un libro. « È diventato il mio mestiere, anche grazie a quella sua ora. Vorrei dedicarle il volume. Lei come preferisce essere nominato? »

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, executive, retired, public_figure |
| Requisiti | età ≥65 · tutti: `helped_journalism_intern` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | media, callback, reputation |
| Storyline | `arc_intern` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_dedication` — "Accetti, dedica esplicita"

| | |
|---|---|
| Effetti diretti | +4M · +3R · 2m |
| Flag accesi | `book_dedication_accepted` |
| Traiettorie | reputation: +2 · ethical: +1 |

#### → Swipe destra (B) · `ask_anonymous_dedication` — "Chiedi dedica senza nome"

| | |
|---|---|
| Effetti diretti | +3M · +1R · +1S · 1m |
| Flag accesi | `anonymous_book_dedication` |
| Traiettorie | ethical: +2 |

### `arc_journalism_ignored_revenge_01` — L'inchiesta sull'industria

> Inchiesta a firma di una giornalista di nome: cita per nome tutti i CEO che « non rispondono mai ». Il tuo nome è il terzo. Niente accuse precise, solo un pattern.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor, public_figure |
| Requisiti | età ≥60 · rep. ≥6 · nessuno: `helped_journalism_intern`, `book_dedication_accepted`, `anonymous_book_dedication` |
| Peso pesca | base **3** · +3 se reputation >= 8 |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **B** |
| Tag | media, callback, risk |
| Storyline | `arc_intern` |

**Scelte:**

#### ← Swipe sinistra (A) · `give_full_interview` — "Le concedi finalmente un'intervista"

| | |
|---|---|
| Effetti diretti | +1M · -1P · +1R · +1S · 6m |
| Flag accesi | `belated_interview_given` |

#### → Swipe destra (B) · `ignore_article` — "Ignori l'articolo"

| | |
|---|---|
| Effetti diretti | -1M · -2R · 2m |
| Flag accesi | `ignored_intern_revenge` |

### `arc_neighbor_kid_help_01` — Il ragazzo della staccionata

> Il figlio del tuo vicino bussa. Ha 24 anni, vuole fare il pasticciere, ha bisogno di 30.000 € per aprire. « Mio padre mi ha detto che lei è una persona giusta. »

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | investor, ceo, executive, retired |
| Requisiti | età ≥60 · tutti: `mature_neighbor` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback |
| Storyline | `arc_neighbor` |

**Scelte:**

#### ← Swipe sinistra (A) · `lend_to_neighbor_son` — "Glieli presti a tasso zero"

| | |
|---|---|
| Effetti diretti | +3M · -6P · +2R · 1y |
| Flag accesi | `funded_neighbor_son` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Una piccola gentilezza territoriale a 45 anni produce un avvocato fedele a 65. »* |

#### → Swipe destra (B) · `decline_neighbor_son` — "Spieghi che non presti soldi"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 1m |
| Flag accesi | `declined_neighbor_son` |

### `arc_neighbor_son_payback_01` — La pasticceria del quartiere

> Una pasticceria nel tuo nome, sotto casa. « Pasticceria Brandolini ». Il pasticciere ti porta i cornetti caldi ogni domenica. Nessuna ricevuta.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | investor, retired, ceo |
| Requisiti | età ≥75 · tutti: `funded_neighbor_son` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, reward |
| Storyline | `arc_neighbor` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_cornetti` — "Accetti, lo ringrazi"

| | |
|---|---|
| Effetti diretti | +5M · +1R · 1m |
| Flag accesi | `weekly_cornetti` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `pay_for_cornetti` — "Insisti per pagare"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +2R · 1m |
| Flag accesi | `dignity_over_gratitude` |
| Traiettorie | ethical: +2 |

### `arc_assistant_promoted_01` — La tua assistente diventa CFO altrove

> La tua prima assistente, che hai assunto a 35 anni perché era empatica, oggi è CFO di una multinazionale. Ti scrive: « Ricordi quando mi facevi rivedere i tuoi report? Adesso li firmo io. Cena martedì? »

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor |
| Requisiti | età ≥50 · tutti: `warm_assistant` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, mentor |
| Storyline | `arc_assistant` |

**Scelte:**

#### ← Swipe sinistra (A) · `celebrate_assistant` — "Cenate, le racconti gli errori"

| | |
|---|---|
| Effetti diretti | +4M · -1P · +1R · +1S · 2m |
| Flag accesi | `mentored_future_cfo` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `polite_decline_cena` — "Rispondi gentile, declini"

| | |
|---|---|
| Effetti diretti | 1m |

### `arc_efficient_assistant_steals_01` — L'assistente fredda apre studio

> L'assistente efficiente che hai assunto si è dimessa due mesi fa. Oggi apre uno studio di consulenza con i tuoi tre principali clienti. Niente di illegale: lei conosceva il manuale interno meglio di te.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | età ≥50 · tutti: `efficient_assistant` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, rivalry |
| Storyline | `arc_assistant` |

**Scelte:**

#### ← Swipe sinistra (A) · `lawsuit_assistant` — "Causa per concorrenza sleale"

| | |
|---|---|
| Effetti diretti | -2M · -8P · -2R · +1S · 1y |
| Flag accesi | `sued_efficient_assistant` |

#### → Swipe destra (B) · `outcompete_her` — "Decidi di vincere sul mercato"

| | |
|---|---|
| Effetti diretti | -1M · -4P · +1R · +3S · 1y |
| Flag accesi | `outcompeted_assistant` |
| Traiettorie | founder: +1 |
| Feedback educativo | *« Le persone congedate troppo freddamente diventano competitor naturali, non per cattiveria ma per gravità. »* |

### `arc_lottery_ruin_01` — Le slot della stazione

> Aspettando il treno, davanti alle slot per la quinta volta in un mese. Hai perso 800 € in dieci minuti, l'ultima. La macchinetta ti chiama ancora.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, executive |
| Requisiti | età ≥35 · tutti: `compulsive_lottery` |
| Peso pesca | base **14** · +4 se mentalHealth <= 4 |
| Limiti | cooldown **6** · max occorrenze **2** · priorità **A** |
| Tag | personal, callback, addiction |
| Storyline | `arc_gambling` |

**Scelte:**

#### ← Swipe sinistra (A) · `self_ban_gambling` — "Ti auto-escludi nei centri ASL"

| | |
|---|---|
| Effetti diretti | +3M · +1S · 6m |
| Flag accesi | `self_banned_gambling` |
| Flag spenti | `compulsive_lottery` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« L'autoesclusione volontaria dalle slot è una delle pochissime forme di Ulisse contemporaneo: ti leghi all'albero prima che le sirene cantino. »* |

#### → Swipe destra (B) · `feed_the_machine` — "Ne provi un'altra"

| | |
|---|---|
| Effetti diretti | -3M · -8P · -1R · -1S · 6m |
| Flag accesi | `gambling_spiral` |

### `arc_marathon_finisher_01` — La maratona vera, dieci anni dopo

> Dieci anni dopo la mezza maratona. Oggi corri la New York Marathon. Le gambe ti reggono. Il fiato no. Al chilometro 37 ci sei.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | manager, executive, founder, ceo, investor |
| Requisiti | età ≥50 · tutti: `completed_charity_run` |
| Peso pesca | base **14** |
| Limiti | cooldown **5** · max occorrenze **2** · priorità **A** |
| Tag | personal, callback, health |
| Storyline | `arc_running` |

**Scelte:**

#### ← Swipe sinistra (A) · `finish_marathon` — "Tagli il traguardo a tutti i costi"

| | |
|---|---|
| Effetti diretti | +5M · -2P · +2R · +1S · 6m |
| Flag accesi | `finished_nyc_marathon` |
| Flag spenti | `burnout_risk` |
| Traiettorie | ethical: +1 |

#### → Swipe destra (B) · `wisely_stop` — "Ti fermi al 37, niente medaglia"

| | |
|---|---|
| Effetti diretti | +2M · +1R · +2S · 2m |
| Flag accesi | `wise_marathon_quit` |
| Traiettorie | ethical: +2 |

### `arc_betrayer_kid_question_01` — Il figlio del traditore

> Un curriculum sulla tua scrivania. Cognome familiare: è il figlio del tuo ex braccio destro, quello che ti aveva tradito. È bravo, indipendente, non sa cosa è successo fra te e suo padre.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor |
| Requisiti | età ≥60 · tutti: `quiet_betrayal` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, moral |
| Storyline | `arc_betrayal` |

**Scelte:**

#### ← Swipe sinistra (A) · `hire_betrayer_kid` — "Lo assumi, niente verità retroattive"

| | |
|---|---|
| Effetti diretti | +2M · -2P · +1R · +1S · 6m |
| Flag accesi | `hired_betrayer_son` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Decidere se la colpa di un padre vale anche per il figlio è uno dei test morali più sottovalutati del management. »* |

#### → Swipe destra (B) · `reject_betrayer_kid` — "Lo scarti senza colloquio"

| | |
|---|---|
| Effetti diretti | -2M · +1P · -1R · 1m |
| Flag accesi | `rejected_betrayer_son` |

### `arc_paycheck_celebrant_01` — I tuoi vecchi colleghi di vent'anni fa

> I tre che cenarono con te per la tua prima busta paga ti invitano per il loro 50° compleanno. Stesso ristorante di allora. Uno è insegnante in pensione anticipata, uno è dirigente sanitario, uno è disoccupato dopo un crollo aziendale.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | età ≥45 · tutti: `celebrated_paycheck` |
| Peso pesca | base **25** |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, friendship |
| Storyline | `arc_first_paycheck` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_dinner_old_friends` — "Paghi tu, senza farlo pesare"

| | |
|---|---|
| Effetti diretti | +4M · -2P · +1R · 2m |
| Flag accesi | `paid_for_old_friends` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `split_evenly_dinner` — "Divide alla romana, niente cose strane"

| | |
|---|---|
| Effetti diretti | +3M · -1P · +1R · +1S · 2m |
| Flag accesi | `split_evenly` |

### `arc_offshore_audit_01` — L'avvocato dell'offshore è sotto inchiesta

**Procura** *(Notifica formale)*

> L'avvocato Ricciardelli che ti vendette lo schema offshore è arrestato. Le sue agende sono sequestrate. La Procura sta scrivendo a tutti i suoi clienti.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, executive, investor |
| Requisiti | età ≥50 · tutti: `used_offshore_scheme` · nessuno: `tax_regularized` |
| Peso pesca | base **25** |
| Limiti | cooldown **10** · max occorrenze **1** · priorità **A** |
| Tag | finance, callback, risk |
| Storyline | `arc_offshore` |

**Scelte:**

#### ← Swipe sinistra (A) · `voluntary_disclosure_late` — "Voluntary disclosure tardiva, paghi tutto"

| | |
|---|---|
| Effetti diretti | +3M · -25P · +1R · +1S · 1y |
| Flag accesi | `voluntary_disclosure_late_done` |
| Flag spenti | `used_offshore_scheme`, `audit_risk` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Anticipare la procura costa molto. Aspettarla, di più. È quasi sempre matematica, non morale. »* |

#### → Swipe destra (B) · `deny_everything_offshore` — "Neghi, fai testa con avvocati top"

| | |
|---|---|
| Effetti diretti | -4M · -8P · -3R · +1S · 1y |
| Flag accesi | `denied_offshore_to_da`, `public_scandal` |

### `arc_train_widow_legacy_01` — Le carte di Vincenzo

> La vedova di Vincenzo è morta. Il notaio ti chiama: lei ha lasciato a te i quaderni del marito. Trent'anni di appunti sull'arte di rendere semplici le cose complesse.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | ceo, investor, executive, retired |
| Requisiti | età ≥70 · tutti: `met_vincenzo_widow` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, legacy |
| Storyline | `arc_train_stranger` |

**Scelte:**

#### ← Swipe sinistra (A) · `publish_vincenzo_notes` — "Pubblichi i quaderni a tue spese"

| | |
|---|---|
| Effetti diretti | +4M · -6P · +3R · +2S · 1y |
| Flag accesi | `published_vincenzo_legacy` |
| Traiettorie | ethical: +3 · reputation: +2 |

#### → Swipe destra (B) · `keep_vincenzo_private` — "Li tieni per te, in studio"

| | |
|---|---|
| Effetti diretti | +3M · +2S · 2m |
| Flag accesi | `kept_vincenzo_private` |

### `arc_burnout_relapse_01` — Ricaduta nel burnout

> Pronto soccorso, ore 3 del mattino. Non è ansia: è infarto miocardico minore. Il medico è chiaro: o cambi vita ora, o la prossima è la grande.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | manager, executive, founder, ceo |
| Requisiti | età ≥48 · tutti: `ignored_burnout_warning` |
| Peso pesca | base **25** · +5 se mentalHealth <= 3 |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | health, callback, warning |
| Storyline | `arc_burnout` |

**Scelte:**

#### ← Swipe sinistra (A) · `real_lifestyle_change` — "Lascia il ruolo, vita ricostruita"

| | |
|---|---|
| Effetti diretti | +6M · -12P · -1R · 1y |
| Flag accesi | `heart_event_lesson` |
| Flag spenti | `burnout_risk`, `ignored_burnout_warning` |
| Traiettorie | ethical: +3 |
| Nuovo status | `investor` |
| Feedback educativo | *« Il primo infarto è un appuntamento. Il secondo è un addio. Pochi convertono il primo in cambiamento. »* |

#### → Swipe destra (B) · `back_to_office_after_heart` — "Una settimana di riposo, poi torni"

| | |
|---|---|
| Effetti diretti | -4M · +4P · 6m |
| Flag accesi | `ignored_heart_event` |

### `arc_resort_collapse_01` — La costa che hai finanziato

> Il complesso turistico è abusivo. Una sentenza ne ordina la demolizione. I tuoi 15 quote sono andate, e il tuo nome è nei giornali insieme a quello degli speculatori.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | età ≥55 · tutti: `resort_investor` |
| Peso pesca | base **25** |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | finance, callback, moral |
| Storyline | `arc_resort` |

**Scelte:**

#### ← Swipe sinistra (A) · `fund_coastal_restoration` — "Finanzi tu la ricostruzione del litorale"

| | |
|---|---|
| Effetti diretti | +2M · -22P · +4R · +1S · 2y |
| Flag accesi | `redeemed_coast` |
| Traiettorie | ethical: +3 · reputation: +2 |

#### → Swipe destra (B) · `blame_others_resort` — "Dichiari che eri stato ingannato"

| | |
|---|---|
| Effetti diretti | -2M · -4R · 6m |
| Flag accesi | `blamed_resort_brokers`, `public_scandal` |

### `arc_silent_partner_breakup_01` — Il socio rivelato vuole uscire

> Il tuo ex compagno di università, il socio occulto reso ufficiale, vuole uscire. È malato, ha bisogno di liquidità. Vale 4M la sua quota.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | founder, ceo, investor |
| Requisiti | età ≥55 · tutti: `silent_partner_revealed` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, finance |
| Storyline | `arc_silent_partner` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_full_silent` — "Lo paghi al valore pieno"

| | |
|---|---|
| Effetti diretti | +4M · -18P · +2R · 6m |
| Flag accesi | `paid_silent_partner_full` |
| Traiettorie | ethical: +3 |
| Feedback educativo | *« Negoziare al ribasso con un malato di solito risparmia denaro e brucia la nota interiore. »* |

#### → Swipe destra (B) · `negotiate_down_silent` — "Negozi al ribasso, è il mercato"

| | |
|---|---|
| Effetti diretti | -3M · -10P · -1R · +1S · 6m |
| Flag accesi | `negotiated_silent_down` |

### `arc_unpaid_friend_revenge_01` — Il prestito mai restituito

> Sono passati 10 anni dal prestito mai restituito. Vedi su LinkedIn che lui ha appena venduto la sua nuova società. Ha incassato. Non ti ha mai scritto.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation |
| Status richiesto | employee, manager, executive, founder, ceo |
| Requisiti | età ≥50 · tutti: `friend_lost_money` |
| Peso pesca | base **25** |
| Limiti | cooldown **99** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, betrayal |
| Storyline | `arc_friend_loan` |

**Scelte:**

#### ← Swipe sinistra (A) · `send_friendly_msg` — "Un messaggio cordiale: « Felice per te. »"

| | |
|---|---|
| Effetti diretti | +3M · +1R · +1S · 1m |
| Flag accesi | `dignity_over_money_friend` |
| Traiettorie | ethical: +3 |

#### → Swipe destra (B) · `demand_old_money` — "Lo chiami: « Adesso puoi restituirli. »"

| | |
|---|---|
| Effetti diretti | -2M · +8P · -1R · 6m |
| Flag accesi | `got_old_loan_back` |

### `arc_biographer_fallout_01` — La biografia diventa un caso

> Il biografo è in tendenza: un'università apre un corso sul suo metodo. Lui ti dedica la lectio inaugurale. Ti chiama: « Verrebbe a parlarci, una sera? »

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo, public_figure |
| Requisiti | età ≥70 · tutti: `mentored_biographer` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | media, callback, reputation |
| Storyline | `arc_biographer` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_lecture_biographer` — "Vai, parli da pari"

| | |
|---|---|
| Effetti diretti | +4M · -1P · +3R · +1S · 6m |
| Flag accesi | `closed_biographer_circle` |
| Traiettorie | ethical: +2 · reputation: +2 |

#### → Swipe destra (B) · `polite_no_biographer` — "Rifiuti per discrezione"

| | |
|---|---|
| Effetti diretti | +2M · +1R · 1m |

### `arc_first_employee_legacy_01` — La fondazione delle origini

> La tua prima dipendente, ora 75enne, propone una piccola fondazione comune: borse di studio per ragazze del sud che vogliono fare le ingegnere. 200.000 € seed, il tuo nome accanto al suo.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | retired, investor, ceo |
| Requisiti | età ≥70 · tutti: `honored_first_employee` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | work, callback, legacy |
| Storyline | `arc_first_employee` |

**Scelte:**

#### ← Swipe sinistra (A) · `co_found_foundation` — "Sì, lo facciamo insieme"

| | |
|---|---|
| Effetti diretti | +5M · -10P · +3R · 1y |
| Flag accesi | `co_founded_legacy_foundation` |
| Traiettorie | ethical: +3 · reputation: +2 |

#### → Swipe destra (B) · `fund_solo_foundation` — "Le doni la cifra, ne diventa direttrice"

| | |
|---|---|
| Effetti diretti | +3M · -8P · +1R · 6m |
| Flag accesi | `funded_first_employee_foundation` |
| Traiettorie | ethical: +2 |

### `arc_offshore_redeemed_recognition_01` — Onorificenza della Repubblica

> Una telefonata dal Quirinale. Niente clamore: un'onorificenza per « contributo alla trasparenza fiscale », a riconoscere chi ha collaborato attivamente con la Procura. Cerimonia privata.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy |
| Status richiesto | ceo, investor, retired, public_figure |
| Requisiti | età ≥68 · tutti: `voluntary_disclosure_late_done` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, redemption |
| Storyline | `arc_offshore` |

**Scelte:**

#### ← Swipe sinistra (A) · `accept_recognition` — "Accetti, vai alla cerimonia"

| | |
|---|---|
| Effetti diretti | +4M · +3R · 2m |
| Flag accesi | `received_quirinale_honor` |
| Traiettorie | ethical: +2 · reputation: +2 |

#### → Swipe destra (B) · `decline_recognition` — "Declini, era una scelta, non un merito"

| | |
|---|---|
| Effetti diretti | +5M · +2R · +1S · 1m |
| Flag accesi | `declined_quirinale_honor` |
| Traiettorie | ethical: +3 |

### `arc_old_classmate_help_request_01` — Dopo la rimpatriata, una richiesta

> Un mese dopo la rimpatriata, ti scrive un compagno che ricordavi vagamente. Sua figlia ha 22 anni, vuole entrare in finanza. Lui chiede solo un colloquio informativo, non favoritismi.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | executive, founder, ceo, investor |
| Requisiti | età ≥52 · tutti: `went_to_reunion` |
| Peso pesca | base **25** |
| Limiti | cooldown **8** · max occorrenze **1** · priorità **A** |
| Tag | personal, callback, friendship |
| Storyline | `arc_reunion` |

**Scelte:**

#### ← Swipe sinistra (A) · `meet_classmate_daughter` — "Sì, mezz'ora vera"

| | |
|---|---|
| Effetti diretti | +2M · +1R · +1S · 2m |
| Flag accesi | `helped_classmate_daughter` |
| Traiettorie | ethical: +2 |

#### → Swipe destra (B) · `decline_classmate_request` — "Niente conflitti di interesse"

| | |
|---|---|
| Effetti diretti | -1M · -1R · +1S · 1m |
| Flag accesi | `declined_classmate_request` |


---

## Pack 20 — Conseguenze e payoff

> Carte che ripagano scelte specifiche fatte anni prima: ogni carta è sbloccata da un flag impostato da una decisione del giocatore, così il mondo ricorda. Include i payoff della memoria dinastica (istituzioni e ombre ereditate alla successione).

**File:** `src/content/dynasty_ceo_block_20_consequences.json` · **19 carte**

### `cons_underpaid_team_walkout_01` — Il lunedì delle sedie vuote

> Tre dimissioni nella stessa settimana. Nessuna mail polemica: solo preavvisi puliti. Ricordi bene il giorno in cui hai scelto di pagare poco promettendo futuro. Il futuro è arrivato, e ha presentato il conto.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | tutti: `underpaid_team` |
| Peso pesca | base **25** · +3 se flag `team_burnout_risk` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | team, culture, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `raise_retroactively` — "Adegui gli stipendi, con scuse"

| | |
|---|---|
| Effetti diretti | -4P · +1R · 6m |
| Flag accesi | `fair_employment_culture` |
| Flag spenti | `underpaid_team` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Correggere un'iniquità costa meno di una cultura che si svuota. »* |

#### → Swipe destra (B) · `hold_the_line` — "Sostituisci chi se ne va"

| | |
|---|---|
| Effetti diretti | -1M · 6m |
| Flag accesi | `team_burnout_risk`, `ignored_culture_warning` |
| Feedback educativo | *« Il turnover non è un evento: è un sintomo che si ripete finché la causa resta. »* |

### `cons_dark_pattern_screenshot_01` — Lo screenshot che gira

> Un utente ha smontato pezzo per pezzo la schermata che confonde gli utenti — quella che avevi approvato tu. Il thread ha dodicimila condivisioni e cita il nome dell'azienda nel titolo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, executive |
| Requisiti | tutti: `dark_pattern_used` |
| Peso pesca | base **25** · +3 se flag `mission_drift` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | product, ethics, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `pull_feature_apologize` — "Rimuovi la schermata e chiedi scusa"

| | |
|---|---|
| Effetti diretti | -3P · +1R · 6m |
| Flag accesi | `public_apology_made` |
| Flag spenti | `dark_pattern_used` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Ammettere in fretta trasforma uno scandalo in un episodio. »* |

#### → Swipe destra (B) · `double_down_metrics` — "I numeri funzionano: la tieni"

| | |
|---|---|
| Effetti diretti | +3P · -1R · 6m |
| Flag accesi | `mission_drift`, `legal_risk_open` |
| Feedback educativo | *« Una metrica difesa contro gli utenti diventa prima o poi un fascicolo legale. »* |

### `cons_deferred_maintenance_bill_01` — Il soffitto del terzo piano

> L'inquilino chiama alle sette: un pezzo di intonaco è venuto giù in cucina. Nessun ferito, stavolta. È lo stesso soffitto su cui anni fa hai scelto di risparmiare.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | tutti: `deferred_maintenance` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | real_estate, risk, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `pay_full_repairs` — "Rifai tutto a regola d'arte"

| | |
|---|---|
| Effetti diretti | -4P · 6m |
| Flag accesi | `quality_asset` |
| Flag spenti | `deferred_maintenance` |
| Feedback educativo | *« La manutenzione rinviata non sparisce: matura interessi. »* |

#### → Swipe destra (B) · `blame_contractor` — "Dai la colpa all'impresa e rattoppi"

| | |
|---|---|
| Effetti diretti | -1P · -1R · 3m |
| Flag accesi | `legal_risk_open` |
| Feedback educativo | *« Scaricare la responsabilità apre contenziosi che costano più della riparazione. »* |

### `cons_quality_asset_premium_01` — L'offerta non richiesta

> Un fondo ti contatta: vogliono il tuo immobile, quello rifinito senza badare a spese. Offrono sopra mercato. « Si vede chi ha curato le cose », dice l'analista al telefono.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | tutti: `quality_asset` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | real_estate, reward, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `sell_premium` — "Vendi a premio"

| | |
|---|---|
| Effetti diretti | +6P · 6m |
| Flag accesi | `liquidity_buffer` |
| Feedback educativo | *« La qualità si paga una volta e si rivende molte volte. »* |

#### → Swipe destra (B) · `keep_flagship` — "Non è in vendita"

| | |
|---|---|
| Effetti diretti | +1R · 3m |
| Flag accesi | `landlord_experience` |
| Feedback educativo | *« Un asset eccellente è anche un biglietto da visita permanente. »* |

### `cons_humane_layoff_return_01` — La firma in fondo al contratto

> Il contratto più grosso dell'anno è sul tavolo. In fondo, la firma del direttore acquisti: è una delle persone che anni fa hai dovuto licenziare — con sei mesi di buonuscita e una lettera scritta a mano. Se la ricorda.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | founder, ceo, manager, executive |
| Requisiti | tutti: `humane_layoff` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | network, reward, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `welcome_partnership` — "Chiudi l'accordo e lo ringrazi"

| | |
|---|---|
| Effetti diretti | +4P · +1R · 6m |
| Flag accesi | `loyal_customer_base` |
| Feedback educativo | *« Il modo in cui chiudi le porte decide quali si riapriranno. »* |

#### → Swipe destra (B) · `keep_it_formal` — "Solo business, niente passato"

| | |
|---|---|
| Effetti diretti | +3P · 6m |
| Feedback educativo | *« Anche senza sentimento, la correttezza passata resta un vantaggio competitivo. »* |

### `cons_layoff_backlash_hiring_01` — Nessuno risponde agli annunci

> Tre posizioni aperte da mesi. Un candidato declina così: « Ho letto come avete gestito i tagli ». I licenziamenti silenziosi di allora oggi parlano a voce alta.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo, manager |
| Requisiti | tutti: `layoff_backlash_risk` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | hiring, culture, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `rebuild_trust_program` — "Riapri i conti di quel taglio"

| | |
|---|---|
| Effetti diretti | -2P · +1R · 1y |
| Flag accesi | `fair_employment_culture` |
| Flag spenti | `layoff_backlash_risk` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« La fiducia del mercato del lavoro si ricostruisce con atti, non con annunci. »* |

#### → Swipe destra (B) · `pay_salary_premium` — "Compri i candidati con stipendi fuori scala"

| | |
|---|---|
| Effetti diretti | -1M · -3P · 6m |
| Feedback educativo | *« Pagare il premio di sfiducia è il modo più caro di non affrontare la causa. »* |

### `cons_scrappy_mvp_techdebt_01` — Il prototipo che regge tutto

> Il sistema è caduto due volte questa settimana. Sotto il prodotto che vende c'è ancora il prototipo che hai scritto di notte anni fa: allora era coraggio, adesso è una crepa nelle fondamenta.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | patr. ≥25 · tutti: `scrappy_mvp` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | product, tech_debt, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `rewrite_platform` — "Riscrivi le fondamenta"

| | |
|---|---|
| Effetti diretti | -4P · +1S · 1y |
| Flag accesi | `trusted_product` |
| Flag spenti | `scrappy_mvp` |
| Feedback educativo | *« Il debito tecnico è debito vero: prima lo ripaghi, meno interessi maturano. »* |

#### → Swipe destra (B) · `keep_patching` — "Un'altra toppa, si va avanti"

| | |
|---|---|
| Effetti diretti | -1M · -1R · 6m |
| Flag accesi | `deferred_maintenance` |
| Feedback educativo | *« Ogni toppa sposta il problema in avanti — e lo ingrandisce. »* |

### `cons_outsourced_mvp_lockin_01` — Il codice è loro

> L'agenzia che ti costruì il prodotto alza le tariffe del 60%. Rileggi il contratto di allora: la proprietà del codice non è mai stata davvero tua. Comprare in fretta si paga due volte.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | tutti: `outsourced_mvp` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | product, vendor, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `buy_the_code` — "Ricompri la proprietà del codice"

| | |
|---|---|
| Effetti diretti | -3P · +1S · 6m |
| Flag spenti | `outsourced_mvp` |
| Feedback educativo | *« Il controllo degli asset critici non è un costo: è assicurazione. »* |

#### → Swipe destra (B) · `rebuild_inhouse` — "Ricostruisci tutto internamente"

| | |
|---|---|
| Effetti diretti | -2P · +2S · 2y |
| Flag accesi | `scrappy_mvp` |
| Flag spenti | `outsourced_mvp` |
| Feedback educativo | *« Internalizzare costa tempo, ma trasforma una dipendenza in competenza. »* |

### `cons_side_project_traction_01` — Il progetto della sera cresce da solo

> Il progetto che porti avanti la sera ha superato lo stipendio per il secondo mese di fila. Lo hai tenuto piccolo per prudenza. Adesso è lui a chiederti di scegliere.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager |
| Requisiti | tutti: `side_project` · nessuno: `startup_founded`, `full_time_founder`, `exit_done` |
| Peso pesca | base **25** · +3 se flag `chose_high_growth_path` |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | founder, opportunity, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `go_all_in` — "Ti dimetti e ci vai dentro"

| | |
|---|---|
| Effetti diretti | -1M · -2P · +1S · 6m |
| Flag accesi | `startup_founded`, `full_time_founder` |
| Flag spenti | `side_project` |
| Traiettorie | founder: +2 |
| Nuovo status | `founder` |
| Feedback educativo | *« La prudenza ha un tempo. Anche il coraggio. »* |

#### → Swipe destra (B) · `sell_quietly` — "Lo vendi a chi può scalarlo"

| | |
|---|---|
| Effetti diretti | +1M · +5P · 6m |
| Flag accesi | `liquidity_event` |
| Flag spenti | `side_project` |
| Feedback educativo | *« Vendere bene un progetto piccolo vale più che trascinarne uno medio. »* |

### `cons_solo_founder_weight_01` — Tutte le decisioni hanno il tuo nome

> Hai scelto di restare solo al comando, e ha funzionato. Ma stanotte, davanti all'ennesima decisione che nessuno può prendere al posto tuo, la solitudine pesa quanto il fatturato.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | founder, ceo |
| Requisiti | tutti: `solo_founder` · nessuno: `cofounder_joined` |
| Peso pesca | base **25** · +3 se mentalHealth <= 4 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | founder, mental_health, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `build_inner_circle` — "Costruisci una cerchia di pari"

| | |
|---|---|
| Effetti diretti | +1M · -1P · 6m |
| Flag accesi | `internal_network` |
| Feedback educativo | *« Decidere da soli non significa pensare da soli. »* |

#### → Swipe destra (B) · `carry_alone` — "Hai sempre retto: reggi ancora"

| | |
|---|---|
| Effetti diretti | -2M · 6m |
| Flag accesi | `burnout_risk` |
| Feedback educativo | *« La resistenza è una risorsa finita che si consuma in silenzio. »* |

### `cons_lifestyle_trap_month_01` — Il mese in cui i conti non tornano

> L'estratto conto è chiaro: lo stile di vita che hai costruito nei mesi buoni non sa che i mesi buoni sono finiti. Le uscite hanno la memoria lunga, le entrate no.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor, unemployed |
| Requisiti | patr. ≤35 · tutti: `lifestyle_inflation` |
| Peso pesca | base **25** · +4 se patrimony <= 20 |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | lifestyle, finance, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `cut_lifestyle_now` — "Tagli adesso, prima che tagli qualcun altro"

| | |
|---|---|
| Effetti diretti | -1M · +2P · 6m |
| Flag spenti | `lifestyle_inflation` |
| Feedback educativo | *« Ridimensionarsi per scelta costa orgoglio; farlo per necessità costa tutto. »* |

#### → Swipe destra (B) · `borrow_for_facade` — "Credito al consumo: nessuno deve accorgersene"

| | |
|---|---|
| Effetti diretti | +1P · 6m |
| Flag accesi | `short_term_debt`, `creditor_pressure` |
| Feedback educativo | *« Finanziare l'immagine con il debito significa pagare interessi sulla vanità. »* |

### `cons_emergency_fund_strength_01` — La calma di chi ha sei mesi davanti

> Una trattativa importante si mette male e l'altra parte tira sul tempo, convinta che tu debba chiudere a ogni costo. Non sa che la riserva costruita anni fa ti permette di alzarti dal tavolo.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | tutti: `emergency_fund` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | finance, reward, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `negotiate_from_strength` — "Ti alzi dal tavolo. Richiameranno."

| | |
|---|---|
| Effetti diretti | +4P · +1R · 6m |
| Flag accesi | `liquidity_buffer` |
| Feedback educativo | *« La liquidità non rende: compra la libertà di dire no. Che rende. »* |

#### → Swipe destra (B) · `fund_a_bold_bet` — "Usi la riserva per un colpo ambizioso"

| | |
|---|---|
| Effetti diretti | 6m |
| Flag spenti | `emergency_fund` |
| Success check | base 55% · mod stat: skills×3 · clamp 5-95% |
| ↳ Se riesce | +8P · 0m |
| ↳ Se fallisce | -5P · 0m · flag: `cashflow_pressure` |
| Feedback educativo | *« Usare il cuscinetto come leva trasforma la sicurezza in esposizione. »* |

### `cons_mentor_door_01` — La porta che apre chi ci è già passato

> La persona che ti ha rimesso in piedi dopo la crisi ti chiama: « C'è un'operazione. Ti ho fatto il nome io. Non farmi sfigurare. » È fiducia in prestito: la seconda non te la presterà nessuno.

| Campo | Valore |
|---|---|
| Fasi di vita | building, consolidation |
| Status richiesto | employee, manager, founder, ceo, investor |
| Requisiti | tutti: `mentor_after_crisis` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | mentor, opportunity, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `take_mentor_deal` — "Entri nell'operazione"

| | |
|---|---|
| Effetti diretti | 1y |
| Success check | base 50% · mod stat: skills×3 · mod flag: `crisis_lesson_learned`+10, `personal_risk_rules`+8 · clamp 5-95% |
| ↳ Se riesce | +7P · +1R · 0m |
| ↳ Se fallisce | -3P · -1R · 0m |
| Feedback educativo | *« Le lezioni della crisi valgono solo se cambiano come decidi la volta dopo. »* |

#### → Swipe destra (B) · `decline_gracefully` — "Rifiuti: non sei ancora pronto"

| | |
|---|---|
| Effetti diretti | +1M · 3m |
| Feedback educativo | *« Conoscere i propri tempi è una forma di gestione del rischio. »* |

### `cons_strict_mentor_inheritance_01` — L'officina del vecchio

> Il vecchio imprenditore che ti trattava senza sconti è morto. Il notaio legge: a te lascia la sua quota nell'officina dove ti faceva ricominciare da capo ogni volta che sbagliavi. « A chi ha imparato », dice il testamento.

| Campo | Valore |
|---|---|
| Fasi di vita | consolidation, legacy |
| Status richiesto | employee, manager, founder, ceo, investor, retired |
| Requisiti | tutti: `strict_mentor` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | mentor, legacy, consequence |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `honor_mentor_stake` — "Tieni la quota e la fai funzionare"

| | |
|---|---|
| Effetti diretti | +1R · +1S · 6m |
| Flag accesi | `earned_competence` |
| Traiettorie | ethical: +1 |
| Feedback educativo | *« Certi lasciti non sono asset: sono responsabilità con un nome sopra. »* |

#### → Swipe destra (B) · `sell_mentor_stake` — "Vendi la quota: era solo una quota"

| | |
|---|---|
| Effetti diretti | -1M · +3P · 3m |
| Feedback educativo | *« Monetizzare tutto è legittimo. Ma qualcosa, monetizzato, smette di esistere. »* |

### `cons_inherited_institutions_01` — L'eredità che funziona

> Il family office costruito dalla generazione prima di te ti convoca per il primo briefing. Dossier ordinati, rischi mappati, regole scritte da qualcuno che pensava a te prima che tu potessi capirle.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor |
| Requisiti | tutti: `succession_recent`, `family_office` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | succession, governance, generational |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `trust_the_system` — "Studi il sistema e lo rispetti"

| | |
|---|---|
| Effetti diretti | +1M · +1S · 6m |
| Flag accesi | `professional_wealth_management`, `respects_family_governance` |
| Traiettorie | heir: +1 |
| Feedback educativo | *« Le istituzioni familiari sono lettere scritte alla generazione successiva. »* |

#### → Swipe destra (B) · `dismantle_it` — "Smonti tutto: ora si fa a modo tuo"

| | |
|---|---|
| Effetti diretti | +3P · 6m |
| Flag accesi | `personal_wealth_control`, `governance_conflict` |
| Flag spenti | `family_office` |
| Feedback educativo | *« Smontare una struttura che funziona è una scommessa contro chi l'ha già vinta. »* |

### `hb_childhood_ordinary_year_01` — Un anno come tanti

> Scuola, casa, le solite facce. Un anno che non finirà nei racconti di famiglia. Eppure anche gli anni semplici lasciano qualcosa.

| Campo | Valore |
|---|---|
| Fasi di vita | dynastic_childhood, adolescence |
| Status richiesto | child, student |
| Requisiti | — |
| Peso pesca | base **1** |
| Limiti | cooldown **0** · max occorrenze **∞** · priorità **C** |
| Tag | heartbeat, childhood |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `ordinary_play` — "Lo riempi di giochi e amici"

| | |
|---|---|
| Effetti diretti | +1M · 1y |
| Feedback educativo | *« Crescere bene è anche questo: tempo senza obiettivi. »* |

#### → Swipe destra (B) · `ordinary_curiosity` — "Lo riempi di domande e libri"

| | |
|---|---|
| Effetti diretti | +1S · 1y |
| Feedback educativo | *« La curiosità coltivata da piccoli diventa metodo da grandi. »* |

### `hb_adult_ordinary_year_01` — Un anno ordinario

> Nessuna svolta, nessuna crisi: dodici mesi di lavoro fatto e cene rimandate. La vita, per una volta, non chiede decisioni — solo come usarla.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation, legacy |
| Status richiesto | student, unemployed, employee, manager, executive, founder, ceo, investor, public_figure, retired |
| Requisiti | — |
| Peso pesca | base **1** |
| Limiti | cooldown **0** · max occorrenze **∞** · priorità **C** |
| Tag | heartbeat, life |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `ordinary_recover` — "Rallenti e recuperi energie"

| | |
|---|---|
| Effetti diretti | +1M · 1y |
| Feedback educativo | *« Gli anni senza eventi sono quelli in cui si ripara la macchina. »* |

#### → Swipe destra (B) · `ordinary_sharpen` — "Affini il mestiere in silenzio"

| | |
|---|---|
| Effetti diretti | -1M · +1S · 1y |
| Feedback educativo | *« La competenza si accumula soprattutto quando nessuno guarda. »* |

### `hb_decline_quiet_season_01` — Una stagione lenta

> Le giornate hanno preso un ritmo che non comanda più nessuno. Il telefono squilla meno. Resta da decidere come abitare il tempo che resta.

| Campo | Valore |
|---|---|
| Fasi di vita | legacy, decline |
| Status richiesto | unemployed, employee, manager, executive, founder, ceo, investor, public_figure, retired |
| Requisiti | età ≥70 |
| Peso pesca | base **1** |
| Limiti | cooldown **0** · max occorrenze **∞** · priorità **C** |
| Tag | heartbeat, decline |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `quiet_company` — "Cerchi compagnia, voci, tavola piena"

| | |
|---|---|
| Effetti diretti | +1M · 1y |
| Feedback educativo | *« Alla fine, il patrimonio più liquido sono le persone che rispondono. »* |

#### → Swipe destra (B) · `quiet_order` — "Metti ordine in carte e ricordi"

| | |
|---|---|
| Effetti diretti | +1S · 1y |
| Feedback educativo | *« Ordinare il passato è l'ultimo servizio che si fa a chi resta. »* |

### `cons_inherited_shadow_01` — Il fascicolo nel cassetto

> Tra le carte ereditate c'è un fascicolo che nessuno ti aveva mostrato: strutture opache, posizioni dominanti, vecchie ruggini col pubblico. Non le hai scelte tu. Ma adesso portano il tuo nome.

| Campo | Valore |
|---|---|
| Fasi di vita | formation, building, consolidation |
| Status richiesto | student, unemployed, employee, manager, founder, ceo, investor |
| Requisiti | tutti: `succession_recent` · almeno uno: `opaque_tax_structure`, `monopoly_position`, `public_backlash_privilege`, `overused_family_name` |
| Peso pesca | base **25** |
| Limiti | cooldown **—** · max occorrenze **1** · priorità **A** |
| Tag | succession, risk, generational |
| Storyline | `consequences` |

**Scelte:**

#### ← Swipe sinistra (A) · `clean_break` — "Paghi il prezzo e ripulisci tutto"

| | |
|---|---|
| Effetti diretti | -4P · +1R · 1y |
| Flag accesi | `tax_regularized` |
| Flag spenti | `opaque_tax_structure`, `public_backlash_privilege` |
| Traiettorie | ethical: +2 |
| Feedback educativo | *« Le eredità si accettano con beneficio d'inventario — anche quelle morali. »* |

#### → Swipe destra (B) · `defend_legacy` — "Difendi ogni scelta di chi c'era prima"

| | |
|---|---|
| Effetti diretti | +1P · 6m |
| Flag accesi | `legal_risk_open` |
| Feedback educativo | *« Difendere il passato in blocco significa firmare anche i suoi errori. »* |
