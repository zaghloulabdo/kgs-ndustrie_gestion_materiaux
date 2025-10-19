// Service de recherche automatique de prix
// Utilise plusieurs APIs et sources pour trouver les meilleurs prix
import { supabase } from './supabaseClient';
import { webSearchService } from './webSearchService';
import emailService from './emailService';

// Simulation de recherche sur différents fournisseurs
const simulateSupplierSearch = async (materialName, quantity) => {
  const suppliers = [
    {
      name: 'Fournisseur Local A',
      location: 'Casablanca',
      price: Math.round(15 + Math.random() * 30),
      currency: 'MAD',
      deliveryTime: '2-3 jours',
      minimumOrder: 10,
      rating: 4.2
    },
    {
      name: 'Fournisseur Local B', 
      location: 'Rabat',
      price: Math.round(12 + Math.random() * 35),
      currency: 'MAD',
      deliveryTime: '1-2 jours',
      minimumOrder: 5,
      rating: 4.5
    },
    {
      name: 'Fournisseur International A',
      location: 'Chine',
      price: Math.round(8 + Math.random() * 20),
      currency: 'USD',
      deliveryTime: '15-20 jours',
      minimumOrder: 100,
      rating: 4.0
    },
    {
      name: 'Fournisseur International B',
      location: 'Inde',
      price: Math.round(6 + Math.random() * 25),
      currency: 'USD', 
      deliveryTime: '20-25 jours',
      minimumOrder: 50,
      rating: 3.8
    },
    {
      name: 'Marketplace Local',
      location: 'Maroc',
      price: Math.round(18 + Math.random() * 25),
      currency: 'MAD',
      deliveryTime: '3-5 jours',
      minimumOrder: 1,
      rating: 4.3
    }
  ];

  // Simuler un délai de recherche
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  return suppliers.map(supplier => ({
    ...supplier,
    materialName,
    quantity,
    totalPrice: supplier.price * quantity,
    pricePerUnit: supplier.price
  }));
};

// Recherche sur les sites e-commerce (simulation)
const searchEcommerceSites = async (materialName) => {
  const sites = [
    'Jumia',
    'Avito',
    'MarocAnnonces',
    'Amazon',
    'AliExpress'
  ];

  const results = [];
  
  for (const site of sites) {
    // Simuler une recherche sur chaque site
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    
    const price = Math.round(20 + Math.random() * 40);
    results.push({
      site,
      price,
      currency: 'MAD',
      deliveryTime: '3-7 jours',
      rating: 3.5 + Math.random() * 1.5,
      inStock: Math.random() > 0.3
    });
  }

  return results;
};

