// Service d'envoi d'emails aux fournisseurs
// Utilise EmailJS côté client (via REST) si les clés sont configurées, sinon log et ignore

const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

function isConfigured() {
  return Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
}

function logMissingEnvIfAny() {
  const missing = [];
  if (!EMAILJS_SERVICE_ID) missing.push('REACT_APP_EMAILJS_SERVICE_ID');
  if (!EMAILJS_TEMPLATE_ID) missing.push('REACT_APP_EMAILJS_TEMPLATE_ID');
  if (!EMAILJS_PUBLIC_KEY) missing.push('REACT_APP_EMAILJS_PUBLIC_KEY');
  if (missing.length > 0) {
    console.warn('EmailJS env manquantes:', missing.join(', '));
  } else {
    console.log('EmailJS env chargées:', {
      REACT_APP_EMAILJS_SERVICE_ID: EMAILJS_SERVICE_ID,
      REACT_APP_EMAILJS_TEMPLATE_ID: EMAILJS_TEMPLATE_ID,
      REACT_APP_EMAILJS_PUBLIC_KEY: EMAILJS_PUBLIC_KEY ? EMAILJS_PUBLIC_KEY.slice(0,4) + '***' : null
    });
  }
}

// Construit un contenu textuel simple listant les besoins
export function buildMaterialsText(materials) {
  if (!Array.isArray(materials)) return '';
  return materials
    .map((m, idx) => `${idx + 1}. ${m.materialName || m.name} — quantité: ${m.quantity}`)
    .join('\n');
}

export async function sendSupplierRequestEmail({ toEmail, supplierName, projectId, materials, requesterEmail }) {
  try {
    if (!toEmail) return { ok: false, skipped: true, reason: 'missing_to_email' };
    if (!isConfigured()) {
      console.warn('EmailJS non configuré. Email non envoyé pour:', toEmail);
      logMissingEnvIfAny();
      return { ok: false, skipped: true, reason: 'emailjs_not_configured' };
    }

    const materialsText = buildMaterialsText(materials);
    console.log('Contenu materials_text envoyé à EmailJS:', materialsText);

    const payload = {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: {
        to_email: toEmail,
        supplier_name: supplierName || 'Fournisseur',
        project_id: projectId || 'N/A',
        // Plusieurs alias pour garantir la réception selon le template EmailJS
        materials_text: materialsText,
        materials_list: materialsText,
        message: materialsText,
        content: materialsText,
        requester_email: requesterEmail || 'no-reply@example.com'
      }
    };

    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('EmailJS error:', text);
      return { ok: false, error: text };
    }

    return { ok: true };
  } catch (err) {
    console.error('Erreur envoi email:', err);
    return { ok: false, error: err.message };
  }
}

// Envoie un email à chaque fournisseur (unique) avec la liste des matériaux
export async function notifySuppliersWithMaterials({ suppliers, materials, projectId, requesterEmail }) {
  if (!Array.isArray(suppliers) || suppliers.length === 0) return { sent: 0 };
  const uniqueByEmail = new Map();
  suppliers.forEach(s => {
    const email = s.email || s.supplierEmail;
    if (email && !uniqueByEmail.has(email)) {
      uniqueByEmail.set(email, s);
    }
  });

  let sent = 0;
  for (const [email, supplier] of uniqueByEmail.entries()) {
    const result = await sendSupplierRequestEmail({
      toEmail: email,
      supplierName: supplier.name,
      projectId,
      materials,
      requesterEmail
    });
    if (result.ok) sent += 1;
  }
  return { sent, total: uniqueByEmail.size };
}

export default {
  sendSupplierRequestEmail,
  notifySuppliersWithMaterials,
  buildMaterialsText
};


