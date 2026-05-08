package com.estore.estoreProject.config;

import com.estore.estoreProject.catalog.entity.Category;
import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.repository.CategoryRepository;
import com.estore.estoreProject.catalog.repository.ProductRepository;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.inventory.entity.Inventory;
import com.estore.estoreProject.inventory.repository.InventoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public DataInitializer(CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           InventoryRepository inventoryRepository,
                           UserRepository userRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.inventoryRepository = inventoryRepository;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        if (categoryRepository.count() > 0) return;

        // ===== CATEGORIES =====
        Category sacs = save(new Category(null, "Sacs", "Sacs à main, pochettes et cabas artisanaux"));
        Category bijoux = save(new Category(null, "Bijoux", "Colliers, bracelets et boucles d'oreilles"));
        Category accessoires = save(new Category(null, "Accessoires", "Foulards, ceintures et petite maroquinerie"));
        Category nouveautes = save(new Category(null, "Nouveautés", "Les dernières pièces de la collection"));
        Category vetement = save(new Category(null, "Vêtements", "Robes, vestes et tenues élégantes"));

        // ===== PRODUITS =====
        Product p1 = saveProduct("Sac cabas en cuir naturel", 289.0,
                "Sac cabas spacieux en cuir pleine fleur tanné végétal. Coutures sellier et anses ajustables.", sacs, 18);
        Product p2 = saveProduct("Pochette baguette cuir grainé", 149.0,
                "Pochette élégante format baguette, cuir grainé chocolat, fermeture dorée.", sacs, 24);
        Product p3 = saveProduct("Mini sac bandoulière", 199.0,
                "Mini sac croisé en cuir souple noisette, chaîne amovible dorée.", sacs, 12);
        Product p4 = saveProduct("Sac tote lin & cuir", 175.0,
                "Tote bag en lin naturel avec anses en cuir et fond renforcé.", sacs, 30);

        Product p5 = saveProduct("Collier doré constellation", 89.0,
                "Collier délicat en laiton doré 18 carats, motif étoiles constellations.", bijoux, 40);
        Product p6 = saveProduct("Bracelet jonc gravé", 65.0,
                "Jonc en argent sterling 925, gravure florale artisanale.", bijoux, 55);
        Product p7 = saveProduct("Boucles d'oreilles perles", 75.0,
                "Boucles pendantes perles d'eau douce et crochets en or 14k.", bijoux, 35);
        Product p8 = saveProduct("Parure collier & bracelet", 145.0,
                "Parure assortie en vermeil, pierres de lune et chaînes délicates.", bijoux, 20);

        Product p9 = saveProduct("Foulard soie imprimé", 120.0,
                "Carré de soie 90×90cm, impression florale exclusive, finition roulottée main.", accessoires, 25);
        Product p10 = saveProduct("un jean Levi's", 95.0,
                " boucle dorée réversible.", vetement, 18);
        Product p11 = saveProduct("Porte-monnaie cuir", 55.0,
                "Porte-monnaie compact en cuir de veau, 6 emplacements cartes.", accessoires, 50);
        Product p12 = saveProduct("Écharpe cachemire & soie", 195.0,
                "Écharpe légère en mélange cachemire et soie, imprimé géométrique.", accessoires, 15);

        Product p13 = saveProduct("Sac nuage matelassé", 265.0,
                "Nouveau — Sac cloud en cuir matelassé ivoire, chaîne entrelacée.", nouveautes, 10);
        Product p14 = saveProduct("Collier multi-rangs vintage", 110.0,
                "Nouveau — Collier 3 rangs en perles de verre soufflé, fermoir vintage.", nouveautes, 22);
        Product p15 = saveProduct("Maroquinerie voyage", 320.0,
                "Nouveau — Trousse de voyage en cuir naturel avec initiales personnalisées.", nouveautes, 8);

        // ===== UTILISATEURS DE DEMO =====
        if (userRepository.count() == 0) {
            User alice = new User();
            alice.setFirstName("Alice");
            alice.setLastName("Martin");
            alice.setEmail("alice@test.com");
            alice.setPassword(passwordEncoder.encode("password123"));
            userRepository.save(alice);

            User bob = new User();
            bob.setFirstName("Bob");
            bob.setLastName("Dupont");
            bob.setEmail("bob@test.com");
            bob.setPassword(passwordEncoder.encode("password123"));
            userRepository.save(bob);
        }

        System.out.println("==========================================");
        System.out.println("  ✅ Maison Lumière — données initialisées");
        System.out.println("  Comptes de test :");
        System.out.println("    alice@test.com  / password123");
        System.out.println("    bob@test.com    / password123");
        System.out.println("==========================================");
    }

    private Category save(Category c) {
        return categoryRepository.save(c);
    }

    private Product saveProduct(String name, Double price, String desc, Category cat, int stock) {
        Product p = new Product();
        p.setName(name);
        p.setPrice(price);
        p.setDescription(desc);
        p.setCategory(cat);
        p = productRepository.save(p);

        Inventory inv = new Inventory();
        inv.setProduct(p);
        inv.setQuantity(stock);
        inventoryRepository.save(inv);
        return p;
    }
}