// Service principal de recherche de prix
export const priceSearchService = {
  // Envoi d'emails sans lancer la recherche
  async sendEmailsToAllSuppliers(materials, projectId = null, requesterEmail = null) {
    const [localRes, intlRes] = await Promise.all([
      supabase.from('local_suppliers').select('id, name, email, type, location'),
      supabase.from('international_suppliers').select('id, name, email, type, location')
    ]);
    const suppliers = [
      ...(localRes?.data || []),
      ...(intlRes?.data || [])
    ].filter(s => s && s.email);

    await emailService.notifySuppliersWithMaterials({
      suppliers,
      materials: materials.map(m => ({ materialName: m.name, quantity: m.quantity })),
      projectId,
      requesterEmail
    });
    return { sentTo: suppliers.map(s => s.email) };
  },
  // Recherche complète pour un matériau
  async searchPrices(materialName, quantity) {
    try {
      console.log(`🔍 Recherche de prix pour: ${materialName} (quantité: ${quantity})`);
      
      // 1. Recherche dans la base de données des fournisseurs locaux
      const { data: localPrices, error: localError } = await supabase
        .from('local_supplier_prices')
        .select(`
          *,
          local_suppliers (
            name,
            type,
            location,
            rating,
            delivery_time_min,
            delivery_time_max,
            currency
          )
        `)
        .eq('material_name', materialName)
        .eq('is_available', true);

      if (localError) {
        console.error('Erreur récupération fournisseurs locaux:', localError);
      }

      // 2. Recherche dans la base de données des fournisseurs internationaux
      const { data: internationalPrices, error: internationalError } = await supabase
        .from('international_supplier_prices')
        .select(`
          *,
          international_suppliers (
            name,
            type,
            location,
            rating,
            delivery_time_min,
            delivery_time_max,
            currency,
            shipping_cost,
            import_taxes
          )
        `)
        .eq('material_name', materialName)
        .eq('is_available', true);

      if (internationalError) {
        console.error('Erreur récupération fournisseurs internationaux:', internationalError);
      }

      // 3. Recherche web dynamique
      const webSearchResults = await webSearchService.comprehensiveSearch(materialName, quantity);

      // 4. Combiner les résultats
      const allResults = [];

      // Ajouter les résultats des fournisseurs locaux
      if (localPrices) {
        localPrices.forEach(price => {
          const supplier = price.local_suppliers;
          allResults.push({
            name: supplier.name,
            location: supplier.location,
            price: price.price_per_unit,
            currency: price.currency,
            deliveryTime: `${supplier.delivery_time_min}-${supplier.delivery_time_max} jours`,
            rating: supplier.rating,
            materialName,
            quantity,
            totalPrice: price.price_per_unit * quantity,
            pricePerUnit: price.price_per_unit,
            source: 'local_supplier',
            type: 'Fournisseur Local',
            stockQuantity: price.stock_quantity
          });
        });
      }

      // Ajouter les résultats des fournisseurs internationaux
      if (internationalPrices) {
        internationalPrices.forEach(price => {
          const supplier = price.international_suppliers;
          const shippingCost = supplier.shipping_cost || 0;
          const importTaxes = supplier.import_taxes || 0;
          const totalCost = (price.price_per_unit * quantity) + shippingCost;
          const totalWithTaxes = totalCost * (1 + importTaxes / 100);
          
          allResults.push({
            name: supplier.name,
            location: `${supplier.location} (${supplier.country})`,
            price: price.price_per_unit,
            currency: price.currency,
            deliveryTime: `${supplier.delivery_time_min}-${supplier.delivery_time_max} jours`,
            rating: supplier.rating,
            materialName,
            quantity,
            totalPrice: totalWithTaxes,
            pricePerUnit: price.price_per_unit,
            source: 'international_supplier',
            type: 'Fournisseur International',
            stockQuantity: price.stock_quantity,
            shippingCost,
            importTaxes
          });
        });
      }

             // Ajouter les résultats de la recherche web
       if (webSearchResults.priceResults && webSearchResults.priceResults.length > 0) {
         webSearchResults.priceResults.forEach(price => {
           allResults.push({
             name: price.source,
             location: 'Web',
             price: price.price,
             currency: price.currency,
             deliveryTime: price.deliveryTime,
             rating: price.rating,
             materialName,
             quantity,
             totalPrice: price.totalPrice,
             pricePerUnit: price.price,
             source: 'web_search',
             type: price.type === 'ecommerce' ? 'E-commerce' : 'Web Search',
             link: price.link,
             inStock: price.inStock
           });
         });
       }

      // Trier par prix total (du moins cher au plus cher)
      allResults.sort((a, b) => a.totalPrice - b.totalPrice);

             return {
         materialName,
         quantity,
         results: allResults,
         bestPrice: allResults.length > 0 ? allResults[0] : null,
         searchDate: new Date().toISOString(),
         totalResults: allResults.length,
         searchDuration: webSearchResults.searchDuration
       };

    } catch (error) {
      console.error('Erreur lors de la recherche de prix:', error);
      // Retourner un résultat vide au lieu de lancer une erreur
      return {
        materialName,
        quantity,
        results: [],
        bestPrice: null,
        searchDate: new Date().toISOString(),
        totalResults: 0,
        searchDuration: 0
      };
    }
  },

  // Recherche pour tous les matériaux d'un projet
  async searchProjectPrices(materials, projectId = null) {
    try {
      const searchPromises = materials.map(material => 
        this.searchPrices(material.name, material.quantity).catch(error => {
          console.error(`Erreur recherche pour ${material.name}:`, error);
          return {
            materialName: material.name,
            quantity: material.quantity,
            results: [],
            bestPrice: null,
            searchDate: new Date().toISOString(),
            totalResults: 0,
            searchDuration: 0
          };
        })
      );

      const results = await Promise.all(searchPromises);
      
      // Sauvegarder les résultats dans Supabase si un projectId est fourni
      if (projectId) {
        try {
          await webSearchService.saveSearchResults(projectId, results);
        } catch (error) {
          console.error('Erreur sauvegarde résultats:', error);
        }
      }
      
      // Récupérer TOUS les emails depuis local_suppliers et international_suppliers, puis envoyer automatiquement
      try {
        const [localRes, intlRes] = await Promise.all([
          supabase
            .from('local_suppliers')
            .select('id, name, email, type, location, is_active'),
          supabase
            .from('international_suppliers')
            .select('id, name, email, type, location, is_active')
        ]);

        const localRows = localRes?.data || [];
        const intlRows = intlRes?.data || [];

        if (localRes?.error) console.error('Erreur récupération fournisseurs locaux (email):', localRes.error);
        if (intlRes?.error) console.error('Erreur récupération fournisseurs internationaux (email):', intlRes.error);

        // Envoyer à tous les fournisseurs ayant un email, qu'ils soient actifs ou non
        const suppliersForEmail = [...localRows, ...intlRows].filter(s => s && s.email);

        if (suppliersForEmail.length > 0) {
          const requesterEmail = null; // Optionnel: à remplir avec l'email utilisateur connecté
          await emailService.notifySuppliersWithMaterials({
            suppliers: suppliersForEmail,
            materials: materials.map(m => ({ materialName: m.name, quantity: m.quantity })),
            projectId,
            requesterEmail
          });
        }
      } catch (err) {
        console.error('Erreur envoi emails fournisseurs:', err);
      }
      
      return {
        projectMaterials: results,
        totalMaterials: materials.length,
        searchDate: new Date().toISOString(),
        summary: this.generateSummary(results)
      };
    } catch (error) {
      console.error('Erreur recherche projet:', error);
      return {
        projectMaterials: [],
        totalMaterials: materials.length,
        searchDate: new Date().toISOString(),
        summary: {
          totalCost: 0,
          bestSuppliers: [],
          deliveryTimeRange: { min: 0, max: 0 },
          currencyBreakdown: {}
        }
      };
    }
  },

  // Générer un résumé des meilleurs prix
  generateSummary(searchResults) {
    const summary = {
      totalCost: 0,
      bestSuppliers: [],
      deliveryTimeRange: { min: 999, max: 0 },
      currencyBreakdown: {}
    };

    searchResults.forEach(result => {
      const best = result.bestPrice;
      if (best && best.totalPrice) {
        summary.totalCost += best.totalPrice;
        
        if (!summary.currencyBreakdown[best.currency]) {
          summary.currencyBreakdown[best.currency] = 0;
        }
        summary.currencyBreakdown[best.currency] += best.totalPrice;

        summary.bestSuppliers.push({
          material: result.materialName,
          supplier: best.name || best.source || 'Fournisseur',
          price: best.totalPrice,
          currency: best.currency
        });

        if (best.deliveryTime) {
          const deliveryDays = parseInt(best.deliveryTime.split('-')[0]);
          if (!isNaN(deliveryDays)) {
            summary.deliveryTimeRange.min = Math.min(summary.deliveryTimeRange.min, deliveryDays);
            summary.deliveryTimeRange.max = Math.max(summary.deliveryTimeRange.max, deliveryDays);
          }
        }
      }
    });

    return summary;
  }
};
