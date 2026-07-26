# Eventia Location — Laboratoire 1

Architecture microservices (Node.js + Express + MongoDB) pour la gestion des
clients, du matériel, des réservations et des notifications.

## Structure du projet

```
eventia-lab1/
├── docs/
│   ├── 01-exigences-fonctionnelles.md
│   ├── 02-user-stories.md
│   └── 03-diagrammes-uml.md
└── services/
    ├── client-service/        (port 4001) - /api/clients
    ├── equipement-service/    (port 4002) - /api/equipements
    ├── reservation-service/   (port 4003) - /api/reservations
    └── notification-service/  (port 4004) - /api/notifications
```

Chaque service suit l'architecture en couches :
`routes -> controller -> service -> repository -> model (Mongoose)`

Le service **réservation** est le seul à appeler les autres services (via
`src/external/ClientApi.js`, `MaterielApi.js`, `NotificationApi.js`), qui
jouent le rôle des interfaces `IClientAPI`, `IMaterielAPI` et
`INotificationAPI` du diagramme de conception.

## Démarrage

Prérequis : Node.js, MongoDB (local ou distant).

Pour chaque service (répéter dans les 4 dossiers de `services/`) :

```bash
cd services/<nom-du-service>
cp .env.example .env   # ajuster MONGO_URI si nécessaire
npm install
npm start
```

Démarrer dans cet ordre recommandé : `client-service`, `equipement-service`,
`notification-service`, puis `reservation-service` (qui en dépend).

## Exemple de flux complet

1. `POST http://localhost:4001/api/clients` → créer un client
2. `POST http://localhost:4002/api/equipements` → créer un équipement
3. `POST http://localhost:4003/api/reservations` avec
   `{ clientId, equipmentId, quantity, startDate, endDate }`
   → le service réservation valide les dates/quantité, vérifie le client et
   le matériel, réserve la quantité, calcule le prix total et déclenche une
   notification.
4. `PUT http://localhost:4003/api/reservations/:id/cancel` → annule la
   réservation, remet la quantité en inventaire et notifie l'annulation.
5. `GET http://localhost:4004/api/notifications` → consulter l'historique.

## Documents d'analyse et de conception

Voir le dossier `docs/` :
- Exigences fonctionnelles
- User stories avec critères d'acceptation
- Diagrammes UML de classes (format Mermaid) pour les 4 services

## Stratégie Git recommandée (voir énoncé du lab)

- `main` (protégée) / `develop`
- `feature/client-service`, `feature/equipment-service`,
  `feature/reservation-service`, `feature/notification-service`
- `docs/analyse-conception`
- PR obligatoire vers `develop`, revue par un pair, puis PR `develop -> main`.
