# OfficePrint Solutions - Site Web

Site web professionnel pour une société de location, vente et maintenance d'imprimantes Ricoh et Lexmark.

## Structure du Projet

- `index.html` - Page principale du site
- `styles.css` - Styles CSS du site
- `script.js` - Scripts JavaScript pour les interactions et le formulaire

## Fonctionnalités

- ✅ Page d'accueil moderne avec section hero
- ✅ Section services détaillée
- ✅ Section "À propos" mettant en avant les valeurs de l'entreprise
- ✅ Formulaire de contact complet avec validation
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Navigation fluide avec scroll automatique
- ✅ Animations au scroll

## Formulaire de Contact

Le formulaire permet de :
- Demander un devis
- Demander des renseignements
- Commander des toner
- Demander une intervention de maintenance
- etc.

Les champs incluent :
- Nom complet (obligatoire)
- Entreprise
- Email (obligatoire)
- Téléphone (obligatoire)
- Type de demande (obligatoire)
- Marque souhaitée (Ricoh/Lexmark)
- Message (obligatoire)
- Acceptation RGPD (obligatoire)

## Pour Intégrer le Formulaire

Actuellement, le formulaire simule l'envoi. Pour le connecter à un backend réel :

1. Modifiez la fonction `simulateFormSubmission` dans `script.js`
2. Remplacez-la par un appel API réel :

```javascript
const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
```

## Personnalisation

- **Couleurs** : Modifiez les variables CSS dans `styles.css` (section `:root`)
- **Contenu** : Modifiez les textes dans `index.html`
- **Logo** : Remplacez le texte "OfficePrint Solutions" par votre logo

## Lancement

Ouvrez simplement `index.html` dans votre navigateur ou servez-le via un serveur web local (WAMP, XAMPP, etc.)
# office_site
