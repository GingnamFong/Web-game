---
title: Rooms
---
# Rooms
**TODO:** Beschrijf hier welke *Rooms* er allemaal in het spel zullen voorkomen en hoe deze met elkaar verbonden zijn. Is een *Item* nodig om een ruimte in te komen? Beschrijf dat dan hier en/of link naar relevante andere *game objecten*/onderdelen in je documentatie.


```mermaid
flowchart LR
      A(Start):::start --> beginkamer["Beginkamer: De gevangene wordt wakker"]
    beginkamer -->|Zoek aanwijzingen| onderzoeksruimte["Onderzoeksruimte: Een ontsnap voorbereiden"]
    onderzoeksruimte -->|Maak een potion en vind een code| beveiligde_hal["Beveiligde Hal: De bewaker uitschakelen"]
    beveiligde_hal -->|Gebruik de potion en kraak de code| uitgang["Uitgang: Ontsnapping!"]
    uitgang --> B(Stop):::stop

```
