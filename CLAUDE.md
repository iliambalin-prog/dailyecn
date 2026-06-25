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
- Illness script affiché **segment par segment** avec bouton "Suivant" entre chaque
- Segments dans cet ordre fixe :
  1. Terrain & facteurs prédisposants
  2. Physiopathologie / mécanisme
  3. Présentation clinique
  4. Examens complémentaires clés
  5. Traitement (grandes lignes)
  6. Pièges & perles ECN
- Chaque segment : texte généré LLM + liens YouTube suggérés (inclus dans le prompt)
- **Chat LLM** : sticky — sidebar sur desktop, panneau bas fixe sur mobile — disponible dès le début, contexte = item en cours + segment actuel
- Après segment 6 : bouton **"Voir le cas clinique"**
- **Cas clinique** : vignette ouverte 150–200 mots + 3 questions ouvertes progressives générées LLM → l'user répond librement → correction narrative générée LLM
- Bouton **"Régénérer un nouveau cas"** disponible après correction
- Tout l'historique (chat + cas clinique) sauvegardé en base

---

## Prompts LLM

### Prompt 1 — Illness script
```
Tu es un enseignant en médecine française préparant un étudiant aux ECN.
Génère un illness script structuré pour l'item ECN : [ITEM_TITRE].
Réponds en 6 segments distincts, chacun précédé de son titre exact :
1. Terrain & facteurs prédisposants
2. Physiopathologie / mécanisme
3. Présentation clinique
4. Examens complémentaires clés
5. Traitement (grandes lignes)
6. Pièges & perles ECN
Pour chaque segment, suggère 1 lien YouTube pertinent en français si disponible.
Sois dense, clinique, orienté ECN. Pas encyclopédique.
```

### Prompt 2 — Chat contextuel
```
Tu es un tuteur médical pour étudiant en médecine française (ECN).
Item en cours : [ITEM_TITRE]. Segment actuel : [SEGMENT_TITRE].
Contenu du segment : [SEGMENT_CONTENU].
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
2.3 Study page — layout complet, 6 segments mockés, chat panel vide, cas clinique mocké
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
