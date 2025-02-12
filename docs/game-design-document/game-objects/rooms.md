---
title: Rooms
---
# Rooms
In ons spel zullen er **4 kamers** aanwezig zijn waarin je kunt komen.

### 🔹 1. De Ontwaakruimte (Beginkamer):
- **Omschrijving:** Een kamer met een bed, monitoren en een bureau vol met documenten en papieren. 
- **Beschrijving:** Het verhaal begint in deze kamer. Hier wordt de speler plotseling in wakker en besluit om rond te gaan zoeken naar informatie waarom hij in deze kamer is of naar items om weg te komen. 
- **Interacties:**  
  - **`EXAMINE`**: De speler onderzoekt de documenten op het bureau naar een *code* waarmee de deur open gemaakt kan worden van de volgende kamer.
- **Items:**  
  - **`PAPIERTJE`**: Bij het rondkijken van de documenten vindt de speler een papiertje met een pincode. Waarvoor deze gebruikt kan worden is nog niet zeker. Het enige wat wel zeker is, is de code "XXX-XXX".

### 🔹 2. De Onderzoeksruimte (Tussenruimte):
- **Omschrijving:** Een laboratorium gevuld met apparatuur, glaswerk en allerlei experimenten. Er is een *Labassistente* aanwezig die aan het werk is aan een nieuw recept. 
- **Beschrijving:** De volgende kamer waar de speler moet komen is de onderzoeksruimte. Om binnen te komen moet de code van de vorige kamer worden ingevuld. Eenmaal binnen komt de speler in contact met de labassistente, waarna hij een interactie met haar aan kan gaan. 
- **Interacties:**  
  - **`EXAMINE`**: De speler onderzoekt de documenten op het bureau naar een *code* waarmee de deur open gemaakt kan worden van de volgende kamer.
  - **`TALK`**: De speler is in staat om met de *Labassistente* te interacteren om zo meer informatie te weten te komen over zijn uitweg. 
- **Items:**  
  - **`POTION`**: Bij een interactie met de *Labassistente* kan een potion worden ontvangen. 
  - **`LAPTOP`**: Bij het onderzoeken van de onderzoeksruimte vindt je eindelijk de laptop van de professor. Je besluit om rond te gaan kijken in de bestanden en vindt een "exit-access-code.txt" file. Hierin vindt je de codes van alle deueren, inclusief de uitgang. 

### 🔹 3. Gang met bewaker (Tussenruimte):
- **Omschrijving:** Een hal dat verderop ligt van alle andere kamers hiervoor. Er is een deur waar bovenop "EXIT" staat. Alleen één probleem; de bewaker. Het lijkt alsof de bewaker geen motief heeft om weg te gaan. 
- **Beschrijving:** Na de interactie met de *Labassistente* en het bemachtigen van de **code** en **potion** komt de speler eindelijk met zijn plan; De potion moet hij gooien op de bewaker, waarna hij verdwijnt. Nu kan de toegangscode worden ingevuld op de deur waarna de speler eindelijk vrij is. 
- **Interacties:**  
  - **`THROW POTION`**: Alleen in dezse kamer is deze actie mogelijk. De speler gooit de potion op de bewaker. 
- **Items:**  
  - **`EXAMINE`**: Nadat de potion is gegooid en de bewaker is verdwenen. Moet alleen nog de code worden ingevuld. Dit doet de speler door te onderzoeken. Daarna kan de code ingevuld worden die in de "exit-access-code.txt" file was gevonden. 


### 🔹 4. De uitgang (Eindkamer):
- **Omschrijving:**: Een kleine ruimte met een beveiligde deur die leidt naar de buitenwereld. Het is het laatste obstakel voordat de speler zijn vrijheid terugkrijgt.
- **Beschrijving:** De laatste ruimte in het spel. De speler is nu eindelijk vrij. 

--- 
#### Flowchart
```mermaid
flowchart LR
      A(Start):::start --> beginkamer["Beginkamer: De gevangene wordt wakker"]
    beginkamer -->|Zoek aanwijzingen| onderzoeksruimte["Onderzoeksruimte: Een ontsnap voorbereiden"]
    onderzoeksruimte -->|Maak een potion en vind een code| beveiligde_hal["Beveiligde Hal: De bewaker uitschakelen"]
    beveiligde_hal -->|Gebruik de potion en kraak de code| uitgang["Uitgang: Ontsnapping!"]
    uitgang --> B(Stop):::stop

```
