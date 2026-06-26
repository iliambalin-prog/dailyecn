# CLAUDE.md — Daily ECN

## Concept
App web (puis mobile via Capacitor) de révision quotidienne des 367 items ECN français.
Chaque jour : 1 item tiré sans répétition → illness script segmenté → chat LLM → cas clinique final.
Durée cible : ~15 min/matin. Gratuit, communauté médicale française.
Ton produit : "journal médical haut de gamme" — l'étudiant se sent ironiquement important, comme lire le FT avec son café.

---

## Stack
- **Framework** : Next.js (App Router)
- **DB + Auth** : Supabase (Auth natif + PostgreSQL)
- **Déploiement** : Vercel
- **Mobile** : Capacitor (phase ultérieure)
- **LLM** : Groq ou Gemini Flash (API gratuite) — appels à la volée, pas de pré-génération stockée
- **Langue** : 100% français (UI + prompts + contenu généré)

---

## Auth
- Google OAuth + email/password (au choix de l'user)
- Supabase Auth natif
- Multi-device : même compte = même historique partout (base centralisée)

---

## Base de données Supabase

```sql
users
  id uuid PK
  email text
  created_at timestamp
  streak int
  last_active_date date

daily_draws
  id uuid PK
  user_id FK → users
  item_id int (1–367)
  date date
  status enum: pending | studying | completed | skipped
  -- 1 seul draw actif par jour par user
  -- évite les répétitions : tirage parmi les item_id non encore vus

item_sessions
  id uuid PK
  user_id FK
  item_id int
  date date
  segments_completed int
  cas_clinique_done bool
  cas_clinique_score text nullable

chat_history
  id uuid PK
  user_id FK
  item_id int
  session_date date
  messages jsonb  -- array [{role, content}]
```

---

## Pages & flow exact

### 1. Dashboard (home)
- Citation médicale/motivationnelle du jour
- Recap item J-1 (titre + lien pour revoir)
- Countdown en jours jusqu'aux ECN
- Stats : items vus / 367 · streak · items restants
- Bouton unique bien visible sans scroller : **"Voir l'item du jour"**

### 2. Item reveal (slot machine)
- Déclenchement : pull vers le bas (gesture) ou clic bouton
- Animation : items ECN scrollent de bas en haut en cascade, blur progressif, son tic-tac
- Ralentissement progressif → freeze sur l'item du jour
- Affiché : "Item 331 — Traumatisme crânien" (numéro + intitulé)
- Deux actions :
  - **"Passer — voir un autre jour"** → status = skipped, item réintégré dans le pool, retour dashboard
  - **"Étudier"** → navigate vers study page

### 3. Study page
- Header : titre de l'item + barre de progression sur les 14 étapes ("Étape X/14")
- Illness script affiché **étape par étape** avec bouton "Suivant →" entre chaque
- Étapes dans cet ordre fixe :
  1. Physiologie normale (anatomie/histologie/biologie cellulaire pertinentes)
  2. Le primum movens & physiopathologie d'ensemble
  3. Facteurs favorisants, pathogénie & épidémiologie (patient typique)
  4. Chronologie (apparition, progression, valeur diagnostique du temps)
  5. Motif de consultation (chief complaint, 1 phrase + rappel physiopatho)
  6. Tableau clinique complet
  7. Signes de gravité & urgence
  8. Diagnostics différentiels
  9. Éléments différentiels (spécificité clinique de la maladie)
  10. Examens complémentaires (1ère/2e/3e intention + rationale de chacun)
  11. Diagnostic positif (critères, nature du diagnostic)
  12. Prise en charge de base (exploration, ttt, pronostic)
  13. Synthèse narrative (philosophie de prise en charge)
  14. Pièges, erreurs fréquentes & traquenards ECN
- Chaque étape : texte généré LLM + 1 lien YouTube suggéré (inclus dans le prompt)
- **Chat LLM** : sticky — sidebar sur desktop, sur mobile barre compacte fixée en bas (toujours visible) qui ouvre un tiroir plein écran au tap — disponible dès le début, contexte = item en cours + étape actuelle
- Après étape 14 : bouton **"Voir le cas clinique"**
- **Cas clinique** : vignette ouverte 150–200 mots + 3 questions ouvertes progressives générées LLM → l'user répond librement → correction narrative générée LLM
- Bouton **"Régénérer un nouveau cas"** disponible après correction
- Tout l'historique (chat + cas clinique) sauvegardé en base

---

## Prompts LLM

### Prompt 1 — Illness script
```
Tu es un enseignant en médecine française préparant un étudiant aux ECN.
Génère un illness script structuré pour l'item ECN : [ITEM_TITRE].
Réponds en 14 étapes distinctes, chacune précédée de son titre exact :
1. Physiologie normale — anatomie régionale, anatomie de surface, histologie,
   génétique et biologie cellulaire pertinentes pour cette pathologie
2. Le primum movens & physiopathologie d'ensemble — l'élément initial qui
   dérègle tout, puis les mécanismes en cascade, en bullet points denses
3. Facteurs favorisants, pathogénie & épidémiologie — facteurs de risque et
   leur lien avec la pathogénie, "patient typique", fréquence globale
4. Chronologie — âge/moment d'apparition clinique et biologique, vitesse de
   progression, valeur diagnostique différentielle du temps
5. Motif de consultation — 1 phrase pour le(s) chief complaint(s), 1 phrase
   de rappel physiopathologique (le tableau clinique complet vient après)
6. Tableau clinique — description longue et complète : symptômes, signes,
   examen clinique, sans parler des examens complémentaires
7. Urgence — ce qui définit une situation grave nécessitant une prise en
   charge urgente
8. Diagnostics différentiels — au regard du motif de consultation et du
   tableau clinique global
9. Éléments différentiels — ce qui est clinique­ment unique à cette maladie
   et la distingue des diagnostics différentiels
10. Examens complémentaires — 1ère, 2e, 3e intention si pertinent, exhaustif
    (biologie incluse), avec le rationnel de chaque examen
11. Diagnostic positif — critères exacts, nature du diagnostic (clinique,
    biologique, radiologique...)
12. Prise en charge de base — exploration, diagnostics à exclure, bilan
    d'extension, traitement, pronostic
13. Synthèse narrative — la philosophie globale de prise en charge de cette
    maladie, en quelques phrases
14. Pièges & erreurs fréquentes — méconceptions, traquenards ECN, erreurs
    cliniques classiques à éviter
Pour chaque étape, suggère 1 lien YouTube pertinent en français si disponible.
Sois dense, clinique, orienté ECN. Pas encyclopédique.
```

### Prompt 2 — Chat contextuel
```
Tu es un tuteur médical pour étudiant en médecine française (ECN).
Item en cours : [ITEM_TITRE]. Étape actuelle : [ETAPE_TITRE].
Contenu de l'étape : [ETAPE_CONTENU].
Réponds aux questions de l'étudiant de façon pédagogique, concise, orientée ECN.
```

### Prompt 3 — Cas clinique
```
Tu es un examinateur ECN.
Génère une vignette clinique réaliste pour l'item : [ITEM_TITRE].
Format : vignette narrative (150–200 mots) suivie de 3 questions ouvertes progressives.
Après que l'étudiant a répondu, fournis une correction narrative détaillée avec les points clés ECN.
```

---

## Logique métier critique
- **Anti-répétition** : au tirage, vérifier `daily_draws` pour exclure les item_id déjà vus par ce user
- **Un seul item actif par jour** : si l'user revient le même jour → retrouver le draw existant, ne pas en créer un nouveau
- **Item skippé** : status = skipped, réintégré dans le pool des non-vus pour un tirage futur
- **Cycle complet** : quand les 367 sont vus (status completed), le pool se réinitialise automatiquement
- **Historique** : depuis le dashboard, l'user peut lister tous ses items vus et régénérer un cas clinique sur n'importe lequel

---

## Design
- **Style** : Newspaper chic — Financial Times / NY Times / Medium
- **Palette** : noir, blanc, gris — pas de couleurs vives — accents gris foncé uniquement
- **Typographie** : élégante, sérieuse, Silicon Valley
- **Animations** : smooth uniquement (slot machine, transitions, segment reveal)
- **Son** : tic-tac pendant la slot machine (optionnel / activable)
- **Responsive** : mobile-first, desktop soigné

---

## Workflow de validation UI (Design Recreation)
Philosophie : "Done, Screenshoted, Critiqued, Improved and over and over"

1. **Programmation** : Coder la page en suivant les spécifications de style.
2. **Vérification (Screenshot)** : Générer une capture d'écran de rendu avec Puppeteer :
   ```bash
   npx puppeteer screenshot <chemin-de-la-page> --fullpage
   ```
   *(Capturer également des sections individuelles si nécessaire)*.
3. **Analyse** : Comparer la capture avec le design de référence et lister les écarts de pixel (espacements, police, couleurs hex, rayons de bordure, etc.).
4. **Feedback & Pause** : Présenter la liste détaillée des écarts à corriger et **s'arrêter immédiatement** (ne pas réécrire le code avant d'avoir reçu le feu vert).
5. **Boucle "REITERATE"** : Lorsque l'utilisateur écrit **"REITERATE"**, appliquer les corrections, relancer la capture Puppeteer, réanalyser et attendre à nouveau jusqu'à ce que la précision soit parfaite (écart < 2-3px).

