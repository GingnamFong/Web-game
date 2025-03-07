```mermaid
graph TD;
    A[Speler] -->|Kamer binnenkomen| B(Kamer binnenkomen);
    B -->|<<extends>>| C(Item bekijken (examine));
    A -->|Item oppakken| D(Item oppakken);
    A -->|Talk interactie gebruiken op NPC's| E(Talk interactie gebruiken op NPC's);
    A -->|Verschillende directies op gaan| F(Verschillende directies op gaan);
    
    G[Game Ontwikkelaar] -->|Updates uitvoeren| H(Updates uitvoeren);
    G -->|Bugs oplossen| I(Bugs oplossen);
    
    style B fill:#4169E1,stroke:#FF6347
    style C fill:#4169E1,stroke:#FF6347
    style D fill:#4169E1,stroke:#FF6347
    style E fill:#4169E1,stroke:#FF6347
    style F fill:#4169E1,stroke:#FF6347
    style H fill:#4169E1,stroke:#FF6347
    style I fill:#4169E1,stroke:#FF6347
```