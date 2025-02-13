---
title: Rooms
---
# Rooms
**TODO:** Beschrijf hier welke *Rooms* er allemaal in het spel zullen voorkomen en hoe deze met elkaar verbonden zijn. Is een *Item* nodig om een ruimte in te komen? Beschrijf dat dan hier en/of link naar relevante andere *game objecten*/onderdelen in je documentatie.


```mermaid
flowchart TD
    A(Start) --> B["Beginkamer: De gevangene wordt wakker<br>(Item: Code nodig)"]
    B -->|Zoek aanwijzingen| C["Onderzoeksruimte: Verzamel ingrediënten<br>(Speler leert dat 3 items nodig zijn)"]
    
    %% Terug naar Beginkamer voor eerste ingrediënt
    C -->|Nu mogelijk: Zoek 1e ingrediënt| B1["Beginkamer: Vind eerste ingrediënt"]
    B1 -->|Breng ingrediënt terug| C

    %% Zoek de overige ingrediënten
    C -->|Zoek 1 ingrediënt + koffiebeker| D["Lounge: Vind koffiebeker + 2de ingrediënt"]
    C -->|Zoek 1 ingrediënt| E["Opslagruimte: Vind laatste ingrediënt"]
    D -->|Breng ingrediënt terug| C
    E -->|Breng ingrediënt terug| C

    %% Drankje maken en bewaker passeren
    C -->|Geef ingrediënten en krijg drankje| F["Gang met bewaker: Gebruik drankje<br>(Doorzoek bewaker voor sleutel)"]
    F -->|Gebruik sleutel| G["Uitgang: Ontsnapping!<br>(Speler spreekt met zijn moeder)"]
    G --> H(Stop)

```
