import React, { useEffect, useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { supabase } from '../services/supabaseClient';

// Récupère les prix depuis la base de données
const getPricesFromDatabase = async (materials) => {
  const results = [];
  
  for (const material of materials) {
    const { data: prices, error } = await supabase
      .from('supplier_prices')
      .select(`
        *,
        suppliers (
          name,
          type,
          location,
          rating,
          delivery_time_min,
          delivery_time_max,
          currency
        )
      `)
      .eq('material_name', material.name)
      .eq('is_available', true)
      .limit(5);

    if (!error && prices) {
      results.push({
        name: material.name,
        quantity: material.quantity,
        suppliers: prices.map(price => ({
          name: price.suppliers.name,
          price: price.price_per_unit,
          currency: price.currency,
          location: price.suppliers.location,
          rating: price.suppliers.rating,
          deliveryTime: `${price.suppliers.delivery_time_min}-${price.suppliers.delivery_time_max} jours`
        }))
      });
    }
  }
  
  return results;
};

const PriceComparison = ({ materials }) => {
  const [prices, setPrices] = useState([]);
  const [rate, setRate] = useState(1); // Taux de conversion EUR->MAD
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!materials || materials.length === 0) return;
    
    const fetchPrices = async () => {
      setLoading(true);
      try {
        // Récupérer les prix depuis la base de données
        const dbPrices = await getPricesFromDatabase(materials);
        setPrices(dbPrices);
        
        // Récupérer le taux de conversion EUR->MAD
        const rateResponse = await axios.get('https://api.exchangerate.host/latest?base=EUR&symbols=MAD');
        setRate(rateResponse.data.rates.MAD || 1);
      } catch (error) {
        console.error('Erreur récupération prix:', error);
        // Fallback vers des prix simulés si la base de données échoue
        setPrices(materials.map(mat => ({
          name: mat.name,
          quantity: mat.quantity,
          suppliers: [
            { 
              name: 'Fournisseur Local', 
              price: Math.round(10 + Math.random() * 40),
              currency: 'MAD',
              location: 'Maroc',
              rating: 4.0,
              deliveryTime: '2-3 jours'
            },
            { 
              name: 'Fournisseur International', 
              price: Math.round(8 + Math.random() * 50),
              currency: 'USD',
              location: 'International',
              rating: 3.8,
              deliveryTime: '15-20 jours'
            }
          ]
        })));
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, [materials]);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Rapport de comparaison de prix', 14, 14);
    const tableData = [];
    prices.forEach(mat => {
      mat.suppliers.forEach(sup => {
        tableData.push([
          mat.name,
          mat.quantity,
          sup.name,
          sup.price + ' €',
          Math.round(sup.price * mat.quantity * rate) + ' MAD'
        ]);
      });
    });
    autoTable(doc, {
      head: [[
        'Matériau',
        'Quantité',
        'Fournisseur',
        'Prix unitaire (EUR)',
        'Prix total (MAD)'
      ]],
      body: tableData,
      startY: 20
    });
    doc.save('rapport_comparaison_prix.pdf');
  };

  if (!materials || materials.length === 0) return null;
  if (loading) return <p>Conversion des devises...</p>;

  return (
    <div>
      <h3>Comparaison de prix (convertis en MAD)</h3>
      <button onClick={exportPDF} style={{ marginBottom: 10 }}>Exporter en PDF</button>
      <table border="1" cellPadding={6} style={{ margin: 'auto' }}>
        <thead>
          <tr>
            <th>Matériau</th>
            <th>Quantité</th>
            <th>Fournisseur</th>
            <th>Prix unitaire (EUR)</th>
            <th>Prix total (MAD)</th>
          </tr>
        </thead>
        <tbody>
          {prices.map(mat => mat.suppliers.map(sup => (
            <tr key={mat.name + sup.name}>
              <td>{mat.name}</td>
              <td>{mat.quantity}</td>
              <td>{sup.name}</td>
              <td>{sup.price} €</td>
              <td>{Math.round(sup.price * mat.quantity * rate)} MAD</td>
            </tr>
          )))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceComparison; 