---

## Roadmap de développement (ordre à respecter)

### Phase 1 — Scaffold & design system
1.1 Init Next.js + config Vercel
1.2 Tailwind + fonts + composants de base
1.3 Design system : typographie, palette, boutons, cards, layout

### Phase 2 — Frontend pur (données mockées)
2.1 Dashboard complet — données hardcodées
2.2 Slot machine — animation complète, son, boutons
2.3 Study page — layout complet, 14 étapes mockées, chat panel vide, cas clinique mocké
→ L'app est navigable de bout en bout, tout est beau, rien n'est connecté

### Phase 3 — Supabase setup
3.1 Créer projet Supabase, variables d'env Vercel + `.env.local`
3.2 Créer les 4 tables SQL
3.3 Configurer Auth (Google OAuth + email/password, callback URL)
3.4 Brancher auth dans Next.js : login, session, redirections

### Phase 4 — Connexion DB → UI
4.1 Logique tirage quotidien (fonction anti-répétition)
4.2 Dashboard branché sur vraies stats Supabase
4.3 Item reveal branché sur vrai tirage
4.4 Study page branchée : item_sessions + chat_history mis à jour en temps réel

### Phase 5 — Intégration LLM
5.1 Config API (Groq ou Gemini Flash), clé en variable d'env
5.2 Route API Next.js → Prompt 1 (illness script)
5.3 Route API → Prompt 2 (chat contextuel)
5.4 Route API → Prompt 3 (cas clinique + correction)

### Phase 6 — Polish & edge cases
6.1 Edge cases : retour même jour, cycle 367 complet, skip logic
6.2 Page historique : items vus + régénération cas clinique
6.3 Responsive mobile soigné (chat sticky, slot machine tactile)
6.4 Déploiement Vercel prod + test multi-device

### Phase 7 — Mobile (ultérieur)
7.1 Capacitor : wrapper Next.js, build iOS/Android

---

## Exclusions MVP (ne pas implémenter)
- Flag / réexplication de segment
- QCM (vignette ouverte uniquement)
- Monétisation
- Notifications push
- Mode hors-ligne
