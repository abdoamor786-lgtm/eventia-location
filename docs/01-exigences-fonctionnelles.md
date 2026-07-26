# Exigences fonctionnelles — Eventia Location

## 1. Gestion des clients (Service Client)

| # | Exigence |
|---|----------|
| EF-01 | Le système doit permettre d'enregistrer un client avec un nom, un courriel et un numéro de téléphone. |
| EF-02 | Le système doit garantir l'unicité du courriel d'un client. |
| EF-03 | Le système doit permettre de consulter la liste de tous les clients. |
| EF-04 | Le système doit permettre de consulter un client précis par son identifiant. |
| EF-05 | Le système doit retourner une erreur 404 si le client demandé est introuvable. |
| EF-06 | Le système doit permettre de modifier les informations d'un client existant. |
| EF-07 | Le système doit permettre de supprimer un client. |

## 2. Gestion du matériel (Service Matériel)

| # | Exigence |
|---|----------|
| EF-08 | Le système doit permettre d'ajouter un équipement avec un nom, une catégorie, un prix quotidien et une quantité disponible. |
| EF-09 | Le système doit permettre de consulter la liste de tous les équipements. |
| EF-10 | Le système doit permettre de consulter un équipement précis par son identifiant, avec une erreur 404 si introuvable. |
| EF-11 | Le système doit permettre de modifier un équipement existant. |
| EF-12 | Le système doit permettre de supprimer un équipement. |
| EF-13 | Le système doit permettre de diminuer (réserver) la quantité disponible d'un équipement, en retournant une erreur si la quantité demandée est insuffisante. |
| EF-14 | Le système doit permettre d'augmenter (remettre) la quantité disponible d'un équipement lors d'une annulation. |

## 3. Gestion des réservations (Service Réservation)

| # | Exigence |
|---|----------|
| EF-15 | Le système doit permettre de créer une réservation à partir d'un client, d'un matériel, d'une quantité, d'une date de début et d'une date de fin. |
| EF-16 | Le système doit vérifier que le client existe avant de confirmer la réservation. |
| EF-17 | Le système doit vérifier que le matériel existe avant de confirmer la réservation. |
| EF-18 | Le système doit vérifier que la quantité demandée est disponible avant de confirmer la réservation. |
| EF-19 | Le système ne doit pas accepter une réservation si la date de fin précède la date de début. |
| EF-20 | Le système ne doit pas accepter une réservation si la quantité demandée est inférieure à un. |
| EF-21 | Le système doit calculer le prix total comme : nombre de jours (incluant le premier et le dernier jour) × quantité × prix quotidien. |
| EF-22 | Lorsqu'une réservation est confirmée, le système doit diminuer la quantité disponible du matériel correspondant. |
| EF-23 | Le système doit permettre d'annuler une réservation existante. |
| EF-24 | Lorsqu'une réservation est annulée, le système doit remettre la quantité réservée dans l'inventaire du matériel. |
| EF-25 | Le système doit permettre de consulter la liste de toutes les réservations. |

## 4. Gestion des notifications (Service Notification)

| # | Exigence |
|---|----------|
| EF-26 | Le système doit enregistrer une notification lors de la confirmation d'une réservation. |
| EF-27 | Le système doit enregistrer une notification lors de l'annulation d'une réservation. |
| EF-28 | Le système doit permettre de consulter la liste des notifications, triées de la plus récente à la plus ancienne. |
| EF-29 | Aucun envoi réel de courriel n'est requis ; la notification n'est enregistrée qu'en base de données. |
| EF-30 | Le service Notification ne doit jamais être appelé directement par le frontend ; il est déclenché uniquement par les autres services. |

## 5. Interface utilisateur

| # | Exigence |
|---|----------|
| EF-31 | L'interface doit présenter quatre sections : clients, matériel, réservations et notifications. |
| EF-32 | Chaque section doit permettre d'afficher, ajouter, modifier et supprimer les éléments correspondants (sauf notifications : affichage seulement). |

## 6. Sécurité / accès

| # | Exigence |
|---|----------|
| EF-33 | L'application est utilisée uniquement par les employés d'Eventia Location. |
| EF-34 | L'authentification n'est pas requise dans cette première version.
