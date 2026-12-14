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
     Per onderdeel mogelijk: titel, duur (minuten), intro, punten [..], afas [menupaden], tip.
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
      "concept": false,
      "sessies": [
        {
          "id": "hr",
          "datum": "2026-12-15",
          "dagdeel": "overdag",
          "start": "09:00"
        }
      ],
      "onderdelen": [
        {
          "id": "ho1",
          "titel": "Opdracht 1 · Onboarden via het sollicitantenportal",
          "intro": "Proces: instroom. Doel: een nieuwe vaste medewerker van sollicitant tot medewerker in Profit brengen, en zien welke taken HR onderweg krijgt. De stagiair doen we daarna als variant.",
          "punten": [
            "Testgegevens: een nieuwe medewerker die je zelf verzint, bij een werkgever naar keuze",
            "Stap 1: start in InSite het profiel Onboarden vaste medewerker en vul de basisgegevens in",
            "Stap 2: doorloop als sollicitant het sollicitantenportal via de uitnodiging en lever BSN, ID-bewijs en IBAN aan",
            "Stap 3: beoordeel als HR-admin de persoonlijke gegevens en voer de controle identiteitsverificatie uit",
            "Stap 4: controleer dat de contactpersoon in noodgevallen en de verklaring loonheffing automatisch zijn goedgekeurd",
            "Stap 5: de trainer keurt goed als CFO; volg daarna het maken en ondertekenen van de arbeidsovereenkomst",
            "Stap 6: controleer in Profit het contract, de functie, het rooster en het salaris",
            "Variant stagiair: start het profiel Onboarden stagiair en bespreek wat er anders gaat dan bij een vaste medewerker",
            "Verwachte uitkomst: de medewerker staat in Profit met contract, functie, rooster en salaris, en de arbeidsovereenkomst staat in het dossier"
          ],
          "afas": [
            "InSite / HRM: onboarden starten en taken beoordelen",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Consultants onboard je altijd vanuit HRM, niet vanuit het Flex-portaal. Noteer de naam van je nieuwe medewerker: je kunt hem in de volgende opdrachten gebruiken."
        },
        {
          "id": "ho2",
          "titel": "Opdracht 2 · Contract verlengen en naar onbepaalde tijd",
          "intro": "Proces: doorstroom. Doel: een aflopend contract verlengen vanuit het signaal, en een tijdelijk contract omzetten naar onbepaalde tijd.",
          "punten": [
            "Testgegevens: een medewerker naar keuze met een tijdelijk contract; de trainer heeft een signaal einde contract klaargezet",
            "Stap 1: open de taak Beoordelen aflopend contract en kies voor verlengen",
            "Stap 2: beoordeel als HR-admin de nieuwe einddatum en contractgegevens",
            "Stap 3: de trainer doet de controle van het document als HR-lead, het akkoord als CFO en de ondertekening als Craft Leader en medewerker",
            "Stap 4: controleer in Profit de nieuwe contractregel en in het dossier het document",
            "Stap 5: herhaal bij een tweede medewerker, nu met een contract voor onbepaalde tijd",
            "Verwachte uitkomst: beide medewerkers hebben een nieuwe contractregel met de juiste ingangsdatum, en het ondertekende document staat in het dossier"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker (tabblad Contract)"
          ],
          "tip": "Een verlenging is een nieuwe contractregel binnen hetzelfde dienstverband, geen nieuw dienstverband. Bij een nieuwe contractregel maakt Profit automatisch een nieuwe salarisregel aan."
        },
        {
          "id": "ho3",
          "titel": "Opdracht 3 · Rooster en functie wijzigen",
          "intro": "Proces: doorstroom. Doel: een rooster- en een functiewijziging beoordelen en controleren dat ze goed in Profit staan.",
          "punten": [
            "Testgegevens: twee medewerkers naar keuze; de trainer heeft voor de een een roosterwijziging en voor de ander een functiewijziging klaargezet",
            "Stap 1: beoordeel de roosterwijziging als HR-admin",
            "Stap 2: volg de verdere route tot en met de ondertekening (de trainer doet de stappen van HR-lead, CFO en Craft Leader)",
            "Stap 3: controleer in Profit de nieuwe roosterregel",
            "Stap 4: doe hetzelfde voor de functiewijziging en controleer ook het functietype (Consultant, Overhead of Sales)",
            "Bespreekpunt: een roosterwijziging met hetzelfde aantal uren wordt automatisch goedgekeurd; alleen andere thuiswerkdagen beoordeelt de leidinggevende",
            "Bespreekpunt: andere taken uit selfservice die bij HR binnenkomen, zoals een adreswijziging en een werkgeversverklaring",
            "Verwachte uitkomst: de nieuwe rooster- en functieregel staan met de juiste ingangsdatum in Profit en het document staat in het dossier"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker (tabbladen Rooster en Functie)"
          ],
          "tip": "Het functietype bepaalt welke declaraties iemand mag doen. Zie je een functie niet in de keuzelijst, dan is die niet gekoppeld aan de werkgever van de medewerker."
        },
        {
          "id": "ho4",
          "titel": "Opdracht 4 · Salaris en looncomponenten",
          "intro": "Proces: salaris. Doel: een salariswijziging en verschillende soorten looncomponenten vastleggen, zodat ze goed in de verloning komen.",
          "punten": [
            "Testgegevens: een medewerker naar keuze; voor de uurbonus een medewerker van SynTouch of Interdobs",
            "Stap 1: leg een salarisverhoging vast als nieuwe salarisregel met ingangsdatum",
            "Stap 2: leg het mobiliteitsbudget vast als vaste looncomponent",
            "Stap 3: leg een uurbonus vast als variabele looncomponent voor één periode",
            "Stap 4: leg een eenmalige bonus vast",
            "Stap 5: controleer per mutatie de ingangsdatum of periode",
            "Verwachte uitkomst: de nieuwe salarisregel en de drie looncomponenten staan bij de medewerker, met de juiste datum of periode"
          ],
          "afas": [
            "HRM / Medewerker / Medewerker (tabblad Salaris)",
            "HRM / Medewerker / Medewerker (tabblad Looncomponenten) (controleren)",
            "Salarisadministratie / Mutaties / Variabele looncomponenten (controleren)"
          ],
          "tip": "De uurbonus geldt alleen bij SynTouch en Interdobs. Een vaste looncomponent loopt door tot je hem beëindigt; een variabele geldt alleen voor de periode waarin je hem vastlegt."
        },
        {
          "id": "ho5",
          "titel": "Opdracht 5 · Leaseauto en leasefiets",
          "intro": "Proces: mobiliteit. Doel: een vervoermiddel aanmaken, aan een medewerker koppelen en wisselen, en de bijtelling en eigen bijdrage controleren.",
          "punten": [
            "Testgegevens: een medewerker naar keuze, een leaseauto en een leasefiets die je zelf aanmaakt",
            "Stap 1: maak in InSite een leaseauto aan bij de leasemaatschappij van de werkgever van de medewerker",
            "Stap 2: koppel de leaseauto aan de medewerker met een ingangsdatum",
            "Stap 3: controleer de bijtelling en de eigen bijdrage",
            "Stap 4: wissel de medewerker naar een andere leaseauto: beëindig de oude koppeling en koppel de nieuwe",
            "Stap 5: maak een leasefiets aan en koppel die aan een medewerker; controleer ook hier de bijtelling",
            "Verwachte uitkomst: de medewerker heeft op elk moment één gekoppelde leaseauto zonder overlap, en bijtelling en eigen bijdrage kloppen"
          ],
          "afas": [
            "InSite / Personeelsadministratie / Mobiliteit (controleren)",
            "HRM / Medewerker / Medewerker (controleren)"
          ],
          "tip": "Leasemaatschappijen zijn per werkgever vastgelegd. Een leaseauto in het buitenland is onbelast voor TC, Interdobs en Powerdobs, en met bijtelling voor SynTouch en Blueberry."
        },
        {
          "id": "ho6",
          "titel": "Opdracht 6 · Verlof",
          "intro": "Proces: verlof. Doel: de verloftaken van HR uitvoeren: ouderschapsverlof beoordelen, een verlofcorrectie maken en de collectieve verlofboeking beheren.",
          "punten": [
            "Testgegevens: een medewerker naar keuze; de trainer heeft een aanvraag ouderschapsverlof klaargezet",
            "Stap 1: beoordeel de aanvraag ouderschapsverlof en controleer dat het kind bij de medewerker bekend is",
            "Stap 2: boek met een verlofcorrectie een kwaaldag af bij een medewerker",
            "Stap 3: controleer bij een medewerker de collectieve verlofboeking voor de dag na Hemelvaart",
            "Stap 4: verwijder die boeking bij één medewerker en controleer dat het saldo herstelt",
            "Verwachte uitkomst: het ouderschapsverlof is goedgekeurd, de kwaaldag is afgeboekt en het saldo herstelt na het verwijderen van de collectieve boeking"
          ],
          "afas": [
            "InSite / HRM: taken Personeelsadministratie",
            "HRM / Medewerker / Medewerker (tabblad Verlofcorrectie)"
          ],
          "tip": "Ouderschapsverlof hangt af van het kind dat de medewerker zelf heeft toegevoegd. Kwaaldagen: 5 per jaar (pro rata); het restant gaat aan het eind van het jaar naar bovenwettelijk verlof."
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
            "Stap 2: volg de route tot en met de ondertekening (de trainer doet de stappen van HR-lead, CFO en Craft Leader)",
            "Stap 3: pak de taak voor het exitgesprek op, start het profiel Exitgesprek en upload een verslag",
            "Stap 4: start de transitievergoeding, of controleer dat de uitdienst-workflow hem heeft gestart, en volg de taak naar CFO en salarisverwerking",
            "Stap 5: beëindig de koppeling met de leaseauto of leasefiets per de datum uit dienst",
            "Verwachte uitkomst: de medewerker staat uit dienst, het exitgesprek en het uitdienstdocument staan in het dossier, de transitievergoeding is gestart en het vervoermiddel is ontkoppeld"
          ],
          "afas": [
            "InSite / HRM: uit dienst melden",
            "HRM / Medewerker / Uit dienst"
          ],
          "tip": "Een verkeerde datum uit dienst kun je niet direct wijzigen: haal de datum uit dienst weg op het laatste contract, herstel de einddatum en meld de medewerker opnieuw uit dienst."
        },
        {
          "id": "ho9",
          "titel": "Opdracht 9 · Overstap naar een andere werkgever",
          "intro": "Proces: instroom en uitstroom samen. Doel: een medewerker laten overstappen naar een andere werkgever binnen de groep.",
          "punten": [
            "Testgegevens: een medewerker naar keuze die nog in dienst is, een andere dan in de eerdere opdrachten",
            "Stap 1: start in InSite het onboarden bij de nieuwe werkgever voor deze medewerker",
            "Stap 2: AFAS herkent dat de medewerker al bestaat en maakt eerst een uitdienstmelding voor het huidige dienstverband aan",
            "Stap 3: handel de uitdienstmelding af zoals in opdracht 8",
            "Stap 4: rond daarna het onboarden bij de nieuwe werkgever af zoals in opdracht 1",
            "Stap 5: controleer in Profit dat het oude dienstverband is beëindigd en het nieuwe aansluitend begint",
            "Verwachte uitkomst: de medewerker heeft één beëindigd dienstverband bij de oude werkgever en een nieuw dienstverband bij de nieuwe werkgever, zonder gat ertussen"
          ],
          "afas": [
            "InSite / HRM: onboarden starten",
            "HRM / Medewerker / Medewerker"
          ],
          "tip": "Laat het nieuwe dienstverband aansluiten op de datum uit dienst bij de oude werkgever, zodat er geen gat ontstaat."
        },
        {
          "id": "ho10",
          "titel": "Opdracht 10 · Functie aanmaken en leidinggevende wijzigen",
          "intro": "Proces: basisgegevens. Doel: het functiehuis en het organigram bijhouden, omdat die bepalen wat medewerkers mogen en bij wie taken terechtkomen.",
          "punten": [
            "Testgegevens: een functie die je zelf verzint, bij een werkgever naar keuze, en een eenheid naar keuze in het organigram",
            "Stap 1: maak een nieuwe functie aan in het functiehuis en geef hem een type (Consultant, Overhead of Sales)",
            "Stap 2: koppel de functie aan de werkgever en controleer dat hij in de keuzelijst bij een medewerker verschijnt",
            "Stap 3: wijzig in het organigram de leidinggevende van een eenheid",
            "Stap 4: controleer bij een medewerker in die eenheid wie nu de leidinggevende is",
            "Verwachte uitkomst: de nieuwe functie is te kiezen bij medewerkers van die werkgever, en taken van medewerkers in de eenheid gaan naar de nieuwe leidinggevende"
          ],
          "afas": [
            "HRM / Organisatie / Organigram",
            "HRM / Beheer / Functies (controleren)"
          ],
          "tip": "Een functie zonder type kan declareren blokkeren. Rapportage en sturing gebeuren op Craft-niveau: een medewerker in de verkeerde eenheid komt ook in de verkeerde rapportage."
        },
        {
          "id": "ho11",
          "titel": "Opdracht 11 · Overzichten",
          "intro": "Proces: rapportage. Doel: weten waar je de overzichten van verlofsaldi, verzuim en leaseauto's vindt, en wat ze laten zien.",
          "punten": [
            "Testgegevens: geen; je bekijkt de overzichten voor de hele groep of een werkgever naar keuze",
            "Stap 1: open het overzicht van de verlofsaldi en zoek een medewerker uit de eerdere opdrachten op",
            "Stap 2: open het verzuimoverzicht en zoek het verzuim uit opdracht 7 terug",
            "Stap 3: open het overzicht van de leaseauto's en zoek de koppelingen uit opdracht 5 terug",
            "Stap 4: filter of selecteer op een werkgever en een eenheid",
            "Verwachte uitkomst: je vindt elk overzicht terug en ziet je eigen mutaties van vandaag erin"
          ],
          "afas": [
            "InSite / HRM: overzichten verlof en verzuim (controleren)",
            "InSite / Personeelsadministratie / Mobiliteit (controleren)",
            "Profit: analyses verlof en verzuim (controleren)"
          ],
          "tip": "Bespreek welke overzichten je wekelijks of maandelijks wilt bekijken."
        }
      ]
    },
    {
      "id": "backoffice",
      "titel": "Backoffice",
      "doelgroep": "Voor de backoffice",
      "concept": true,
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
          "id": "b1",
          "titel": "Werken in AFAS Profit en InSite"
        },
        {
          "id": "b2",
          "titel": "Relaties en opdrachtgevers"
        },
        {
          "id": "b3",
          "titel": "Plaatsingen en opdrachten"
        },
        {
          "id": "b4",
          "titel": "Urenverwerking"
        },
        {
          "id": "b5",
          "titel": "Facturatie"
        },
        {
          "id": "b6",
          "titel": "Rapportages"
        }
      ]
    },
    {
      "id": "leidinggevenden",
      "titel": "Leidinggevenden",
      "doelgroep": "Voor leidinggevenden",
      "concept": true,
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
          "id": "l1",
          "titel": "Je InSite-omgeving"
        },
        {
          "id": "l2",
          "titel": "Taken en signalen"
        },
        {
          "id": "l3",
          "titel": "Verlof en verzuim van je team"
        },
        {
          "id": "l4",
          "titel": "Uren en declaraties accorderen"
        },
        {
          "id": "l5",
          "titel": "Gegevens van je team inzien"
        }
      ]
    }
  ]
};
