# E-Store — Backend Spring Boot

Mini-projet Full Stack — Module Full Stack  
Faculté des Sciences Ben M'Sick — Université Hassan II de Casablanca

---

## Technologies utilisées

- Java 17
- Spring Boot 3.2.5
- Spring Data JPA + H2 (base relationnelle)
- Spring Data MongoDB (données documentaires)
- Spring Security + BCrypt
- Maven

---

## Prérequis

- Java 17+
- Maven 3.8+
- MongoDB installé et démarré sur `localhost:27017`

---

## Lancer le backend

### 1. Démarrer MongoDB

```bash
mongod
```

### 2. Lancer le backend

```bash
cd estoreProject
./mvnw spring-boot:run
```

Le serveur démarre sur **http://localhost:8080**

---

## Comptes de test (créés automatiquement au démarrage)

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| admin@estore.com | admin123 | Administrateur |
| alice@test.com | password123 | Utilisateur |
| bob@test.com | password123 | Utilisateur |

---

## Console H2 (base relationnelle)

- URL : http://localhost:8080/h2-console
- JDBC URL : `jdbc:h2:mem:estoredb`
- Username : `sa`
- Password : *(vide)*

---

## Principaux endpoints REST

### Authentification
| Méthode | URL | Description |
|---------|-----|-------------|
| POST | /api/auth/register | Créer un compte |
| POST | /api/auth/login | Se connecter |

### Catalogue
| Méthode | URL | Description |
|---------|-----|-------------|
| GET | /api/products | Lister les produits |
| GET | /api/products?keyword=laptop | Recherche par mot-clé |
| GET | /api/products?categoryId=1 | Filtrer par catégorie |
| GET | /api/products/{id} | Détail d'un produit |
| GET | /api/categories | Lister les catégories |

### Panier
| Méthode | URL | Description |
|---------|-----|-------------|
| POST | /api/cart/create/{userId} | Créer un panier |
| GET | /api/cart/latest/{userId} | Obtenir le panier actif |
| GET | /api/cart/{cartId}/details | Détails du panier + total |
| POST | /api/cart/add?cartId=&productId=&quantity= | Ajouter un produit |
| PUT | /api/cart/item/{cartItemId}?quantity= | Modifier la quantité |
| DELETE | /api/cart/item/{cartItemId} | Supprimer une ligne |

### Commandes
| Méthode | URL | Description |
|---------|-----|-------------|
| POST | /api/orders/create/{cartId} | Valider la commande |
| GET | /api/orders/user/{userId} | Historique des commandes |
| GET | /api/orders/{orderId}/items | Lignes d'une commande |

### Avis (MongoDB)
| Méthode | URL | Description |
|---------|-----|-------------|
| POST | /api/reviews | Créer un avis |
| GET | /api/reviews/product/{productId} | Avis d'un produit |
| GET | /api/reviews/user/{userId} | Avis d'un utilisateur |

---

## Structure du projet

```
src/main/java/com/estore/estoreProject/
├── customer/        → Inscription, connexion, profil
├── catalog/         → Produits et catégories
├── inventory/       → Gestion du stock
├── shopping/        → Panier
├── billing/         → Commandes
├── review/          → Avis produits (MongoDB)
├── config/          → SecurityConfig, DataInitializer
└── exception/       → Gestion globale des erreurs
```

---

## Données de démonstration

Au premier démarrage, le système insère automatiquement :
- 4 catégories (Informatique, Smartphones, Livres, Sport)
- 8 produits avec stock
- 3 utilisateurs (voir comptes de test ci-dessus)
- 3 avis produits dans MongoDB