# User Stories — Eventia Location

## Épopée : Gestion des clients

**US-01** — En tant que directrice, je veux enregistrer un nouveau client avec son nom, son courriel et son téléphone, afin de pouvoir lui associer des réservations.
- Critères d'acceptation :
  - Le formulaire exige un nom, un courriel et un téléphone.
  - Le système refuse la création si le courriel existe déjà.
  - Le client créé est retourné avec un identifiant.

**US-02** — En tant qu'employée, je veux consulter la liste des clients, afin de retrouver rapidement leurs coordonnées.
- Critères d'acceptation :
  - La liste affiche nom, courriel et téléphone de chaque client.

**US-03** — En tant qu'employée, je veux consulter la fiche d'un client précis, afin de vérifier ses informations avant une réservation.
- Critères d'acceptation :
  - Si le client n'existe pas, le système affiche un message d'erreur (404).

**US-04** — En tant que directrice, je veux modifier les informations d'un client, afin de corriger une erreur de saisie ou une mise à jour de coordonnées.
- Critères d'acceptation :
  - Les champs modifiables sont le nom, le courriel et le téléphone.

**US-05** — En tant que directrice, je veux supprimer un client, afin de retirer un compte inactif ou erroné.
- Critères d'acceptation :
  - La suppression retourne une confirmation (204).

## Épopée : Gestion du matériel

**US-06** — En tant que responsable de l'inventaire, je veux ajouter un équipement avec un nom, une catégorie, un prix quotidien et une quantité disponible, afin de l'offrir à la location.

**US-07** — En tant que responsable de l'inventaire, je veux consulter la liste du matériel disponible, afin de connaître l'état de l'inventaire.

**US-08** — En tant que préposée, je veux consulter les détails d'un équipement précis, afin de vérifier sa disponibilité et son prix avant une réservation.

**US-09** — En tant que responsable de l'inventaire, je veux modifier les informations d'un équipement, afin de corriger un prix ou une quantité.

**US-10** — En tant que responsable de l'inventaire, je veux supprimer un équipement retiré du catalogue.

**US-11** — En tant que système, je veux diminuer automatiquement la quantité disponible d'un équipement lors d'une réservation confirmée, afin d'éviter les doubles réservations.

**US-12** — En tant que système, je veux remettre automatiquement la quantité dans l'inventaire lors d'une annulation, afin de garder l'inventaire à jour.

## Épopée : Gestion des réservations

**US-13** — En tant que préposée, je veux créer une réservation en sélectionnant un client, un matériel, une quantité, une date de début et une date de fin, afin de répondre à la demande d'un client.
- Critères d'acceptation :
  - Le système vérifie que le client existe.
  - Le système vérifie que le matériel existe.
  - Le système vérifie que la quantité demandée est disponible.
  - Le système refuse la réservation si la date de fin précède la date de début.
  - Le système refuse la réservation si la quantité est inférieure à un.
  - Le prix total est calculé automatiquement (jours inclusifs × quantité × prix quotidien).

**US-14** — En tant que préposée, je veux annuler une réservation existante, afin de libérer le matériel réservé.
- Critères d'acceptation :
  - Le statut de la réservation passe à CANCELLED.
  - La quantité est remise dans l'inventaire du matériel.

**US-15** — En tant que directrice, je veux consulter la liste de toutes les réservations, afin de suivre l'activité de location.

## Épopée : Notifications

**US-16** — En tant que directrice, je veux qu'une notification soit enregistrée automatiquement après chaque confirmation ou annulation de réservation, afin de garder une trace des opérations.

**US-17** — En tant qu'employée, je veux consulter l'historique des notifications, de la plus récente à la plus ancienne, afin de suivre les événements récents.

## Épopée : Interface

**US-18** — En tant qu'employée, je veux naviguer entre quatre sections (clients, matériel, réservations, notifications), afin d'accéder rapidement à chaque type d'information.
