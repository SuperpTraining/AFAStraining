/* Instellingen van de trainingstool. Dit is het enige bestand dat je hoeft aan te passen. */
window.TRAINING_CONFIG = {
  /* Supabase: Project Settings > API. De URL en de anon/publishable key zijn bedoeld om openbaar in een webpagina te staan. */
  supabaseUrl: "https://rhlbyzctemwsfctfmnep.supabase.co",
  supabaseAnonKey: "sb_publishable_JRCXp-8KdmmvC5CphI61Eg_HWSvJhXU",

  /* Wie zich met precies deze naam aanmeldt, krijgt automatisch de trainersmodus. */
  trainers: ["Nick Praas", "Thijs Bruins"],

  /* Meekijkers: zien alle trainingen, feedback en het trainersoverzicht, maar kunnen niets wijzigen en geven geen feedback. */
  meekijkers: ["Jacco Schaap", "Gerwin van den Bos"],

  /* Trainingen, sessies (datum JJJJ-MM-DD, dagdeel "overdag" of "avond", start "UU:MM") en onderdelen.
     Deelnemers kunnen een sessie openen vanaf de starttijd tot het eind van die dag. Trainers altijd.
     Met "nieuwDicht": true bij een sessie kunnen alleen deelnemers die de sessie al eerder openden er nog in.
     Per onderdeel mogelijk: titel, duur (minuten), intro, punten [..], afas [menupaden], tip.
     Per training mogelijk: links [{titel, url, toelichting}], bovenaan de trainingspagina getoond.
     Wijzig een id niet meer zodra er feedback op is gegeven. */
  trainingen: [
    {
      "id": "finance",
      "titel": "Finance",
      "doelgroep": "Voor de financiële administratie, 10:00 tot 15:00",
      "concept": false,
      "sessies": [
        {
          "id": "finance",
          "datum": "2026-12-10",
          "dagdeel": "overdag",
          "start": "09:00"
        }
      ],
      "onderdelen": [
        {
          "id": "fo1",
          "titel": "Opdracht 1 · Inkoopfactuur inboeken (samen)",
          "intro": "Stroom: inkoop. Doel: een inkoopfactuur inboeken en controleren dat de beoordelingsworkflow start en volgens procuratie bij de juiste beoordelaar uitkomt.",
          "punten": [
            "Testgegevens: een voorbeeldfactuur van een bestaande crediteur",
            "Procuratie bij SUPERP: alles boven € 250 gaat naar de CFO, die voor de hele groep beoordeelt",
            "Procuratie bij de andere bedrijven: tot € 250 de budgethouder, tot € 750 de CFO, daarboven de CEO",
            "Stap 1: boek de voorbeeldfactuur in bij de juiste crediteur",
            "Stap 2: controleer factuurdatum, bedrag en btw",
            "Stap 3: kies de grootboekrekening en vul de verbijzondering: cost center, direct of indirect, en waar nodig de medewerker",
            "Stap 4: stuur de factuur in",
            "Stap 5: controleer of de workflow start en bij wie de taak terechtkomt",
            "Verwachte uitkomst: de workflow start en de taak staat bij de beoordelaar volgens procuratie"
          ],
          "tip": "De grootboekrekening en de verbijzondering op as 1 bepalen samen wie de beoordelaar is."
        },
        {
          "id": "fo2",
          "titel": "Opdracht 2 · Regie factureren via het factuurvoorstel",
          "intro": "Stroom: regie. Doel: een goedgekeurde declaratie via het factuurvoorstel factureren en de boekingsgang controleren.",
          "punten": [
            "Testgegevens: declaratie van Test Coppens, klantovereenkomst Training – Uur*tarief (000007)",
            "Stap 1: open Te factureren declaraties uitgebreid",
            "Stap 2: selecteer de declaratie van Test Coppens en genereer; er ontstaat een factuurvoorstel",
            "Stap 3: controleer het voorstel op uren, tarief en klant",
            "Stap 4: maak de factuur, verstrek hem en journaliseer",
            "Stap 5: zoek de journaalpost op in de financiële mutaties",
            "Verwachte uitkomst: de journaalpost bevat debiteur, 3300 Nog te factureren omzet en 1510 Btw te betalen; het saldo van 3300 is voor deze declaratie weer nul"
          ],
          "tip": "Noteer het factuurnummer: die factuur wordt in opdracht 7 gecorrigeerd."
        },
        {
          "id": "fo3",
          "titel": "Opdracht 3 · Intercompany: verkoopfactuur en IC-factuur",
          "intro": "Stroom: intercompany. Doel: een declaratie factureren van een medewerker die bij een andere administratie in dienst is, daarna de IC-factuur genereren en beide kanten controleren.",
          "punten": [
            "Testgegevens: declaratie van Lotte van den Ouweland, klantovereenkomst Training – Uur*tarief (000007), IC-bedrag € 1.920",
            "Stap 1: factureer de declaratie van Lotte van den Ouweland zoals in opdracht 2",
            "Stap 2: open Te factureren intercompanydeclaraties en genereer de IC-factuur",
            "Stap 3: journaliseer",
            "Stap 4: zoek de IC-verkoop op in de administratie van de werkgever en de IC-inkoop bij SUPERP TC",
            "Verwachte uitkomst: de IC-opbrengst bij de werkgever is gelijk aan 7110 Inkoop inhuur IC bij SUPERP TC; de IC-debiteur en de IC-crediteur sluiten op elkaar aan"
          ],
          "tip": "De IC-regel verschijnt pas nadat de verkoopfactuur is gemaakt."
        },
        {
          "id": "fo4",
          "titel": "Opdracht 4 · Inkoop genereren uit declaraties",
          "intro": "Stroom: inkoop (inhuur). Doel: de inkoopfactuur genereren uit een goedgekeurde declaratie en de tussenrekening controleren.",
          "punten": [
            "Testgegevens: declaratie van Lotte van den Ouweland, inkooprelatie AFAS Software (50000)",
            "Stap 1: open Te genereren inkoop",
            "Stap 2: selecteer de regel en genereer de inkoop",
            "Stap 3: controleer de inkoopfactuur op crediteur, uren en bedrag",
            "Stap 4: journaliseer en zoek de journaalpost op",
            "Verwachte uitkomst: 3400 Nog te factureren inkoopdeclaraties en 1500 Btw te vorderen staan tegen de crediteur; het saldo van 3400 is voor deze declaratie weer nul"
          ],
          "tip": "De inkoopkosten zijn al bij de goedkeuring geboekt (D 7100 / C 3400). Het genereren boekt alleen 3400 af tegen de crediteur."
        },
        {
          "id": "fo5",
          "titel": "Opdracht 5 · Fixed price: termijnen factureren",
          "intro": "Stroom: fixed price. Doel: termijnen gereed melden en factureren, en de tussenrekening per project begrijpen.",
          "punten": [
            "Testgegevens: Training – Fixed price overeenkomst (000009), twee termijnen van € 5.000; termijn 1 is al gereed gemeld",
            "Stap 1: open Alle factuurtermijnen",
            "Stap 2: factureer termijn 1",
            "Stap 3: meld termijn 2 gereed en factureer hem",
            "Stap 4: verstrek en journaliseer beide facturen",
            "Stap 5: bekijk 3310 Nog te factureren termijnen voor project 000009",
            "Verwachte uitkomst: elke factuur boekt debiteur, 3310 en 1510; het saldo van 3310 per project is de geïmporteerde omzet min de gefactureerde termijnen"
          ],
          "tip": "De omzet komt uit de uren. Die wordt elke maand geïmporteerd als D 3310 / C 8200, per medewerker en met het projectnummer. Een creditsaldo op 3310 betekent vooruit gefactureerd, een debetsaldo nog te factureren."
        },
        {
          "id": "fo6",
          "titel": "Opdracht 6 · Licentie, kickbackfee en handmatige factuur (samen)",
          "intro": "Stroom: handmatige facturatie. Doel: handmatige projectfacturen maken en verwerken, en controleren dat de omzet op de juiste rekening landt.",
          "punten": [
            "Testgegevens: projecten Training – Licentie en Training – Kickbackfee (000010)",
            "Stap 1: maak samen een handmatige factuur op het licentieproject",
            "Stap 2: maak de kickbackfee-factuur",
            "Stap 3: maak een handmatige factuur voor een losse doorbelasting",
            "Stap 4: verstrek de facturen via Niet verwerkte projectfacturen en journaliseer",
            "Verwachte uitkomst: de omzet staat op de juiste rekening (8300 Omzet verkoop licenties, 8101 Omzet inhuur kickback fee), en cost center en medewerker zijn gevuld"
          ],
          "tip": "De omzetrekening volgt uit de kostensoort op de factuurregel. Noteer één factuurnummer: die factuur wordt in opdracht 7 gecrediteerd."
        },
        {
          "id": "fo7",
          "titel": "Opdracht 7 · Correcties: declaratie en factuur corrigeren",
          "intro": "Stroom: correcties. Doel: een gefactureerde declaratie corrigeren, de correctie factureren en een handmatige factuur crediteren.",
          "punten": [
            "Testgegevens: de factuur van Test Coppens uit opdracht 2 en de handmatige factuur uit opdracht 6",
            "Stap 1: corrigeer de gefactureerde declaratie van Test Coppens met 8 uur minder",
            "Stap 2: keur de correctiedeclaratie goed en zet hem klaar voor facturatie",
            "Stap 3: factureer de correctiedeclaratie en journaliseer",
            "Stap 4: crediteer de handmatige factuur uit opdracht 6",
            "Verwachte uitkomst: het saldo van 3300 is voor de declaratie weer nul en de omzet komt overeen met het nieuwe aantal uren"
          ],
          "tip": "De crediteringsmethode op de klantovereenkomst bepaalt hoe de correctiefactuur eruitziet. Regie staat in de testomgeving op gesaldeerde correctiefactuur: één factuur met alleen het verschil."
        },
        {
          "id": "fo8",
          "titel": "Opdracht 8 · Maandafsluiting: een saldo verklaren",
          "intro": "Stroom: maandafsluiting. Doel: het saldo van een tussenrekening uitsplitsen en per post verklaren, zoals bij de maandelijkse controle.",
          "punten": [
            "Testgegevens: de saldi van 3300 Nog te factureren omzet en 3310 Nog te factureren termijnen in de testomgeving, na opdracht 2 tot en met 7",
            "Stap 1: bekijk het saldo van 3300 of 3310 in de testomgeving",
            "Stap 2: splits het saldo uit naar declaratie (3300) of project (3310)",
            "Stap 3: zoek per post de reden: nog te factureren, vooruit gefactureerd, of een post die is blijven liggen",
            "Verwachte uitkomst: elk deel van het saldo heeft een verklaring en iemand die het oppakt"
          ],
          "tip": "Bij 3310 filter je op het projectnummer in het vrije veld. Bespreek na afloop welke posten je in een echte maand zou doorzetten naar de backoffice."
        }
      ]
    },
    {
      "id": "hr",
      "titel": "HR",
      "doelgroep": "Voor HR en personeelsadministratie, 10:00 tot 15:00",
      "links": [
        {
          "titel": "Open de InSite-testomgeving voor de HR-training",
          "url": "https://36410.insitetest.afas.online/test1/",
          "toelichting": "Hier voer je de opdrachten uit."
        }
      ],
      "concept": false,
      "sessies": [
        {
          "id": "hr",
          "datum": "2026-12-15",
          "dagdeel": "overdag",
          "start": "09:00",
          "nieuwDicht": true
        }
      ],
      "onderdelen": [
        {
          "id": "ho1",
          "titel": "Opdracht 1 · Onboarden (plenair)",
          "intro": "Proces: instroom. Doel: samen een nieuwe vaste medewerker onboarden, van de start in InSite tot medewerker in Profit, en zien welke taken HR onderweg krijgt. De trainer doet het voor; het sollicitantendeel doorlopen we één keer samen.",
          "punten": [
            "Testgegevens: een nieuwe medewerker die de trainer verzint, bij een werkgever naar keuze",
            "Stap 1: de trainer start in InSite het profiel Onboarden vaste medewerker en vult de basisgegevens in",
            "Stap 2: we doorlopen samen één keer het sollicitantenportal, waarin de sollicitant BSN, ID-bewijs en IBAN aanlevert",
            "Stap 3: we beoordelen als HR-admin de persoonlijke gegevens en voeren de controle identiteitsverificatie uit",
            "Stap 4: we controleren dat de contactpersoon in noodgevallen en de verklaring loonheffing automatisch zijn goedgekeurd",
            "Stap 5: de trainer keurt goed als CFO; we volgen het maken en ondertekenen van de arbeidsovereenkomst",
            "Stap 6: we controleren in Profit het contract, de functie en het rooster",
            "Verwachte uitkomst: de medewerker staat in Profit met contract, functie en rooster, en de arbeidsovereenkomst staat in het dossier"
          ],
          "afas": [
            "InSite / HRM: onboarden starten en taken beoordelen",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Consultants onboard je altijd vanuit HRM, niet vanuit het Flex-portaal."
        },
        {
          "id": "ho2",
          "titel": "Opdracht 2 · Contract verlengen en naar onbepaalde tijd",
          "intro": "Proces: doorstroom. Doel: een aflopend contract verlengen vanuit het signaal, en een tijdelijk contract omzetten naar onbepaalde tijd.",
          "punten": [
            "Testgegevens: een medewerker naar keuze met een tijdelijk contract; de trainer heeft een signaal einde contract klaargezet",
            "Stap 1: open de taak Beoordelen aflopend contract en kies voor verlengen",
            "Stap 2: beoordeel als HR-admin de nieuwe einddatum en contractgegevens",
            "Stap 3: de trainer doet de controle van het document als HR-lead en het akkoord als CFO; de ondertekening slaan we vandaag over",
            "Stap 4: controleer dat het document klaarstaat ter ondertekening bij de Craft Leader",
            "Stap 5: herhaal bij een tweede medewerker, nu met een contract voor onbepaalde tijd",
            "Verwachte uitkomst: beide verlengingen zijn akkoord bij de CFO en het document staat klaar ter ondertekening"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker (tabblad Contract)"
          ],
          "tip": "Na ondertekening door Craft Leader en medewerker komt de nieuwe contractregel vanzelf in Profit, binnen hetzelfde dienstverband. Profit maakt er dan automatisch een nieuwe salarisregel bij."
        },
        {
          "id": "ho3",
          "titel": "Opdracht 3 · Rooster en functie wijzigen",
          "intro": "Proces: doorstroom. Doel: een rooster- en een functiewijziging beoordelen tot ze klaarstaan voor ondertekening.",
          "punten": [
            "Testgegevens: twee medewerkers naar keuze; de trainer heeft voor de een een roosterwijziging en voor de ander een functiewijziging klaargezet",
            "Stap 1: beoordeel de roosterwijziging als HR-admin",
            "Stap 2: volg de route tot aan de ondertekening (de trainer doet de stappen van HR-lead en CFO)",
            "Stap 3: controleer dat het document klaarstaat ter ondertekening",
            "Stap 4: doe hetzelfde voor de functiewijziging",
            "Bespreekpunt: een roosterwijziging met hetzelfde aantal uren wordt automatisch goedgekeurd; alleen andere thuiswerkdagen beoordeelt de leidinggevende",
            "Bespreekpunt: andere taken uit selfservice die bij HR binnenkomen, zoals een adreswijziging en een werkgeversverklaring",
            "Verwachte uitkomst: beide wijzigingen zijn akkoord bij de CFO en staan klaar ter ondertekening; een roosterwijziging met hetzelfde aantal uren staat direct in Profit"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker (tabbladen Rooster en Functie)"
          ],
          "tip": "Zie je een functie niet in de keuzelijst, dan is die niet gekoppeld aan de werkgever van de medewerker."
        },
        {
          "id": "ho4",
          "titel": "Opdracht 4 · Salaris en looncomponenten",
          "intro": "Proces: salaris. Doel: een salariswijziging en verschillende soorten looncomponenten vastleggen, zodat ze goed in de verloning komen.",
          "punten": [
            "Testgegevens: een medewerker naar keuze; voor de uurbonus een medewerker van SynTouch of Interdobs",
            "Stap 1: vraag in InSite een salarisverhoging aan voor de medewerker en doorloop de aanvraag (de trainer doet eventuele goedkeuringsstappen)",
            "Stap 2: leg het mobiliteitsbudget vast als vaste looncomponent 5454",
            "Stap 3: leg een uurbonus vast als variabele looncomponent voor één periode: 5461 bij SynTouch, 5502 bij Interdobs",
            "Stap 4: leg een eenmalige bonus vast met looncomponent 305",
            "Verwachte uitkomst: de salarisverhoging is aangevraagd en de looncomponenten staan bij de medewerker, met de juiste datum of periode"
          ],
          "afas": [
            "InSite / HRM: salaris wijzigen (controleren)",
            "HRM / Medewerker / Medewerker (tabblad Salaris)",
            "HRM / Medewerker / Medewerker (tabblad Looncomponenten) (controleren)",
            "Salarisadministratie / Mutaties / Variabele looncomponenten (controleren)"
          ],
          "tip": "De uurbonus geldt alleen bij SynTouch (5461) en Interdobs (5502). Een vaste looncomponent loopt door tot je hem beëindigt; een variabele geldt alleen voor de periode waarin je hem vastlegt."
        },
        {
          "id": "ho5",
          "titel": "Opdracht 5 · Leaseauto en leasefiets",
          "intro": "Proces: mobiliteit. Doel: een vervoermiddel aanmaken, aan een medewerker koppelen en wisselen. De bijtelling en eigen bijdrage controleren hoort bij de payroll en doen we vandaag niet.",
          "punten": [
            "Testgegevens: een medewerker naar keuze, een leaseauto en een leasefiets die je zelf aanmaakt",
            "Stap 1: maak in InSite een leaseauto aan bij de leasemaatschappij van de werkgever van de medewerker",
            "Stap 2: koppel de leaseauto aan de medewerker met een ingangsdatum",
            "Stap 3: wissel de medewerker naar een andere leaseauto: beëindig de oude koppeling en koppel de nieuwe",
            "Stap 4: maak een leasefiets aan en koppel die aan een medewerker",
            "Verwachte uitkomst: de medewerker heeft op elk moment één gekoppelde leaseauto zonder overlap, en de leasefiets is gekoppeld"
          ],
          "afas": [
            "InSite / Personeelsadministratie / Mobiliteit (controleren)",
            "HRM / Medewerker / Medewerker (controleren)"
          ]
        },
        {
          "id": "ho6",
          "titel": "Opdracht 6 · Verlof",
          "intro": "Proces: verlof. Doel: de verloftaken van HR uitvoeren: ouderschapsverlof beoordelen en de collectieve verlofboeking beheren.",
          "punten": [
            "Testgegevens: een medewerker naar keuze; de trainer heeft een aanvraag ouderschapsverlof klaargezet",
            "Stap 1: beoordeel de aanvraag ouderschapsverlof en controleer dat het kind bij de medewerker bekend is",
            "Stap 2: controleer bij een medewerker de collectieve verlofboeking voor de dag na Hemelvaart",
            "Stap 3: verwijder die boeking bij één medewerker en controleer dat het saldo herstelt",
            "Verwachte uitkomst: het ouderschapsverlof is goedgekeurd en het saldo herstelt na het verwijderen van de collectieve boeking"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Ouderschapsverlof hangt af van het kind dat de medewerker zelf heeft toegevoegd."
        },
        {
          "id": "ho7",
          "titel": "Opdracht 7 · Verzuim",
          "intro": "Proces: verzuim. Doel: een verzuim van ziekmelding tot herstel vastleggen, inclusief zwangerschapsverlof en gedeeltelijk herstel.",
          "punten": [
            "Testgegevens: twee medewerkers naar keuze",
            "Stap 1: meld de eerste medewerker ziek en controleer wie de melding ter info krijgt",
            "Stap 2: leg een gedeeltelijk herstel vast",
            "Stap 3: meld de medewerker volledig beter",
            "Stap 4: leg bij de tweede medewerker zwangerschapsverlof vast",
            "Verwachte uitkomst: het verzuimverloop klopt, de leidinggevende en HR zijn op de hoogte en het zwangerschapsverlof staat goed geregistreerd"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker (tabblad Verzuim)",
            "InSite / HRM / Verzuim / Ziekteverloop"
          ],
          "tip": "Wijzigt het rooster tijdens het verzuim, pas dan het aantal uren in de verzuimmelding zelf aan. Let bij zwangerschapsverlof op de bewaarplicht richting UWV."
        },
        {
          "id": "ho8",
          "titel": "Opdracht 8 · Uit dienst",
          "intro": "Proces: uitstroom. Doel: een uitdienstmelding afhandelen, het exitgesprek vastleggen, de transitievergoeding starten en het vervoermiddel innemen.",
          "punten": [
            "Testgegevens: een medewerker naar keuze, een andere dan in de eerdere opdrachten; de trainer heeft een uitdienstmelding klaargezet",
            "Stap 1: beoordeel de uitdienstmelding als HR-admin; let op de reden (bij Overig is een toelichting verplicht)",
            "Stap 2: volg de route tot aan de ondertekening (de trainer doet de stappen van HR-lead en CFO)",
            "Stap 3: start zelf het profiel Exitgesprek en upload een verslag (normaal krijg je hiervoor een taak na de ondertekening)",
            "Stap 4: start de transitievergoeding en volg de taak naar CFO en salarisverwerking",
            "Stap 5: beëindig de koppeling met de leaseauto of leasefiets per de datum uit dienst",
            "Verwachte uitkomst: de uitdienstmelding staat klaar ter ondertekening, het exitgesprek staat in het dossier, de transitievergoeding is gestart en het vervoermiddel is ontkoppeld"
          ],
          "afas": [
            "InSite / HRM: uit dienst melden",
            "HRM / Medewerker / Uit dienst"
          ]
        },
        {
          "id": "ho9",
          "titel": "Opdracht 9 · Overstap naar een andere werkgever (demo)",
          "intro": "Proces: instroom en uitstroom samen. Doel: zien hoe een medewerker overstapt naar een andere werkgever binnen de groep. De trainer laat dit zien; je doet het niet zelf.",
          "punten": [
            "Testgegevens: geen; de trainer gebruikt een eigen testmedewerker",
            "Stap 1: de trainer start in InSite het onboarden bij de nieuwe werkgever, voor een medewerker die al in dienst is",
            "Stap 2: AFAS herkent de medewerker en maakt eerst een uitdienstmelding voor het huidige dienstverband aan",
            "Stap 3: de trainer laat zien hoe je die uitdienstmelding afhandelt, zoals in opdracht 8",
            "Stap 4: daarna loopt het onboarden bij de nieuwe werkgever verder, zoals in opdracht 1",
            "Wat je ziet: bij een overstap begint AFAS met een uitdienstmelding; het nieuwe dienstverband sluit aan op de datum uit dienst, zonder gat"
          ],
          "afas": [
            "InSite / HRM: onboarden starten",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Laat het nieuwe dienstverband aansluiten op de datum uit dienst bij de oude werkgever, zodat er geen gat ontstaat."
        }
      ]
    },
    {
      "id": "backoffice",
      "titel": "Backoffice",
      "doelgroep": "Voor de backoffice",
      "links": [
        {
          "titel": "Open de InSite-testomgeving",
          "url": "https://36410.insitetest.afas.online/test1/",
          "toelichting": "Hier voer je de opdrachten uit."
        }
      ],
      "concept": false,
      "sessies": [
        {
          "id": "backoffice",
          "datum": "2026-12-17",
          "dagdeel": "overdag",
          "start": "09:00"
        }
      ],
      "onderdelen": [
        {
          "id": "bo1",
          "titel": "Opdracht 1 · Inloggen op InSite",
          "intro": "Proces: basis. Doel: inloggen op InSite, zodat je de rest van de training kunt meedoen.",
          "punten": [
            "Stap 1: klik bovenaan deze pagina op Open de InSite-testomgeving",
            "Stap 2: heb je nog geen AFAS Online-account? Maak er dan een aan met je werkmailadres",
            "Stap 3: log in",
            "Stap 4: controleer dat je de pagina’s en taken voor de backoffice ziet",
            "Verwachte uitkomst: je bent ingelogd op InSite en kunt meedoen met de opdrachten"
          ],
          "tip": "Lukt inloggen niet, meld het meteen bij de trainer. Na de livegang gaan inlogproblemen via service@superp.nl."
        },
        {
          "id": "bo2",
          "titel": "Opdracht 2 · Verkooprelatie aanmaken",
          "intro": "Proces: van klant tot factuur. Doel: een verkooprelatie vastleggen en met vier ogen laten beoordelen.",
          "punten": [
            "Testgegevens: naam Trainingsklant [nr tweetal] B.V., profiel Organisatie, betaaltermijn 14 dagen",
            "Stap 1: persoon A stuurt een nieuwe verkooprelatie in met de testgegevens",
            "Stap 2: kies het juiste profiel",
            "Stap 3: persoon B zoekt de taak op en beoordeelt: klopt alles?",
            "Stap 4: keur goed, of stuur terug met een opmerking",
            "Stap 5: zoek de goedgekeurde verkooprelatie op en noteer het nummer",
            "Verwachte uitkomst: een goedgekeurde verkooprelatie, die je in alle volgende opdrachten gebruikt"
          ],
          "tip": "Alleen de backoffice registreert verkooprelaties. Bij een betaaltermijn langer dan 30 dagen beoordeelt ook de CFO. Een bankrekening is bij het aanmaken niet nodig."
        },
        {
          "id": "bo3",
          "titel": "Opdracht 3 · Klantovereenkomst aanmaken",
          "intro": "Proces: van klant tot factuur. Doel: een klantovereenkomst aanmaken met het juiste profiel en de juiste facturatie-instellingen.",
          "punten": [
            "Testgegevens: de verkooprelatie uit opdracht 2, administratie SUPERP TC, een profiel en cost center naar keuze (bijvoorbeeld STC-SAP SAP Core)",
            "Stap 1: persoon B maakt een klantovereenkomst aan en kiest het profiel",
            "Stap 2: koppel de verkooprelatie uit opdracht 2",
            "Stap 3: vul administratie, cost center en de facturatie-instellingen in",
            "Stap 4: vul een contact declaratie in",
            "Stap 5: stuur in; persoon A beoordeelt en keurt goed",
            "Verwachte uitkomst: een goedgekeurde klantovereenkomst met een nummer; noteer het voor opdracht 4"
          ],
          "tip": "Het profiel bepaalt hoe er gefactureerd wordt: Standaard is uurtje-factuurtje, Fixed price en Sprint gaan op termijn, SoW is een declaratiefactuur op uren. Het factuurvoorstel staat altijd aan; standaard is de lay-out met hoofdgroepering boekjaar, periode en medewerker, zonder specificatie."
        },
        {
          "id": "bo4",
          "titel": "Opdracht 4 · Plaatsing en prijsafspraak aanmaken",
          "intro": "Proces: van klant tot factuur. Doel: een consultant plaatsen op de klantovereenkomst, met prijsafspraak en de verplichte vrije velden.",
          "punten": [
            "Testgegevens: de klantovereenkomst uit opdracht 3, een testmedewerker met werkgever SUPERP TC, functie Consultant, 40 uur per week, basistarief € 120 per uur",
            "Stap 1: persoon A maakt een plaatsing aan op de klantovereenkomst uit opdracht 3",
            "Stap 2: kies de medewerker en vul functie, omschrijving en uren per week in",
            "Stap 3: vul contact plaatsing, contact declaratie en de vrije velden in: methode urenschrijven, soort medewerker en NEN / Niet-NEN",
            "Stap 4: leg de prijsafspraak vast met het basistarief",
            "Stap 5: stuur in; persoon B beoordeelt en keurt goed",
            "Verwachte uitkomst: een goedgekeurde plaatsing waarop uren geboekt kunnen worden; die gebruik je in opdracht 6"
          ],
          "tip": "Cost center, NEN / Niet-NEN en soort medewerker komen direct in de journaalpost terecht. Ligt de werkgever in een ander label dan de klantovereenkomst, dan ontstaat er een IC-factuur, altijd tegen het verkooptarief."
        },
        {
          "id": "bo5",
          "titel": "Opdracht 5 · Inkooprelatie en inkoopplaatsing (ZZP)",
          "intro": "Proces: van klant tot factuur, met een ZZP’er. Doel: een inkooprelatie en een inkoopplaatsing aanmaken onder dezelfde klantovereenkomst.",
          "punten": [
            "Testgegevens: een ZZP-medewerker per tweetal, betaalvoorwaarde 35 dagen, inkoopprijs € 90 per uur, verkooptarief € 120 per uur",
            "Stap 1: persoon B maakt de inkooprelatie aan voor het bedrijf van de ZZP’er",
            "Stap 2: maak een inkoopplaatsing op de klantovereenkomst uit opdracht 3",
            "Stap 3: vul de vrije velden in: methode urenschrijven, soort medewerker en NEN / Niet-NEN",
            "Stap 4: leg in de prijsafspraak de inkoopprijs en het verkooptarief vast",
            "Stap 5: kies persoon A als verantwoordelijke en stuur in; A beoordeelt",
            "Verwachte uitkomst: twee plaatsingen onder één klantovereenkomst: een gewone en een inkoopplaatsing"
          ],
          "tip": "De inkooprelatie wordt beoordeeld door Financieel management. De verantwoordelijke kiest of er een modelovereenkomst komt; dan volgt ondertekening door directie en ZZP’er. De ZZP’er stuurt geen factuur: AFAS maakt de inkoopfactuur (selfbilling)."
        },
        {
          "id": "bo6",
          "titel": "Opdracht 6 · Uren goedkeuren en factureren",
          "intro": "Proces: van gewerkt uur tot factuur. Doel: uren door de goedkeuringsroute halen en via het declaratiefactuurvoorstel factureren.",
          "punten": [
            "Testgegevens: de plaatsing uit opdracht 4, 40 uur; verwacht bedrag 40 × € 120 = € 4.800 exclusief btw",
            "Stap 1: boek uren op de plaatsing uit opdracht 4",
            "Stap 2: keur de uren goed als leidinggevende",
            "Stap 3: keur de uren goed als flexadministratie",
            "Stap 4: maak het declaratiefactuurvoorstel",
            "Stap 5: controleer: klopt de klant, het tarief, het aantal uren en de verzamelmethode?",
            "Stap 6: maak de factuur en verstrek hem",
            "Verwachte uitkomst: een factuur van € 4.800 exclusief btw aan je eigen trainingsklant"
          ],
          "tip": "Bij Regie en Intern beoordeelt de teamleader de uren, bij Fixed price, Sprint en SoW de interne projectleider. Het factuurvoorstel is de bak vóór de echte facturatie. Wijkt het bedrag af, controleer dan de plaatsing en de prijsafspraak."
        }
      ]
    },
    {
      "id": "leidinggevenden",
      "titel": "Leidinggevenden",
      "doelgroep": "Voor leidinggevenden",
      "links": [
        {
          "titel": "Open de InSite-testomgeving",
          "url": "https://36410.insitetest.afas.online/test1/",
          "toelichting": "Hier voer je de opdrachten uit."
        }
      ],
      "concept": false,
      "sessies": [
        {
          "id": "leidinggevenden-15dec",
          "datum": "2026-12-15",
          "dagdeel": "avond",
          "start": "18:00"
        },
        {
          "id": "leidinggevenden-17dec",
          "datum": "2026-12-17",
          "dagdeel": "avond",
          "start": "18:00"
        }
      ],
      "onderdelen": [
        {
          "id": "lo0",
          "titel": "Opdracht 1 · Inloggen op InSite",
          "intro": "Proces: basis. Doel: inloggen op InSite, zodat je de rest van de avond kunt meedoen.",
          "punten": [
            "Stap 1: ben je nog ingelogd in een andere AFAS-omgeving? Log daar dan eerst helemaal uit, voordat je je registreert",
            "Stap 2: klik bovenaan deze pagina op Open de InSite-testomgeving",
            "Stap 3: heb je nog geen AFAS Online-account? Maak er dan een aan met je werkmailadres",
            "Stap 4: log in en gebruik de Pocket-app voor de tweestapsverificatie",
            "Verwachte uitkomst: je bent ingelogd op InSite en ziet de pagina HRM voor leidinggevenden"
          ],
          "tip": "Lukt inloggen niet, meld het meteen bij de trainer. Na de livegang gaan inlogproblemen via service@superp.nl."
        },
        {
          "id": "lo1",
          "titel": "Opdracht 2 · Urenstaat boeken en beoordelen (demo)",
          "intro": "Proces: van gewerkt uur tot betaalde factuur. Thijs laat dit zien: eerst hoe een medewerker uren boekt, daarna wat jij als teamleader ziet om goed te keuren. Je doet dit niet zelf.",
          "punten": [
            "Demo deel 1: zo boekt een medewerker uren en onkosten, en voegt hij bij de laatste urenstaat van de maand de getekende urenstaat toe",
            "Demo deel 2: zo vind je als teamleader de urenstaat in je taken",
            "Demo deel 3: dit controleer je: kloppen de uren en de dagen, zijn de onkosten terecht en compleet, is de getekende urenstaat bijgevoegd als de plaatsing dat vraagt",
            "Demo deel 4: goedkeuren, of afkeuren met een toelichting zodat de urenstaat terug gaat naar de medewerker",
            "Bespreekpunt: wat gebeurt er met de factuur als een urenstaat blijft liggen?",
            "Verwachte uitkomst: je weet hoe uren geboekt worden en wat je controleert voordat je een urenstaat goedkeurt"
          ],
          "tip": "Bij projectgroep Regie en Intern beoordeelt de teamleader de urenstaat, bij Fixed Price, Sprints en SoW de interne projectleider. Daarna volgen, afhankelijk van het permissieschema, de Flex administratie en de klant."
        },
        {
          "id": "lo2",
          "titel": "Opdracht 3 · Verlofaanvraag beoordelen",
          "intro": "Proces: verlof. Doel: een verlofaanvraag van je team goedkeuren en zien wat er daarna gebeurt.",
          "punten": [
            "Testgegevens: de verlofaanvraag van een medewerker uit je team die voor je klaarstaat",
            "Stap 1: open als leidinggevende de verlofaanvraag",
            "Stap 2: keur de aanvraag goed",
            "Stap 3: controleer of het verlof is geregistreerd en het saldo is bijgewerkt",
            "Verwachte uitkomst: het verlof staat geregistreerd, het saldo is bijgewerkt en de medewerker heeft een taak ter info ontvangen"
          ],
          "tip": "Ook intrekkingen en verlofreeksen komen bij jou of je vervanger ter beoordeling. Let op: commentaar toevoegen en op Bevestigen klikken keurt de aanvraag meteen goed."
        },
        {
          "id": "lo4",
          "titel": "Opdracht 4 · Mutaties bekijken en starten",
          "intro": "Proces: doorstroom. Doel: weten welke mutaties je als leidinggevende zelf start, en er één starten.",
          "punten": [
            "Testgegevens: een medewerker uit je team",
            "Stap 1: open de mutaties die je zelf start: functie of afdeling wijzigen, salaris wijzigen en contract verlengen",
            "Stap 2: bekijk per mutatie welke gegevens je invult",
            "Stap 3: start zelf een functie- of afdelingswijziging voor een medewerker uit je team en stuur hem in",
            "Verwachte uitkomst: je weet welke mutaties je zelf start en wat je daarvoor nodig hebt; de functie- of afdelingswijziging staat ter beoordeling bij HR admin"
          ],
          "tip": "Na jou beoordelen HR admin, HR lead (controle document) en de CFO; daarna ondertekenen de craft leader en de medewerker."
        },
        {
          "id": "lo5",
          "titel": "Opdracht 5 · Uit dienst (demo)",
          "intro": "Proces: uitstroom. De trainer laat zien hoe je een opzegging van een medewerker beoordeelt, en hoe je zelf een medewerker uit dienst meldt. Je doet dit niet zelf.",
          "punten": [
            "Demo deel 1: de opzegging van een medewerker staat als taak klaar bij de leidinggevende, die hem beoordeelt en goedkeurt",
            "Demo deel 2: de leidinggevende meldt zelf een medewerker uit dienst, als het vertrek uitgaat van de werkgever",
            "Demo deel 3: wat er daarna gebeurt: HR admin, HR lead, CFO, de ondertekening en het exitgesprek",
            "Na de demo weet je: waar je een opzegging van je team beoordeelt, hoe je zelf iemand uit dienst meldt en wat er daarna gebeurt"
          ],
          "tip": "Normaal meldt de medewerker zich zelf uit dienst en beoordeel jij de opzegging. Daarna volgen HR admin, HR lead, CFO en de ondertekening. Na afloop start HR het exitgesprek en krijg jij een taak ter info."
        }
      ]
    }
  ]
};
