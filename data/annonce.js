/* ============================================================================
   L'ANNONCE — un bandeau temporaire en haut de toutes les pages
   ============================================================================

   À QUOI ÇA SERT
   Prévenir les clients d'une fermeture (vacances, jour férié, travaux) ou
   leur donner une information passagère. Le bandeau apparaît tout seul le
   premier jour, et disparaît tout seul après le dernier. Il n'y a rien à
   effacer ensuite : une annonce dont les dates sont passées ne s'affiche
   plus, et peut rester dans ce fichier jusqu'à la suivante.

   SI VOUS VOUS TROMPEZ, RIEN NE CASSE
   Une virgule oubliée, un guillemet en trop, une date mal écrite : le site
   s'affiche normalement, simplement sans bandeau. Si le bandeau n'apparaît
   pas alors que vous l'attendez, relisez ce fichier : c'est qu'une ligne
   est mal écrite.

   ----------------------------------------------------------------------------
   LES CINQ LIGNES

   type   "fermeture" ou "info" — rien d'autre.

            "fermeture"  Bandeau vert foncé, titre doré. Sur la page
                         « Nous trouver », les horaires habituels sont
                         affichés en gris et barrés, avec le titre de
                         l'annonce au-dessus : personne ne doit pouvoir
                         croire que le magasin est ouvert.

            "info"       Bandeau clair, couleur papier. Une simple
                         information : les horaires ne changent pas.

   titre  Quelques mots, affichés en petites capitales dorées.

   texte  La phrase complète, aussi longue que nécessaire.

   du     Le PREMIER jour où le bandeau s'affiche.
   au     Le DERNIER jour où le bandeau s'affiche.

   ----------------------------------------------------------------------------
   LES DATES

   Toujours sous la forme  ANNÉE-MOIS-JOUR,  avec des tirets, et toujours
   deux chiffres pour le mois et pour le jour :

       "2027-07-05"   →  5 juillet 2027       (et non "2027-7-5")
       "2027-12-24"   →  24 décembre 2027

   Les deux jours sont COMPRIS : du "2027-07-05" au "2027-07-25", le
   bandeau est visible le 5 juillet au matin et encore le 25 au soir. Il
   disparaît le 26. C'est l'heure de la Suisse qui compte.

   Pensez à l'afficher quelques jours AVANT la fermeture, pour que les
   clients aient le temps de venir chercher leurs vêtements.

   ----------------------------------------------------------------------------
   LES RÈGLES D'ÉCRITURE

   · Chaque texte reste entre guillemets droits : "comme ceci".
   · Pas de guillemet droit " À L'INTÉRIEUR d'un texte : il le couperait.
     Pour citer quelque chose, prenez les guillemets français « ».
     L'apostrophe ' ne pose aucun problème.
   · Une virgule à la fin de chaque ligne, sauf la dernière (au).
   · Ne touchez ni à « const ANNONCE = { », ni à « }; » tout en bas.

   ----------------------------------------------------------------------------
   UN EXEMPLE À RECOPIER — une information, en été

   const ANNONCE = {
     type:  "info",
     titre: "Horaires d'été",
     texte: "Du 12 juillet au 14 août, le magasin ferme à 17h00 du lundi au vendredi. Le samedi ne change pas.",
     du:    "2027-07-05",
     au:    "2027-08-14"
   };

   ============================================================================ */

const ANNONCE = {
  type:  "fermeture",
  titre: "Fermeture de fin d'année",
  texte: "Fermé du 23 décembre au 3 janvier. Réouverture le lundi 4 janvier. Dernier dépôt et dernier retrait : mardi 22 décembre.",
  du:    "2026-12-17",
  au:    "2027-01-03"
};
