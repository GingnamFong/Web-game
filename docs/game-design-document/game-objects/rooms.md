---
title: Rooms
---
# Rooms
In ons spel zullen er **6 kamers** aanwezig zijn waarin je kunt komen.

### 🔹 1. De Ontwaakruimte (Beginkamer):
- **Omschrijving:** Een kamer met een bed, monitoren en een bureau vol met documenten en papieren. 
- **Beschrijving:** Het verhaal begint in deze kamer. Hier wordt de speler plotseling in wakker en besluit om rond te gaan zoeken naar informatie waarom hij in deze kamer is of naar items om weg te komen. 
- **Interacties:**  
  - **`EXAMINE`**: De speler onderzoekt de documenten op het bureau naar een *pincode* waarmee de deur open gemaakt kan worden van de volgende kamer.
- **Items:**  
  - **`PAPIERTJE`**: Bij het rondkijken van de documenten vindt de speler een papiertje met een pincode. Waarvoor deze gebruikt kan worden is nog niet zeker. 

### 🔹 2. De Onderzoeksruimte:
- **Omschrijving:** Een laboratorium gevuld met apparatuur, glaswerk en allerlei experimenten. Er is een *Labassistent* aanwezig die aan het werk is aan een nieuw recept.
- **Beschrijving:** De volgende kamer waar de speler moet komen is de onderzoeksruimte. Om binnen te komen is een code nodig die in de beginkamer gevonden moet worden. Zonder code is er geen toegang. Eenmaal binnen komt de speler in contact met de labassistente, waarna hij een interactie met haar aan kan gaan.
- **Interacties:**
    - **`TALK`**: De speler is in staat om met de *Labassistent* te interacteren om zo meer informatie te weten te komen over zijn uitweg.

### 🔹 3. De Lounge:
- **Omschrijving:** Een oude, verlaten ruimte met zitplaatsen. Allerdaagse apparatuur kan hier gevonden worden.
- **Beschrijving:** In de lounge kan de speler **koffiebonen** vinden dat noodzakelijk is voor het slaapdrankje en een **koffiebeker**.
- **Interacties:**
    - **`TAKE`**: Zowel de koffiebonen als de koffiebeker kunnen door de speler worden meegenomen.

### 🔹 4. De Opslagruimte:
- **Omschrijving:** Een ruimte met allerlei kabines met labels. Hier worden allerlei ingredienten opgeslagen dat voor experimenten misschien nodig zouden zijn.
- **Beschrijving:** In de opslagruimte kan de speler **kaneel** & **lavendel** vinden.
- **Interacties:**
    - **`TAKE`**: Zowel kaneel als lavendel kunnen door de speler worden meegenomen.

### 🔹 5. Gang met bewaker (Tussenruimte):
- **Omschrijving:** Een hal dat verderop ligt van alle andere kamers hiervoor. Er is een deur waar bovenop "EXIT" staat. Alleen één probleem; de bewaker. Het lijkt alsof de bewaker geen motief heeft om weg te gaan.
- **Beschrijving:** Na het hebben bemachtigen van een slaapdrankje **en** een koffiebeker kan de bewaker worden uitgeschakeld. Door een interactie met de beveiliger kom je erachter dat hij de hele dag heeft moeten werken en dat hij best wel zin heeft in koffie. Jij kan in de lounge koffie zetten en het slaapdrankje mixen in de koffie en dit aan de beveiliger geven.
- **Interacties:**
    - **`GIVE COFFEE`**: Geef het bakje koffie aan de bewaker. Hij bedankt je, maar weet de gevolgen niet.
- **Voorwaarden:**
    - De ingredienten van het slaapdrankje zijn nodig om het drankje te hebben. Gebruiker moet in de lounge zijn geweest voor **koffiebonen** en in de opslagruimte voor **kaneel** & **vanille**
        - Slaapdrankje gemaakt? Moet de speler koffie zetten en het drankje mixen.
        - Koffie niet gemaakt? Dan kan de beveiliger niet worden uitgeschakeld.


### 🔹 6. De uitgang (Eindkamer):
- **Omschrijving:**: Een kleine ruimte met een beveiligde deur die leidt naar de buitenwereld. Het is het laatste obstakel voordat de speler zijn vrijheid terugkrijgt.
- **Beschrijving:** De laatste ruimte in het spel. De speler is nu eindelijk vrij. 

---
## FLOWCHART - Relaties met kamers

```mermaid
flowchart TD
    A(Start) --> B["Beginkamer"]
    B -->|Zoek code| C["Deur openen met code"]
    C -->|Ga naar onderzoeksruimte| D["Onderzoeksruimte: Ontmoet Labassistent"]
    
    D -->|Zoek ingrediënt #1| E["Beginkamer: Vind eerste ingrediënt"]
    D -->|Zoek ingrediënt #2| F["Lounge: Vind koffiebeker + tweede ingrediënt"]
    D -->|Zoek ingrediënt #3| G["Opslagruimte: Vind laatste ingrediënt"]
    
    E -->|Breng ingrediënt terug| D
    F -->|Breng ingrediënt terug| D
    G -->|Breng ingrediënt terug| D
    
    D -->|Geef ingrediënten en krijg slaapdrankje| H["Gang met bewaker"]
    H -->|Geef gemixte drankje aan bewaker| J["Bewaker slaapt"]
    
    J -->|Doorzoek bewaker en vind sleutel| K["Gebruik sleutel op uitgang"]
    
    K --> L["Uitgang"]
    L --> M["Speler wordt wakker in bed thuis"]
    M --> N(Einde spel)
```
