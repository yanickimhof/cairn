(function () {
  "use strict";

  // Installed as a web app, the window opens once at a calm height (the browser remembers any size you give it afterwards).
  (function sizeTheWindow() {
    try {
      if (!window.matchMedia || !window.matchMedia("(display-mode: standalone)").matches || window.localStorage.getItem("cairn.sized")) { return; }
      window.localStorage.setItem("cairn.sized", "1");
      window.resizeTo(window.outerWidth, Math.min(720, window.screen.availHeight));
    } catch (e) { /* a browser that does not allow it keeps its own size */ }
  })();

  var D = {
    fr: {
      brand: "Cairn · Pocket AI souverain", components: "Composants",
      updAvail: "Mise à jour disponible : ", updFlash: "Relancez la commande d’installation",
      about: "À propos", aboutTagline: "Pocket AI souverain",
      aboutProfile: "Les modèles s’adaptent à votre ordinateur : profil Léger, Standard ou Élevé. Réglages, Modèles pour changer.", aboutText: "Importez (fichiers audio ou, en option, votre compte Pocket en lecture seule), transcrivez et résumez vos enregistrements, entièrement sur cet ordinateur. Aucun compte, aucun cloud, aucune télémétrie.",
      aboutLegal: "v{v} · © 2026 Yanick Imhof · Licence MIT · Non affilié à Pocket.", uiLang: "Langue de l’interface",
      off: "Non", on: "Oui",
      devGpuHint: "Identification des interlocuteurs sur la puce graphique (au moins 4 fois plus rapide, même résultat). Cliquer pour utiliser le processeur.", devCpuHint: "Identification des interlocuteurs sur le processeur. Cliquer pour utiliser la puce graphique.",
      taskWhat: "Action", taskWho: "Qui", taskWhen: "Quand", taskEditHint: "Modifier l’action", taskDelHint: "Supprimer l’action", taskDelAsk: "Supprimer cette action ?",
      tplMine: "Mes modèles de note", tplEditHint: "Créer ou modifier un modèle de note", tplName: "Nom du modèle", tplPrompt: "Ex. : Compte rendu client. Sections : Objectifs, Risques, Décisions, Prochaines étapes. Une ligne chacune.", tplEditRow: "Modifier le modèle", tplHelp: "Citez les sections voulues, dans l’ordre : la note aura un TL;DR, les actions, puis une section par nom. Un ton ou une longueur peuvent s’ajouter.", tplStar: "Utiliser pour toutes les nouvelles notes", tplDelAsk: "Supprimer ce modèle ?", tplNone: "Aucun modèle pour l’instant",
      tagHint: "Tags", tagPlaceholder: "Ajouter un tag", tagDismissHint: "Ignorer les suggestions", tagAcceptHint: "Ajouter ce tag", tagRemoveHint: "Retirer ce tag", tagFilterHint: "Filtrer par tag", tagsSuggest: "Suggérer des tags", tagsSuggestHint: "Après chaque note, Cairn propose jusqu’à 3 de vos tags existants, à valider. Un appel de plus au modèle par note.", tagApplied: "{n} notes taguées", pickTagPlaceholder: "#tag",
      find: "Rechercher", findPlaceholder: "Demandez n’importe quoi à votre Pocket", findNone: "Aucun résultat", tasks: "Toutes mes actions", tasksNone: "Aucune action pour l’instant", tasksCopy: "Copier les actions à faire", tasksUnassigned: "Sans responsable", tasksCopied: "Actions copiées",
      listenHint: "Écouter à partir d’ici", mailHint: "Écrire le mail de suivi", mailTitle: "Mail de suivi", mailWriting: "Rédaction du mail…", mailCopy: "Copier le mail", mailOpen: "Ouvrir dans l’app Mail", mailRedo: "Réécrire le mail",
      vocab: "Vocabulaire", vocabHint: "Noms de personnes, de lieux et termes rares, un par ligne. Cairn corrige dans la transcription les mots qui leur ressemblent et impose leur orthographe au résumé. « Brant, Brand, Brandh => Brandt » remplace toujours chacun par Brandt (=>, -> et : fonctionnent). « Open Day => BRANDT Day | awards, ceremony » ne remplace qu’à côté de ces mots.",
      vocabTodo: "{n} notes utilisent un ancien vocabulaire", vocabAll: "Mettre à jour les notes", vocabChoose: "Choisir des notes", vocabRange: "Mettre à jour une période", vocabStarted: "{n} notes en cours de mise à jour", vocabNothing: "Aucune note à mettre à jour",
      pickCount: "{n} sélectionnée(s)", pickAll: "Tout sélectionner", pickGo: "Mettre à jour les notes choisies", pickCancel: "Annuler", vocabPlaceholder: "Un nom ou un terme par ligne", vocabSaved: "Vocabulaire enregistré", vocabFixes: "Corrections du vocabulaire",
      processedIn: "traité en", notInstalled: "Non installé", getIt: "Installer", refText: "Acheter un Pocket : 10 % de réduction", refNote: "Lien de parrainage facultatif. L’offre dépend uniquement de Pocket et peut changer.",
      models: "Modèles", modelsHint: "Choisir ou ajouter des modèles", modelsSpeech: "Transcription", modelsLlm: "Résumés", modelsDiar: "Identification des interlocuteurs",
      pk: "Pocket", pkOff: "Non connecté", pkOn: "Connecté · {n} importé(s)", pkHelp: "Importez vos enregistrements Pocket dans Cairn. Dans l’app Pocket, ouvrez Réglages, Clés API, puis créez une clé en lecture seule et collez-la ici. Cairn la garde dans le Trousseau du Mac et ne l’envoie qu’à Pocket. Il lit l’audio et le retranscrit ici ; ce que Pocket a produit est conservé à part dans la note.",
      pkKeyPh: "Clé Pocket (pk_…)", pkSaved: "Pocket est connecté", pkTestOk: "Connexion réussie · {n} enregistrement(s) chez Pocket", pkRemoved: "Clé retirée",
      pkImportNow: "Importer maintenant", pkAuto: "Importer automatiquement les nouveaux enregistrements", pkAutoHint: "Cairn regarde toutes les dix minutes ce que Pocket a de nouveau. Seuls les enregistrements faits à partir de maintenant sont repris ; les anciens s’importent avec le bouton.", pkTest: "Tester la connexion", pkRemove: "Retirer la clé",
      pkRunning: "Import en cours · {n}", pkResult: "Dernier import : {i} nouveau(x), {d} déjà présent(s)", pkNone: "Aucun import pour l’instant",
      pkErr: { bad_key: "Pocket refuse cette clé. Vérifiez qu’elle est complète et active.", unreachable: "Pocket est injoignable pour le moment.", rate_limited: "Pocket demande de patienter. Réessayez dans quelques minutes.", unavailable: "Pocket ne répond pas correctement. Réessayez plus tard.", blocked: "Cairn bloque cette connexion.", no_key: "Aucune clé enregistrée.", unsupported: "Disponible sur Mac pour le moment.", no_audio: "Un enregistrement n’a pas d’audio exploitable.", busy: "Un import est déjà en cours." },
      lockPlainExp: "{n} export(s) enregistré(s) avant le chiffrement restent lisibles dans le dossier Exports", lockPlainExpDone: "Exports effacés",
      mcpScope: "Périmètre MCP", mcpScopeAll: "Toutes les notes", mcpScopeTag: "Notes #{tag}", mcpScopeHint: "Limitez ce que Claude peut lire : seules les notes portant cette étiquette lui sont visibles. Vide : toutes les notes. Chaque lecture est inscrite au journal ci-dessous.",
      mcpTagPh: "Étiquette (vide : toutes)", mcpScopeSaved: "Périmètre enregistré", mcpJournal: "Journal des lectures", mcpJournalNone: "Aucune lecture pour l’instant", mcpWhat: { search: "Recherche", list: "Liste", read: "Lecture" }, mcpDenied: "refusé",
      hfToken: "Jeton Hugging Face", hfTokenHint: "Nécessaire une seule fois pour télécharger le modèle de diarisation (gratuit, compte Hugging Face requis ; il faut aussi accepter l’accès au modèle sur huggingface.co). Jamais utilisé ailleurs.",
      hfTokenNone: "Non configuré", hfTokenOn: "Configuré", hfTokenSaved: "Jeton enregistré", hfTokenCleared: "Jeton supprimé", hfTokenInvalid: "Jeton invalide",
      diarizeLabel: "Identifier les interlocuteurs", diarizeHint: "Ajoute qui parle dans le transcript et la note. Nécessite le modèle de diarisation (dans Modèles, ci-dessus). Tourne entièrement en local.",
      diarNeedsToken: "Configurez d’abord un jeton Hugging Face",
      rediarize: "Rediariser", rediarizeHint: "Réidentifier les interlocuteurs sur cette note, sans retoucher le résumé. Reprend l’audio déjà transcrit.",
      rediarizeConfirm: "Réidentifier les interlocuteurs ? Les noms déjà donnés seront perdus.", rediarizeGoing: "Identification des interlocuteurs relancée", rediarizeMissing: "Modèle de diarisation non installé",
      participants: "Interlocuteurs détectés", participantsHint: "Touchez le crayon pour nommer un interlocuteur",
      spkPlaceholder: "Nom de l’interlocuteur", spkSaved: "Nom enregistré", spkNone: "Aucun interlocuteur identifié dans cette transcription.", spkUseRediarize: "Utilisez Rediariser pour les ajouter.",
      tagline: "Votre Pocket. Votre ordinateur. Vos données.", mUse: "Utiliser", mRemove: "Supprimer ce modèle", mRemoveConfirm: "Supprimer {name} de cet ordinateur ? Vous pourrez le télécharger à nouveau.", mInUse: "Utilisé", mMissing: "Non installé", mChange: "Changer · {n} autres", mLess: "Réduire", mBannerMissing: "Le modèle de résumé « {model} » n\u2019est pas installé dans Ollama : installez-le ci-dessous ou choisissez-en un autre.", mBannerStale: "Ollama {installed} est installé, mais le serveur en cours est en version {running}. Redémarrez-le (avec Homebrew : brew services restart ollama), sinon certains modèles échoueront.", mBannerDown: "Le serveur Ollama ne répond pas : lancez Ollama, puis rechargez cette page.", mInstall: "Installer", mTier: { light: "Léger", standard: "Standard", high: "Élevé" }, mQuality: { high: "Qualité élevée", good: "Bonne qualité", fair: "Qualité correcte", unknown: "Qualité non mesurée" }, mWerNote: "Taux d’erreur mesuré en français : {wer} %",
      mRam: "{n} Go de mémoire conseillés", mConfirm: "Télécharger {name} ({size}) ? Une connexion internet est utilisée pour ce seul téléchargement.",
      mDownloading: "Téléchargement {pct} %", mFailed: "Échec du téléchargement : ", mDone: "Modèle installé", mDown: "Moteur local arrêté", mBusy: "Un traitement est en cours",
      settings: "Réglages", langHint: "Langue de la note", speechHint: "Langue de l’enregistrement (transcription). Auto : détectée au début du fichier. Appuyez, puis Refaire pour retranscrire", speechAuto: "Auto", mixedHint: "Deux langues repérées : la transcription suit une seule langue, les passages dans l’autre peuvent être imprécis. Choisissez la langue de l’enregistrement, puis Refaire", levelHint: "Niveau de détail",
      short: "Court", mid: "Normal", full: "Complet",
      shortHint: "Court : TL;DR et actions", midHint: "Normal : + contexte et points clés", fullHint: "Complet : + détail par sujet", 
      cancel: "Annuler", confirmLabel: "Confirmer",
      local: "Local", localHint: "Tout reste sur cet ordinateur",
      folder: "Dossier des audios", folderHint: "Dossier de sauvegarde des audios", folderChange: "Changer", folderSaved: "Dossier enregistré", folderType: "Chemin du dossier",
      people: "Interlocuteurs", peopleHint: "Renommer, fusionner et revoir les personnes de toutes les notes", pplNone: "Aucun interlocuteur nommé pour le moment.", pplNotes: "{n} note(s)", pplMin: "{n} min",
      pplRename: "Renommer partout", pplMerge: "Ce nom existe déjà : les deux personnes seront fusionnées", pplSaved: "{n} note(s) mises à jour", pplUnnamed: "{n} note(s) avec des interlocuteurs sans nom",
      pplForget: "Effacer l’empreinte vocale de cette personne", pplForgetAll: "Effacer toutes les empreintes vocales", pplForgotten: "Empreintes vocales effacées", pplVoice: "Voix mémorisée",
      voices: "Mémoriser les voix", voicesHint: "Optionnel. Cairn garde une empreinte de la voix de chaque personne que vous nommez, pour nommer seul les prochains enregistrements. Elle reste sur cet ordinateur et s’efface à tout moment. Il faut ensuite relancer l’identification des interlocuteurs sur les notes déjà faites.",
      spkAuto: "Reconnu par sa voix : corrigez-le si besoin",
      modelsEmbed: "Recherche par sens", findRelated: "Passages proches", askGo: "Demander à mes notes", askHint: "Entrée pour poser la question", askWait: "Je cherche dans vos notes…", askStop: "Arrêter", askNone: "Je ne trouve rien à ce sujet dans vos notes.", askNoModel: "Installez un modèle de recherche (Réglages, Modèles) pour interroger vos notes.", askFailed: "La réponse a échoué. Vérifiez qu’Ollama est lancé, puis réessayez.", askSources: "Sources", askClear: "Nouvelle conversation", askFollow: "Une question de suite, ou un mot à chercher", askAllDates: "Toutes les dates", askDays: "{x} derniers jours", askAllTags: "Tous les tags", findIndexing: "Indexation des notes : {x} sur {y}",
      segEdit: "Corriger ce passage", segHere: "Ici seulement", segAlways: "Toujours : apprend la correction et l’applique à toutes les notes", segEdited: "Corrigé à la main",
      segHelp: "Corrigez le texte. « Ici seulement » ne change que cette ligne. « Toujours » ajoute une règle au vocabulaire pour toutes les notes.",
      segSaved: "Passage corrigé", segRule: "Règle ajoutée : {r}", segNoRule: "Pour apprendre une correction, modifiez un mot existant",
      vcTitle: "Mots à vérifier", vcOpen: "Mots à vérifier", vcNone: "Rien à vérifier pour le moment.", vcVariants: "Écrit de plusieurs façons dans {n} note(s)", vcDoubtful: "Le moteur n’était pas sûr de ce mot",
      vcRight: "Bonne orthographe", vcOpenNote: "Ouvrir la note à ce moment", vcMore: "Plus de contexte", vcLess: "Moins de contexte", vcContext: "Seulement près de ces mots", vcApply: "Enregistrer et mettre à jour les notes", vcIgnore: "Ignorer ce mot", vcApplied: "Ajouté au vocabulaire",
      exportLabel: "Exporter", exportHint: "Copier ou exporter la fiche", copyRich: "Copier", copyRichHint: "Copier, prêt à coller dans un courriel",
      copiedRich: "Copié", expMdHint: "Markdown", expHtmlHint: "HTML", exported: "Exporté en ",
      setupTitle: "Premiers pas", setupSub: "Cairn vérifie que tout est prêt.", setupDone: "Terminer", setupCheck: "Vérifier l’installation", setupReady: "Tout est prêt. Ajoutez des fichiers audio avec l’icône en haut.", setupNotReady: "Il reste à régler :",
      cSpeech: "Transcription", cOllama: "Serveur de modèles", cLlm: "Modèle de notes", cFfmpeg: "Lecture audio (ffmpeg)", cMemory: "Mémoire", cDisk: "Espace disque", cProfile: "Modèles", pProfile: "Conseillé pour cet ordinateur : {a}. En place : {c}. Réglages, Modèles pour changer.", pTier: { light: "Léger", standard: "Standard", high: "Élevé", custom: "Personnalisé" },
      hSpeech: "Le modèle de transcription n’est pas installé.", hOllama: "Le serveur de modèles (Ollama) ne répond pas : relancez Cairn ou réinstallez-le.", hLlm: "Le modèle de notes n’est pas installé.", hFfmpeg: "ffmpeg est introuvable : réinstallez Cairn.",
      hMemory: "{n} Go de mémoire : Cairn fonctionne, mais les modèles légers sont conseillés.", hDisk: "Il reste {n} Go : libérez de la place avant de télécharger des modèles.",
      cOk: "Prêt",
      noKey: "Ouvrez Cairn depuis son lanceur (Cairn.app) : cette page n’a pas sa clé de session.",
      keyTitle: "Fichier-clé", keyHint: "Un fichier à garder hors de ce Mac (clé USB) s’ajoute au mot de passe. Le mot de passe seul n’ouvre plus Cairn. La phrase de récupération reste la voie de secours, et désactive le fichier-clé.", keyOn: "Activer", keyOff: "Désactiver", keyPath: "Chemin du fichier à créer (hors du dossier Cairn)", keyAsk: "Chemin du fichier-clé", keyMissing: "Fichier-clé introuvable : branchez la clé USB ou indiquez son chemin.", keyInvalid: "Ce fichier n’est pas un fichier-clé Cairn.", keyExists: "Ce fichier existe déjà : choisissez un nouveau nom.", keyInside: "Le fichier doit être hors du dossier Cairn.", keyBadPath: "Chemin invalide : dossier existant et chemin complet requis.", keyState: "Actif", keyStateOff: "Inactif", keyBioWarn: "Touch ID est désactivé tant que le fichier-clé est actif : il ouvrirait Cairn sans le fichier.", lockTitle: "Cairn est verrouillé", lockPw: "Mot de passe", lockGo: "Déverrouiller", lockBio: "Déverrouiller avec Touch ID", lockWrong: "Mot de passe incorrect", lockNow: "Verrouiller", lockBusy: "Chiffrement en cours",
      lockSection: "Verrou", lockHint: "Chiffre vos notes, réglages et enregistrements sur ce Mac. Le mot de passe est demandé à l’ouverture et après un temps d’inactivité.",
      lockOn: "Activer", lockPw1: "Mot de passe (10 caractères minimum)", lockPw2: "Confirmez le mot de passe", lockShort: "10 caractères minimum", lockMismatch: "Les deux mots de passe diffèrent", lockOpen: "Verrou activé",
      lockPhraseTitle: "Phrase de récupération", lockPhraseText: "Notez-la hors de cet ordinateur. Elle seule permet de retrouver vos notes si vous perdez le mot de passe. Elle ne sera plus affichée.", lockPhraseDone: "J’ai noté la phrase",
      lockAuto: "Inactivité", lockNever: "Jamais", lockMin: "{n} min", lockBioSetting: "Touch ID", lockChange: "Mot de passe", lockOld: "Mot de passe actuel", lockNew: "Nouveau mot de passe",
      lockOff: "Désactiver le verrou", lockOffText: "Les données seront déchiffrées. Mot de passe :", lockForgot: "Mot de passe oublié ?", lockPhraseIn: "Phrase de récupération", lockRecover: "Récupérer", lockBadPhrase: "Phrase incorrecte", lockSaved: "Enregistré", lockCancel: "Annuler",
      lockBusyNow: "Un traitement est en cours : réessayez quand il sera terminé.",
      lockNewPhrase: "Nouvelle phrase de récupération", lockNewPhraseText: "L’ancienne phrase ne fonctionnera plus. Mot de passe :", lockBioNoPackage: "Touch ID indisponible : le composant macOS manque dans l’environnement de Cairn (mettez Cairn à jour).", lockBioNoSensor: "Touch ID indisponible : aucun capteur ou aucune empreinte enregistrée.",
      menubarLabel: "Barre de menus", grpAuto: "Automatique", grpPrivacy: "Confidentialité", grpContent: "Contenu", grpAdvanced: "Avancé", lblImport: "Import", lblProcess: "Traitement", lblTags: "Tags", lblUpdates: "Mises à jour", lblMenubar: "Barre de menus", lblLock: "Verrou", lblVocab: "Vocabulaire", lblTpl: "Modèles", lblPeople: "Personnes", lblFolder: "Dossier", lblSpeakers: "Interlocuteurs", lblVoices: "Voix", lblToken: "Jeton", lblModels: "Moteurs", lockOffLabel: "Désactiver le verrou", keepLabel: "Confidentialité", lblKeep: "Effacer audio", keepHint: "Activé, l’audio est effacé de ce Mac dès que la transcription et le résumé sont enregistrés. Plus d’écoute ni de nouvelle identification des voix sur ces notes.", mcpLabel: "MCP Claude Desktop (lecture seule)", lblMcp: "MCP", mcpHint: "Active le serveur MCP de Cairn et le connecte automatiquement à Claude Desktop (fichier claude_desktop_config.json sur ce Mac, avec une copie de sauvegarde gardée à côté), pour qu’il puisse chercher et lire vos notes, sans jamais les modifier. Cairn doit être ouvert et déverrouillé. Pour Claude Code ou un autre assistant, indiquez-lui la commande : cairn mcp. Le contenu lu est transmis à l’assistant : si c’est un service en ligne, vos notes lui sont envoyées.", mcpDone: "Connecté à Claude Desktop. Redémarrez l’app pour le voir.", mcpRemoved: "Déconnecté de Claude Desktop.", loginLabel: "Lancer à l’ouverture de session", lblLogin: "Ouverture", loginHint: "Cairn démarre à l’ouverture de session et reste actif en arrière-plan. Désactivé, il ne démarre que lorsque vous ouvrez Cairn.app. Le changement s’applique dès la prochaine ouverture de session.", menubarHint: "Une petite icône dans la barre de menus du Mac montre ce que fait Cairn (traitement, file d’attente) et prévient quand des notes sont prêtes. Aucun texte de note n’y apparaît.",
      addFiles: "Ajouter des fichiers audio", dropHere: "Déposez vos fichiers audio", uploading: "Envoi de {name}", filesAdded: "{n} fichier(s) ajouté(s)", filesDup: "{n} déjà présent(s)", fileBad: "Fichier refusé : ce n’est pas un enregistrement audio pris en charge",
      importLabel: "Importer et transcrire", importHint: "Importer et traiter les enregistrements",
      eyeShow: "Afficher la liste", eyeHide: "Masquer la liste", hiddenNote: "Mode sécurisé",
      rowHint: "Ouvrir", actionsHint: "Afficher les actions", durHint: "Durée", dateDur: "Date · durée · langue", scoreNoteHint: "Fidélité de la note : part des chiffres et des noms de la note retrouvés dans le transcript", scoreNaLang: "Fidélité non mesurable : la note n’est pas dans la langue de l’enregistrement et contient peu de chiffres et de noms. Refaites la note dans la langue de l’enregistrement pour la mesurer", scoreNaFew: "Fidélité non mesurable : la note contient trop peu de chiffres, de noms ou de termes à vérifier", scoreTermsHint: "Fidélité de la note : elle contient peu de chiffres et de noms, la mesure porte sur ses termes clés retrouvés dans le transcript", scoreRawHint: "Confiance de la transcription brute : estimation du moteur vocal, volontairement prudente sur la parole spontanée", rawLegend: "Confiance de la transcription brute",
      rename: "Renommer", saveName: "Enregistrer", viewText: "Voir le transcript", copyText: "Copier le transcript", closeLbl: "Fermer", noText: "Pas de transcript.", textLegend: "Les passages surlignés sont à vérifier.", redo: "Refaire", redoHint: "Refaire la note au niveau choisi. L’audio n’est retranscrit que si le modèle vocal a changé.",
      passages: " à vérifier", tplHint: "Type de note", tpl: { meeting: "Réunion", call: "Appel", presentation: "Présentation", idea: "Idée", other: "Note" },
      deleteLocal: "Supprimer de cet ordinateur", deleteHint: "Supprimer l’enregistrement",
      deleteConfirm: "Supprimer l’audio, le transcript et le résumé sur cet ordinateur ? Irréversible.",
      copied: "Copié", redoing: "Note refaite : ", renamed: "Nom enregistré", deleted: "Supprimé", 
      ready: "Prêt", waiting: "En attente", failed: "Échec : relancer le résumé", done: "Terminé", modelDown: "Moteur local arrêté : relancez Cairn",
      privAuto: "Contrôle automatique", privOk: "aucune connexion vers l’extérieur", privBad: "connexions détectées, voir docs/PRIVACY.md", privNone: "en attente", autoCheck: "Vérifier les mises à jour", autoHint: "Une requête à GitHub par jour", autoProcess: "Traiter automatiquement", autoProcessHint: "Transcrit et résume les enregistrements en attente sans attendre votre clic. Stop met en pause.", queueTip: "{n} en attente de traitement",
      processNow: "Traiter maintenant", skipIt: "Ignorer", skipped: "Ignoré", putBack: "Remettre dans la file", stopJob: "Arrêter",
      steps: { indexing: "Indexation pour la recherche", transcribing: "Transcription", diarizing: "Identification des interlocuteurs", summarizing: "Rédaction de la note", sealing: "Chiffrement des données", opening: "Déchiffrement des données", privacy: "Vérification de la confidentialité" },
      none: "Aucun enregistrement.", recent: "Récent", tldr: "En bref", actions: "Actions", points: "Points clés", noSpeech: "Aucune parole détectée.",
      months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], error: "Erreur : "
    },
    en: {
      brand: "Cairn · Sovereign Pocket AI", components: "Components",
      updAvail: "Update available: ", updFlash: "Run the install command again",
      about: "About", aboutTagline: "Sovereign Pocket AI",
      aboutProfile: "The models fit your computer: Light, Standard or High profile. Settings, Models to change them.", aboutText: "Import (audio files or, optionally, your Pocket account with a read-only key), transcribe and summarize your recordings, entirely on this computer. No account, no cloud, no telemetry.",
      aboutLegal: "v{v} · © 2026 Yanick Imhof · MIT license · Not affiliated with Pocket.", uiLang: "Interface language",
      off: "Off", on: "On",
      devGpuHint: "Speaker identification runs on the graphics chip (at least 4 times faster, same result). Click to use the processor.", devCpuHint: "Speaker identification runs on the processor. Click to use the graphics chip.",
      taskWhat: "Action", taskWho: "Who", taskWhen: "When", taskEditHint: "Edit the action", taskDelHint: "Delete the action", taskDelAsk: "Delete this action?",
      tplMine: "My note templates", tplEditHint: "Create or edit a note template", tplName: "Template name", tplPrompt: "E.g. Client report. Sections: Goals, Risks, Decisions, Next steps. One line each.", tplEditRow: "Edit the template", tplHelp: "Name the sections you want, in order: the note gets a TL;DR, the actions, then one section per name. A tone or a length can be added.", tplStar: "Use for every new note", tplDelAsk: "Delete this template?", tplNone: "No template yet",
      tagHint: "Tags", tagPlaceholder: "Add a tag", tagDismissHint: "Ignore the suggestions", tagAcceptHint: "Add this tag", tagRemoveHint: "Remove this tag", tagFilterHint: "Filter by tag", tagsSuggest: "Suggest tags", tagsSuggestHint: "After each note, Cairn offers up to 3 of your existing tags, for you to confirm. One more model call per note.", tagApplied: "{n} notes tagged", pickTagPlaceholder: "#tag",
      find: "Search", findPlaceholder: "Ask your Pocket anything", findNone: "No result", tasks: "All my actions", tasksNone: "No action yet", tasksCopy: "Copy the open actions", tasksUnassigned: "Nobody yet", tasksCopied: "Actions copied",
      listenHint: "Listen from here", mailHint: "Write the follow-up email", mailTitle: "Follow-up email", mailWriting: "Writing the email…", mailCopy: "Copy the email", mailOpen: "Open in the Mail app", mailRedo: "Write it again",
      vocab: "Vocabulary", vocabHint: "Names of people and places and rare terms, one per line. Cairn corrects close variants in the transcript and imposes their spelling on the summary. \"Brant, Brand, Brandh => Brandt\" always replaces each of them with Brandt (=>, -> and: all work). \"Open Day => BRANDT Day | awards, ceremony\" replaces only near those words.",
      vocabTodo: "{n} notes use an older vocabulary", vocabAll: "Update the notes", vocabChoose: "Choose notes", vocabRange: "Update a period", vocabStarted: "{n} notes are being updated", vocabNothing: "No note to update",
      pickCount: "{n} selected", pickAll: "Select all", pickGo: "Update the chosen notes", pickCancel: "Cancel", vocabPlaceholder: "One name or term per line", vocabSaved: "Vocabulary saved", vocabFixes: "Vocabulary corrections",
      processedIn: "processed in", notInstalled: "Not installed", getIt: "Install", refText: "Get a Pocket: 10% off", refNote: "Optional referral link. The offer is set by Pocket alone and may change.",
      models: "Models", modelsHint: "Choose or add models", modelsSpeech: "Transcription", modelsLlm: "Summaries", modelsDiar: "Speaker identification",
      pk: "Pocket", pkOff: "Not connected", pkOn: "Connected · {n} imported", pkHelp: "Bring your Pocket recordings into Cairn. In the Pocket app, open Settings, API keys, create a read-only key and paste it here. Cairn keeps it in the Mac keychain and sends it only to Pocket. It reads the audio and transcribes it again here; what Pocket made is kept apart in the note.",
      pkKeyPh: "Pocket key (pk_…)", pkSaved: "Pocket is connected", pkTestOk: "Connection works · {n} recording(s) at Pocket", pkRemoved: "Key removed",
      pkImportNow: "Import now", pkAuto: "Import new recordings automatically", pkAutoHint: "Cairn looks every ten minutes at what Pocket has that is new. Only recordings made from now on are taken; older ones are imported with the button.", pkTest: "Test the connection", pkRemove: "Remove the key",
      pkRunning: "Importing · {n}", pkResult: "Last import: {i} new, {d} already here", pkNone: "Nothing imported yet",
      pkErr: { bad_key: "Pocket refuses this key. Check that it is complete and active.", unreachable: "Pocket cannot be reached right now.", rate_limited: "Pocket asks to wait. Try again in a few minutes.", unavailable: "Pocket does not answer properly. Try again later.", blocked: "Cairn blocks this connection.", no_key: "No key saved.", unsupported: "Available on Mac for now.", no_audio: "A recording has no usable audio.", busy: "An import is already running." },
      lockPlainExp: "{n} export(s) saved before encryption are still readable in the Exports folder", lockPlainExpDone: "Exports erased",
      mcpScope: "MCP perimeter", mcpScopeAll: "All notes", mcpScopeTag: "Notes #{tag}", mcpScopeHint: "Limit what Claude can read: only notes carrying this tag are visible to it. Empty: all notes. Every read is written to the journal below.",
      mcpTagPh: "Tag (empty: all)", mcpScopeSaved: "Perimeter saved", mcpJournal: "Read journal", mcpJournalNone: "Nothing read yet", mcpWhat: { search: "Search", list: "List", read: "Read" }, mcpDenied: "refused",
      hfToken: "Hugging Face token", hfTokenHint: "Needed once to download the diarization model (free, a Hugging Face account is required, and you must accept access to the model on huggingface.co). Never used anywhere else.",
      hfTokenNone: "Not configured", hfTokenOn: "Configured", hfTokenSaved: "Token saved", hfTokenCleared: "Token removed", hfTokenInvalid: "Invalid token",
      diarizeLabel: "Identify speakers", diarizeHint: "Adds who's speaking to the transcript and the note. Needs the diarization model, in Models above. Runs fully locally.",
      diarNeedsToken: "Set a Hugging Face token first",
      rediarize: "Rediarize", rediarizeHint: "Identify speakers again on this note, without touching the summary. Reuses the transcript already made.",
      rediarizeConfirm: "Identify speakers again? Any names already given will be lost.", rediarizeGoing: "Speaker identification started again", rediarizeMissing: "Diarization model not installed",
      participants: "Speakers detected", participantsHint: "Tap the pencil to name a speaker",
      spkPlaceholder: "Speaker's name", spkSaved: "Name saved", spkNone: "No speaker identified in this transcript.", spkUseRediarize: "Use Rediarize to add them.",
      tagline: "Your Pocket. Your computer. Your data.", mUse: "Use", mRemove: "Remove this model", mRemoveConfirm: "Remove {name} from this computer? You can download it again later.", mInUse: "In use", mMissing: "Not installed", mChange: "Change · {n} others", mLess: "Collapse", mBannerMissing: "The summary model \u201c{model}\u201d is not installed in Ollama: install it below or choose another one.", mBannerStale: "Ollama {installed} is installed, but the server running is version {running}. Restart it (with Homebrew: brew services restart ollama), or some models will fail.", mBannerDown: "The Ollama server is not answering: start Ollama, then reload this page.", mInstall: "Install", mTier: { light: "Light", standard: "Standard", high: "High" }, mQuality: { high: "High quality", good: "Good quality", fair: "Fair quality", unknown: "Quality not measured" }, mWerNote: "Measured French word-error rate: {wer}%",
      mRam: "{n} GB of memory advised", mConfirm: "Download {name} ({size})? An internet connection is used for this download only.",
      mDownloading: "Downloading {pct}%", mFailed: "Download failed: ", mDone: "Model installed", mDown: "Local engine stopped", mBusy: "A job is running",
      settings: "Settings", langHint: "Note language", speechHint: "Language of the recording (transcription). Auto: detected at the start of the file. Tap, then Redo to transcribe again", speechAuto: "Auto", mixedHint: "Two languages detected: the transcription follows one language, passages in the other may be inaccurate. Choose the language of the recording, then Redo", levelHint: "Level of detail",
      short: "Short", mid: "Standard", full: "Detailed",
      shortHint: "Short: TL;DR and actions", midHint: "Standard: + context, key points", fullHint: "Detailed: + detail per topic", 
      cancel: "Cancel", confirmLabel: "Confirm",
      local: "Local", localHint: "Everything stays on this computer",
      folder: "Audio folder", folderHint: "Audio backup folder", folderChange: "Change", folderSaved: "Folder saved", folderType: "Folder path",
      people: "People", peopleHint: "Rename, merge and review the people of every note", pplNone: "No named speaker yet.", pplNotes: "{n} note(s)", pplMin: "{n} min",
      pplRename: "Rename everywhere", pplMerge: "This name exists: the two people will be merged", pplSaved: "{n} note(s) updated", pplUnnamed: "{n} note(s) with unnamed speakers",
      pplForget: "Erase this person's voiceprint", pplForgetAll: "Erase all voiceprints", pplForgotten: "Voiceprints erased", pplVoice: "Voice remembered",
      voices: "Remember voices", voicesHint: "Optional. Cairn keeps a voiceprint of each person you name, to name the next recordings by itself. It stays on this computer and can be erased at any time. Run speaker identification again on notes already made.",
      spkAuto: "Recognised by voice: correct it if needed",
      modelsEmbed: "Search by meaning", findRelated: "Related passages", askGo: "Ask my notes", askHint: "Press Enter to ask", askWait: "Looking through your notes…", askStop: "Stop", askNone: "I find nothing about this in your notes.", askNoModel: "Install a search model (Settings, Models) to ask your notes.", askFailed: "The answer failed. Check that Ollama is running, then try again.", askSources: "Sources", askClear: "New conversation", askFollow: "A follow-up question, or a word to find", askAllDates: "All dates", askDays: "Last {x} days", askAllTags: "All tags", findIndexing: "Reading the notes: {x} of {y}",
      segEdit: "Correct this passage", segHere: "Only here", segAlways: "Always: learns the correction and applies it to every note", segEdited: "Corrected by hand",
      segHelp: "Fix the text. “Only here” changes this line only. “Always” adds a rule to the vocabulary for every note.",
      segSaved: "Passage corrected", segRule: "Rule added: {r}", segNoRule: "To teach a correction, change an existing word",
      vcTitle: "Words to check", vcOpen: "Words to check", vcNone: "Nothing to check for now.", vcVariants: "Written several ways in {n} note(s)", vcDoubtful: "The engine was not sure of this word",
      vcRight: "Correct spelling", vcOpenNote: "Open the note at this moment", vcMore: "More context", vcLess: "Less context", vcContext: "Only near these words", vcApply: "Save and update the notes", vcIgnore: "Ignore this word", vcApplied: "Added to the vocabulary",
      exportLabel: "Export", exportHint: "Copy or export the note", copyRich: "Copy", copyRichHint: "Copy, ready to paste in an email",
      copiedRich: "Copied", expMdHint: "Markdown", expHtmlHint: "HTML", exported: "Exported as ",
      setupTitle: "First steps", setupSub: "Cairn checks that everything is ready.", setupDone: "Done", setupCheck: "Check the installation", setupReady: "All set. Add audio files with the icon at the top.", setupNotReady: "Still to fix:",
      cSpeech: "Transcription", cOllama: "Model server", cLlm: "Notes model", cFfmpeg: "Audio reading (ffmpeg)", cMemory: "Memory", cDisk: "Disk space", cProfile: "Models", pProfile: "Advised for this computer: {a}. In use: {c}. Settings, Models to change.", pTier: { light: "Light", standard: "Standard", high: "High", custom: "Custom" },
      hSpeech: "The transcription model is not installed.", hOllama: "The model server (Ollama) does not answer: restart Cairn or reinstall it.", hLlm: "The notes model is not installed.", hFfmpeg: "ffmpeg is missing: reinstall Cairn.",
      hMemory: "{n} GB of memory: Cairn works, but the light models are advised.", hDisk: "{n} GB left: free some space before downloading models.",
      cOk: "Ready",
      noKey: "Open Cairn from its launcher (Cairn.app): this page does not have its session key.",
      keyTitle: "Key file", keyHint: "A file kept away from this Mac (USB stick) is required on top of the password. The password alone no longer opens Cairn. The recovery phrase stays the way back, and turns the key file off.", keyOn: "Turn on", keyOff: "Turn off", keyPath: "Path of the file to create (outside the Cairn folder)", keyAsk: "Key file path", keyMissing: "Key file not found: plug in the USB stick or give its path.", keyInvalid: "That file is not a Cairn key file.", keyExists: "That file already exists: pick a new name.", keyInside: "The file must be outside the Cairn folder.", keyBadPath: "Invalid path: the folder must exist and the path must be complete.", keyState: "On", keyStateOff: "Off", keyBioWarn: "Touch ID is off while the key file is on: it would open Cairn without the file.", lockTitle: "Cairn is locked", lockPw: "Password", lockGo: "Unlock", lockBio: "Unlock with Touch ID", lockWrong: "Wrong password", lockNow: "Lock", lockBusy: "Encrypting",
      lockSection: "Lock", lockHint: "Encrypts your notes, settings and recordings on this Mac. The password is asked when Cairn opens and after a time of inactivity.",
      lockOn: "Turn on", lockPw1: "Password (10 characters minimum)", lockPw2: "Confirm the password", lockShort: "10 characters minimum", lockMismatch: "The two passwords differ", lockOpen: "Lock is on",
      lockPhraseTitle: "Recovery phrase", lockPhraseText: "Write it down away from this computer. It is the only way back to your notes if you lose the password. It will not be shown again.", lockPhraseDone: "I wrote the phrase down",
      lockAuto: "Idle", lockNever: "Never", lockMin: "{n} min", lockBioSetting: "Touch ID", lockChange: "Password", lockOld: "Current password", lockNew: "New password",
      lockOff: "Turn the lock off", lockOffText: "The data will be decrypted. Password:", lockForgot: "Forgot the password?", lockPhraseIn: "Recovery phrase", lockRecover: "Recover", lockBadPhrase: "Wrong phrase", lockSaved: "Saved", lockCancel: "Cancel",
      lockBusyNow: "A job is running: try again when it has finished.",
      lockNewPhrase: "New recovery phrase", lockNewPhraseText: "The old phrase will stop working. Password:", lockBioNoPackage: "Touch ID unavailable: the macOS component is missing from Cairn's environment (update Cairn).", lockBioNoSensor: "Touch ID unavailable: no sensor, or no fingerprint enrolled.",
      menubarLabel: "Menu bar", grpAuto: "Automatic", grpPrivacy: "Privacy", grpContent: "Content", grpAdvanced: "Advanced", lblImport: "Import", lblProcess: "Processing", lblTags: "Tags", lblUpdates: "Updates", lblMenubar: "Menu bar", lblLock: "Lock", lblVocab: "Vocabulary", lblTpl: "Templates", lblPeople: "People", lblFolder: "Folder", lblSpeakers: "Speakers", lblVoices: "Voices", lblToken: "Token", lblModels: "Models", lockOffLabel: "Turn off the lock", keepLabel: "Privacy mode", lblKeep: "Erase audio", keepHint: "On, the audio is erased from this Mac as soon as the transcript and summary are saved. No more playback or speaker re-identification on those notes.", mcpLabel: "MCP Claude Desktop (read only)", lblMcp: "MCP", mcpHint: "Turns on Cairn’s MCP server and connects it to Claude Desktop (its claude_desktop_config.json on this Mac, with a backup copy kept next to it), so it can search and read your notes, never change them. Cairn must be open and unlocked. For Claude Code or another assistant, give it the command: cairn mcp. What it reads is passed to that assistant: if it is an online service, your notes are sent to it.", mcpDone: "Connected to Claude Desktop. Restart the app to see it.", mcpRemoved: "Disconnected from Claude Desktop.", loginLabel: "Start at login", lblLogin: "Login", loginHint: "Cairn starts when you log in and stays in the background. Off, it only starts when you open Cairn.app. The change applies from your next login.", menubarHint: "A small icon in the Mac menu bar shows what Cairn is doing (processing, queue) and tells you when notes are ready. No text of a note appears there.",
      addFiles: "Add audio files", dropHere: "Drop your audio files", uploading: "Sending {name}", filesAdded: "{n} file(s) added", filesDup: "{n} already here", fileBad: "File refused: it is not a supported audio recording",
      importLabel: "Import and transcribe", importHint: "Import and process the recordings",
      eyeShow: "Show the list", eyeHide: "Hide the list", hiddenNote: "Secure mode",
      rowHint: "Open", actionsHint: "Show actions", durHint: "Length", dateDur: "Date · length · language", scoreNoteHint: "Note fidelity: share of the note's numbers and names found in the transcript", scoreNaLang: "Fidelity cannot be measured: the note is not in the language of the recording and has few numbers and names. Redo the note in the recording's language to measure it", scoreNaFew: "Fidelity cannot be measured: the note has too few numbers, names or terms to check", scoreTermsHint: "Note fidelity: the note has few numbers and names, so it is measured on its key terms found in the transcript", scoreRawHint: "Raw transcript confidence: the speech engine's own estimate, deliberately cautious on spontaneous speech", rawLegend: "Raw transcript confidence",
      rename: "Rename", saveName: "Save", viewText: "View transcript", copyText: "Copy transcript", closeLbl: "Close", noText: "No transcript.", textLegend: "Highlighted passages are worth checking.", redo: "Redo", redoHint: "Redo the note at the chosen level. The audio is transcribed again only if the speech model has changed.",
      passages: " to check", tplHint: "Note type", tpl: { meeting: "Meeting", call: "Call", presentation: "Presentation", idea: "Idea", other: "Note" },
      deleteLocal: "Delete from this computer", deleteHint: "Delete the recording",
      deleteConfirm: "Delete the audio, transcript and summary on this computer? This cannot be undone.",
      copied: "Copied", redoing: "Note redone: ", renamed: "Name saved", deleted: "Deleted", 
      ready: "Ready", waiting: "Waiting", failed: "Failed: rerun the summary", done: "Done", modelDown: "Local engine stopped: restart Cairn",
      privAuto: "Automatic check", privOk: "no connection to the outside", privBad: "connections detected, see docs/PRIVACY.md", privNone: "pending", autoCheck: "Check for updates", autoHint: "One request to GitHub per day", autoProcess: "Process automatically", autoProcessHint: "Transcribes and summarizes waiting recordings without waiting for your click. Stop pauses it.", queueTip: "{n} waiting to be processed",
      processNow: "Process now", skipIt: "Skip", skipped: "Skipped", putBack: "Put back in the queue", stopJob: "Stop",
      steps: { indexing: "Indexing for search", transcribing: "Transcribing", diarizing: "Identifying speakers", summarizing: "Writing the note", sealing: "Encrypting the data", opening: "Decrypting the data", privacy: "Checking privacy" },
      none: "No recordings.", recent: "Recent", tldr: "TL;DR", actions: "Actions", points: "Key points", noSpeech: "No speech detected.",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], error: "Error: "
    }
  };

  var I = {
    lock: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9" rx="2.5"></rect><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"></path></svg>',
    addFile: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3.5H8A2.5 2.5 0 0 0 5.5 6v12A2.5 2.5 0 0 0 8 20.5h8a2.5 2.5 0 0 0 2.5-2.5V8z"></path><path d="M14 3.5V8h4.5"></path><path d="M12 11.5v5"></path><path d="M9.5 14h5"></path></svg>',
    search: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4 4"></path></svg>',
    ask: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15h-.5A1.5 1.5 0 0 1 5 13.5z"></path></svg>',
    tasks: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 6h10"></path><path d="M10 12h10"></path><path d="M10 18h10"></path><path d="m3.5 6 1.5 1.5L7.5 5"></path><path d="m3.5 12 1.5 1.5 2.5-2.5"></path><path d="m3.5 18 1.5 1.5 2.5-2.5"></path></svg>',
    mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"></rect><path d="m4.5 8 7.5 5.5L19.5 8"></path></svg>',
    calendar: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="3"></rect><path d="M4 10h16"></path><path d="M8.5 3.5v4"></path><path d="M15.5 3.5v4"></path></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B5B5BA" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8 6.9 19.5l1-5.7-4.1-4 5.7-.8z"></path></svg>',
    starOn: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#C86D51" stroke="#C86D51" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8 6.9 19.5l1-5.7-4.1-4 5.7-.8z"></path></svg>',
    tag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12.2V4.5h7.7l9 9a1.8 1.8 0 0 1 0 2.5l-5.2 5.2a1.8 1.8 0 0 1-2.5 0z"></path><circle cx="8" cy="9" r="1.3"></circle></svg>',
    circle: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B5B5BA" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle></svg>',
    chip: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><rect x="9.5" y="9.5" width="5" height="5" rx="1"></rect><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"></path></svg>',
    bolt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"></path></svg>',
    info: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><path d="M12 8h.01"></path></svg>',
    gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10"></path><path d="M18 7h2"></path><circle cx="16" cy="7" r="2"></circle><path d="M4 17h2"></path><path d="M10 17h10"></path><circle cx="8" cy="17" r="2"></circle></svg>',
    doc: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"></path><path d="M14 3v4h4"></path><path d="M10 12h5"></path><path d="M10 16h5"></path></svg>',
    folder: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"></circle><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"></path><path d="M16 5.3a3 3 0 0 1 0 5.4"></path><path d="M17.5 14.2c1.8.5 3 2.2 3.4 4.8"></path></svg>',
    again: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3l3 3-3 3"></path><path d="M4 11V9a3 3 0 0 1 3-3h13"></path><path d="M7 21l-3-3 3-3"></path><path d="M20 13v2a3 3 0 0 1-3 3H4"></path></svg>',
    listcheck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 6h10"></path><path d="M10 12h10"></path><path d="M10 18h10"></path><path d="m3.5 6 1.5 1.5L7.5 5"></path><path d="m3.5 12 1.5 1.5L7.5 11"></path><path d="m3.5 18 1.5 1.5L7.5 17"></path></svg>',
    pencil: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"></path><path d="m13.5 6.5 4 4"></path></svg>',
    bluetooth: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5l11 11L12 23V1l5.5 5.5L6.5 17.5"></path></svg>',
    hf: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="13" height="10" rx="3"></rect><rect x="8" y="10" width="13" height="10" rx="3"></rect></svg>',
    okGreen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.8 2.8L16 9.5"></path></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>',
    chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C7C7CC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"></path></svg>',
    plusW: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>',
    trash: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4271B" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"></path><path d="M9 7V4h6v3"></path><path d="M6 7l1 13h10l1-13"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"></path><path d="M18 6 6 18"></path></svg>',
    checkW: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>',
    shield: function (c, n) { n = n || 20; return '<svg width="' + n + '" height="' + n + '" viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 2.9 8.2 7 9.5 4.1-1.3 7-5 7-9.5V6l-7-3Z"></path><path d="m9 12 2 2 4-4"></path></svg>'; },
    checkB: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3368A0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>',
    warnB: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C86D51" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18z"></path><path d="M12 10v4"></path><path d="M12 17h.01"></path></svg>',
    refresh: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7"></path></svg>',
    refreshW: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"></path><path d="M20 4v7h-7"></path></svg>',
    down: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"></path><path d="m7 11 5 5 5-5"></path><path d="M5 20h14"></path></svg>',
    downBig: '<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"></path><path d="m7 11 5 5 5-5"></path><path d="M5 20h14"></path></svg>',
    copy: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>',
    eye: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6E6E73" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    eyeOff: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C86D51" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle><path d="M3 3l18 18"></path></svg>',
    done: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3368A0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8 12.5 2.8 2.8L16 9.5"></path></svg>',
    wait: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B8B8BE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
    busy: '<svg class="spin" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3368A0" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"></path></svg>',
    skip: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B8B8BE" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M8 12h8"></path></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#3368A0" aria-hidden="true"><path d="M8 5l11 7-11 7z"></path></svg>',
    stop: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#C4271B" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>',
    fail: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C86D51" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5"></path><path d="M12 16h.01"></path></svg>',
    lvl: {
      short: '<path d="M7 12h10"></path>',
      mid: '<path d="M7 9h10"></path><path d="M7 15h7"></path>',
      full: '<path d="M7 7h10"></path><path d="M7 12h10"></path><path d="M7 17h6"></path>'
    }
  };

  var S = {
    ui: null, hidden: true, settingsOpen: false, aboutOpen: false, open: null, edit: null, draft: "", exp: null,
    delConfirm: false, rr: "mid", rl: "en", sp: "auto", server: null, full: {}, about: null, upd: null,
    folderEdit: false, folderDraft: "", wasRunning: false, hfEdit: false, hfDraft: "", pocketOpen: false, pocket: null, pkDraft: "", mcpScopeOpen: false, mcpAudit: null, mcpTagDraft: "", pplOpen: false, ppl: null, pplEdit: null, pplDraft: "", pplShow: {}, confirmKey: null, segEdit: null, findSem: null, findSemQ: "", semTimer: null, vcOpen: false, vc: null, vcCount: -1, vcDraft: {}, vcCtx: {}, vocabEdit: false, vocabDraft: "", pickMode: false, pick: {}, vFrom: "", vTo: "", vRange: false, taskEdit: null, taskDel: null, tagEdit: null, tagDraft: "", tagFilter: "", pickTag: "", tplOpen: false, tplEdit: null, tplDel: null, findOpen: false, findQ: "", findRes: null, tasksOpen: false, tasks: null
  };
  var lastView = "";
  var toastTimer = null;

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ui() { return S.ui || (S.server && S.server.settings.ui) || ((navigator.language || "en").slice(0, 2) === "fr" ? "fr" : "en"); }
  function T() { return D[ui()]; }
  function findNote(id) { return S.server && S.server.notes ? S.server.notes.filter(function (x) { return x.id === id; })[0] : null; }
  function noteLevel(id) { var n = findNote(id); return (n && n.level) || "mid"; }
  function noteLang(id) { var n = findNote(id); return (n && n.lang) || ui(); }
  function noteSpeech(id) { var n = findNote(id); return (n && n.speech_lang) || "auto"; }
  // Language shown on a finished row: the one the engine heard, and the other when the recording mixes two.
  function langTag(n) {
    if (!n.heard) { return ""; }
    var h = String(n.heard).toUpperCase();
    return n.mixed ? h + "+" + (h === "FR" ? "EN" : "FR") : h;
  }
  function lvlIcon(k) { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="2" stroke-linecap="round" aria-hidden="true">' + I.lvl[k] + "</svg>"; }
  var LANG_NAME = { fr: "Français", en: "English" };
  function cycleBtn(key, icon, label, hint) {
    return '<button type="button" class="mbtn menu" data-a="cycle" data-v="' + key + '"' + tip(hint) + ">" + icon + (label ? "<span>" + esc(label) + "</span>" : "") + "</button>";
  }
  // One tap changes the choice and moves on to the next one: nothing opens, nothing moves.
  function optionBar(t) {
    return cycleBtn("lvl", lvlIcon(S.rr), "", t.levelHint + colon() + t[S.rr]) + cycleBtn("lang", "", String(S.rl).toUpperCase(), t.langHint + colon() + (LANG_NAME[S.rl] || S.rl)) +
      cycleBtn("sp", I_WAVE, S.sp === "auto" ? t.speechAuto : S.sp.toUpperCase(), t.speechHint + colon() + (S.sp === "auto" ? t.speechAuto : LANG_NAME[S.sp]));
  }
  function exportList(n, t) {
    if (S.exp !== n.id) { return ""; }
    return '<div class="pop-list"><button type="button" class="opt" data-a="expCopy"' + tip(t.copyRichHint) + ">" + I.copy.replace("#FFFFFF", "#1D1D1F") + '</button><button type="button" class="opt" data-a="expMd"' + tip(t.expMdHint) + '><span>MD</span></button><button type="button" class="opt" data-a="expHtml"' + tip(t.expHtmlHint) + "><span>HTML</span></button></div>";
  }
  function segLang(prefix, current, size, t, hint) {
    return '<div class="seg ' + size + '">' + ["fr", "en"].map(function (k) {
      return '<button type="button" class="' + (current === k ? "on" : "") + '" data-a="' + prefix + '" data-v="' + k + '"' + tip(hint) + ">" + k.toUpperCase() + "</button>";
    }).join("") + "</div>";
  }
  var KEY = "";
  try {  // the key comes in the address once, then lives in this page's own storage (it belongs to this address and port only)
    var fromUrl = new URLSearchParams(window.location.search).get("k");
    if (fromUrl) { window.localStorage.setItem("cairn.k", fromUrl); window.history.replaceState(null, "", window.location.pathname); }
    KEY = window.localStorage.getItem("cairn.k") || "";
  } catch (e) { KEY = ""; }
  function keyed(path) { return KEY ? path + (path.indexOf("?") < 0 ? "?" : "&") + "k=" + encodeURIComponent(KEY) : path; }
  function api(method, path, body) {
    var opt = { method: method, headers: { "X-Cairn-Key": KEY } };
    if (method === "POST") { opt.headers["Content-Type"] = "application/json"; opt.headers["X-Cairn"] = "1"; opt.body = JSON.stringify(body || {}); }
    return fetch(path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (data) {
        if (!r.ok) { var e = new Error(data.error || "error"); e.status = r.status; e.data = data; throw e; }
        return data;
      });
    });
  }
  var AUDIO_EXT = /\.(wav|mp3|m4a|opus|ogg|flac)$/i;
  function sendFiles(list) {
    var queue = Array.prototype.slice.call(list || []), added = 0, dup = 0, bad = 0;
    function finish() {
      S.upload = null;
      var msg = [];
      if (added) { msg.push(T().filesAdded.replace("{n}", added)); }
      if (dup) { msg.push(T().filesDup.replace("{n}", dup)); }
      if (bad && !added && !dup) { msg.push(T().fileBad); }
      if (msg.length) { flash(msg.join(" · ")); }
      refresh().then(render);
    }
    function next() {
      var f = queue.shift();
      if (!f) { return finish(); }
      if (!AUDIO_EXT.test(f.name)) { bad += 1; return next(); }
      var xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/import/file");
      xhr.setRequestHeader("X-Cairn", "1");
      xhr.setRequestHeader("X-Cairn-Key", KEY);
      xhr.setRequestHeader("Content-Type", "application/octet-stream");
      xhr.setRequestHeader("X-Filename", encodeURIComponent(f.name));
      xhr.setRequestHeader("X-Last-Modified", String(f.lastModified || ""));
      xhr.upload.onprogress = function (e) { if (e.lengthComputable) { S.upload = { name: f.name, pct: Math.round(100 * e.loaded / e.total) }; render(); } };
      xhr.onload = function () {
        var body = {};
        try { body = JSON.parse(xhr.responseText); } catch (e) { body = {}; }
        if (xhr.status === 200 && body.ok) { if (body.duplicate) { dup += 1; } else { added += 1; } } else { bad += 1; }
        next();
      };
      xhr.onerror = function () { bad += 1; next(); };
      S.upload = { name: f.name, pct: 0 };
      render();
      xhr.send(f);
    }
    next();
  }
  function fetchText(path) {
    return fetch(path, { headers: { "X-Cairn-Key": KEY } }).then(function (r) { if (!r.ok) { throw new Error("error"); } return r.text(); });
  }

  function flash(msg) {
    var el = document.getElementById("toast");
    var bad = String(msg).indexOf(T().error) === 0;
    el.innerHTML = "<span>" + (bad ? I.warnB.replace('width="20" height="20"', 'width="18" height="18"') : I.checkW.replace('width="20" height="20"', 'width="18" height="18"')) + esc(msg) + "</span>";
    el.className = "show";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = ""; }, bad ? 5200 : 2600);
  }

  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso || "");
    if (!m) { return ""; }
    var mon = T().months[parseInt(m[2], 10) - 1], day = parseInt(m[3], 10), hm = m[4] + ":" + m[5];
    return ui() === "fr" ? day + " " + mon + ", " + hm : mon + " " + day + ", " + hm;
  }
  function fmtDur(sec) {
    if (!sec) { return ""; }
    sec = Math.round(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return h ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
  }
  function shortPath(p) { return String(p || "").replace(/^\/(Users|home)\/[^/]+/, "~").replace(/^[A-Za-z]:\\Users\\[^\\]+/, "~"); }
  function bg(on) { return on ? " on" : ""; }
  function colon() { return ui() === "fr" ? "\u00a0: " : ": "; }
  function pct(n) { return n + (ui() === "fr" ? "\u00a0%" : "%"); }
  function tip(text) { return text ? ' data-tip="' + esc(text) + '" aria-label="' + esc(text) + '"' : ""; }

  function confirmBox(text, yes, t) {
    return '<div class="confirm"><div>' + esc(text) + '</div><div class="row gap8">' +
      '<button type="button" class="ib grey2" data-a="cancel"' + tip(t.cancel) + ">" + I.x + "</button>" +
      (yes ? '<button type="button" class="ib red" data-a="' + yes + '"' + tip(t.confirmLabel) + ">" + I.checkW + "</button>" : "") + "</div></div>";
  }

  function gb(bytes) { return bytes < 1e9 ? Math.round(bytes / 1e6) + " MB" : (bytes / 1e9).toFixed(1) + " GB"; }

  function modelRow(kind, m, t, job) {
    var running = job && job.state === "running" && job.kind === kind && job.id === m.id;
    var h = '<div class="mrow"><div class="minfo"><div class="mname">' + esc(m.label) + "</div>";
    h += '<div class="small">' + esc(m.custom ? (m.bytes ? gb(m.bytes) : "") : t.mTier[m.tier] + " · " + gb(m.bytes) + " · " + t.mRam.replace("{n}", m.ram)) + "</div>";
    if (m.quality) {
      var qLabel = t.mQuality[m.quality] || m.quality;
      var qTip = m.wer_fr != null ? t.mWerNote.replace("{wer}", m.wer_fr) : (m.quality_note || "");
      h += '<div class="small"' + tip(qTip) + ">" + esc(qLabel) + "</div>";
    }
    h += "</div>";
    if (running) { h += '<span class="small">' + esc(t.mDownloading.replace("{pct}", job.pct)) + "</span>"; }
    else if (m.selected && kind === "llm" && !m.installed && !m.custom) {
      h += '<span class="row gap8"><span class="mtag" style="color:#C0392B">' + esc(t.mMissing) + "</span>" +
        '<button type="button" class="mbtn" data-a="mAsk" data-v="llm" data-id="' + esc(m.id) + '"' + (job && job.state === "running" ? " disabled" : "") + ">" + esc(t.mInstall) + "</button></span>";
    }
    else if (m.selected) {
      h += '<span class="row gap8"><span class="mtag">' + esc(t.mInUse) + "</span>" +
        (kind === "embed" ? '<button type="button" class="ib" data-a="mDel" data-v="embed" data-id="' + esc(m.id) + '"' + tip(t.mRemove) + ">" + I.trash + "</button>" : "") + "</span>";
    }
    else if (m.installed) {
      h += '<span class="row gap8"><button type="button" class="mbtn" data-a="mUse" data-v="' + kind + '" data-id="' + esc(m.id) + '">' + esc(t.mUse) + "</button>" +
        '<button type="button" class="ib" data-a="mDel" data-v="' + kind + '" data-id="' + esc(m.id) + '"' + tip(t.mRemove) + ">" + I.trash + "</button></span>";
    }
    else { h += '<button type="button" class="mbtn" data-a="mAsk" data-v="' + kind + '" data-id="' + esc(m.id) + '"' + (job && job.state === "running" ? " disabled" : "") + ">" + esc(t.mInstall) + "</button>"; }
    h += "</div>";
    if (S.mAsk && S.mAsk.kind === kind && S.mAsk.id === m.id) { h += confirmBox(t.mConfirm.replace("{name}", m.label).replace("{size}", gb(m.bytes)), "mGo", t); }
    if (S.mDel && S.mDel.kind === kind && S.mDel.id === m.id) { h += confirmBox(t.mRemoveConfirm.replace("{name}", m.label), "mDelGo", t); }
    return h;
  }

  function diarRow(m, t, job) {
    var running = job && job.state === "running" && job.kind === "diar" && job.id === m.id;
    var h = '<div class="mrow"><div class="minfo"><div class="mname">' + esc(m.label) + "</div>";
    h += '<div class="small">' + esc(t.mTier[m.tier] + " · " + gb(m.bytes) + " · " + t.mRam.replace("{n}", m.ram)) + "</div></div>";
    if (running) { h += '<span class="small">' + esc(t.mDownloading.replace("{pct}", job.pct)) + "</span>"; }
    else if (m.installed) {
      h += '<button type="button" class="ib" data-a="mDel" data-v="diar" data-id="' + esc(m.id) + '"' + tip(t.mRemove) + ">" + I.trash + "</button>";
    } else {
      h += '<button type="button" class="mbtn" data-a="mAsk" data-v="diar" data-id="' + esc(m.id) + '"' + (job && job.state === "running" ? " disabled" : "") + ">" + esc(t.mInstall) + "</button>";
    }
    h += "</div>";
    if (S.mAsk && S.mAsk.kind === "diar" && S.mAsk.id === m.id) { h += confirmBox(t.mConfirm.replace("{name}", m.label).replace("{size}", gb(m.bytes)), "mGo", t); }
    if (S.mDel && S.mDel.kind === "diar" && S.mDel.id === m.id) { h += confirmBox(t.mRemoveConfirm.replace("{name}", m.label), "mDelGo", t); }
    return h;
  }

  // One line per kind of model: the one in use. The others are a tap away, so the page stays short.
  function modelRows(kind, rows, t, job) {
    var busy = function (m) { return job && job.state === "running" && job.kind === kind && job.id === m.id; };
    var shown = rows.filter(function (m) { return m.selected || busy(m); });
    var open = (S.mMore && S.mMore[kind]) || rows.length < 2 || !shown.length;
    var h = "";
    (open ? rows : shown).forEach(function (m) { h += modelRow(kind, m, t, job); });
    if (rows.length > 1 && shown.length) {
      h += '<div class="row" style="justify-content:flex-end;padding:4px 0"><button type="button" class="mbtn" data-a="mMore" data-v="' + kind + '">' +
        esc(open ? t.mLess : t.mChange.replace("{n}", rows.length - shown.length)) + "</button></div>";
    }
    return h;
  }

  function viewModels(t) {
    var M = S.models;
    if (!M) { return ""; }
    var h = '<div class="hr"></div><div class="mlist">';
    var st = M.llm_status, warn = "";
    if (st && !st.server_up) { warn = t.mBannerDown; }
    else if (st && st.stale) { warn = t.mBannerStale.replace("{installed}", st.stale.installed).replace("{running}", st.stale.running); }
    else if (st && !st.installed) { warn = t.mBannerMissing.replace("{model}", st.model); }
    if (warn) { h += '<div class="small" role="alert" style="color:#C0392B;margin-bottom:8px">' + esc(warn) + "</div>"; }
    h += '<div class="mgroup">' + esc(t.modelsSpeech) + "</div>";
    h += modelRows("speech", M.speech, t, M.job);
    h += '<div class="mgroup">' + esc(t.modelsLlm) + "</div>";
    h += modelRows("llm", M.llm, t, M.job);
    if (M.diar) {
      h += '<div class="mgroup">' + esc(t.modelsDiar) + "</div>";
      M.diar.forEach(function (m) { h += diarRow(m, t, M.job); });
    }
    if (M.embed) {
      h += '<div class="mgroup">' + esc(t.modelsEmbed) + "</div>";
      h += modelRows("embed", M.embed, t, M.job);
    }
    if (M.job && M.job.state === "error") { h += '<div class="small" style="color:#C0392B">' + esc(t.mFailed + M.job.error) + "</div>"; }
    return h + "</div>";
  }

  var TI = (function () {
    function svg(body) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>"; }
    return {
      bluetooth: svg('<path d="m7 7 10 10-5 5V2l5 5L7 17"/>'),
      play: svg('<polygon points="6 4 20 12 6 20 6 4"/>'),
      tag: svg('<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><line x1="7" y1="7" x2="7.01" y2="7"/>'),
      refresh: svg('<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.1-9.4L23 10"/>'),
      eraser: svg('<path d="M20 20H9l-5-5a2 2 0 0 1 0-2.8l9-9a2 2 0 0 1 2.8 0l5 5a2 2 0 0 1 0 2.8L12 20"/><line x1="8" y1="11" x2="16" y2="19"/>'),
      link: svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
      power: svg('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/>'),
      menubar: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/>'),
      shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>'),
      lock: svg('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
      book: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
      doc: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/>'),
      users: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>'),
      speakers: svg('<path d="M3 10v4"/><path d="M7 7v10"/><path d="M11 4v16"/><path d="M15 8v8"/><path d="M19 11v2"/>'),
      mic: svg('<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>'),
      key: svg('<circle cx="8" cy="15" r="4"/><path d="M10.9 12.1 21 2"/><path d="M18 5l3 3"/><path d="M15 8l2 2"/>'),
      plug: svg('<path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>'),
      folder: svg('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>'),
      cpu: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>'),
      bolt: svg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>')
    };
  })();

  function tileBtn(t, o) {
    var tt = o.full + (o.toggle ? " · " + (o.on ? t.on : t.off) : "") + (o.hint ? "\n" + o.hint : "");
    var label = o.toggle ? o.full : o.label;
    var value = (!o.toggle && o.full && o.full !== o.label) ? '<span class="sval">' + esc(o.full) + "</span>" : "";
    var dot = o.dot ? '<span class="tdot' + (o.dot === "warn" ? " hot" : "") + '"></span>' : "";
    var right = o.toggle ? '<span class="tsw' + (o.on ? " on" : "") + '" aria-hidden="true"></span>' : dot + I.chev;
    return '<button type="button" class="tl" data-a="' + o.a + '"' + (o.v != null ? ' data-v="' + o.v + '"' : "") +
      (o.toggle ? ' aria-pressed="' + !!o.on + '"' : ' aria-expanded="' + !!o.on + '"') + tip(tt) + '><span class="tllabel">' + esc(label) + "</span>" + value + right + "</button>";
  }
  function toggleTile(t, a, on, icon, label, full, hint) {
    return tileBtn(t, { a: a, v: on ? "0" : "1", on: on, toggle: true, icon: icon, label: label, full: full, hint: hint });
  }
  function openTile(t, name, open, icon, label, full, hint, dot) {
    return tileBtn(t, { a: "tile", v: name, on: open, icon: icon, label: label, full: full, hint: hint, dot: dot });
  }

  function viewSettings(t, st) {
    var s = st.settings || {}, li = st.lock || {}, terms = s.vocabulary || [], tpls = s.templates || [];
    var todo = (st.totals && st.totals.vocab_todo) || 0, check = (st.totals && st.totals.vocab_check) || 0;
    var auto = toggleTile(t, "autoprocess", s.autoprocess === true, TI.play, t.lblProcess, t.autoProcess, t.autoProcessHint) +
      toggleTile(t, "tagsSuggest", s.tags_suggest === true, TI.tag, t.lblTags, t.tagsSuggest, t.tagsSuggestHint) +
      toggleTile(t, "autocheck", s.autocheck !== false, TI.refresh, t.lblUpdates, t.autoCheck, t.autoHint) +
      (st.menubar && st.menubar.available ? toggleTile(t, "menubarToggle", s.menubar !== false, TI.menubar, t.lblMenubar, t.menubarLabel, t.menubarHint) : "") +
      (st.login && st.login.available ? toggleTile(t, "loginToggle", st.login.on !== false, TI.power, t.lblLogin, t.loginLabel, t.loginHint) : "");
    var privacy = toggleTile(t, "keepToggle", s.audio_keep === false, TI.eraser, t.lblKeep, t.keepLabel, t.keepHint) +
      tileBtn(t, { a: "tile", v: "lock", on: !!li.enabled, toggle: true, icon: TI.lock, label: t.lblLock, full: t.lockSection, hint: t.lockHint });
    var content = openTile(t, "vocab", !!S.vocabPanel, TI.book, t.lblVocab, t.vocab + (terms.length ? " · " + terms.length : ""), t.vocabHint, (check || todo) ? "warn" : "") +
      openTile(t, "tpl", !!S.tplOpen, TI.doc, t.lblTpl, t.tplMine + (tpls.length ? " · " + tpls.length : ""), t.tplEditHint) +
      openTile(t, "ppl", !!S.pplOpen, TI.users, t.lblPeople, t.people, t.peopleHint) +
      openTile(t, "pocket", !!S.pocketOpen, TI.link, t.pk, S.pocket ? (S.pocket.configured ? t.pkOn.replace("{n}", S.pocket.imported) : t.pkOff) : t.pk, t.pkHelp) +
      tileBtn(t, { a: "folder", on: false, icon: TI.folder, label: t.lblFolder, full: t.folderChange + " · " + shortPath(s.audio_dir), hint: t.folderHint });
    var adv = "";
    if (s.hf_token) {
      adv += toggleTile(t, "diarize", !!s.diarize, TI.speakers, t.lblSpeakers, t.hfToken, t.diarizeHint);
      if (s.diarize && S.server && S.server.gpu && S.server.diar_installed) {
        var gpu = (s.diarize_device || "auto") !== "cpu";
        adv += tileBtn(t, { a: "diarizeDevice", v: gpu ? "cpu" : "auto", on: gpu, toggle: true, icon: gpu ? TI.bolt : TI.cpu, label: gpu ? "GPU" : "CPU", full: gpu ? "GPU" : "CPU", hint: gpu ? t.devGpuHint : t.devCpuHint });
      }
      if (st.diar_installed && s.diarize) { adv += toggleTile(t, "voicesSet", s.voices === true, TI.mic, t.lblVoices, t.voices, t.voicesHint); }
    }
    adv += openTile(t, "hf", !!S.hfEdit, TI.key, t.lblToken, s.hf_token ? t.hfTokenOn : t.hfTokenNone, t.hfTokenHint) +
      toggleTile(t, "mcpToggle", s.mcp === true, TI.plug, t.lblMcp, t.mcpLabel, t.mcpHint) +
      (s.mcp === true ? openTile(t, "mcpScope", !!S.mcpScopeOpen, TI.shield, t.mcpScope, s.mcp_tag ? t.mcpScopeTag.replace("{tag}", s.mcp_tag) : t.mcpScopeAll, t.mcpScopeHint) : "") +
      openTile(t, "models", !!S.modelsOpen, TI.cpu, t.lblModels, t.models, t.modelsHint);
    var h = '<div class="sgrid"><div class="scol"><div class="grp first">' + esc(t.grpAuto) + '</div><div class="tiles">' + auto + '</div>' +
      '<div class="grp">' + esc(t.grpPrivacy) + '</div><div class="tiles">' + privacy + "</div></div>" +
      '<div class="scol"><div class="grp first">' + esc(t.grpContent) + '</div><div class="tiles">' + content + '</div>' +
      '<div class="grp">' + esc(t.grpAdvanced) + '</div><div class="tiles">' + adv + "</div></div></div>";
    var d = "";
    if (S.lockPanel || S.lockPhrase) { d += viewLockSettings(t, st); }
    if (S.vocabPanel) {
      d += '<div class="setrow" style="min-height:52px"><span class="text" style="font-size:14px">' + esc(t.vocab) + (terms.length ? " · " + terms.length : "") +
        '</span><div class="row" style="gap:2px"><button type="button" class="ib vcbtn' + bg(S.vcOpen) + '" data-a="vcToggle"' + tip(t.vcOpen) + ">" + I.listcheck +
        (check ? '<span class="cnt">' + check + "</span>" : "") + '</button><button type="button" class="ib" data-a="vocabAsk"' + tip(t.vocabHint) + ">" + (terms.length ? I.pencil : I.plus) + "</button></div></div>";
      if (S.vcOpen) { d += viewVocabCheck(t); }
      if (S.vocabEdit) {
        d += '<div class="name" style="margin:0 0 6px;align-items:flex-start"><textarea id="vocabInput" rows="5" placeholder="' + esc(t.vocabPlaceholder) + '" aria-label="' + esc(t.vocab) + '">' + esc(S.vocabDraft) +
          '</textarea><button type="button" class="ib blue" data-a="vocabSave"' + tip(t.saveName) + ">" + I.checkW + "</button></div>";
      }
      if (!S.vocabEdit && terms.length) {
        d += '<div class="vtools"><span class="small">' + (todo > 0 ? esc(t.vocabTodo.replace("{n}", todo)) : "") + "</span>" +
          '<button type="button" class="ib sm' + (todo > 0 ? " blue" : "") + '" data-a="vocabAll"' + (todo > 0 ? "" : " disabled") + tip(t.vocabAll) + ">" + (todo > 0 ? I.refreshW : I.refresh) + "</button>" +
          '<button type="button" class="ib sm" data-a="pickStart"' + tip(t.vocabChoose) + ">" + I.tasks + "</button>" +
          '<button type="button" class="ib sm' + bg(S.vRange) + '" data-a="vocabRangeToggle"' + tip(t.vocabRange) + ">" + I.calendar + "</button></div>";
        if (S.vRange) {
          d += '<div class="vtools range"><input id="vFrom" type="date" class="dinput" value="' + esc(S.vFrom) + '" aria-label="' + esc(t.vocabRange) + '"><span class="small">→</span><input id="vTo" type="date" class="dinput" value="' + esc(S.vTo) +
            '" aria-label="' + esc(t.vocabRange) + '"><button type="button" class="ib sm blue" data-a="vocabRange"' + tip(t.vocabRange) + ">" + I.checkW + "</button></div>";
        }
      }
    }
    if (S.tplOpen) { d += viewTemplates(t, st); }
    if (S.pplOpen) { d += viewPeople(t, st); }
    if (S.pocketOpen) { d += viewPocket(t); }
    if (S.mcpScopeOpen) { d += viewMcpScope(t, s); }
    if (S.hfEdit) {
      d += '<div class="small" style="margin:0 0 8px">' + esc(t.hfTokenHint) + '</div><div class="name" style="margin:0 0 6px"><input id="hfInput" type="text" value="' + esc(S.hfDraft) + '" placeholder="hf_…" aria-label="' + esc(t.hfToken) + '">' +
        '<button type="button" class="ib blue" data-a="hfSave"' + tip(t.saveName) + ">" + I.checkW + "</button>" +
        (s.hf_token ? '<button type="button" class="ib" data-a="hfClear"' + tip(t.hfTokenCleared) + ">" + I.trash + "</button>" : "") + "</div>";
    }
    if (S.folderEdit) {
      d += '<div class="name" style="margin:0 0 6px"><input id="folderInput" type="text" value="' + esc(S.folderDraft) + '" placeholder="' + esc(t.folderType) + '" aria-label="' + esc(t.folderType) + '">' +
        '<button type="button" class="ib blue" data-a="folderSave"' + tip(t.saveName) + ">" + I.checkW + "</button></div>";
    }
    if (S.modelsOpen) { d += viewModels(t); }
    return h + (d ? '<div class="card panel spanel">' + d + "</div>" : "");
  }

  function fmtSize(bytes) {
    if (!bytes) { return "-"; }
    if (bytes < 1e6) { return "< 1 MB"; }
    return bytes < 1e9 ? Math.round(bytes / 1e6) + " MB" : (bytes / 1e9).toFixed(1) + " GB";
  }

  function onOff(act, on, t) {
    return '<div class="seg s38">' + [["0", t.off, false], ["1", t.on, true]].map(function (o) {
      return '<button type="button" data-a="' + act + '" data-v="' + o[0] + '" aria-pressed="' + (on === o[2]) + '" class="' + bg(on === o[2]).trim() + '">' + esc(o[1]) + "</button>";
    }).join("") + "</div>";
  }


  function highlight(text, word) {
    if (!word) { return esc(text); }
    return text.split(word).map(esc).join("<mark>" + esc(word) + "</mark>");  // every occurrence of the name in the extract
  }

  function highlightAny(text, words) {
    var found = words.filter(function (w) { return w && text.indexOf(w) >= 0; });
    if (!found.length) { return esc(text); }
    var rx = new RegExp("(" + found.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "g");
    return text.split(rx).map(function (piece, k) { return k % 2 ? "<mark>" + esc(piece) + "</mark>" : esc(piece); }).join("");
  }

  function viewVocabCheck(t) {
    var items = S.vc;
    if (!items) { return '<div class="small" style="padding:8px 0 14px">…</div>'; }
    if (!items.length) { return '<div class="small" style="padding:8px 0 14px">' + esc(t.vcNone) + "</div>"; }
    return '<div class="vclist">' + items.map(function (item) {
      var right = S.vcDraft[item.key] != null ? S.vcDraft[item.key] : item.suggest;
      var words = item.forms.map(function (f) { return f.text; });
      var exs = item.examples.map(function (ex) {
        var key = ex.note + ":" + ex.i, open = S.vcMore && S.vcMore[key], note = S.vcNotes && S.vcNotes[ex.note], body;
        if (open && note && note.segments) {
          body = note.segments.slice(Math.max(0, ex.i - 2), ex.i + 3).map(function (seg, k) {
            var here = Math.max(0, ex.i - 2) + k === ex.i;
            return '<div class="vcline' + (here ? " here" : "") + '"><span class="small">' + esc(fmtStamp(parseFloat(seg.start) || 0)) + "</span> " + highlightAny(String(seg.text || "").trim(), words) + "</div>";
          }).join("");
        } else {
          body = '<div class="vcline here">' + highlight(ex.text, ex.word) + "</div>";
          if (open && !note) { body += '<div class="small">…</div>'; }
        }
        return '<div class="vcex">' + body + '<div class="vcact"><span class="small">' + esc((ex.title || ex.note) + " · " + fmtStamp(ex.start)) + "</span>" +
          '<button type="button" class="vclink" data-a="vcMore" data-id="' + esc(ex.note) + '" data-v="' + esc(String(ex.i)) + '">' + esc(open ? t.vcLess : t.vcMore) + "</button>" +
          '<button type="button" class="vclink" data-a="vcOpen" data-id="' + esc(ex.note) + '" data-v="' + esc(String(ex.start)) + '">' + esc(t.vcOpenNote) + "</button></div></div>";
      }).join("");
      return '<div class="vcitem"><div class="vcforms">' + item.forms.map(function (f) { return '<span class="vcform">' + esc(f.text) + " <i>×" + f.count + "</i></span>"; }).join("") + "</div>" +
        '<div class="small">' + esc(item.reason === "variants" ? t.vcVariants.replace("{n}", item.notes) : t.vcDoubtful) + "</div>" +
        exs +
        '<div class="name" style="margin:6px 0 0"><input id="vcR:' + esc(item.key) + '" type="text" class="dinput" style="flex:1;width:auto" maxlength="60" value="' + esc(right) + '" placeholder="' + esc(t.vcRight) + '" aria-label="' + esc(t.vcRight) + '"></div>' +
        '<div class="name" style="margin:6px 0 0"><input id="vcC:' + esc(item.key) + '" type="text" class="dinput" style="flex:1;width:auto" maxlength="120" value="' + esc(S.vcCtx[item.key] || "") + '" placeholder="' + esc(t.vcContext) + '" aria-label="' + esc(t.vcContext) + '">' +
        '<button type="button" class="ib sm grey2" data-a="vcIgnore" data-id="' + esc(item.key) + '"' + tip(t.vcIgnore) + ">" + I.x + '</button><button type="button" class="ib sm blue" data-a="vcApply" data-id="' + esc(item.key) + '"' + tip(t.vcApply) + ">" + I.checkW + "</button></div></div>";
    }).join("") + "</div>";
  }

  function loadVc() {
    return api("GET", "/api/vocabulary/check").then(function (r) { S.vc = r.items; S.vcCount = r.items.length; render(); }).catch(function () { /* the list is not available now */ });
  }

  function viewPeople(t, st) {
    var P = S.ppl;
    if (!P) { return '<div class="small" style="padding:8px 0 14px">…</div>'; }
    var h = '<div class="plist">';
    if (!P.people.length) { h += '<div class="small" style="padding:6px 0 10px">' + esc(t.pplNone) + "</div>"; }
    P.people.forEach(function (p) {
      var open = S.pplShow[p.name];
      h += '<div class="pitem"><div class="prow">';
      if (S.pplEdit === p.name) {
        var merge = P.people.some(function (x) { return x.name !== p.name && x.name.toLowerCase() === S.pplDraft.trim().toLowerCase(); }) || P.people.some(function (x) { return x.name === S.pplDraft.trim() && x.name !== p.name; });
        h += '<input id="pplInput" type="text" class="dinput" style="flex:1;width:auto" maxlength="60" value="' + esc(S.pplDraft) + '" aria-label="' + esc(t.pplRename) + '">' +
          '<button type="button" class="ib sm blue" data-a="pplSave"' + tip(merge ? t.pplMerge : t.pplRename) + ">" + (merge ? I.again : I.checkW) + "</button>";
      } else {
        h += '<button type="button" class="pname" data-a="pplNotes" data-id="' + esc(p.name) + '"><b>' + esc(p.name) + '</b><span class="small"> · ' + esc(t.pplNotes.replace("{n}", p.notes.length) + " · " + t.pplMin.replace("{n}", Math.max(1, Math.round(p.seconds / 60)))) + "</span></button>" +
          (p.voice ? '<span class="vdot"' + tip(t.pplVoice) + "></span>" : "") +
          '<button type="button" class="ib sm" data-a="pplEdit" data-id="' + esc(p.name) + '"' + tip(t.pplRename) + ">" + I.pencil + "</button>" +
          (p.voice ? '<button type="button" class="ib sm" data-a="pplForget" data-id="' + esc(p.name) + '"' + tip(t.pplForget) + ">" + I.trash + "</button>" : "");
      }
      h += "</div>";
      if (open) {
        h += p.notes.map(function (n) { return '<button type="button" class="pnote" data-a="pplOpenNote" data-id="' + esc(n.id) + '"><span>' + esc(n.title || n.id) + '</span><span class="small">' + esc(fmtDate(n.date)) + "</span></button>"; }).join("");
      }
      h += "</div>";
    });
    if (P.unnamed.length) {
      h += '<div class="small" style="padding:10px 0 4px;font-weight:600">' + esc(t.pplUnnamed.replace("{n}", P.unnamed.length)) + "</div>";
      h += P.unnamed.map(function (n) { return '<button type="button" class="pnote" data-a="pplOpenNote" data-id="' + esc(n.id) + '"><span>' + esc(n.title || n.id) + '</span><span class="small">' + esc(fmtDate(n.date)) + "</span></button>"; }).join("");
    }
    if (P.voiceprints) {
      h += S.confirmKey === "pplForgetAll" ? confirmBox(t.pplForgetAllAsk, "pplForgetAllGo", t) :
        '<div class="row" style="justify-content:flex-end;padding:8px 0 4px"><button type="button" class="ib sm" data-a="pplForgetAll"' + tip(t.pplForgetAll) + ">" + I.trash + "</button></div>";
    }
    return h + "</div>";
  }

  function loadPeople() {
    return api("GET", "/api/people").then(function (r) { S.ppl = r; render(); }).catch(function () { /* the list is not available now */ });
  }

  function viewAbout(t) {
    var h = '<div class="card about"><div><div class="t">Cairn</div><div class="small">' + esc(t.aboutTagline) + "</div></div>";
    h += '<div class="text">' + esc(t.aboutText) + "</div>";
    h += '<div class="small">' + esc(t.aboutProfile) + "</div>";
    h += '<div style="display:flex;flex-direction:column;gap:8px"><div class="text" style="font-size:14px;font-weight:600">' + esc(t.components) + "</div>";
    ((S.about && S.about.components) || []).forEach(function (c) {
      var fix = !c.ok && c.fix ? '<button type="button" class="mbtn" data-a="fixModel">' + esc(t.getIt) + "</button>" : "";
      h += '<div class="comp"><span class="cn">' + esc(c.name) + '</span><span class="cv">' + esc(c.ok ? c.ver : t.notInstalled) + '</span><span class="cs">' + esc(c.ok ? fmtSize(c.size) : "") + "</span>" + (c.ok ? I.checkB : (fix || I.warnB)) + "</div>";
    });
    h += "</div>";
    var upd = S.server && S.server.update;
    if (upd && upd.available) {
      h += '<div><div class="text" style="font-size:14px;font-weight:600;color:var(--warn)">' + esc(t.updAvail + upd.latest) + '</div><div class="small">' + esc(t.updFlash) + "</div></div>";
    }
    var ref = S.about && S.about.referral;
    if (ref) {
      h += '<div class="ref"><a href="' + esc(ref) + '" target="_blank" rel="noopener noreferrer"' + tip(t.refNote) + ">" + esc(t.refText) + " ↗</a></div>";
    }
    h += '<div class="row gap8"><button type="button" class="mbtn" data-a="setup">' + esc(t.setupCheck) + "</button></div>";
    h += '<div class="hr"></div><div class="legal">' + esc(t.aboutLegal.replace("{v}", (S.server && S.server.version) || "")) + "</div></div>";
    return h;
  }

  function viewLocked(t) {
    var li = S.lockInfo || {}, h = '<main class="wrap"><div class="card about" style="max-width:380px;margin:12vh auto 0;align-items:center;text-align:center">';
    h += I.shield("#3368A0", 44) + '<div class="t" style="margin-top:6px">' + esc(t.lockTitle) + "</div>";
    if (S.recovering) {
      h += '<input id="lockPhrase" type="text" class="dinput" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' + esc(t.lockPhraseIn) + '" aria-label="' + esc(t.lockPhraseIn) + '" style="width:100%">';
      h += '<input id="lockPw" type="password" class="dinput" autocomplete="new-password" placeholder="' + esc(t.lockNew) + '" aria-label="' + esc(t.lockNew) + '" style="width:100%">';
      h += '<div class="row gap8"><button type="button" class="mbtn" data-a="lockRecoverGo">' + esc(t.lockRecover) + '</button><button type="button" class="mbtn" data-a="lockRecoverToggle">' + esc(t.lockCancel) + "</button></div>";
    } else {
      h += '<input id="lockPw" type="password" class="dinput" autocomplete="current-password" placeholder="' + esc(t.lockPw) + '" aria-label="' + esc(t.lockPw) + '" style="width:100%">';
      if (li.keyfile && li.keyfile.on) {
        h += '<input id="lockKey" type="text" class="dinput" autocomplete="off" spellcheck="false" value="' + esc(li.keyfile.path || "") + '" placeholder="' + esc(t.keyAsk) + '" aria-label="' + esc(t.keyAsk) + '" style="width:100%">';
        if (!li.keyfile.present) { h += '<div class="small">' + esc(t.keyMissing) + "</div>"; }
      }
      h += '<div class="row gap8"><button type="button" class="ib blue" data-a="lockUnlock"' + tip(t.lockGo) + ">" + I.checkW + "</button>";
      if (li.biometric && li.biometric.enabled && li.biometric.available && !(li.keyfile && li.keyfile.on)) { h += '<button type="button" class="mbtn" data-a="lockBio">' + esc(t.lockBio) + "</button>"; }
      h += "</div>";
      h += '<button type="button" class="mbtn" data-a="lockRecoverToggle" style="background:none;border:0;color:var(--mute)">' + esc(t.lockForgot) + "</button>";
    }
    if (S.lockErr) { h += '<div class="err" role="alert">' + esc(S.lockErr) + "</div>"; }
    return h + "</div></main>";
  }
  function lockCall(path, body, done) {
    return api("POST", "/api/lock/" + path, body || {}).then(function (r) { S.lockErr = ""; if (done) { done(r); } }).catch(function (e) {
      var t = T();
      S.lockErr = e.message === "wrong_password" ? t.lockWrong : e.message === "wrong_phrase" ? t.lockBadPhrase : e.message === "password_short" ? t.lockShort : e.message === "busy" ? t.lockBusyNow : e.message === "keyfile_missing" ? t.keyMissing : e.message === "keyfile_invalid" ? t.keyInvalid : e.message === "keyfile_exists" ? t.keyExists : e.message === "keyfile_inside" ? t.keyInside : e.message === "keyfile_path" ? t.keyBadPath : e.message === "keyfile_biometric" ? t.keyBioWarn : t.error + e.message;
      render();
    });
  }
  function afterUnlock() { S.locked = false; S.recovering = false; refresh(); }
  function lockInputs(ids, labels) {
    return ids.map(function (id, i) { return '<input id="' + id + '" type="password" class="dinput" autocomplete="' + (id === "lockOld" ? "current-password" : "new-password") + '" placeholder="' + esc(labels[i]) + '" aria-label="' + esc(labels[i]) + '">'; }).join("");
  }
  function keyMoved(t) {
    var k = ((S.server && S.server.lock) || {}).keyfile;  // the key file is not where it was: say where it is now
    return k && k.on && !k.present ? '<div class="small">' + esc(t.keyMissing) + '</div><input id="lockKey" type="text" class="dinput" autocomplete="off" spellcheck="false" placeholder="' + esc(t.keyAsk) + '" aria-label="' + esc(t.keyAsk) + '">' : "";
  }
  function keyVal() { var el = document.getElementById("lockKey"); return el ? el.value : ""; }
  function lockForm(t, ids, labels, go) {
    return '<div class="setcol">' + lockInputs(ids, labels) + keyMoved(t) + '<div class="row gap8"><button type="button" class="ib sm blue" data-a="' + go + '"' + tip(t.lockGo) + ">" + I.checkW + '</button><button type="button" class="ib sm" data-a="lockForm" data-v=""' + tip(t.lockCancel) + ">" + I.x + "</button></div></div>";
  }
  function viewLockSettings(t, st) {
    var li = st.lock || {}, bio = li.biometric || {}, h = "", kfOn = !!(li.keyfile && li.keyfile.on);
    if (S.lockPhrase) {
      return '<div class="hr"></div><div class="confirm"><div><div class="text" style="font-family:ui-monospace,Menlo,monospace;font-size:16px;margin:0 0 8px;user-select:all">' + esc(S.lockPhrase) + "</div>" + esc(t.lockPhraseText) + '</div><div class="row gap8"><button type="button" class="ib sm blue" data-a="lockPhraseDone"' + tip(t.lockPhraseDone) + ">" + I.checkW + "</button></div></div>";
    }
    if (!li.enabled) {
      if (S.lockForm === "on") {
        h += '<div class="setcol">' + lockInputs(["lockPw", "lockPw2"], [t.lockPw1, t.lockPw2]);
        if (bio.available) { h += '<label class="small"><input id="lockBioBox" type="checkbox" checked> ' + esc(t.lockBioSetting) + "</label>"; }
        h += '<div class="row gap8"><button type="button" class="ib sm blue" data-a="lockEnable"' + tip(t.lockOn) + ">" + I.checkW + '</button><button type="button" class="ib sm" data-a="lockForm" data-v=""' + tip(t.lockCancel) + ">" + I.x + "</button></div></div>";
      }
    } else {
      h += '<div class="setrow"><span class="text" style="font-size:14px">' + esc(t.lockOffLabel) + '</span><button type="button" class="ib" data-a="lockToggle" data-v="0"' + tip(t.lockOffLabel) + ">" + I.x + "</button></div>";
      h += '<div class="setrow"><span class="text" style="font-size:14px">' + esc(t.lockAuto) + '</span><div class="seg s38">' + [5, 15, 60, 0].map(function (m) {
        return '<button type="button" data-a="lockAuto" data-v="' + m + '" aria-pressed="' + (li.auto_min === m) + '" class="' + bg(li.auto_min === m).trim() + '">' + esc(m ? t.lockMin.replace("{n}", m) : "\u221e") + "</button>";
      }).join("") + "</div></div>";
      if (li.plain_exports > 0) { h += '<div class="setrow"><span class="text" style="font-size:14px">' + esc(t.lockPlainExp.replace("{n}", li.plain_exports)) + '</span><button type="button" class="ib" data-a="lockCleanExports"' + tip(t.lockPlainExpDone) + ">" + I.trash + "</button></div>"; }
      if (bio.available && !kfOn) { h += '<div class="setrow"><span class="text" style="font-size:14px">' + esc(t.lockBioSetting) + "</span>" + onOff("lockBioToggle", bio.enabled, t) + "</div>"; }
      else if (bio.reason === "no_package" || bio.reason === "no_sensor") { h += '<div class="small">' + esc(bio.reason === "no_package" ? t.lockBioNoPackage : t.lockBioNoSensor) + "</div>"; }
      var kf = li.keyfile || {};
      h += '<div class="setrow"><span class="text" style="font-size:14px" title="' + esc(t.keyHint) + '">' + esc(t.keyTitle) + " · " + esc(kf.on ? t.keyState : t.keyStateOff) + '</span><button type="button" class="ib" data-a="lockForm" data-v="' + (kf.on ? "keyoff" : "keyon") + '"' + tip(kf.on ? t.keyOff : t.keyOn) + ">" + (kf.on ? I.x : I.plus) + "</button></div>";
      if (kf.on && bio.available) { h += '<div class="small">' + esc(t.keyBioWarn) + "</div>"; }
      if (S.lockForm === "keyon") {
        h += '<div class="setcol">' + lockInputs(["lockOld"], [t.lockPw]) + '<input id="lockKey" type="text" class="dinput" autocomplete="off" spellcheck="false" placeholder="' + esc(t.keyPath) + '" aria-label="' + esc(t.keyPath) + '"><div class="small">' + esc(t.keyHint) + '</div><div class="row gap8"><button type="button" class="ib sm blue" data-a="lockKeyOnGo"' + tip(t.keyOn) + ">" + I.checkW + '</button><button type="button" class="ib sm" data-a="lockForm" data-v=""' + tip(t.lockCancel) + ">" + I.x + "</button></div></div>";
      } else if (S.lockForm === "keyoff") { h += lockForm(t, ["lockOld"], [t.lockPw], "lockKeyOffGo"); }
      else if (S.lockForm === "change") { h += lockForm(t, ["lockOld", "lockPw"], [t.lockOld, t.lockNew], "lockChangeGo"); }
      else if (S.lockForm === "phrase") { h += lockForm(t, ["lockPw"], [t.lockPw], "lockPhraseGo"); }
      else if (S.lockForm === "off") { h += lockForm(t, ["lockPw"], [t.lockPw], "lockOffGo"); }
      else {
        h += '<div class="setrow"><span class="text" style="font-size:14px">' + esc(t.lockChange) + '</span><button type="button" class="ib" data-a="lockForm" data-v="change"' + tip(t.lockChange) + ">" + I.pencil + "</button></div>";
        h += '<div class="setrow"><span class="text" style="font-size:14px">' + esc(t.lockPhraseTitle) + '</span><button type="button" class="ib" data-a="lockForm" data-v="phrase"' + tip(t.lockNewPhrase) + ">" + I.plus + "</button></div>";
      }
    }
    if (S.lockErr) { h += '<div class="err" role="alert">' + esc(S.lockErr) + "</div>"; }
    return h;
  }

  function viewSetup(t) {
    var r = S.setup, h = '<div class="card about"><div><div class="t">' + esc(t.setupTitle) + '</div><div class="small">' + esc(t.setupSub) + "</div></div>";
    var names = { speech: "cSpeech", ollama: "cOllama", llm: "cLlm", ffmpeg: "cFfmpeg", memory: "cMemory", disk: "cDisk", profile: "cProfile" };
    var hints = { speech: "hSpeech", ollama: "hOllama", llm: "hLlm", ffmpeg: "hFfmpeg", memory: "hMemory", disk: "hDisk" };
    h += '<div style="display:flex;flex-direction:column;gap:8px">';
    ((r && r.checks) || []).forEach(function (c) {
      var ok = c.status === "ok", text = t.cOk;
      if (c.id === "profile") { text = t.pProfile.replace("{a}", t.pTier[c.advised]).replace("{c}", t.pTier[c.current] || t.pTier.custom); }
      else if (!ok) { text = t[hints[c.id]].replace("{n}", c.gb); }
      var fix = !ok && (c.id === "speech" || c.id === "llm") ? '<button type="button" class="mbtn" data-a="fixModel">' + esc(t.getIt) + "</button>" : "";
      h += '<div class="comp"><span class="cn">' + esc(t[names[c.id]]) + '</span><span class="cv" style="white-space:normal">' + esc(text) + "</span><span></span>" + (ok ? I.checkB : (fix || I.warnB)) + "</div>";
    });
    h += "</div>";
    if (r) { h += '<div class="text">' + esc(r.ready ? t.setupReady : t.setupNotReady) + "</div>"; }
    h += '<div class="row gap8"><button type="button" class="mbtn" data-a="setupDone">' + esc(t.setupDone) + "</button></div></div>";
    return h;
  }
  function loadSetup() {
    S.setupAt = Date.now();
    api("GET", "/api/setup").then(function (r) { S.setup = r; render(); }).catch(function () {});
  }

  function stepText(job, t) {
    var base = (job && job.step && t.steps[job.step]) || "";
    return base && job.pct != null ? base + " · " + pct(job.pct) : base;
  }

  function statusIcon(n, job) {
    if (n.status === "done") { return I.done; }
    if (n.status === "error") { return I.fail; }
    if (job.running && job.id === n.id) { return I.busy; }
    return n.status === "skipped" ? I.skip : I.wait;
  }
  function statusClass(n, job) {
    if (n.status === "done") { return "done"; }
    if (n.status === "error") { return "error"; }
    if (job.running && job.id === n.id) { return "busy"; }
    return n.status === "skipped" ? "skip" : "wait";
  }

  // Closed row: fidelity of the finished note (colored), the speech engine's confidence in the raw
  // transcript (neutral), and the passages worth checking (only when there are some).
  var I_NOTE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var I_WAVE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/></svg>';
  var I_WARN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>';

  function scorePills(n, t) {
    var h = "";
    if (n.fidelity != null) {
      var tone = n.fidelity >= 90 ? "g" : n.fidelity >= 75 ? "a" : "r";
      h += '<span class="pl ' + tone + '"' + tip((n.fidelity_basis === "terms" ? t.scoreTermsHint : t.scoreNoteHint) + colon() + pct(n.fidelity)) + ">" + I_NOTE + n.fidelity + "</span>";
    }
    else if (n.done && n.fidelity_basis) {
      h += '<span class="pl n"' + tip(n.fidelity_basis === "language" ? t.scoreNaLang : t.scoreNaFew) + ">" + I_NOTE + "–</span>";
    }
    if (n.quality != null) { h += '<span class="pl n"' + tip(t.scoreRawHint + colon() + pct(n.quality)) + ">" + I_WAVE + n.quality + "</span>"; }
    if (n.passages) { h += '<span class="pl a"' + tip(n.passages + t.passages) + ">" + I_WARN + n.passages + "</span>"; }
    return h ? '<span class="pls">' + h + "</span>" : "";
  }

  var TPL = ["meeting", "call", "presentation", "idea", "other"];
  var TPL_ICON = {
    meeting: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 4.5 5"/>',
    call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    presentation: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
    idea: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    other: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>'
  };
  TPL_ICON.custom = '<path d="m12 3.5 2.3 5.4 5.7.9-4.2 4 1 5.7-4.8-2.8-4.8 2.8 1-5.7-4.2-4 5.7-.9z"/>';
  function myTemplates() { return (S.server && S.server.settings && S.server.settings.templates) || []; }
  function noteTpl(full) { var k = full && full.summary && full.summary.template; return TPL.indexOf(k) >= 0 ? k : "other"; }
  function noteTplKey(full) {  // a built-in type, or the id of one of the person's own templates
    var c = full && full.summary && full.summary.custom;
    return c && myTemplates().some(function (x) { return x.id === c; }) ? c : noteTpl(full);
  }
  function tplButton(full, t) {
    if (!full || !full.summary) { return ""; }
    var k = noteTplKey(full), mine = myTemplates().filter(function (x) { return x.id === k; })[0];
    return '<button type="button" class="ib" data-a="cycleTpl"' + tip(t.tplHint + colon() + (mine ? mine.name : t.tpl[k])) + '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1D1D1F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (mine ? TPL_ICON.custom : TPL_ICON[k]) + "</svg></button>";
  }

  function viewDetail(n, t) {
    var full = S.full[n.id];
    var h = '<div class="detail">';
    if (S.edit === n.id) {
      h += '<div class="name"><input id="nameInput" type="text" value="' + esc(S.draft) + '" aria-label="' + esc(t.rename) + '"><button type="button" class="ib blue" data-a="saveName"' + tip(t.saveName) + ">" + I.checkW + "</button></div>";
    }
    var jobBusy = S.server && S.server.job && S.server.job.running;
    var canRediarize = n.status === "done" && !n.audio_removed && S.server && S.server.diar_installed;
    h += '<div class="bar"><div class="row gap8" style="flex-wrap:wrap">' + optionBar(t);
    if (canRediarize) {
      h += '<button type="button" class="ib outline" data-a="askRediarize" data-id="' + esc(n.id) + '"' + (jobBusy ? " disabled" : "") + tip(t.rediarizeHint) + '><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3368A0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="2.6"></circle><path d="M3.5 19c0-2.9 2.4-5.2 5.5-5.2"></path><circle cx="17" cy="8" r="2.2"></circle><path d="M12.8 13.6c2.7.1 4.7 2.3 4.7 5.2"></path><path d="M19.5 10.5a3.2 3.2 0 1 0-.9 2.3"></path><path d="M19.5 7.3v3h-3"></path></svg></button>';
    }
    h += '<button type="button" class="ib blue" data-a="rerun"' + (jobBusy ? " disabled" : "") + tip(t.redoHint) + ">" + I.refreshW + "</button></div>";
    h += '<div class="row" style="gap:4px">' + tplButton(full, t);
    h += '<button type="button" class="ib" data-a="viewText" data-id="' + esc(n.id) + '"' + tip(t.viewText) + ">" + I.doc.replace("#6E6E73", "#1D1D1F") + "</button>";
    h += '<button type="button" class="ib' + (S.tagEdit === n.id ? " on" : "") + '" data-a="tagToggle" data-id="' + esc(n.id) + '"' + tip(t.tagHint) + ">" + I.tag + "</button>";
    h += '<button type="button" class="ib" data-a="mailOpen" data-id="' + esc(n.id) + '"' + tip(t.mailHint) + ">" + I.mail + "</button>";
    h += '<button type="button" class="ib" data-a="startRename"' + tip(t.rename) + ">" + I.pencil + "</button>";
    h += '<span class="pop"><button type="button" class="ib' + (S.exp === n.id ? " on" : "") + '" data-a="toggleExport"' + tip(t.exportHint) + ">" + I.down + "</button>" + exportList(n, t) + "</span>";
    h += '<button type="button" class="ib" data-a="askDelete"' + tip(t.deleteHint) + ">" + I.trash + "</button></div></div>";
    h += tagPanel(n, t);
    if (S.rediarConfirm === n.id) { h += confirmBox(t.rediarizeConfirm, "rediarizeGo", t); }
    if (S.delConfirm) { h += confirmBox(t.deleteConfirm, "confirmDelete", t); }
    if (n.error) { h += '<div class="err">' + esc(t.error + n.error) + "</div>"; }
    if (full && full.summary) {
      var s = full.summary;
      h += '<div class="read">';
      if (s.empty) { h += "<div>" + esc(t.noSpeech) + "</div>"; }
      if (s.tldr) { h += "<div><b>" + esc(t.tldr) + ".</b> " + esc(s.tldr) + "</div>"; }
      if (s.actions && s.actions.length) {
        h += "<div><b>" + esc(t.actions) + "</b><ul>" + s.actions.map(function (a) {
          var extra = [a.who, a.when].filter(Boolean).join(" ");
          return "<li>" + esc(a.what) + (extra ? " (" + esc(extra) + ")" : "") + "</li>";
        }).join("") + "</ul></div>";
      }
      if (s.key_points && s.key_points.length) {
        h += "<div><b>" + esc(t.points) + "</b><ul>" + s.key_points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>";
      }
      (s.sections || []).forEach(function (x) {
        h += "<div><b>" + esc(x.heading) + "</b><div>" + esc(x.text) + "</div></div>";
      });
      var info = [];
      if (full.models && full.models.speech) { info.push(full.models.speech); }
      if (full.models && full.models.llm) { info.push(full.models.llm); }
      if (full.elapsed) { info.push(t.processedIn + " " + fmtDur(full.elapsed)); }
      if (info.length) { h += '<div class="small" style="margin-top:10px">' + esc(info.join(" · ")) + "</div>"; }
      var vf = full.vocab_fixes || [];
      if (vf.length) {
        h += '<div class="small" style="margin-top:6px">' + esc(t.vocabFixes + colon() + vf.map(function (f) { return f.from + " \u2192 " + f.to + (f.count > 1 ? " \u00d7" + f.count : ""); }).join(", ")) + "</div>";
      }
      h += "</div>";
    }
    return h + "</div>";
  }

  function queueActions(n, job, t) {
    var h = '<div class="detail"><div class="row gap8" style="flex-wrap:wrap">' + optionBar(t);
    if (job.running && job.id === n.id) {
      h += '<button type="button" class="ib" data-a="stopJob"' + tip(t.stopJob) + ">" + I.stop + "</button>";
    } else {
      h += '<button type="button" class="ib" data-a="procOne" data-id="' + esc(n.id) + '"' + (job.running ? " disabled" : "") + tip(t.processNow) + ">" + I.play + "</button>";
      h += n.status === "skipped"
        ? '<button type="button" class="mbtn" data-a="restoreOne" data-id="' + esc(n.id) + '">' + esc(t.putBack) + "</button>"
        : '<button type="button" class="mbtn" data-a="skipOne" data-id="' + esc(n.id) + '">' + esc(t.skipIt) + "</button>";
    }
    return h + "</div></div>";
  }

  function viewList(t, st) {
    var notes = (st.notes || []).filter(function (n) {
      return !S.tagFilter || tagsOf(n).some(function (x) { return x.toLowerCase() === S.tagFilter.toLowerCase(); });
    });
    if (!notes.length) { return '<div class="empty"><span class="emptyIcon">' + I.addFile + '</span><span class="small">' + esc(t.none) + "</span></div>"; }
    return '<div class="list">' + notes.map(function (n) {
      var done = n.status === "done", running = st.job.running && st.job.id === n.id;
      var main = done ? n.title : fmtDate(n.date) || n.id;
      var sub = done ? [fmtDate(n.date), fmtDur(n.duration), langTag(n)].filter(Boolean).join(" · ") : (running ? stepText(st.job, t) : (n.status === "skipped" ? t.skipped + " · " : "") + fmtDur(n.duration));
      var open = S.open === n.id;
      var rowTip = running ? stepText(st.job, t) : (done || n.status === "error" ? t.rowHint : t.actionsHint);
      var subTip = done ? (n.mixed ? t.mixedHint : t.dateDur) : (running ? "" : t.durHint);
      var bar = running ? (st.job.pct != null ? '<span class="pbar"><span style="width:' + st.job.pct + '%"></span></span>' : (st.job.step ? '<span class="pbar ind"><span></span></span>' : "")) : "";
      var picking = S.pickMode;
      return '<div class="item"><button type="button" class="rowbtn" data-a="' + (picking ? "pickTog" : "row") + '" data-id="' + esc(n.id) + '" aria-expanded="' + open + '"' + tip(rowTip) + '><span class="st st-' + (picking && done ? (S.pick[n.id] ? "done" : "pick") : statusClass(n, st.job)) + '">' + (picking && done ? (S.pick[n.id] ? I.done : I.circle) : statusIcon(n, st.job)) +
        '</span><span class="mid"><span class="main">' + esc(main) + '</span><span class="sub"' + tip(subTip) + ">" + esc(sub) + "</span>" +
        (tagsOf(n).length || (n.tag_suggestions || []).length ? '<span class="tagline">' + tagsOf(n).map(function (x) { return "#" + esc(x); }).join(" ") +
          ((n.tag_suggestions || []).length ? ' <span class="sug">' + (n.tag_suggestions || []).map(function (x) { return "+#" + esc(x); }).join(" ") + "</span>" : "") + "</span>" : "") + bar + "</span>" + (done ? scorePills(n, t) : "") + "</button>" +
        (open && !picking && (done || n.status === "error") ? viewDetail(n, t) : "") +
        (open && !picking && !done ? queueActions(n, st.job, t) : "") + "</div>";
    }).join("") + "</div>";
  }

  function fmtStamp(sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), r = sec % 60, pad = function (n) { return (n < 10 ? "0" : "") + n; };
    return (h ? h + ":" + pad(m) : m) + ":" + pad(r);
  }
  function stampSeconds(stamp) {
    var p = String(stamp).split(":").map(Number), n = 0;
    p.forEach(function (x) { n = n * 60 + x; });
    return n;
  }
  function markedHtml(parts) {
    return (parts || []).map(function (p) { return p.m ? "<mark>" + esc(p.t) + "</mark>" : esc(p.t); }).join("");
  }
  function runFind() {
    var q = S.findQ.trim();
    if (!q) { S.findRes = null; render(); return; }
    api("GET", "/api/search?q=" + encodeURIComponent(q)).then(function (r) {
      if (q === S.findQ.trim()) { S.findRes = r.results || []; render(); }
    }).catch(function () { /* the next keystroke searches again */ });
    clearTimeout(S.semTimer);
    if (S.server && S.server.search && S.server.search.model && S.server.search.indexed) {
      S.semTimer = setTimeout(function () {  // the meaning of the question is looked at once the typing pauses
        api("GET", "/api/search/meaning?q=" + encodeURIComponent(q)).then(function (r) {
          if (q === S.findQ.trim()) { S.findSem = r.results || []; S.findSemQ = q; render(); }
        }).catch(function () { /* the model server is not answering: the usual results stay */ });
      }, 600);
    }
  }
  function loadTasks() {
    return api("GET", "/api/actions").then(function (r) { S.tasks = r.actions || []; render(); }).catch(function () { /* keep what is shown */ });
  }
  // Ask: questions put to the notes. The answer arrives word by word and every number points to the passage it comes from.
  // The conversation lives on this page only (nothing is stored); it is cleared with one click or by closing Cairn.
  function askReady() { return !!(S.server && S.server.search && S.server.search.model && S.server.search.indexed); }
  function askWarm() {  // the models are loaded while the question is being typed
    if (askReady() && Date.now() - (S.askWarmAt || 0) > 60000) { S.askWarmAt = Date.now(); api("POST", "/api/ask/warm").catch(function () { /* nothing to warm */ }); }
  }
  function askCurrent() { return S.asks && S.asks.length ? S.asks[S.asks.length - 1] : null; }
  function askScope(t) {
    var h = '<select id="askPeriod" class="asel" aria-label="' + esc(t.askAllDates) + '"><option value=""' + (S.askPeriod ? "" : " selected") + ">" + esc(t.askAllDates) + "</option>";
    [7, 30, 90].forEach(function (d) { h += '<option value="' + d + '"' + (String(S.askPeriod) === String(d) ? " selected" : "") + ">" + esc(t.askDays.replace("{x}", d)) + "</option>"; });
    h += "</select>";
    var tags = allTags();
    if (tags.length) {
      h += '<select id="askTag" class="asel" aria-label="' + esc(t.askAllTags) + '"><option value=""' + (S.askTag ? "" : " selected") + ">" + esc(t.askAllTags) + "</option>";
      tags.forEach(function (x) { h += '<option value="' + esc(x.tag) + '"' + (S.askTag === x.tag ? " selected" : "") + ">#" + esc(x.tag) + "</option>"; });
      h += "</select>";
    }
    return h;
  }
  function askBar(t) {
    var typing = S.findQ.trim().length >= 3;
    if (!askReady() || (!typing && !askCurrent())) { return ""; }
    return '<div class="row gap8 askbar">' + (typing ? '<button type="button" class="ib sm" data-a="askGo"' + tip(t.askGo) + ">" + I.ask + '</button><span class="small" style="margin-right:auto">' + esc(t.askHint) + "</span>" : '<span style="margin-right:auto"></span>') + askScope(t) + "</div>";
  }
  function askHtml(a) {
    var ok = {};
    a.sources.forEach(function (s) { ok[s.n] = true; });
    return esc(a.text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(\s?)\[(\d{1,2})\]/g, function (m, space, n) {
      return ok[n] ? space + '<button type="button" class="cite" data-a="askCite" data-v="' + a.i + "." + n + '" aria-label="' + n + '">' + n + "</button>" : "";  // a number that is not a passage is dropped
    }).replace(/\n/g, "<br>");
  }
  function askTurn(t, a, last) {
    var h = '<div class="askt"><div class="row gap8" style="align-items:flex-start"><div class="asq" style="margin-right:auto">' + esc(a.q) + "</div>";
    if (last && (a.status === "wait" || a.status === "stream")) { h += '<button type="button" class="ib sm plain" data-a="askStop"' + tip(t.askStop) + ">" + I.x + "</button>"; }
    h += "</div>";
    if (a.status === "error") { h += '<div class="text">' + esc(a.err === "no_search_model" ? t.askNoModel : t.askFailed) + "</div>"; }
    else if (a.status === "empty") { h += '<div class="text">' + esc(t.askNone) + "</div>"; }
    else if (!a.text) { h += '<div class="small">' + esc(t.askWait) + "</div>"; }
    else { h += '<div class="asa"' + (last ? ' id="askAnswer"' : "") + ">" + askHtml(a) + "</div>"; }
    var shown = a.sources.filter(function (s) { return a.status !== "done" || !a.cited.length || a.cited.indexOf(s.n) >= 0; });
    if (shown.length && a.text && !a.instant) {
      h += '<div class="asrc"><div class="small" style="padding:10px 0 2px;font-weight:600">' + esc(t.askSources) + "</div>";
      shown.forEach(function (s) {
        var at = s.where === "transcript" && s.start != null;
        h += '<button type="button" class="fhit" data-a="askCite" data-v="' + a.i + "." + s.n + '"><span class="cn">' + s.n + "</span>" + esc(s.title) + " · " + esc(fmtDate(s.date)) + (at ? ' · <span class="ts">' + fmtStamp(s.start) + "</span>" : "") + "</button>";
      });
      h += "</div>";
    }
    return h + "</div>";
  }
  function askView(t) {
    if (!S.asks || !S.asks.length) { return ""; }
    var h = '<div class="ask"><div class="askclear"><button type="button" class="ib sm plain" data-a="askClear"' + tip(t.askClear) + ">" + I.trash + "</button></div>";
    S.asks.forEach(function (a, i) { h += askTurn(t, a, i === S.asks.length - 1); });
    return h + "</div>";
  }
  function askEvent(a, e) {
    if (e.type === "sources") { a.sources = e.sources || []; }
    else if (e.type === "delta") { a.text += e.text || ""; a.status = "stream"; }
    else if (e.type === "done") { a.cited = e.cited || []; a.instant = !!e.instant; a.status = e.empty ? "empty" : "done"; }
    else if (e.type === "error") { a.status = "error"; a.err = e.error; }
  }
  function askPaint(a, final) {
    if (final) { render(); return; }
    if (S.askRaf) { return; }
    S.askRaf = requestAnimationFrame(function () {  // at most one drawing per frame, and only the answer is touched
      S.askRaf = 0;
      var el = document.getElementById("askAnswer");
      if (askCurrent() !== a) { return; }
      if (el && a.status === "stream") { el.innerHTML = askHtml(a); } else { render(); }
    });
  }
  function askRun(q) {
    if (S.askAbort) { try { S.askAbort.abort(); } catch (e) { /* already over */ } }
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    S.askAbort = ctl;
    S.asks = S.asks || [];
    var history = S.asks.filter(function (x) { return x.status === "done" && x.text; }).slice(-3).map(function (x) { return { q: x.q, a: x.text }; });
    var a = { i: S.asks.length, q: q, text: "", sources: [], cited: [], status: "wait", err: "" };
    S.asks.push(a);
    var body = { q: q, history: history, tag: S.askTag || "" };
    if (S.askPeriod) { body.since = new Date(Date.now() - parseInt(S.askPeriod, 10) * 86400000).toISOString().slice(0, 10); }
    var box = document.getElementById("findInput");
    if (box) { box.value = ""; }  // the box is ready for the next question
    S.findQ = ""; S.findRes = null; S.findSem = null;
    render();
    fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json", "X-Cairn": "1", "X-Cairn-Key": KEY }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined }).then(function (r) {
      if (!r.ok || !r.body || !r.body.getReader) { throw new Error("ask"); }
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
      function pump() {
        return reader.read().then(function (x) {
          if (S.asks.indexOf(a) < 0) { try { reader.cancel(); } catch (e) { /* closed */ } return; }
          if (x.done) { if (a.status === "wait" || a.status === "stream") { a.status = a.text ? "done" : "error"; } askPaint(a, true); return; }
          buf += dec.decode(x.value, { stream: true });
          var lines = buf.split("\n");
          buf = lines.pop();
          lines.forEach(function (l) { if (l.trim()) { try { askEvent(a, JSON.parse(l)); } catch (e) { /* a broken line is skipped */ } } });
          askPaint(a, a.status !== "stream" && a.status !== "wait");
          return pump();
        });
      }
      return pump();
    }).catch(function (err) {
      if ((err && err.name === "AbortError") || S.asks.indexOf(a) < 0) { return; }
      a.status = "error"; a.err = "failed"; render();
    });
  }
  function viewFind(t) {
    if (S.hidden) { return veil(t); }
    var h = '<div class="card panel"><div class="name" style="margin:14px 0 8px"><input id="findInput" type="search" autocomplete="off" placeholder="' + esc(askCurrent() ? t.askFollow : t.findPlaceholder) + '" aria-label="' + esc(t.find) + '" value="' + esc(S.findQ) + '"></div>';
    h += askBar(t) + askView(t);
    var res = S.findRes, seen = {};
    (res || []).forEach(function (r) { seen[r.id] = true; });
    var related = (S.findSemQ === S.findQ.trim() ? S.findSem || [] : []).filter(function (r) { return !seen[r.id]; });
    if (res && !res.length && !related.length) { h += '<div class="small" style="padding:6px 2px 16px">' + esc(t.findNone) + "</div>"; }
    var sIdx = S.server && S.server.search;
    if (sIdx && sIdx.model && sIdx.indexed < sIdx.total) { h += '<div class="small" style="padding:0 2px 8px">' + esc(t.findIndexing.replace("{x}", sIdx.indexed).replace("{y}", sIdx.total)) + "</div>"; }
    (res || []).concat(related.length ? [{ divider: true }] : [], related).forEach(function (r) {
      if (r.divider) { h += '<div class="small" style="padding:12px 2px 4px;font-weight:600">' + esc(t.findRelated) + "</div>"; return; }
      h += '<div class="fres"><button type="button" class="fhead" data-a="findGo" data-id="' + esc(r.id) + '"><span class="main">' + esc(r.title) + '</span><span class="sub">' + esc(fmtDate(r.date)) + "</span></button>";
      r.hits.forEach(function (x) {
        h += '<button type="button" class="fhit" data-a="findGo" data-id="' + esc(r.id) + '" data-v="' + (x.where === "transcript" && x.start != null ? x.start : "") + '">' +
          (x.where === "transcript" && x.start != null ? '<span class="ts">' + fmtStamp(x.start) + "</span>" : "") + markedHtml(x.parts) + "</button>";
      });
      h += "</div>";
    });
    return h + "</div>";
  }
  function viewTemplates(t, st) {
    var list = st.settings.templates || [], dflt = st.settings.template_default || "", ed = S.tplEdit, h = '<div class="tpls">';
    list.forEach(function (x, i) {
      if (ed && ed.idx === i) { return; }
      h += '<div class="trow"><button type="button" class="tick" data-a="tplStar" data-v="' + i + '"' + tip(t.tplStar) + ' aria-pressed="' + (x.id === dflt) + '">' + (x.id === dflt ? I.starOn : I.star) + '</button><button type="button" class="tmid tbtn" data-a="tplEdit" data-v="' + i + '"' +
        tip(x.prompt) + '><span class="text">' + esc(x.name) + '</span></button><button type="button" class="ib sm plain" data-a="tplEdit" data-v="' + i + '"' + tip(t.tplEditRow) + ">" + I.pencil +
        '</button><button type="button" class="ib sm plain" data-a="tplDelAsk" data-v="' + i + '"' + tip(t.taskDelHint) + ">" + I.trash + "</button></div>";
      if (S.tplDel === i) {
        h += '<div class="row gap8 tconfirm"><span class="small" style="margin-right:auto">' + esc(t.tplDelAsk) + '</span><button type="button" class="ib sm" data-a="tplDelNo"' + tip(t.pickCancel) + ">" + I.x + '</button><button type="button" class="ib sm red" data-a="tplDelGo"' + tip(t.taskDelHint) + ">" + I.checkW + "</button></div>";
      }
    });
    if (ed) {
      h += '<div class="tedit"><input id="tplName" type="text" maxlength="40" value="' + esc(ed.name) + '" placeholder="' + esc(t.tplName) + '" aria-label="' + esc(t.tplName) + '"><textarea id="tplPrompt" rows="4" maxlength="800" placeholder="' + esc(t.tplPrompt) + '" aria-label="' + esc(t.tplPrompt) + '">' + esc(ed.prompt) +
        '</textarea><div class="small">' + esc(t.tplHelp) + '</div><div class="row gap8" style="justify-content:flex-end"><button type="button" class="ib sm" data-a="tplCancel"' + tip(t.pickCancel) + ">" + I.x + '</button><button type="button" class="ib sm blue" data-a="tplSave"' + tip(t.saveName) + ">" + I.checkW + "</button></div></div>";
    } else {
      h += '<div class="row" style="justify-content:flex-end;padding:4px 0 10px"><span class="small" style="margin-right:auto">' + (list.length ? "" : esc(t.tplNone)) + '</span><button type="button" class="ib sm" data-a="tplNew"' + tip(t.tplEditHint) + ">" + I.plus + "</button></div>";
    }
    return h + "</div>";
  }

  function tagsOf(n) { return (n && n.tags) || []; }
  function allTags() {
    var count = {}, shown = {};
    ((S.server && S.server.notes) || []).forEach(function (n) {
      tagsOf(n).forEach(function (x) { var k = x.toLowerCase(); count[k] = (count[k] || 0) + 1; shown[k] = shown[k] || x; });
    });
    return Object.keys(count).sort(function (a, b) { return count[b] - count[a] || a.localeCompare(b); }).map(function (k) { return { tag: shown[k], count: count[k] }; });
  }
  function viewTagFilter(t) {
    var list = allTags();
    if (!list.length) { return ""; }
    return '<div class="tagbar">' + list.slice(0, 14).map(function (x) {
      return '<button type="button" class="tg' + (S.tagFilter.toLowerCase() === x.tag.toLowerCase() ? " on" : "") + '" data-a="tagFilter" data-v="' + esc(x.tag) + '" data-tip="' + esc(t.tagFilterHint) + '" aria-pressed="' + (S.tagFilter.toLowerCase() === x.tag.toLowerCase()) + '">#' + esc(x.tag) + "</button>";
    }).join("") + "</div>";
  }
  function tagPanel(n, t) {
    var mine = tagsOf(n), sugg = n.tag_suggestions || [], editing = S.tagEdit === n.id;
    if (!mine.length && !sugg.length && !editing) { return ""; }
    var h = '<div class="tagpanel"><div class="tagbar">';
    mine.forEach(function (x) { h += '<span class="tg on">#' + esc(x) + '<button type="button" class="tgx" data-a="tagRemove" data-v="' + esc(x) + '"' + tip(t.tagRemoveHint) + ">\u00d7</button></span>"; });
    sugg.forEach(function (x) { h += '<button type="button" class="tg dash" data-a="tagAccept" data-v="' + esc(x) + '"' + tip(t.tagAcceptHint) + ">+ #" + esc(x) + "</button>"; });
    if (sugg.length) { h += '<button type="button" class="tgx" data-a="tagDismiss"' + tip(t.tagDismissHint) + ">" + I.x.replace('width="20" height="20"', 'width="14" height="14"') + "</button>"; }
    h += "</div>";
    if (editing) {
      var have = mine.map(function (x) { return x.toLowerCase(); });
      var quick = allTags().filter(function (x) { return have.indexOf(x.tag.toLowerCase()) < 0 && (!S.tagDraft || x.tag.toLowerCase().indexOf(S.tagDraft.toLowerCase()) >= 0); }).slice(0, 8);
      h += '<div class="name" style="margin-top:8px"><input id="tagInput" type="text" maxlength="30" autocomplete="off" placeholder="' + esc(t.tagPlaceholder) + '" aria-label="' + esc(t.tagPlaceholder) + '" value="' + esc(S.tagDraft) +
        '"><button type="button" class="ib blue" data-a="tagAdd"' + tip(t.tagAcceptHint) + ">" + I.checkW + "</button></div>";
      if (quick.length) {
        h += '<div class="tagbar" style="margin-top:8px">' + quick.map(function (x) { return '<button type="button" class="tg" data-a="tagPick" data-v="' + esc(x.tag) + '">#' + esc(x.tag) + "</button>"; }).join("") + "</div>";
      }
    }
    return h + "</div>";
  }
  function veil(t) { return '<div class="list veil">' + I.eyeOff + "<span>" + esc(t.hiddenNote) + "</span></div>"; }
  function viewTasks(t) {
    if (S.hidden) { return veil(t); }
    var list = S.tasks || [];
    if (!list.length) { return '<div class="card panel"><div class="small" style="padding:18px 0">' + esc(S.tasks ? t.tasksNone : "…") + "</div></div>"; }
    var groups = {}, order = [];
    list.forEach(function (a, i) {
      var who = a.who || "";
      if (!groups[who]) { groups[who] = []; order.push(who); }
      groups[who].push({ a: a, i: i });
    });
    order.sort(function (x, y) { return x === "" ? 1 : y === "" ? -1 : x.localeCompare(y); });
    var h = '<div class="card panel"><div class="row between" style="padding:10px 0 2px"><span class="small">' + list.filter(function (a) { return !a.done; }).length + " / " + list.length +
      '</span><button type="button" class="ib" data-a="tasksCopy"' + tip(t.tasksCopy) + ">" + I.copy.replace("#FFFFFF", "#1D1D1F") + "</button></div>";
    order.forEach(function (who) {
      h += '<div class="tgroup">' + esc(who || t.tasksUnassigned) + "</div>";
      groups[who].sort(function (x, y) { return (x.a.done ? 1 : 0) - (y.a.done ? 1 : 0); }).forEach(function (e) {
        var a = e.a, ed = S.taskEdit && S.taskEdit.i === e.i ? S.taskEdit : null;
        if (ed) {
          h += '<div class="tedit"><input id="tkWhat" type="text" value="' + esc(ed.what) + '" placeholder="' + esc(t.taskWhat) + '" aria-label="' + esc(t.taskWhat) + '"><div class="row gap8"><input id="tkWho" type="text" value="' + esc(ed.who) + '" placeholder="' + esc(t.taskWho) +
            '" aria-label="' + esc(t.taskWho) + '"><input id="tkWhen" type="text" value="' + esc(ed.when) + '" placeholder="' + esc(t.taskWhen) + '" aria-label="' + esc(t.taskWhen) + '"></div><div class="row gap8" style="justify-content:flex-end"><button type="button" class="ib sm" data-a="taskCancel"' + tip(t.pickCancel) + ">" + I.x +
            '</button><button type="button" class="ib sm blue" data-a="taskSave"' + tip(t.saveName) + ">" + I.checkW + "</button></div></div>";
          return;
        }
        h += '<div class="trow"><button type="button" class="tick" data-a="tick" data-v="' + e.i + '" aria-pressed="' + a.done + '">' + (a.done ? I.done : I.circle) + '</button><button type="button" class="tmid tbtn" data-a="taskEdit" data-v="' + e.i + '"' + tip(t.taskEditHint) + '><span class="text' + (a.done ? " tdone" : "") + '">' +
          esc(a.what + (a.when ? " \u00b7 " + a.when : "")) + '</span><span class="small">' + esc((a.title || "") + " \u00b7 " + fmtDate(a.date)) + "</span></button>" +
          '<button type="button" class="ib sm plain" data-a="taskDel" data-v="' + e.i + '"' + tip(t.taskDelHint) + ">" + I.trash + "</button></div>";
        if (S.taskDel === e.i) {
          h += '<div class="row gap8 tconfirm"><span class="small" style="margin-right:auto">' + esc(t.taskDelAsk) + '</span><button type="button" class="ib sm" data-a="taskDelNo"' + tip(t.pickCancel) + ">" + I.x + '</button><button type="button" class="ib sm red" data-a="taskDelGo"' + tip(t.taskDelHint) + ">" + I.checkW + "</button></div>";
        }
      });
    });
    return h + "</div>";
  }

  function noteRow(id) { return ((S.server && S.server.notes) || []).filter(function (x) { return x.id === id; })[0]; }
  function setNoteTags(id, list) {
    api("POST", "/api/note/" + encodeURIComponent(id) + "/tags", { tags: list }).then(refresh).catch(function (e) { flash(T().error + e.message); });
  }
  function applyVocab(body) {
    api("POST", "/api/vocabulary/apply", body).then(function (r) {
      flash(r.count ? T().vocabStarted.replace("{n}", r.count) : T().vocabNothing);
      refresh();
    }).catch(function (e) { flash(T().error + (e.message === "busy" ? T().mBusy : e.message)); });
  }

  function showMail(id, redo) {
    var t = T();
    closeText(true);
    var box = document.createElement("div");
    box.id = "txtview";
    var draw = function (inner, draft) {
      box.innerHTML = '<div class="mback" data-tx="close"></div><div class="mcard" role="dialog" aria-modal="true" aria-label="' + esc(t.mailTitle) + '"><div class="mhead"><div class="mtitle">' + esc(t.mailTitle) + '</div><div class="row gap8">' +
        (draft ? '<button type="button" class="ib" data-tx="mcopy"' + tip(t.mailCopy) + ">" + I.copy.replace("#FFFFFF", "#1D1D1F") + "</button>" +
          '<a class="ib" data-tx="mopen" href="mailto:?subject=' + encodeURIComponent(draft.subject) + "&body=" + encodeURIComponent(draft.body) + '"' + tip(t.mailOpen) + ">" + I.mail + "</a>" +
          '<button type="button" class="ib" data-tx="mredo"' + tip(t.mailRedo) + ">" + I.refresh + "</button>" : "") +
        '<button type="button" class="ib grey2" data-tx="close"' + tip(t.closeLbl) + ">" + I.x + '</button></div></div><div class="mbody">' + inner + "</div></div>";
    };
    draw('<p class="small">' + esc(t.mailWriting) + "</p>", null);
    box.addEventListener("click", function (ev) {
      var el = ev.target.closest("[data-tx]");
      if (!el) { return; }
      var tx = el.getAttribute("data-tx");
      if (tx === "close") { closeText(); }
      else if (tx === "mredo") { showMail(id, true); }
      else if (tx === "mcopy") { navigator.clipboard.writeText(box.getAttribute("data-copy") || "").then(function () { flash(T().copied); }); }
    });
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";
    api("POST", "/api/note/" + encodeURIComponent(id) + "/followup", redo ? { redo: true } : {}).then(function (d) {
      box.setAttribute("data-copy", d.subject + "\n\n" + d.body);
      draw('<p><b>' + esc(d.subject) + '</b></p><div class="mail">' + esc(d.body) + "</div>", d);
    }).catch(function (e) { draw('<p class="small">' + esc(t.error + e.message) + "</p>", null); });
  }

  function view() {
    var st = S.server;
    if (S.noKey) { return '<main class="wrap"><div class="card about" style="max-width:420px;margin:12vh auto 0;text-align:center"><div class="text">' + esc(T().noKey) + "</div></div></main>"; }
    if (S.locked) { return viewLocked(T()); }
    if (!st) { return ""; }
    var t = T(), job = st.job, ring = 0;
    if (job.running && job.total) {
      var part = job.pct != null ? job.pct / 100 : 0.5;  // transcription fills the first part of a recording, diarizing a thin slice, the note the rest
      if (job.step === "transcribing") { part = (job.pct || 0) / 100 * 0.55; } else if (job.step === "diarizing") { part = 0.6; } else if (job.step === "summarizing") { part = 0.65 + 0.35 * part; }
      ring = Math.min(1, (job.done + part) / job.total);
    }
    else if (st.totals.notes) { ring = st.totals.done / st.totals.notes; }
    var canImport = !job.running && st.totals.waiting > 0;
    var h = '<main class="wrap"><div class="head"><div class="row gap12"><div class="bw"><h1 class="brand"' + tip(t.brand) + '>Cairn</h1><div class="sub">' + esc(t.aboutTagline) + "</div></div>";
    var pv = st.privacy, sc = !pv ? "#86868B" : (pv.ok ? "#1E8E3E" : "#A4452A");
    var pt = t.localHint + ". " + t.privAuto + ": " + (!pv ? t.privNone : (pv.ok ? t.privOk + " · " + fmtDate(pv.when) : t.privBad));
    h += '<span class="pill"' + tip(pt) + ">" + I.shield(sc, 18) + esc(t.local) + "</span>";
    h += "</div>";
    var other = ui() === "fr" ? "en" : "fr";
    h += '<div class="row" style="gap:2px">';
    if (st.lock && st.lock.enabled) { h += '<button type="button" class="ib plain" data-a="lockNow"' + tip(t.lockNow) + ">" + I.lock + "</button>"; }
    h += '<button type="button" class="ib plain' + bg(S.findOpen) + '" data-a="find"' + tip(t.find) + ">" + I.search + "</button>";
    h += '<button type="button" class="ib plain langbtn" data-a="ui" data-v="' + other + '" data-tip="' + esc(t.uiLang + colon() + ui().toUpperCase() + " → " + other.toUpperCase()) + '" aria-label="' + esc(ui().toUpperCase() + ", " + t.uiLang) + '">' + esc(ui().toUpperCase()) + "</button>";
    h += '<button type="button" class="ib plain' + bg(S.tasksOpen) + '" data-a="tasksToggle"' + tip(t.tasks) + ">" + I.tasks + "</button>";
    h += '<button type="button" class="ib plain' + (S.hidden ? " hiddenon" : "") + '" data-a="eye" aria-pressed="' + S.hidden + '"' + tip(S.hidden ? t.eyeShow : t.eyeHide) + ">" + (S.hidden ? I.eyeOff : I.eye) + "</button>";
    h += '<button type="button" class="ib plain' + bg(S.settingsOpen) + ((st.totals && st.totals.vocab_check) ? " upd" : "") + '" data-a="settings"' + tip(t.settings) + ">" + I.gear + "</button>";
    h += '<button type="button" class="ib plain' + bg(S.aboutOpen) + (st.update && st.update.available ? " upd" : "") + '" data-a="about"' + tip(t.about) + ">" + I.info + "</button></div></div>";
    if (S.settingsOpen) { h += viewSettings(t, st); }
    if (S.findOpen) { h += viewFind(t); }
    if (S.tasksOpen) { h += viewTasks(t); }
    if (S.aboutOpen) { h += viewAbout(t); }
    if (S.setupOpen) { h += viewSetup(t); }
    if (S.upload) { h += '<div class="upl" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + S.upload.pct + '"' + tip(t.uploading.replace("{name}", S.upload.name)) + '><i style="width:' + S.upload.pct + '%"></i></div>'; }
    var todo = st.totals.waiting || 0;
    h += '<div class="side"><div class="primary"><button type="button" class="pbtn" data-a="addFiles"' + tip(t.addFiles) + ">" + I.plusW + "<span>" + esc(t.addFiles) + "</span></button></div>";
    if (todo > 0 || job.running) {
      h += '<div class="queue"><span class="qtext"' + (job.running ? tip(stepText(job, t)) : "") + ">" + esc(job.running ? stepText(job, t) : t.queueTip.replace("{n}", todo)) + "</span>" +
        (job.running ? '<span class="pbar"><span style="width:' + (ring * 100).toFixed(0) + '%"></span></span>' : "") +
        '<button type="button" class="ib sm blue' + (job.running ? " busy" : "") + '" data-a="import"' + (canImport ? "" : " disabled") + tip(t.importHint) + ">" + I.refreshW + "</button></div>";
    }
    if (!st.ollama) { h += '<div class="err">' + esc(t.modelDown) + "</div>"; }
    h += "</div>";
    if (S.pickMode && !S.hidden) {
      var chosen = Object.keys(S.pick).filter(function (k) { return S.pick[k]; }).length;
      h += '<div class="card pickbar"><span class="text">' + esc(t.pickCount.replace("{n}", chosen)) + '</span><div class="row gap8"><input id="pickTagInput" type="text" class="dinput" maxlength="30" style="width:96px" placeholder="' + esc(t.pickTagPlaceholder) + '" aria-label="' + esc(t.tagHint) + '" value="' + esc(S.pickTag) + '"><button type="button" class="ib sm" data-a="pickTagGo"' + (chosen && S.pickTag.trim() ? "" : " disabled") + tip(t.tagHint) + ">" + I.tag + "</button>" + '<button type="button" class="ib sm" data-a="pickAll"' + tip(t.pickAll) + ">" + I.tasks +
        '</button><button type="button" class="ib sm" data-a="pickCancel"' + tip(t.pickCancel) + ">" + I.x + '</button><button type="button" class="ib sm blue" data-a="pickGo"' + (chosen ? "" : " disabled") + tip(t.pickGo) + ">" + I.checkW + "</button></div></div>";
    }
    h += S.hidden ? veil(t) : (S.pickMode ? "" : viewTagFilter(t)) + (!S.pickMode && !S.tagFilter && (st.notes || []).length ? '<div class="grp first">' + esc(t.recent) + "</div>" : "") + viewList(t, st);
    h += '<footer class="foot"><b>Cairn</b> · ' + esc(t.tagline) + "</footer>";
    return h + "</main>";
  }

  function render() {
    var html = view();
    var key = html + "|" + ui();
    if (key === lastView) { return; }
    lastView = key;
    var app = document.getElementById("app");
    var focus = document.activeElement && document.activeElement.id;
    var value = focus && document.activeElement.value;
    var again = null;  // a button without an id: found again by its action
    if (!focus && document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute("data-a")) {
      var active = document.activeElement;
      again = '[data-a="' + active.getAttribute("data-a") + '"]' + (active.getAttribute("data-v") != null ? '[data-v="' + active.getAttribute("data-v") + '"]' : "") + (active.getAttribute("data-id") != null ? '[data-id="' + active.getAttribute("data-id") + '"]' : "");
    }
    var caret = null;
    try {  // the page is drawn again when the state changes: the caret and the scroll of the field being typed in stay where they were
      if (focus && document.activeElement.setSelectionRange) { caret = [document.activeElement.selectionStart, document.activeElement.selectionEnd, document.activeElement.scrollTop]; }
    } catch (e) { caret = null; }
    app.innerHTML = html;
    document.documentElement.lang = ui();
    if (focus && document.getElementById(focus)) {
      var el = document.getElementById(focus);
      el.focus();
      if (typeof value === "string") { el.value = value; }
      try {
        if (caret && el.setSelectionRange) { el.setSelectionRange(caret[0], caret[1]); el.scrollTop = caret[2]; }
        else if (el.setSelectionRange && typeof value === "string") { el.setSelectionRange(value.length, value.length); }
      } catch (e) { /* a field without a caret, such as a date */ }
    } else if (again && app.querySelector && app.querySelector(again)) {
      app.querySelector(again).focus();
    } else if (S.edit && document.getElementById("nameInput")) {
      var inp = document.getElementById("nameInput"); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  }

  // The transcript opens in a window of its own, outside the polled page, so it keeps its scroll position.
  function closeText(rebuild) {
    var box = document.getElementById("txtview");
    if (box) { box.parentNode.removeChild(box); document.body.style.overflow = ""; }
    if (rebuild) { return; }  // the window is about to be drawn again: nothing is lost, nothing moves
    S.segEdit = null; S.spkEdit = null;
    var app = document.getElementById("app");
    if (app && app.removeAttribute) { app.removeAttribute("inert"); }
    if (S.opener && S.opener.focus && document.body.contains && document.body.contains(S.opener)) { S.opener.focus(); }
    S.opener = null;
  }

  function openDialog(box, firstField) {  // focus moves into the window, Tab stays inside it, the page behind is inert
    if (!S.opener) { S.opener = document.activeElement || null; }
    var app = document.getElementById("app");
    if (app && app.setAttribute) { app.setAttribute("inert", ""); }
    box.addEventListener("keydown", function (ev) {
      if (ev.key !== "Tab" || !box.querySelectorAll) { return; }
      var f = Array.prototype.filter.call(box.querySelectorAll('button, [href], input, textarea, audio[controls]'), function (x) { return !x.disabled; });
      if (!f.length) { return; }
      if (ev.shiftKey && document.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
      else if (!ev.shiftKey && document.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
    });
    var target = (firstField && document.getElementById(firstField)) || (box.querySelector && box.querySelector('button[data-tx="close"]'));
    if (target && target.focus) { target.focus(); }
  }

  function speakersOf(full) {
    var names = full.speaker_names || {};
    var seen = [], out = [];
    (full.segments || []).forEach(function (s) {
      if (s.speaker && seen.indexOf(s.speaker) === -1) {
        seen.push(s.speaker);
        out.push({ raw: s.speaker, disp: names[s.speaker] || s.speaker });
      }
    });
    return out;
  }

  function saveSpeaker(id, raw) {
    var name = (S.spkDraft || "").trim();
    api("POST", "/api/note/" + encodeURIComponent(id) + "/speaker", { from: raw, name: name }).then(function () {
      S.spkEdit = null; delete S.full[id]; flash(T().spkSaved); showText(id);
    }).catch(function (e) { flash(T().error + e.message); });
  }

  function speakerPanel(id, full, t) {
    var speakers = speakersOf(full);
    if (!speakers.length) {
      return S.server && S.server.diar_installed
        ? '<div class="spk"><div class="small">' + esc(t.spkNone) + " " + esc(t.spkUseRediarize) + "</div></div>"
        : "";
    }
    var rows = speakers.map(function (sp) {
      if (S.spkEdit && S.spkEdit.id === id && S.spkEdit.raw === sp.raw) {
        return '<div class="spkrow"><input id="spkInput" type="text" value="' + esc(S.spkDraft) + '" placeholder="' + esc(t.spkPlaceholder) + '" aria-label="' + esc(t.spkPlaceholder) + '">' +
          '<button type="button" class="sv" data-tx="saveSpk" data-raw="' + esc(sp.raw) + '"' + tip(t.saveName) + ">" + I.checkW + "</button></div>";
      }
      var auto = full.speaker_auto && full.speaker_auto[sp.raw] != null;
      return '<span class="chip"><span class="nm">' + esc(sp.disp) + "</span>" + (auto ? '<span class="vauto"' + tip(t.spkAuto) + ">≈</span>" : "") + '<button type="button" class="pen" data-tx="editSpk" data-raw="' + esc(sp.raw) + '"' + tip(t.rename + colon() + sp.disp) + ">" + I.pencil.replace("20", "14").replace("20", "14") + "</button></span>";
    }).join("");
    return '<div class="spk"><div class="lbl">' + esc(t.participants) + '</div><div class="rows">' + rows + "</div></div>";
  }

  function showText(id, start) {
    var t = T();
    api("GET", "/api/note/" + encodeURIComponent(id)).then(function (full) {
      var text = full.clean || "";
      var weak = (full.doubtful || []).map(function (p) { return String(p.text || "").trim(); }).filter(Boolean);
      var speakers = speakersOf(full);
      var names = speakers.map(function (sp) { return sp.disp; }).sort(function (a, b) { return b.length - a.length; });
      var reNames = names.length ? new RegExp("^(" + names.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + "): ") : null;
      var lines = text.split(/\n+/).filter(function (x) { return x.trim(); });
      var segs = full.segments || [];
      var editable = full.segments && lines.length === segs.length;  // one line per segment: a line can be matched to what the engine heard
      var body = lines.map(function (line, lineIndex) {
        var hit = weak.some(function (w) { return line.indexOf(w) !== -1; });
        var m = line.match(/^\[(\d{1,2}:\d{2}(?::\d{2})?)\]\s*/);
        var secs = m ? stampSeconds(m[1]) : null;
        var stamp = m ? '<span class="ts"' + (full.has_audio ? ' data-tx="seek" data-s="' + secs + '"' + tip(t.listenHint) : "") + ">" + esc(m[1]) + "</span>" : "";
        var rest = m ? line.slice(m[0].length) : line;
        var sm = reNames && rest.match(reNames);
        var who = sm ? "<b>" + esc(sm[1]) + ": </b>" : "";
        if (editable && S.segEdit && S.segEdit.id === id && S.segEdit.i === lineIndex) {
          return '<div class="segedit"><div class="small">' + esc(t.segHelp) + '</div><textarea id="segInput" rows="3" aria-label="' + esc(t.segEdit) + '">' + esc(S.segEdit.text) + "</textarea>" +
            '<div class="row gap8" style="justify-content:flex-end"><button type="button" class="ib sm grey2" data-tx="segCancel"' + tip(t.cancel) + ">" + I.x + "</button>" +
            '<button type="button" class="ib sm" data-tx="segAlways"' + tip(t.segAlways) + ">" + I.again + '</button><button type="button" class="ib sm blue" data-tx="segHere"' + tip(t.segHere) + ">" + I.checkW + "</button></div></div>";
        }
        var edited = editable && segs[lineIndex] && segs[lineIndex].edit;
        var pen = editable ? '<button type="button" class="segpen" data-tx="editSeg" data-i="' + lineIndex + '"' + tip(t.segEdit) + ">" + I.pencil.replace("20", "13").replace("20", "13") + "</button>" : "";
        return "<p" + (hit || edited ? ' class="' + (hit ? "dbt" : "") + (edited ? " ed" : "") + '"' : "") + (secs != null ? ' data-s="' + secs + '"' : "") + (edited ? tip(t.segEdited) : "") + ">" + stamp + who + esc(sm ? rest.slice(sm[0].length) : rest) + pen + "</p>";
      }).join("") || '<p class="small">' + esc(t.noText) + "</p>";
      var oldBody = document.querySelector("#txtview .mbody"), keepScroll = oldBody ? oldBody.scrollTop : 0;
      closeText(true);
      var box = document.createElement("div");
      box.id = "txtview";
      box.innerHTML = '<div class="mback" data-tx="close"></div><div class="mcard" role="dialog" aria-modal="true" aria-label="' + esc(t.viewText) + '">' +
        '<div class="mhead"><div class="mtitle">' + esc(full.title || id) + '</div><div class="row gap8">' +
        '<button type="button" class="ib" data-tx="copy"' + tip(t.copyText) + ">" + I.copy.replace("#FFFFFF", "#1D1D1F") + "</button>" +
        '<button type="button" class="ib grey2" data-tx="close"' + tip(t.closeLbl) + ">" + I.x + "</button></div></div>" +
        (full.has_audio ? '<div class="mleg"><audio id="txtaudio" controls preload="metadata" src="' + esc(keyed("/api/note/" + encodeURIComponent(id) + "/audio")) + '"></audio></div>' : "") +
        speakerPanel(id, full, t) +
        (full.quality != null ? '<div class="mleg">' + esc(t.rawLegend) + colon() + pct(full.quality) + "</div>" : "") + (weak.length ? '<div class="mleg">' + esc(t.textLegend) + "</div>" : "") + '<div class="mbody">' + body + "</div></div>";
      box.addEventListener("click", function (ev) {
        var el = ev.target.closest("[data-tx]");
        if (!el) { return; }
        var tx = el.getAttribute("data-tx");
        if (tx === "close") { closeText(); return; }
        if (tx === "copy") { navigator.clipboard.writeText(text).then(function () { flash(T().copied); }); return; }
        if (tx === "editSpk") {
          var raw = el.getAttribute("data-raw");
          S.spkEdit = { id: id, raw: raw };
          S.spkDraft = (full.speaker_names && full.speaker_names[raw]) || "";
          showText(id);
          return;
        }
        if (tx === "saveSpk") { saveSpeaker(id, el.getAttribute("data-raw")); return; }
        if (tx === "editSeg") {
          var at = parseInt(el.getAttribute("data-i"), 10);
          S.segEdit = { id: id, i: at, text: (segs[at] && segs[at].text) || "" };
          showText(id);
          return;
        }
        if (tx === "segCancel") { S.segEdit = null; showText(id); return; }
        if (tx === "segHere" || tx === "segAlways") {
          var edit = S.segEdit;
          if (!edit || !edit.text.trim()) { return; }
          api("POST", "/api/note/" + encodeURIComponent(id) + "/segment", { index: edit.i, text: edit.text, scope: tx === "segAlways" ? "always" : "here" })
            .then(function (r) {
              S.segEdit = null; S.full = {};
              flash(r.rules && r.rules.length ? T().segRule.replace("{r}", r.rules.join(" ; ")) : T().segSaved);
              showText(id); refresh();
            })
            .catch(function (e) { flash(T().error + (e.message === "no_rule" ? T().segNoRule : e.message)); });
          return;
        }
        if (tx === "seek") {
          var player = document.getElementById("txtaudio");
          if (player) { player.currentTime = parseFloat(el.getAttribute("data-s")) || 0; player.play().catch(function () { /* the browser asked for a click first */ }); }
          return;
        }
      });
      document.body.appendChild(box);
      document.body.style.overflow = "hidden";
      var fresh = box.querySelector(".mbody");
      if (fresh && keepScroll) { fresh.scrollTop = keepScroll; }
      openDialog(box, document.getElementById("segInput") ? "segInput" : (document.getElementById("spkInput") ? "spkInput" : ""));
      if (start != null) {  // coming from a search: the line spoken at that moment is shown and marked
        var lines = box.querySelectorAll(".mbody p[data-s]"), at = null;
        for (var k = 0; k < lines.length; k += 1) { if (parseFloat(lines[k].getAttribute("data-s")) <= start + 0.5) { at = lines[k]; } }
        if (at) { at.className += " sel"; at.scrollIntoView({ block: "center" }); }
        var pl = document.getElementById("txtaudio");
        if (pl) { pl.currentTime = start; }
      }
      if (S.spkEdit && S.spkEdit.id === id) {
        var inp = document.getElementById("spkInput");
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
    }).catch(function (e) { flash(t.error + e.message); });
  }

  function noteAction(id, action) {
    api("POST", "/api/note/" + encodeURIComponent(id) + "/" + action).then(refresh)
      .catch(function (e) { flash(T().error + (e.message === "busy" ? T().mBusy : e.message)); });
  }

  function loadMcpAudit() {
    return api("GET", "/api/mcp/audit").then(function (r) { S.mcpAudit = r.entries || []; render(); }).catch(function () { /* the panel keeps what it shows */ });
  }

  function viewMcpScope(t, s) {
    var h = '<div class="small" style="margin:0 0 8px">' + esc(t.mcpScopeHint) + '</div><div class="name" style="margin:0 0 6px"><input id="mcpTagInput" type="text" value="' + esc(S.mcpTagDraft) +
      '" placeholder="' + esc(t.mcpTagPh) + '" aria-label="' + esc(t.mcpScope) + '"><button type="button" class="ib blue" data-a="mcpTagSave"' + tip(t.saveName) + ">" + I.checkW + "</button></div>";
    h += '<div class="grp">' + esc(t.mcpJournal) + "</div>";
    var rows = S.mcpAudit || [];
    if (!rows.length) { return h + '<div class="small">' + esc(t.mcpJournalNone) + "</div>"; }
    return h + rows.slice(0, 12).map(function (r) {
      var when = String(r.at || "").slice(5, 16).replace("T", " ");
      return '<div class="small">' + esc(when + " · " + ((t.mcpWhat && t.mcpWhat[r.what]) || r.what) + (r.query ? " · " + r.query : "") + " · " + (r.denied ? t.mcpDenied : r.n)) + "</div>";
    }).join("");
  }

  function loadPocket() {
    return api("GET", "/api/pocket").then(function (p) { S.pocket = p; render(); }).catch(function () { /* the panel keeps what it shows */ });
  }

  function pkMessage(t, code) { return (t.pkErr && t.pkErr[code]) || t.error + code; }

  function viewPocket(t) {
    var p = S.pocket, h = '<div class="small" style="margin:0 0 8px">' + esc(t.pkHelp) + "</div>";
    if (!p) { return h; }
    if (!p.supported) { return h + '<div class="small">' + esc(t.pkErr.unsupported) + "</div>"; }
    if (!p.configured) {
      return h + '<div class="name" style="margin:0 0 6px"><input id="pkInput" type="password" autocomplete="off" value="' + esc(S.pkDraft) + '" placeholder="' + esc(t.pkKeyPh) + '" aria-label="' + esc(t.pk) + '">' +
        '<button type="button" class="ib blue" data-a="pkSave"' + tip(t.saveName) + ">" + I.checkW + "</button></div>";
    }
    var job = p.job, run = job && job.state === "running", line = "";
    if (run) { line = t.pkRunning.replace("{n}", job.count || 0); }
    else if (job && job.state === "error") { line = pkMessage(t, job.error); }
    else if (job && job.state === "done") { line = t.pkResult.replace("{i}", job.imported || 0).replace("{d}", job.duplicates || 0); }
    else if (p.last && !p.last.error) { line = t.pkResult.replace("{i}", p.last.imported || 0).replace("{d}", p.last.duplicates || 0); }
    else { line = t.pkNone; }
    return h + '<div class="setrow" style="min-height:52px"><span class="text" style="font-size:14px">' + esc(line) + '</span><div class="row" style="gap:2px">' +
      '<button type="button" class="ib blue" data-a="pkImport"' + (run ? " disabled" : "") + tip(t.pkImportNow) + ">" + I.refreshW + "</button>" +
      '<button type="button" class="ib" data-a="pkTest"' + tip(t.pkTest) + ">" + I.listcheck + "</button>" +
      '<button type="button" class="ib" data-a="pkRemove"' + tip(t.pkRemove) + ">" + I.trash + "</button></div></div>" +
      '<div class="tiles" style="margin-top:6px">' + toggleTile(t, "pkAuto", p.auto === true, TI.refresh, t.pk, t.pkAuto, t.pkAutoHint) + "</div>";
  }

  function loadModels() {
    return api("GET", "/api/models").then(function (m) {
      var was = S.models && S.models.job && S.models.job.state === "running";
      S.models = m;
      if (was && m.job && m.job.state === "done") {
        flash(T().mDone);
        if (S.aboutOpen) { api("GET", "/api/about").then(function (a) { S.about = a; render(); }); }
      }
      render();
    }).catch(function () { /* keep what is shown */ });
  }

  function refresh() {
    return api("GET", "/api/state?list=" + (S.hidden ? "0" : "1")).then(function (st) {
      var was = S.wasRunning, wasKind = S.wasKind;
      S.server = st;
      S.wasRunning = st.job.running;
      if (st.job.running) { S.wasKind = st.job.kind; }
      if (was && !st.job.running) {
        if (st.job.errors.length) { flash(T().error + st.job.errors[0]); } else if (wasKind !== "index") { flash(T().done); }
        S.full = {};
      }
      if (S.open && !S.hidden) { loadFull(S.open); }
      if (!S.setupSeen && st.totals && st.totals.notes === 0 && st.settings && !st.settings.setup_done) { S.setupSeen = true; S.setupOpen = true; }
      if (S.setupOpen && Date.now() - (S.setupAt || 0) > 3000) { loadSetup(); }
      if (S.vcOpen && st.totals && st.totals.vocab_check !== S.vcCount && S.vc) { S.vcCount = st.totals.vocab_check; loadVc(); }
      if (S.pocketOpen && S.pocket && S.pocket.job && S.pocket.job.state === "running") { loadPocket(); }
      if (S.modelsOpen && (!S.models || (st.download && st.download.state === "running") || (S.models.job && S.models.job.state === "running"))) { loadModels(); }
      render();
    }).catch(function (e) {
      if (e && e.status === 403) {  // no key, or a key from another installation kept in this browser: say so instead of a blank page
        if (KEY) { try { window.localStorage.removeItem("cairn.k"); } catch (x) { /* storage unavailable: nothing to clear */ } KEY = ""; }
        S.noKey = true; render(); return;
      }
      if (e && e.status === 423) {
        S.locked = true; S.server = null;
        api("GET", "/api/lock").then(function (info) { S.lockInfo = info; render(); });
      }  /* otherwise the server is gone or busy: keep what is shown */
    });
  }

  function loadFull(id) {
    var n = ((S.server && S.server.notes) || []).filter(function (x) { return x.id === id; })[0];
    if (!n || (n.status !== "done" && n.status !== "error") || S.full[id]) { return; }
    S.full[id] = { loading: true };
    api("GET", "/api/note/" + encodeURIComponent(id)).then(function (note) { S.full[id] = note; render(); }).catch(function () { delete S.full[id]; });
  }

  function download(id, fmt) {
    var path = "/api/note/" + encodeURIComponent(id) + "/export?fmt=" + fmt;
    api("POST", "/api/note/" + encodeURIComponent(id) + "/export", { fmt: fmt }).catch(function () {});  // the copy kept in Exports is written by a POST
    return fetch(path, { headers: { "X-Cairn-Key": KEY } }).then(function (r) { if (!r.ok) { throw new Error("error"); } return r.blob(); }).then(function (blob) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = ((S.server.notes.filter(function (n) { return n.id === id; })[0] || {}).title || id).replace(/[^\w.-]+/g, "_") + (fmt === "md" ? ".md" : ".html");
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      flash(T().exported + (fmt === "md" ? ".md" : ".html"));
    });
  }

  function copyRich(id) {
    var base = "/api/note/" + encodeURIComponent(id) + "/export?";
    return Promise.all([fetchText(base + "fmt=html&fragment=1&transcript=0"), fetchText(base + "fmt=text")]).then(function (parts) {
      if (navigator.clipboard && window.ClipboardItem) {
        return navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([parts[0]], { type: "text/html" }), "text/plain": new Blob([parts[1]], { type: "text/plain" }) })]);
      }
      return navigator.clipboard.writeText(parts[1]);
    }).then(function () { flash(T().copiedRich); });
  }

  var A = {
    ui: function (v) { S.ui = v; api("POST", "/api/settings", { ui: v }).then(refresh); },
    autoprocess: function (v) { api("POST", "/api/settings", { autoprocess: v === "1" }).then(refresh); },
    autoimport: function (v) { api("POST", "/api/settings", { autoimport: v === "1" }).then(refresh); },
    diarizeDevice: function (v) { api("POST", "/api/settings", { diarize_device: v }).then(refresh); },
    autocheck: function (v) { api("POST", "/api/settings", { autocheck: v === "1" }).then(refresh); },
    voicesSet: function (v) { api("POST", "/api/settings", { voices: v === "1" }).then(refresh); },
    pplToggle: function () { S.pplOpen = !S.pplOpen; S.pplEdit = null; if (S.pplOpen) { S.ppl = null; loadPeople(); } },
    pplNotes: function (v, id) { S.pplShow[id] = !S.pplShow[id]; },
    pplEdit: function (v, id) { S.pplEdit = id; S.pplDraft = id; },
    pplSave: function () {
      var t = T(), from = S.pplEdit, to = (S.pplDraft || "").trim();
      if (!from || !to) { return; }
      if (to === from) { S.pplEdit = null; return; }
      api("POST", "/api/people/rename", { from: from, to: to })
        .then(function (r) { S.pplEdit = null; S.full = {}; flash(t.pplSaved.replace("{n}", r.notes)); loadPeople(); refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    pplForget: function (v, id) { api("POST", "/api/people/forget", { name: id }).then(function () { flash(T().pplForgotten); loadPeople(); }); },
    pplForgetAll: function () { S.confirmKey = "pplForgetAll"; },
    pplForgetAllGo: function () { S.confirmKey = null; api("POST", "/api/people/forget", { all: true }).then(function () { flash(T().pplForgotten); S.full = {}; loadPeople(); }); },
    vcMore: function (v, id) {
      S.vcMore = S.vcMore || {}; S.vcNotes = S.vcNotes || {};
      var key = id + ":" + v;
      S.vcMore[key] = !S.vcMore[key];
      if (S.vcMore[key] && !S.vcNotes[id]) {
        api("GET", "/api/note/" + encodeURIComponent(id)).then(function (note) { S.vcNotes[id] = note; render(); }).catch(function () { S.vcMore[key] = false; render(); });
      }
    },
    vcOpen: function (v, id) { S.settingsOpen = false; A.findGo(v == null ? "" : v, id); },
    pplOpenNote: function (v, id) { S.settingsOpen = false; A.findGo("", id); },
    vcToggle: function () { S.vcOpen = !S.vcOpen; if (S.vcOpen) { S.vc = null; loadVc(); } },
    vcApply: function (v, id) {
      var t = T(), item = (S.vc || []).filter(function (x) { return x.key === id; })[0];
      if (!item) { return; }
      var right = (S.vcDraft[id] != null ? S.vcDraft[id] : item.suggest).trim();
      if (!right) { return; }
      api("POST", "/api/vocabulary/check/apply", { key: id, right: right, context: S.vcCtx[id] || "" })
        .then(function () { S.vc = (S.vc || []).filter(function (x) { return x.key !== id; }); S.full = {}; flash(t.vcApplied); refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    vcIgnore: function (v, id) {
      api("POST", "/api/vocabulary/check/ignore", { key: id }).then(function () { S.vc = (S.vc || []).filter(function (x) { return x.key !== id; }); refresh(); });
    },
    tile: function (v) {
      var flags = { vocab: "vocabPanel", tpl: "tplOpen", ppl: "pplOpen", hf: "hfEdit", models: "modelsOpen", lock: "lockPanel", pocket: "pocketOpen", mcpScope: "mcpScopeOpen" };
      var li = (S.server && S.server.lock) || {}, was = !!S[flags[v]];
      Object.keys(flags).forEach(function (k) { S[flags[k]] = false; });
      S.vcOpen = false; S.vocabEdit = false; S.folderEdit = false; S.lockForm = ""; S.lockErr = "";
      if (was) { return; }
      S[flags[v]] = true;
      if (v === "tpl") { S.tplEdit = null; S.tplDel = null; }
      else if (v === "ppl") { S.pplEdit = null; S.ppl = null; loadPeople(); }
      else if (v === "hf") { S.hfDraft = ""; }
      else if (v === "pocket") { S.pkDraft = ""; loadPocket(); }
      else if (v === "mcpScope") { S.mcpTagDraft = ((S.server && S.server.settings) || {}).mcp_tag || ""; loadMcpAudit(); }
      else if (v === "models") { S.mAsk = null; loadModels(); }
      else if (v === "lock" && !li.enabled) { S.lockForm = "on"; }
    },
    settings: function () { S.settingsOpen = !S.settingsOpen; if (S.settingsOpen) { S.findOpen = false; S.tasksOpen = false; loadPocket(); } },
    find: function () {
      S.findOpen = !S.findOpen;
      if (S.findOpen) { S.settingsOpen = false; S.aboutOpen = false; S.tasksOpen = false; setTimeout(function () { var el = document.getElementById("findInput"); if (el) { el.focus(); } }, 50); }
    },
    askGo: function () {
      var q = S.findQ.trim();
      if (q.length < 3) { return; }
      if (!askReady()) { S.asks = (S.asks || []).concat([{ i: (S.asks || []).length, q: q, text: "", sources: [], cited: [], status: "error", err: "no_search_model" }]); return; }
      askRun(q);
    },
    askStop: function () {
      if (S.askAbort) { try { S.askAbort.abort(); } catch (e) { /* already over */ } }
      var a = askCurrent();
      if (a) { a.status = a.text ? "done" : "empty"; a.cited = []; }
    },
    askClear: function () {
      if (S.askAbort) { try { S.askAbort.abort(); } catch (e) { /* already over */ } }
      S.asks = [];
    },
    askCite: function (v) {
      var p = String(v).split("."), a = S.asks && S.asks[parseInt(p[0], 10)], n = parseInt(p[1], 10), src = a && a.sources.filter(function (x) { return x.n === n; })[0];
      if (src) { A.findGo(src.where === "transcript" && src.start != null ? String(src.start) : "", src.id); }
    },
    findGo: function (v, id) {
      if (v !== "" && v != null) { showText(id, parseFloat(v)); return; }
      S.findOpen = false; S.open = id; S.hidden = false; S.edit = null; S.exp = null; S.delConfirm = false;
      refresh().then(function () { loadFull(id); });
    },
    tasksToggle: function () {
      S.tasksOpen = !S.tasksOpen;
      if (S.tasksOpen) { S.settingsOpen = false; S.aboutOpen = false; S.findOpen = false; loadTasks(); }
    },
    tplAsk: function () { S.tplOpen = !S.tplOpen; S.tplEdit = null; S.tplDel = null; },
    tplNew: function () { S.tplEdit = { idx: -1, name: "", prompt: "" }; },
    tplEdit: function (v) { var x = myTemplates()[parseInt(v, 10)]; if (x) { S.tplEdit = { idx: parseInt(v, 10), name: x.name, prompt: x.prompt }; S.tplDel = null; } },
    tplCancel: function () { S.tplEdit = null; },
    tplSave: function () {
      var ed = S.tplEdit;
      if (!ed || !ed.name.trim() || !ed.prompt.trim()) { return; }
      var list = myTemplates().map(function (x) { return { id: x.id, name: x.name, prompt: x.prompt }; });
      if (ed.idx >= 0 && list[ed.idx]) { list[ed.idx].name = ed.name; list[ed.idx].prompt = ed.prompt; } else { list.push({ name: ed.name, prompt: ed.prompt }); }
      S.tplEdit = null;
      api("POST", "/api/settings", { templates: list }).then(refresh).catch(function (e) { flash(T().error + e.message); });
    },
    tplDelAsk: function (v) { S.tplDel = parseInt(v, 10); S.tplEdit = null; },
    tplDelNo: function () { S.tplDel = null; },
    tplDelGo: function () {
      var i = S.tplDel; S.tplDel = null;
      var list = myTemplates().filter(function (x, k) { return k !== i; });
      api("POST", "/api/settings", { templates: list }).then(refresh).catch(function (e) { flash(T().error + e.message); });
    },
    tplStar: function (v) {
      var x = myTemplates()[parseInt(v, 10)];
      if (x) { api("POST", "/api/settings", { template_default: (S.server.settings.template_default === x.id) ? "" : x.id }).then(refresh).catch(function (e) { flash(T().error + e.message); }); }
    },
    tagsSuggest: function (v) { api("POST", "/api/settings", { tags_suggest: v === "1" }).then(refresh); },
    tagToggle: function (v, id) { S.tagEdit = S.tagEdit === id ? null : id; S.tagDraft = ""; },
    tagFilter: function (v) { S.tagFilter = S.tagFilter.toLowerCase() === String(v).toLowerCase() ? "" : v; },
    tagRemove: function (v) { setNoteTags(S.open, tagsOf(noteRow(S.open)).filter(function (x) { return x !== v; })); },
    tagAccept: function (v) { setNoteTags(S.open, tagsOf(noteRow(S.open)).concat([v])); },
    tagPick: function (v) { setNoteTags(S.open, tagsOf(noteRow(S.open)).concat([v])); S.tagDraft = ""; },
    tagAdd: function () {
      var draft = S.tagDraft.trim();
      if (draft) { setNoteTags(S.open, tagsOf(noteRow(S.open)).concat([draft])); }
      S.tagDraft = "";
    },
    tagDismiss: function () {
      api("POST", "/api/note/" + encodeURIComponent(S.open) + "/tags", { dismiss: true }).then(refresh).catch(function (e) { flash(T().error + e.message); });
    },
    pickTagGo: function () {
      var ids = Object.keys(S.pick).filter(function (k) { return S.pick[k]; }), tag = S.pickTag.trim();
      if (!ids.length || !tag) { return; }
      S.pickMode = false; S.pick = {}; S.pickTag = "";
      api("POST", "/api/tags/add", { ids: ids, tag: tag }).then(function (r) { flash(T().tagApplied.replace("{n}", r.count)); refresh(); })
        .catch(function (e) { flash(T().error + e.message); });
    },
    taskEdit: function (v) { var a = S.tasks && S.tasks[parseInt(v, 10)]; if (a) { S.taskEdit = { i: parseInt(v, 10), what: a.what, who: a.who || "", when: a.when || "" }; S.taskDel = null; } },
    taskCancel: function () { S.taskEdit = null; },
    taskSave: function () {
      var ed = S.taskEdit, a = ed && S.tasks && S.tasks[ed.i];
      if (!a || !ed.what.trim()) { return; }
      S.taskEdit = null;
      api("POST", "/api/note/" + encodeURIComponent(a.note) + "/actionedit", { index: a.index, was: a.what, what: ed.what, who: ed.who, when: ed.when }).then(loadTasks)
        .catch(function (e) { flash(T().error + e.message); loadTasks(); });
    },
    taskDel: function (v) { S.taskDel = parseInt(v, 10); S.taskEdit = null; },
    taskDelNo: function () { S.taskDel = null; },
    taskDelGo: function () {
      var a = S.tasks && S.tasks[S.taskDel];
      S.taskDel = null;
      if (!a) { return; }
      api("POST", "/api/note/" + encodeURIComponent(a.note) + "/actionedit", { index: a.index, was: a.what, delete: true }).then(loadTasks)
        .catch(function (e) { flash(T().error + e.message); loadTasks(); });
    },
    tick: function (v) {
      var a = S.tasks && S.tasks[parseInt(v, 10)];
      if (!a) { return; }
      a.done = !a.done;
      api("POST", "/api/note/" + encodeURIComponent(a.note) + "/action", { what: a.what, done: a.done }).then(loadTasks).catch(function () { a.done = !a.done; });
    },
    tasksCopy: function () {
      var lines = (S.tasks || []).filter(function (a) { return !a.done; }).map(function (a) {
        return "- " + a.what + (a.who || a.when ? " (" + [a.who, a.when].filter(Boolean).join(", ") + ")" : "") + " · " + a.title;
      });
      navigator.clipboard.writeText(lines.join("\n")).then(function () { flash(T().tasksCopied); });
    },
    mailOpen: function (v, id) { showMail(id); },
    vocabAll: function () { applyVocab({ all: true }); },
    vocabRangeToggle: function () { S.vRange = !S.vRange; },
    vocabRange: function () { if (S.vFrom || S.vTo) { applyVocab({ from: S.vFrom, to: S.vTo }); } },
    pickStart: function () { S.pickMode = true; S.pick = {}; S.settingsOpen = false; S.hidden = false; S.open = null; refresh(); },
    pickTog: function (v, id) {
      var n = ((S.server && S.server.notes) || []).filter(function (x) { return x.id === id; })[0];
      if (n && n.status === "done") { S.pick[id] = !S.pick[id]; }
    },
    pickAll: function () {
      var done = ((S.server && S.server.notes) || []).filter(function (x) { return x.status === "done"; });
      var every = done.length && done.every(function (x) { return S.pick[x.id]; });
      S.pick = {};
      if (!every) { done.forEach(function (x) { S.pick[x.id] = true; }); }
    },
    pickCancel: function () { S.pickMode = false; S.pick = {}; },
    pickGo: function () {
      var ids = Object.keys(S.pick).filter(function (k) { return S.pick[k]; });
      S.pickMode = false; S.pick = {};
      if (ids.length) { applyVocab({ ids: ids }); }
    },
    about: function () {
      S.aboutOpen = !S.aboutOpen;
      if (S.aboutOpen) { S.findOpen = false; S.tasksOpen = false; }
      if (S.aboutOpen) { api("GET", "/api/about").then(function (a) { S.about = a; render(); }); }
    },
    eye: function () {
      S.hidden = !S.hidden;
      if (S.hidden) { S.open = null; S.full = {}; if (S.server) { S.server.notes = []; } }
      refresh();
    },
    addFiles: function () {
      var input = document.createElement("input");
      input.type = "file"; input.multiple = true; input.accept = ".wav,.mp3,.m4a,.opus,.ogg,.flac,audio/*";
      input.addEventListener("change", function () { sendFiles(input.files); });
      input.click();
    },
    import: function () {
      api("POST", "/api/import").then(refresh).catch(function (e) { flash(T().error + e.message); });
    },
    row: function (v, id) { S.open = S.open === id ? null : id; S.delConfirm = false; S.edit = null; S.exp = null; S.rr = noteLevel(id); S.rl = noteLang(id); S.sp = noteSpeech(id); if (S.open) { loadFull(id); } },
    cycleTpl: function () {
      var id = S.open, full = S.full[id];
      if (!full) { return; }
      var order = TPL.concat(myTemplates().map(function (x) { return x.id; })), next = order[(order.indexOf(noteTplKey(full)) + 1) % order.length];
      api("POST", "/api/note/" + encodeURIComponent(id) + "/template", { template: next }).then(function () {
        delete S.full[id];
        if (TPL.indexOf(next) < 0) { return A.rerun(); }  // one of the person's templates is an instruction: the note is written again with it
        return refresh();
      }).catch(function (e) { flash(T().error + e.message); });
    },
    cycle: function (v) {
      var order = v === "lvl" ? ["short", "mid", "full"] : v === "sp" ? ["auto", "fr", "en"] : ["fr", "en"], cur = v === "lvl" ? S.rr : v === "sp" ? S.sp : S.rl;
      (v === "lvl" ? A.rr : v === "sp" ? A.sp : A.rl)(order[(order.indexOf(cur) + 1) % order.length]);
    },
    rr: function (v) {
      S.rr = v;
      var id = S.open, n = findNote(id);
      if (n && n.status !== "done") { api("POST", "/api/note/" + encodeURIComponent(id) + "/options", { level: v }).then(refresh); }
    },
    rl: function (v) {
      S.rl = v;
      var id = S.open, n = findNote(id);
      if (n && n.status !== "done") { api("POST", "/api/note/" + encodeURIComponent(id) + "/options", { lang: v }).then(refresh); }
    },
    sp: function (v) {
      S.sp = v;
      var id = S.open, n = findNote(id);
      if (n && n.status !== "done") { api("POST", "/api/note/" + encodeURIComponent(id) + "/options", { speech_lang: v }).then(refresh); }
    },
    rerun: function () {
      var t = T(), id = S.open;
      api("POST", "/api/note/" + encodeURIComponent(id) + "/rerun", { level: S.rr, lang: S.rl, speech_lang: S.sp }).then(function () { delete S.full[id]; flash(t.redoing + t[S.rr].toLowerCase()); refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    startRename: function () {
      var n = S.server.notes.filter(function (x) { return x.id === S.open; })[0];
      S.edit = S.open; S.draft = n ? n.title : "";
    },
    saveName: function () {
      var id = S.edit, title = S.draft.trim();
      if (!title) { return; }
      api("POST", "/api/note/" + encodeURIComponent(id) + "/rename", { title: title }).then(function () { S.edit = null; flash(T().renamed); delete S.full[id]; refresh(); });
    },
    toggleExport: function () { S.exp = S.exp === S.open ? null : S.open; },
    expMd: function () { S.exp = null; download(S.open, "md"); },
    expHtml: function () { S.exp = null; download(S.open, "html"); },
    expCopy: function () { S.exp = null; copyRich(S.open).catch(function () { flash(T().error + "clipboard"); }); },
    viewText: function (v, id) { showText(id); },
    askDelete: function () { S.delConfirm = true; },
    confirmDelete: function () {
      var id = S.open;
      api("POST", "/api/note/" + encodeURIComponent(id) + "/delete").then(function () { S.open = null; S.delConfirm = false; flash(T().deleted); refresh(); })
        .catch(function (e) { S.delConfirm = false; flash(T().error + e.message); });
    },
    askRediarize: function (v, id) { S.rediarConfirm = id; },
    rediarizeGo: function () {
      var t = T(), id = S.rediarConfirm; S.rediarConfirm = null;
      api("POST", "/api/note/" + encodeURIComponent(id) + "/rediarize").then(function () { delete S.full[id]; flash(t.rediarizeGoing); refresh(); })
        .catch(function (e) { flash(t.error + (e.message === "busy" ? t.mBusy : e.message === "diar_unavailable" ? t.rediarizeMissing : e.message)); });
    },
    cancel: function () { S.delConfirm = false; S.rediarConfirm = null; S.mAsk = null; S.mDel = null;  S.confirmKey = null; },
    folder: function () {
      api("POST", "/api/pick-folder").then(function (r) { return api("POST", "/api/settings", { audio_dir: r.path }); })
        .then(function () { flash(T().folderSaved); refresh(); })
        .catch(function (e) { if (e.status === 501) { S.folderEdit = true; S.folderDraft = S.server.settings.audio_dir; render(); } });
    },
    folderSave: function () {
      api("POST", "/api/settings", { audio_dir: S.folderDraft }).then(function () { S.folderEdit = false; flash(T().folderSaved); refresh(); })
        .catch(function (e) { flash(T().error + e.message); });
    },
    diarize: function (v) {
      api("POST", "/api/settings", { diarize: v === "1" }).then(refresh).catch(function (e) { flash(T().error + e.message); });
    },
    vocabAsk: function () {
      S.vocabEdit = !S.vocabEdit;
      S.vocabDraft = S.vocabEdit ? (S.server.settings.vocabulary || []).join("\n") : "";
    },
    vocabSave: function () {
      var t = T();
      api("POST", "/api/settings", { vocabulary: S.vocabDraft }).then(function () { S.vocabEdit = false; flash(t.vocabSaved); refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    lockCleanExports: function () {
      var t = T();
      api("POST", "/api/lock/clean-exports", {}).then(function () { flash(t.lockPlainExpDone); return refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    mcpTagSave: function () {
      var t = T();
      api("POST", "/api/settings", { mcp_tag: S.mcpTagDraft.trim() }).then(function () { flash(t.mcpScopeSaved); return refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    pkSave: function () {
      var t = T(), key = S.pkDraft.trim();
      if (!key) { flash(pkMessage(t, "bad_key")); return; }
      api("POST", "/api/pocket/key", { key: key }).then(function (p) { S.pkDraft = ""; S.pocket = p; flash(t.pkSaved); refresh(); })
        .catch(function (e) { flash(pkMessage(t, e.message)); });
    },
    pkTest: function () {
      var t = T();
      api("POST", "/api/pocket/test", {}).then(function (r) { flash(t.pkTestOk.replace("{n}", r.total)); })
        .catch(function (e) { flash(pkMessage(t, e.message)); });
    },
    pkRemove: function () {
      var t = T();
      api("POST", "/api/pocket/remove", {}).then(function (p) { S.pocket = p; flash(t.pkRemoved); refresh(); })
        .catch(function (e) { flash(pkMessage(t, e.message)); });
    },
    pkImport: function () {
      var t = T();
      api("POST", "/api/pocket/import", {}).then(function () { return loadPocket(); })
        .catch(function (e) { flash(pkMessage(t, e.message)); });
    },
    pkAuto: function (v) {
      var t = T();
      api("POST", "/api/settings", { pocket_auto: v === "1" }).then(function () { return loadPocket(); }).then(refresh)
        .catch(function (e) { flash(pkMessage(t, e.message)); });
    },
    hfAsk: function () {
      S.hfEdit = !S.hfEdit;
      S.hfDraft = "";  // the token is never sent back to the page
    },
    hfSave: function () {
      var t = T(), token = S.hfDraft.trim();
      if (!token) { flash(t.hfTokenInvalid); return; }
      api("POST", "/api/settings", { hf_token: token }).then(function () { S.hfEdit = false; flash(t.hfTokenSaved); refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    hfClear: function () {
      var t = T();
      api("POST", "/api/settings", { hf_token: "" }).then(function () { S.hfEdit = false; flash(t.hfTokenCleared); refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    models: function () {
      S.modelsOpen = !S.modelsOpen; S.mAsk = null;
      if (S.modelsOpen) { loadModels(); }
    },
    lockUnlock: function () {
      var el = document.getElementById("lockPw"), kf = document.getElementById("lockKey");
      lockCall("unlock", { password: el ? el.value : "", keyfile: kf ? kf.value : "" }, afterUnlock);
    },
    lockBio: function () { lockCall("biometric", {}, afterUnlock); },
    lockNow: function () { lockCall("now", {}, function () { S.locked = true; S.server = null; S.full = {}; api("GET", "/api/lock").then(function (i) { S.lockInfo = i; render(); }); }); },
    lockRecoverToggle: function () { S.recovering = !S.recovering; S.lockErr = ""; },
    lockRecoverGo: function () {
      var a = document.getElementById("lockPhrase"), b = document.getElementById("lockPw");
      lockCall("recover", { phrase: a ? a.value : "", password: b ? b.value : "" }, afterUnlock);
    },
    mcpToggle: function (v) {
      var t = T(), on = v === "1";
      api("POST", "/api/settings", { mcp: on })
        .then(function () { return api("POST", "/api/mcp/desktop", { action: on ? "add" : "remove" }).catch(function () { /* no Claude Desktop on this Mac, or nothing to remove */ }); })
        .then(function () { flash(on ? t.mcpDone : t.mcpRemoved); return refresh(); })
        .catch(function (e) { flash(t.error + e.message); });
    },
    keepToggle: function (v) { api("POST", "/api/settings", { audio_keep: v !== "1" }).then(refresh); },
    loginToggle: function (v) { api("POST", "/api/login", { on: v === "1" }).then(refresh); },
    menubarToggle: function (v) { api("POST", "/api/settings", { menubar: v === "1" }).then(refresh); },
    lockForm: function (v) { S.lockForm = v || ""; S.lockErr = ""; },
    lockToggle: function (v) { S.lockForm = v === "1" ? "on" : "off"; S.lockErr = ""; },
    lockEnable: function () {
      var a = document.getElementById("lockPw"), b = document.getElementById("lockPw2"), box = document.getElementById("lockBioBox");
      if (!a || a.value.length < 10) { S.lockErr = T().lockShort; return; }
      if (b && a.value !== b.value) { S.lockErr = T().lockMismatch; return; }
      lockCall("enable", { password: a.value, biometric: !!(box && box.checked) }, function (r) { S.lockPhrase = r.recovery; S.lockForm = ""; refresh(); });
    },
    lockPhraseDone: function () { S.lockPhrase = null; },
    lockPhraseGo: function () {
      var el = document.getElementById("lockPw");
      lockCall("phrase", { password: el ? el.value : "", keyfile: keyVal() }, function (r) { S.lockPhrase = r.recovery; S.lockForm = ""; refresh(); });
    },
    lockAuto: function (v) { lockCall("settings", { auto_min: parseInt(v, 10) }, refresh); },
    lockKeyOnGo: function () {
      var a = document.getElementById("lockOld"), b = document.getElementById("lockKey");
      lockCall("keyfile-on", { password: a ? a.value : "", path: b ? b.value : "" }, function () { S.lockForm = ""; flash(T().lockSaved); refresh(); });
    },
    lockKeyOffGo: function () {
      var a = document.getElementById("lockOld");
      lockCall("keyfile-off", { password: a ? a.value : "", keyfile: keyVal() }, function () { S.lockForm = ""; flash(T().lockSaved); refresh(); });
    },
    lockBioToggle: function (v) { lockCall("settings", { biometric: v === "1" }, refresh); },
    lockChangeGo: function () {
      var o = document.getElementById("lockOld"), n = document.getElementById("lockPw");
      lockCall("password", { old: o ? o.value : "", new: n ? n.value : "", keyfile: keyVal() }, function () { S.lockForm = ""; flash(T().lockSaved); refresh(); });
    },
    lockOffGo: function () {
      var el = document.getElementById("lockPw");
      lockCall("disable", { password: el ? el.value : "", keyfile: keyVal() }, function () { S.lockForm = ""; refresh(); });
    },
    setup: function () { S.setupOpen = !S.setupOpen; S.setupSeen = true; if (S.setupOpen) { S.aboutOpen = false; loadSetup(); } },
    setupDone: function () { S.setupOpen = false; api("POST", "/api/settings", { setup_done: true }).then(refresh); },
    fixModel: function () { S.setupOpen = false; S.aboutOpen = false; S.settingsOpen = true; S.modelsOpen = true; loadModels(); },
    procOne: function (v, id) { noteAction(id, "process"); },
    skipOne: function (v, id) { noteAction(id, "skip"); },
    restoreOne: function (v, id) { noteAction(id, "restore"); },
    stopJob: function () { api("POST", "/api/cancel").then(refresh); },
    mMore: function (kind) { S.mMore = S.mMore || {}; S.mMore[kind] = !S.mMore[kind]; },
    mAsk: function (kind, id) { S.mAsk = { kind: kind, id: id }; S.mDel = null; },
    mDel: function (kind, id) { S.mDel = { kind: kind, id: id }; S.mAsk = null; },
    mDelGo: function () {
      var a = S.mDel; S.mDel = null;
      api("POST", "/api/models/remove", { kind: a.kind, id: a.id, confirm: true }).then(function () { return loadModels(); }).then(refresh)
        .catch(function (e) { var t = T(); flash(t.error + (e.message === "busy" ? t.mBusy : e.message === "in_use" && a.kind === "diar" ? t.diarizeLabel : e.message)); });
    },
    mGo: function () {
      var a = S.mAsk; S.mAsk = null;
      api("POST", "/api/models/install", { kind: a.kind, id: a.id, confirm: true }).then(loadModels)
        .catch(function (e) { var t = T(); flash(t.error + (e.message === "busy" ? t.mBusy : e.message === "token_required" ? t.diarNeedsToken : e.message)); });
    },
    mUse: function (kind, id) {
      api("POST", "/api/models/select", { kind: kind, id: id }).then(function () { return loadModels(); }).then(refresh)
        .catch(function (e) { flash(T().error + (e.message === "busy" ? T().mBusy : e.message)); });
    }
  };

  var pingAt = 0;
  ["click", "keydown", "mousemove", "touchstart"].forEach(function (type) {  // the idle time that locks Cairn counts from the last thing the person did
    document.addEventListener(type, function () {
      var now = Date.now();
      if (S.locked || !S.server || !S.server.lock || !S.server.lock.enabled || now - pingAt < 30000) { return; }
      pingAt = now;
      api("POST", "/api/lock/ping").catch(function () {});
    }, { passive: true });
  });
  var dragDepth = 0;
  function hasFiles(ev) { return ev.dataTransfer && Array.prototype.indexOf.call(ev.dataTransfer.types || [], "Files") >= 0; }
  document.addEventListener("dragenter", function (ev) { if (hasFiles(ev)) { dragDepth += 1; document.body.classList.add("dropping"); document.body.setAttribute("data-drop", T().dropHere); } });
  document.addEventListener("dragover", function (ev) { if (hasFiles(ev)) { ev.preventDefault(); } });
  document.addEventListener("dragleave", function (ev) { if (hasFiles(ev)) { dragDepth = Math.max(0, dragDepth - 1); if (!dragDepth) { document.body.classList.remove("dropping"); } } });
  document.addEventListener("drop", function (ev) {
    if (!hasFiles(ev)) { return; }
    ev.preventDefault(); dragDepth = 0; document.body.classList.remove("dropping");
    sendFiles(ev.dataTransfer.files);
  });
  document.addEventListener("click", function (ev) {
    if (S.exp && !ev.target.closest(".pop")) { S.exp = null; render(); }
    var el = ev.target.closest("[data-a]");
    if (!el || el.disabled) { return; }
    var fn = A[el.getAttribute("data-a")];
    if (fn) { fn(el.getAttribute("data-v"), el.getAttribute("data-id")); render(); }
  });
  document.addEventListener("input", function (ev) {
    if (ev.target.id === "nameInput") { S.draft = ev.target.value; }
    if (ev.target.id === "folderInput") { S.folderDraft = ev.target.value; }
    if (ev.target.id === "hfInput") { S.hfDraft = ev.target.value; }
    if (ev.target.id === "pkInput") { S.pkDraft = ev.target.value; }
    if (ev.target.id === "mcpTagInput") { S.mcpTagDraft = ev.target.value; }
    if (ev.target.id === "pplInput") { S.pplDraft = ev.target.value; render(); }
    if (String(ev.target.id).indexOf("vcR:") === 0) { S.vcDraft[ev.target.id.slice(4)] = ev.target.value; }
    if (String(ev.target.id).indexOf("vcC:") === 0) { S.vcCtx[ev.target.id.slice(4)] = ev.target.value; }
    if (S.segEdit && ev.target.id === "segInput") { S.segEdit.text = ev.target.value; }
    if (ev.target.id === "vocabInput") { S.vocabDraft = ev.target.value; }
    if (S.tplEdit && ev.target.id === "tplName") { S.tplEdit.name = ev.target.value; }
    if (S.tplEdit && ev.target.id === "tplPrompt") { S.tplEdit.prompt = ev.target.value; }
    if (ev.target.id === "tagInput") { S.tagDraft = ev.target.value; render(); }
    if (ev.target.id === "pickTagInput") { S.pickTag = ev.target.value; render(); }
    if (S.taskEdit && ev.target.id === "tkWhat") { S.taskEdit.what = ev.target.value; }
    if (S.taskEdit && ev.target.id === "tkWho") { S.taskEdit.who = ev.target.value; }
    if (S.taskEdit && ev.target.id === "tkWhen") { S.taskEdit.when = ev.target.value; }
    if (ev.target.id === "vFrom") { S.vFrom = ev.target.value; }
    if (ev.target.id === "vTo") { S.vTo = ev.target.value; }
    if (ev.target.id === "askPeriod") { S.askPeriod = ev.target.value; }
    if (ev.target.id === "askTag") { S.askTag = ev.target.value; }
    if (ev.target.id === "findInput") { askWarm(); S.findQ = ev.target.value; clearTimeout(S.findTimer); S.findTimer = setTimeout(runFind, 250); render(); }
    if (ev.target.id === "spkInput") { S.spkDraft = ev.target.value; }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && S.locked && ev.target && (ev.target.id === "lockPw" || ev.target.id === "lockPhrase")) { ev.preventDefault(); A[S.recovering ? "lockRecoverGo" : "lockUnlock"](); return; }
    if (ev.key === "Escape") {
      var dialog = document.getElementById("txtview");
      if (dialog && (S.segEdit || S.spkEdit)) { var openId = (S.segEdit || S.spkEdit).id; S.segEdit = null; S.spkEdit = null; showText(openId); return; }
      if (dialog) { closeText(); return; }
      if (S.exp) { S.exp = null; render(); return; }
      if (S.taskEdit) { S.taskEdit = null; render(); return; }
      if (S.tplEdit) { S.tplEdit = null; render(); return; }
      if (S.confirmKey) { S.confirmKey = null; render(); return; }
      if (S.settingsOpen || S.findOpen || S.tasksOpen || S.aboutOpen) { S.settingsOpen = S.findOpen = S.tasksOpen = S.aboutOpen = false; render(); }
    }
    if (ev.key === "Enter" && ev.target.id === "findInput") { A.askGo(); render(); }
    if (ev.key === "Enter" && ev.target.id === "tkWhat") { A.taskSave(); render(); }
    if (ev.key === "Enter" && ev.target.id === "tagInput") { A.tagAdd(); render(); }
    if (ev.key === "Enter" && ev.target.id === "nameInput") { A.saveName(); }
    if (ev.key === "Enter" && ev.target.id === "folderInput") { A.folderSave(); }
    if (ev.key === "Enter" && ev.target.id === "keyInput") { A.keySave(); }
    if (ev.key === "Enter" && ev.target.id === "hfInput") { A.hfSave(); }
    if (ev.key === "Enter" && ev.target.id === "pkInput") { A.pkSave(); }
    if (ev.key === "Enter" && ev.target.id === "mcpTagInput") { A.mcpTagSave(); }
    if (ev.key === "Enter" && ev.target.id === "pplInput") { A.pplSave(); }
    if (ev.key === "Enter" && ev.target.id === "spkInput" && S.spkEdit) { saveSpeaker(S.spkEdit.id, S.spkEdit.raw); }
  });

  function fitWindow() {  // the installed web app opens at a size that fits its content, once; the person's own resizing is kept after that
    try {
      if (!window.matchMedia("(display-mode: standalone)").matches || localStorage.getItem("cairn.fitted")) { return; }
      localStorage.setItem("cairn.fitted", "1");
      var w = Math.min(window.innerWidth, 980), h = Math.max(520, Math.min(window.innerHeight, document.documentElement.scrollHeight + 24, 760));
      window.resizeTo(w + (window.outerWidth - window.innerWidth), h + (window.outerHeight - window.innerHeight));
    } catch (e) { /* not allowed here: the window keeps its size */ }
  }

  function loop() {
    refresh().then(function () {
      if (S.server && !S.fitted) { S.fitted = true; setTimeout(fitWindow, 300); }
      if (!S.uiSaved && S.server) {  // the note language defaults to the interface language, so the server must know it
        S.uiSaved = true;
        if (!S.server.settings.ui) { api("POST", "/api/settings", { ui: ui() }); }
      }
      var busy = S.server && (S.server.job.running || (S.server.download && S.server.download.state === "running"));
      setTimeout(loop, busy ? 1000 : 2500);
    });
  }
  loop();
})();
