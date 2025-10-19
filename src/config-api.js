// Configuration des clés API pour la recherche web
export const API_CONFIG = {
  // Google Custom Search API (CONFIGURÉ)
  GOOGLE: {
    API_KEY: 'AIzaSyCDsS3Te9xbMPDVGC3_zEf-IHug3E1_SPM',
    CX: 'e703a976340124053'
  },
  
  // Proxy local pour e-commerce
  PROXY: {
    URL: 'http://localhost:3001/api/fetch'
  }
};

// Instructions pour configurer les variables d'environnement
export const ENV_SETUP = `
# Configuration Google API (déjà configurée !)
# Vos clés sont déjà dans le code :
# - API Key: AIzaSyCDsS3Te9xbMPDVGC3_zEf-IHug3E1_SPM
# - CX: e703a976340124053

# Pour le proxy e-commerce, créez un fichier .env.local avec :
REACT_APP_PROXY_URL=http://localhost:3001/api/fetch

# Puis redémarrez l'application : npm start
`;
