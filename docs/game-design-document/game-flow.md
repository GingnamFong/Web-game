---
title: Game flow
---
# Game flow
**TODO:** Beschrijf hier hoe alle *game objects* uiteindelijk leiden tot het uitspelen van het spel, of naar meerdere eindes. Doe dit middels een of meerdere [*Puzzle Dependency Chart*](https://grumpygamer.com/puzzle_dependency_charts/). Hiervoor kan de tool [Puzzlon](https://adventuron.io/puzzlon/) gebruikt worden (aangeraden*), maar het kan ook met een [Mermaid flowchart diagram](https://mermaid.js.org/syntax/flowchart.html). Maak daarnaast middels een Mermaid flowchart diagram een duidelijke kaart van hoe de verschillende *rooms* met elkaar verbonden zijn.

\* Aangeraden omdat het goed overweg kan met (zeer) grote diagrammen. Plaats zowel de code als de geëxporteerde SVG's op deze pagina.

Hoe onze *game objects* uiteindelijk leiden tot het uitspelen van het spel staat hieronder beschreven.

Ons spel heeft in kwestie **3** puzzels en uitdagingen om de laboratorium te ontsnappen. De speler wordt uitgedaagd om door de verschillende kamers heen te gaan, en met gegeven instructies, kan de speler deze items bemachtigen.

Onze puzzels zijn uitgewerkt in een [*Puzzle Dependency Chart*](https://grumpygamer.com/puzzle_dependency_charts/). Bij een puzzle dependecy chart stopt de chart bij het bereiken van het objectief van die kamer. 

--- 
### #1

De speler voor het binnentreden van kamer #2 een code nodig. Deze code kan gevonden worden door de bureau te examinen in de beginkamer. Hier kan een plakbriefje worden gevonden met een code van de deur. 

De schets van deze puzzel ziet er als volgt uit.

![](/docs/documentatie/grafieken/HEIC_to_PNG_Conversion.png)

Uitgewerkt in mermaid krijgen we het  volgende;

```mermaid
graph LR;
    A[Beginamer #1] --> B[Onderzoek de beginkamer];
    B --> C[Vind code voor deur op bureau];
    C --> D[Open deur];
```

--- 

### 2

Het tweede puzzel in ons verhaal loopt verder wanneer de speler kamer #2 binnenkomt en een interactie aangaat met de assistent die daar werkt. In het kort vertelt hij dat hij bezig is met een drankje en wilt de speler best een deel van dit drankje geven als hij de assistent kan helpen om op zoek te gaan naar de benodigde ingredienten voor dit drankje. 

De schets van deze puzzel ziet er als volgt uit.

![](/docs/documentatie/grafieken/HEIC_to_PNG_7471.png)

Uitgewerkt in mermaid krijgen we het  volgende;

```mermaid
graph LR;
    A[Ontvang instructies van assistent] --> B1[Zoek in kamer #1];
    A --> B2[Vind ingredient #1];
    A --> B3[Zoek in kamer #3];
    A --> B4[Zoek in kamer #4];
    
    B1 --> C1[Vind ingrediënt #1];
    B2 --> C2[Vind ingrediënt #2];
    B3 --> C3[Vind ingrediënt #3];
    B4 --> C4[Vind ingrediënt #4];
    
    C1 --> D1[Breng naar assistent];
    C2 --> D2[Vindt ingredient #3];
    C3 --> D1;
    C4 --> D1;
    
    D2 --> D1
    D1 --> E[Ontvang slaapdrankje];
```

--- 

### #3

Onze laatste puzzel is wanner de speler het slaapdrankje officieel heeft bemachtigd. Toch betekent dat niet dat de weg naar de uitgang is verzekerd. In de grafiek hieronder is het volgende te zien.

De speler kan een interactie voeren met de beveiliger waarna de beveiliger laat weten dat hij best wel zin heeft in een bakje koffie. De speler kan in de lounge opzoek gaan naar een beker en koffie maken. Vervolgens heeft de speler 2 opties

-> De speler mixt het slaapdrankje met de gemaakte koffie.
-> De speler maakt koffie

Bij benadering van de bewaker met optie 1 heeft de speler de bewaker succesvol uitgeschakeld waarna hij de sleutels nog van de beveiliger moet vinden om zo de deur te openen.

Bij benadering van de bewaker met optie 2 heeft de speler koffie gegeven aan de bewaker. De bewaker drinkt deze koffie en bedankt de speler voor de koffie. De speler moet dan opnieuw aan koffie zien te komen en proberen uit te vogelen hoe hij zijn uitweg moet vinden.

![](/docs/documentatie/grafieken/HEIC_to_PNG_Conversion__2_.png)

```mermaid
%% Flowchart van de derde afbeelding %%
graph TD;
    A[Vind beker] --> B[Maak koffie];
    B -->|1. Mix slaapdrankje in koffie| C[Mix slaapdrankje in koffie];
    B -->|2. Interactie met bewaker| D[Interactie met bewaker];
    
    C --> E[Schakel bewaker uit];
    E --> G[Uitgang];
    
    D --> F[Bewaker drinkt koffie];

```
