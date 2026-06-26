export interface IllnessScriptStep {
  title: string;
  paragraphs: string[];
  videoQuery: string;
}

export interface IllnessScript {
  itemNumber: number;
  itemTitle: string;
  steps: IllnessScriptStep[];
}

// Phase 2 (frontend pur) : contenu écrit à la main pour une pathologie classique,
// en attendant la génération LLM (Phase 5, Prompt 1 dans CLAUDE.md).
export const MOCK_ILLNESS_SCRIPT: IllnessScript = {
  itemNumber: 226,
  itemTitle: "Embolie pulmonaire",
  steps: [
    {
      title: "Physiologie normale",
      paragraphs: [
        "Circulation pulmonaire à basse pression, lit vasculaire très compliant avec une réserve de recrutement capillaire importante.",
        "Rapport ventilation/perfusion (V/Q) physiologiquement proche de 1 sur l'ensemble du parenchyme, échangeur alvéolo-capillaire dépendant du surfactant.",
        "Double vascularisation pulmonaire : artères pulmonaires (hématose) et artères bronchiques systémiques (nutrition du parenchyme), ce qui limite la nécrose en cas d'obstruction artérielle pulmonaire isolée.",
        "Système fibrinolytique endogène (plasmine, t-PA) assurant en permanence la lyse des micro-thrombus physiologiques.",
      ],
      videoQuery: "Physiologie de la circulation pulmonaire",
    },
    {
      title: "Le primum movens & physiopathologie d'ensemble",
      paragraphs: [
        "Triade de Virchow : stase veineuse, lésion endothéliale, hypercoagulabilité → formation d'un thrombus veineux profond (membre inférieur ++) → migration embolique vers les artères pulmonaires.",
        "Obstruction mécanique + vasoconstriction réflexe (sérotonine, thromboxane plaquettaires) → augmentation aiguë des résistances vasculaires pulmonaires → HTAP précapillaire aiguë.",
        "Dysfonction ventriculaire droite aiguë (cœur pulmonaire aigu) → interdépendance ventriculaire, septum interventriculaire paradoxal → sous-remplissage du VG → baisse du débit cardiaque gauche → état de choc obstructif si embolie massive.",
        "En parallèle : effet espace mort (zones ventilées non perfusées) et effet shunt (atélectasies réflexes, redistribution) → hypoxémie associée à une hypocapnie par hyperventilation réflexe.",
      ],
      videoQuery: "Physiopathologie de l'embolie pulmonaire",
    },
    {
      title: "Facteurs favorisants, pathogénie & épidémiologie",
      paragraphs: [
        "Facteurs de risque : chirurgie récente (orthopédique ++), immobilisation prolongée, cancer actif, antécédent personnel/familial de maladie thromboembolique veineuse, thrombophilie constitutionnelle (mutation Leiden, mutation du facteur II, déficits en protéine C/S ou antithrombine), grossesse et post-partum, contraception œstroprogestative, voyage prolongé, obésité, syndrome néphrotique.",
        "Patient typique : femme de 45 ans sous contraception œstroprogestative, alitée depuis une chirurgie orthopédique récente, présentant une dyspnée brutale.",
        "Épidémiologie : 3ᵉ cause de mortalité cardiovasculaire, incidence d'environ 1/1000/an, mortalité pouvant atteindre 30% en l'absence de traitement, pathologie largement sous-diagnostiquée.",
      ],
      videoQuery: "Facteurs de risque de la maladie thromboembolique veineuse",
    },
    {
      title: "Chronologie",
      paragraphs: [
        "Début clinique brutal, en quelques minutes à quelques heures. La thrombose veineuse profonde sous-jacente précède souvent de quelques jours à quelques semaines, parfois totalement asymptomatique.",
        "Sans traitement : évolution possible vers l'état de choc en quelques heures (embolie massive). Sous anticoagulation efficace : amélioration clinique en quelques jours, résorption radiologique/scintigraphique en plusieurs semaines.",
        "Risque de récidive précoce si traitement inadéquat ; risque tardif (mois à années) d'hypertension pulmonaire post-embolique chronique.",
      ],
      videoQuery: "Évolution naturelle de l'embolie pulmonaire",
    },
    {
      title: "Motif de consultation",
      paragraphs: [
        "Dyspnée aiguë inexpliquée, parfois associée à une douleur thoracique.",
        "Sous-jacent : obstruction vasculaire pulmonaire aiguë entraînant hypoxémie et majoration brutale du travail ventilatoire.",
      ],
      videoQuery: "Dyspnée aiguë : démarche diagnostique",
    },
    {
      title: "Tableau clinique",
      paragraphs: [
        "Dyspnée brutale et polypnée au premier plan, souvent associées à une douleur thoracique basithoracique de type pleural, majorée à l'inspiration profonde.",
        "Toux possible, hémoptysie en cas d'infarctus pulmonaire constitué, tachycardie, anxiété, sensation de mort imminente, voire syncope ou malaise dans les formes graves.",
        "Signes de thrombose veineuse profonde associée : douleur, œdème unilatéral d'un membre inférieur, signe de Homans.",
        "À l'examen : tachypnée, tachycardie, fébricule possible. Dans les formes graves : signes droits (turgescence jugulaire, reflux hépato-jugulaire, éclat du B2 au foyer pulmonaire, galop droit) et signes de choc (hypotension, marbrures, polypnée majeure).",
      ],
      videoQuery: "Sémiologie clinique de l'embolie pulmonaire",
    },
    {
      title: "Urgence",
      paragraphs: [
        "Signes de gravité définissant l'embolie pulmonaire à haut risque : état de choc (PAS < 90 mmHg ou chute > 40 mmHg), syncope, signes droits aigus, hypoxémie sévère.",
        "Ces patients relèvent d'une prise en charge immédiate en unité de soins intensifs/réanimation, avec discussion d'une thrombolyse.",
      ],
      videoQuery: "Embolie pulmonaire à haut risque : prise en charge en urgence",
    },
    {
      title: "Diagnostics différentiels",
      paragraphs: [
        "Syndrome coronarien aigu, péricardite aiguë, pneumothorax, pneumopathie aiguë, dissection aortique, exacerbation de BPCO ou crise d'asthme, douleur pariétale, attaque de panique.",
      ],
      videoQuery: "Diagnostics différentiels de la douleur thoracique aiguë",
    },
    {
      title: "Éléments différentiels",
      paragraphs: [
        "Caractère brutal de la dyspnée, sans fièvre franche initiale, dans un contexte de facteur de risque thromboembolique identifiable.",
        "Douleur de type pleural, sans irradiation typique du syndrome coronarien aigu, associée à des signes de thrombose veineuse profonde.",
        "Discordance clinico-radiologique caractéristique : hypoxémie franche avec radiographie thoracique souvent normale.",
      ],
      videoQuery: "Particularités cliniques de l'embolie pulmonaire",
    },
    {
      title: "Examens complémentaires",
      paragraphs: [
        "1ère intention : D-dimères (excellente valeur prédictive négative si probabilité clinique faible ou intermédiaire), gaz du sang artériel (recherche hypoxémie-hypocapnie), ECG (tachycardie sinusale, aspect S1Q3, bloc de branche droit, signes d'HTAP aiguë), radiographie thoracique (souvent normale, surtout utile pour éliminer un diagnostic différentiel).",
        "Examen de référence : angio-scanner thoracique, qui visualise directement le thrombus endo-artériel pulmonaire.",
        "2ᵉ intention : écho-doppler veineux des membres inférieurs (recherche de TVP associée), échographie cardiaque transthoracique (évaluation de la dysfonction ventriculaire droite et des signes de gravité), scintigraphie pulmonaire de ventilation/perfusion en cas de contre-indication à l'angio-scanner (insuffisance rénale, allergie à l'iode, grossesse).",
        "Biologie complémentaire : troponine et BNP pour la stratification du risque, bilan de thrombophilie si le contexte clinique l'évoque (sujet jeune, récidive, absence de facteur déclenchant).",
      ],
      videoQuery: "Stratégie diagnostique de l'embolie pulmonaire",
    },
    {
      title: "Diagnostic positif",
      paragraphs: [
        "Diagnostic de certitude radiologique : visualisation directe du thrombus à l'angio-scanner thoracique, ou défect de perfusion segmentaire à la scintigraphie V/Q en cas de contre-indication au scanner injecté.",
        "La démarche est probabiliste : un score de probabilité clinique (score de Genève révisé ou score de Wells) oriente la stratégie, en particulier la pertinence du dosage des D-dimères avant l'imagerie.",
      ],
      videoQuery: "Scores de probabilité clinique de l'embolie pulmonaire",
    },
    {
      title: "Prise en charge de base",
      paragraphs: [
        "Hospitalisation pour les formes à risque intermédiaire ou élevé ; prise en charge ambulatoire envisageable pour les formes à bas risque (score PESI bas).",
        "Anticoagulation curative immédiate (héparine de bas poids moléculaire ou fondaparinux, puis relais par anticoagulant oral direct, ou anticoagulant oral direct d'emblée selon le profil du patient), oxygénothérapie si hypoxémie, thrombolyse en cas d'état de choc.",
        "Recherche et traitement du facteur favorisant ou de la pathologie sous-jacente. Durée du traitement anticoagulant adaptée au caractère provoqué ou non provoqué de l'épisode (3 à 6 mois versus traitement prolongé).",
        "Pronostic favorable sous traitement bien conduit ; surveillance au long cours du risque de récidive et d'hypertension pulmonaire thromboembolique chronique.",
      ],
      videoQuery: "Traitement de l'embolie pulmonaire",
    },
    {
      title: "Synthèse narrative",
      paragraphs: [
        "Devant une dyspnée aiguë inexpliquée, la démarche consiste d'abord à évaluer la probabilité clinique avant tout examen complémentaire, puis à rechercher activement les signes de gravité hémodynamique qui conditionnent l'urgence thérapeutique — anticoagulation immédiate, voire thrombolyse — et enfin à confirmer le diagnostic par l'imagerie la plus adaptée au terrain du patient, sans jamais retarder un traitement empirique en cas de forte suspicion chez un patient instable.",
      ],
      videoQuery: "Démarche diagnostique globale de l'embolie pulmonaire",
    },
    {
      title: "Pièges & erreurs fréquentes",
      paragraphs: [
        "Éliminer une embolie pulmonaire devant une radiographie thoracique normale est une erreur fréquente : elle est le plus souvent normale dans cette pathologie.",
        "Ne pas se fier aux D-dimères en cas de forte probabilité clinique : ils ne servent qu'à exclure le diagnostic en cas de probabilité faible ou intermédiaire.",
        "Ne pas retarder l'anticoagulation en attendant la confirmation par l'imagerie chez un patient hémodynamiquement instable.",
        "Ne pas oublier de rechercher une thrombose veineuse profonde associée et un facteur déclenchant — y compris néoplasique — devant une embolie pulmonaire non provoquée, en particulier chez le sujet âgé.",
      ],
      videoQuery: "Pièges diagnostiques de l'embolie pulmonaire",
    },
  ],
};
