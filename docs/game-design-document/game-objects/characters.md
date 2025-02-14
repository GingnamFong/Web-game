---
title: Characters
---
# 🎭 Characters    

**TODO:** Beschrijf hier welke *Characters* er allemaal in het spel zullen voorkomen en hoe de speler interactie met ze aangaat. Heeft de karakter een belangrijk *Item* die de speler alleen maar kan krijgen door een puzzel op te lossen? Beschrijf dan hier wat voor soort puzzel je kunt verwachten en/of link naar relevante andere *game objects*/onderdelen in je documentatie.  

In ons spel zullen er **3 karakters** aanwezig zijn.

### 🔹 1. De Gevangene
- **Rol:** Main-character
- **Beschrijving:** De speler wordt wakker in een mysterieuze laboratorium zonder herinnering aan hoe hij daar terecht is gekomen. Zijn enige doel is om te ontsnappen.  
- **Interacties:**  
  - **`EXAMINE`**: De speler onderzoekt objecten en ruimtes voor aanwijzingen.  
  - **`TALK`**: De speler kan praten met de labassistente om informatie en een belangrijke taak te krijgen.  
  - **`THROW POTION`** *(Unieke actie)*: De speler kan een speciale actie uitvoeren bij de bewaker. Hij gooit het drankje op de bewaker.

### 🔹 2. De Labassistente  
- **Rol:** NPC
- **Beschrijving:** Een mysterieuze labassistente die zich bezighoudt met experimenten in de onderzoeksruimte. Zij is dol op het creëren van experimenten. Misschien heeft zij wat voor de gevangene?
- **Interacties:**  
  - **`TALK`**:  
    - Start een dialoog waarin de speler meer informatie krijgt over het laboratorium.  
    - Geeft de speler een *potion* om te gebruiken. 
    - Geeft de speler instructies om opzoek te gaan naar een laptop om de code te vinden van de gesloten deur. 
  - **Belangrijke game-objecten:**  
    - **Potion**: Kan alleen verkregen worden na een succesvolle interactie met de labassistente.  
    - **Laptopcode**: Belangrijke puzzel die nodig is om de uitgang te ontgrendelen.  

### 🔹 3. De Bewaker  
- **Rol:** Obstakel voor de speler  
- **Beschrijving:** Een strenge bewaker die de enige uitgang van het laboratorium bewaakt. 
- **Locatie:** Bij de uitgang van het laboratorium. 
- **Interacties:**  
  - **`THROW POTION`** *(Unieke actie)*:  
    - De speler kan het drankje dat hij van de labassistente heeft gekregen op de bewaker gooien. Dit zal hem uitschakelen, waardoor de weg naar de uitgang vrij komt.  
  - **`EXAMINE`** Nadat de beveiliger is uitgeschakeld kan
    de gevangenen de gevonden code gebruiken om de gesloten deur te openen


### 🔹 4. De moeder van de speler  
- **Rol:** NPC
- **Beschrijving:** Een liefe oude vrouw
- **Locatie:** In het huis van de speler
- **Interacties:** 
  - **`TALK`**: De interactie met de moeder van de speler levert geen item op. Het is een interactie om meer te weten te komen over het verhaal.

---

## 📌 Conclusie  
- De **labassistente** geeft de speler een *potion* na een succesvolle interactie en instructies om een *code te vinden*.  
- De **bewaker** is het einddoel voordat de speler kan ontsnappen en moet met een potion worden uitgeschakeld waarna de speler kan ontsnappen via een code.
- De **speler** moet slim omgaan met de beschikbare items en interacties om zijn vrijheid te herwinnen.
- De **moeder** is in het verhaal om het verhaal af te maken en een leuke draai te geven. Zij levert geen items op of vereist geen puzzel of iets dergelijks.

