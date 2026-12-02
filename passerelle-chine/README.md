# Passerelle Chine — site vitrine

Site statique (HTML / CSS / JS, aucune dépendance) pour Passerelle Chine, agent de sourcing basé à Guangzhou.

## Structure
- `index.html` — page unique : accueil, services, secteurs, méthode, pourquoi nous, FAQ, contact
- `mentions-legales.html` — mentions légales + RGPD (**champs surlignés à compléter**)
- `css/style.css`, `js/main.js`, `favicon.svg`, `robots.txt`, `sitemap.xml`

## Mise en ligne
Glisser le dossier sur https://app.netlify.com/drop (gratuit), ou l'envoyer chez n'importe quel hébergeur (OVH, o2switch…).

## À faire avant la mise en ligne
1. **Nom de domaine** : remplacer `https://www.passerelle-chine.fr` (balises canonical, og:url, JSON-LD, robots.txt, sitemap.xml) par le vrai domaine.
2. **Formulaire** : il passe par FormSubmit (gratuit, sans serveur). Au tout premier envoi, FormSubmit envoie un e-mail d'activation à contact.passerelle.chine@gmail.com : cliquer sur le lien pour activer. En cas d'échec, le formulaire ouvre la messagerie du visiteur (repli mailto).
3. **Mentions légales** : compléter forme juridique, SIRET, adresse, directeur de publication, hébergeur.
4. **Photos** : chargées depuis Unsplash (licence libre). Idéalement, les remplacer par vos propres photos d'usines / de contrôles qualité (plus rassurant), ou les télécharger dans un dossier `images/` pour ne plus dépendre d'Unsplash.
5. **SEO** : déclarer le site dans Google Search Console et soumettre `sitemap.xml` ; créer une fiche Google Business Profile.
