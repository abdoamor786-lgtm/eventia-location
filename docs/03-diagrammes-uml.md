# Diagrammes UML de classes — Eventia Location

> Diagrammes au format Mermaid (`classDiagram`). Ils peuvent être visualisés dans
> GitHub, VS Code (extension Mermaid) ou https://mermaid.live

## Service Client

```mermaid
classDiagram
    class ClientController {
        +getAll(req, res) void
        +getById(req, res) void
        +create(req, res) void
        +update(req, res) void
        +delete(req, res) void
    }
    class ClientService {
        -repository : ClientRepository
        +getAllClients() Client[]
        +getClientById(id) Client
        +createClient(data) Client
        +updateClient(id, data) Client
        +deleteClient(id) void
        -validateUniqueEmail(email) void
    }
    class ClientRepository {
        +findAll() Client[]
        +findById(id) Client
        +findByEmail(email) Client
        +create(data) Client
        +update(id, data) Client
        +delete(id) void
    }
    class Client {
        +id : String
        -name : String
        -email : String
        -phone : String
    }

    ClientController --> ClientService : utilise
    ClientService --> ClientRepository : utilise
    ClientRepository --> Client : persiste
```

## Service Matériel

```mermaid
classDiagram
    class MaterielController {
        +getAll(req, res) void
        +getById(req, res) void
        +create(req, res) void
        +update(req, res) void
        +delete(req, res) void
        +reserve(req, res) void
        +release(req, res) void
    }
    class MaterielService {
        -repository : MaterielRepository
        +getAllMateriels() Materiel[]
        +getMaterielById(id) Materiel
        +createMateriel(data) Materiel
        +updateMateriel(id, data) Materiel
        +deleteMateriel(id) void
        +reserveQuantity(id, quantity) Materiel
        +releaseQuantity(id, quantity) Materiel
    }
    class MaterielRepository {
        +findAll() Materiel[]
        +findById(id) Materiel
        +create(data) Materiel
        +update(id, data) Materiel
        +delete(id) void
        +decrementStock(id, quantity) Materiel
        +incrementStock(id, quantity) Materiel
    }
    class Materiel {
        +id : String
        -name : String
        -category : String
        -dailyPrice : Number
        -availableQuantity : Number
    }

    MaterielController --> MaterielService : utilise
    MaterielService --> MaterielRepository : utilise
    MaterielRepository --> Materiel : persiste
```

## Service Réservation

```mermaid
classDiagram
    class ReservationController {
        +getAll(req, res) void
        +create(req, res) void
        +cancel(req, res) void
    }
    class ReservationService {
        -repository : ReservationRepository
        -clientApi : IClientAPI
        -materielApi : IMaterielAPI
        -notificationApi : INotificationAPI
        +getAllReservations() Reservation[]
        +createReservation(data) Reservation
        +cancelReservation(id) Reservation
        -calculerPrixTotal(startDate, endDate, quantity, dailyPrice) Number
        -validerDates(startDate, endDate) void
        -validerQuantite(quantity) void
    }
    class ReservationRepository {
        +findAll() Reservation[]
        +findById(id) Reservation
        +create(data) Reservation
        +updateStatus(id, status) Reservation
    }
    class Reservation {
        +id : String
        -clientId : String
        -clientName : String
        -equipmentId : String
        -equipmentName : String
        -quantity : Number
        -startDate : Date
        -endDate : Date
        -totalPrice : Number
        -status : String
    }
    class IClientAPI {
        <<interface>>
        +getClientById(id) Client
    }
    class IMaterielAPI {
        <<interface>>
        +getMaterielById(id) Materiel
        +reserve(id, quantity) void
        +release(id, quantity) void
    }
    class INotificationAPI {
        <<interface>>
        +createNotification(recipient, message, type) void
    }

    ReservationController --> ReservationService : utilise
    ReservationService --> ReservationRepository : utilise
    ReservationService ..> IClientAPI : appelle
    ReservationService ..> IMaterielAPI : appelle
    ReservationService ..> INotificationAPI : appelle
    ReservationRepository --> Reservation : persiste
```

## Service Notification

```mermaid
classDiagram
    class NotificationController {
        +getAll(req, res) void
        +create(req, res) void
    }
    class NotificationService {
        -repository : NotificationRepository
        +getAllNotifications() Notification[]
        +createNotification(data) Notification
    }
    class NotificationRepository {
        +findAll() Notification[]
        +create(data) Notification
    }
    class Notification {
        +id : String
        -recipient : String
        -message : String
        -type : String
        -createdAt : Date
    }

    NotificationController --> NotificationService : utilise
    NotificationService --> NotificationRepository : utilise
    NotificationRepository --> Notification : persiste
```
