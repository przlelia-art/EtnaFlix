# MyMovieApp - Application Mobile de Catalogue de Films

## 📋 Description

MyMovieApp est une application mobile cross-plateforme (iOS et Android) développée avec React Native et Expo. Elle permet aux utilisateurs d'explorer un catalogue de films, de visualiser des détails complets et de rechercher leurs films préférés via l'API TMDB (The Movie Database).

## 🎯 Objectifs pédagogiques

À l'issue de ce projet, vous serez capable de :

- Configurer un environnement de développement React Native avec Expo
- Créer une application mobile React Native fonctionnelle
- Récupérer et afficher des données depuis une API externe
- Mettre en place une navigation multi-écrans
- Implémenter une fonctionnalité de recherche
- Gérer les erreurs et les états de chargement
- Optimiser les performances de l'application

## ✨ Fonctionnalités

- 🎬 Exploration du catalogue de films populaires
- 🔍 Recherche de films par mot-clé
- 📱 Navigation multi-écrans fluide
- 🖼️ Affichage des affiches et détails des films
- ⚡ Rechargement en temps réel avec Expo
- 🎨 Interface utilisateur responsive et intuitive

## 🔧 Prérequis

### Logiciels nécessaires

- **Node.js** (version LTS recommandée) - [Télécharger](https://nodejs.org/en/download/package-manager)
- **npm** (inclus avec Node.js)
- **Expo CLI**
- **Expo Go** (application mobile disponible sur App Store et Google Play)

### Compte et clé API

- Compte TMDB - [Créer un compte](https://www.themoviedb.org/signup)
- Clé API TMDB - [Obtenir une clé](https://www.themoviedb.org/settings/api)

## 🚀 Installation

### 1. Installation de l'environnement

Installez Expo CLI globalement :

```bash
npm install -g expo-cli
```

### 2. Création du projet

```bash
expo init MyMovieApp
cd MyMovieApp
```

Sélectionnez le template **"blank"** pour commencer avec une structure minimale.

### 3. Installation des dépendances

```bash
# Navigation
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context

# (Optionnel) Pour les requêtes HTTP
npm install axios
```

### 4. Configuration de l'API TMDB

Créez un fichier `config.js` à la racine du projet :

```javascript
export const API_KEY = 'votre_clé_api_tmdb';
export const API_BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
```

⚠️ **Important** : Ne partagez jamais votre clé API publiquement. Ajoutez `config.js` à votre `.gitignore`.

## 📱 Lancement de l'application

### Sur votre ordinateur

```bash
expo start
```

Cela ouvrira Expo DevTools dans votre navigateur.

### Sur votre téléphone

1. Téléchargez l'application **Expo Go** depuis l'App Store (iOS) ou Google Play (Android)
2. Connectez votre téléphone au **même réseau Wi-Fi** que votre ordinateur
3. Scannez le QR code affiché dans le terminal ou sur Expo DevTools
4. L'application se lancera automatiquement sur votre téléphone

## 📖 Étapes de développement

### Étape 1 : Configuration de l'environnement avec Expo

**Objectif** : Configurer l'environnement de développement et tester la connexion mobile.

**Tâches** :
- Installation de Node.js, npm et Expo CLI
- Création du projet avec Expo
- Test de la connexion avec Expo Go sur téléphone
- Vérification du rechargement en temps réel

**Validation** : Application de base fonctionnelle visible sur votre téléphone.

---

### Étape 2 : Structure de base de l'application

**Objectif** : Comprendre la structure React Native et expérimenter avec les composants de base.

**Composants explorés** :
- `View` - Conteneur de mise en page
- `Text` - Affichage de texte
- `Button` - Interaction utilisateur
- `Image` - Affichage d'images
- `StyleSheet` - Gestion des styles

**Exemple de code** :

```javascript
import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  const [message, setMessage] = useState("Bienvenue dans MyMovieApp !");

  return (
    
      {message}
      <Button 
        title="Cliquez ici" 
        onPress={() => setMessage("Merci d'avoir cliqué !")} 
      />
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#add8e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
});
```

---

### Étape 3 : Intégration de l'API TMDB

**Objectif** : Récupérer des données de films depuis l'API TMDB.

**Tâches** :
- Création d'un compte TMDB et obtention de la clé API
- Requête HTTP avec `fetch` ou `Axios`
- Récupération de la liste des films populaires
- Stockage des données dans le state

**Exemple de requête** :

```javascript
import { useState, useEffect } from 'react';
import { API_KEY, API_BASE_URL } from './config';

const [movies, setMovies] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch(`${API_BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR`)
    .then(response => response.json())
    .then(data => {
      setMovies(data.results);
      setLoading(false);
    })
    .catch(error => {
      console.error(error);
      setLoading(false);
    });
}, []);
```

---

### Étape 4 : Affichage des films dans une liste

**Objectif** : Utiliser `FlatList` pour afficher la liste des films.

**Composants utilisés** :
- `FlatList` - Liste optimisée pour de grandes quantités de données
- `Image` - Affichage des affiches de films

**Exemple de code** :

```javascript
import { FlatList, Image, StyleSheet } from 'react-native';
import { IMAGE_BASE_URL } from './config';

<FlatList
  data={movies}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    
      
      {item.title}
    
  )}
/>

const styles = StyleSheet.create({
  movieItem: {
    flexDirection: 'row',
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#f9f9f9',
  },
  poster: {
    width: 100,
    height: 150,
    marginRight: 10,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
```

---

### Étape 5 : Navigation multi-écrans

**Objectif** : Implémenter la navigation entre l'écran d'accueil et les détails d'un film.

**Architecture** :
- Écran Home : Liste des films
- Écran Details : Détails d'un film spécifique

**Configuration de la navigation** :

```javascript
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

export default function App() {
  return (
    
      
        
        
      
    
  );
}
```

**Navigation vers les détails** :

```javascript
<TouchableOpacity 
  onPress={() => navigation.navigate('Details', { movieId: item.id })}
>
  {/* Contenu de la carte de film */}

```

---

### Étape 6 : Recherche de films

**Objectif** : Ajouter une barre de recherche pour filtrer les films.

**Composants utilisés** :
- `TextInput` - Champ de saisie de recherche
- API TMDB Search endpoint

**Exemple de code** :

```javascript
import { TextInput } from 'react-native';

const [searchQuery, setSearchQuery] = useState('');

const searchMovies = (query) => {
  if (query.length > 0) {
    fetch(`${API_BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=fr-FR`)
      .then(response => response.json())
      .then(data => setMovies(data.results))
      .catch(error => console.error(error));
  }
};

<TextInput
  style={styles.searchBar}
  placeholder="Rechercher un film..."
  value={searchQuery}
  onChangeText={(text) => {
    setSearchQuery(text);
    searchMovies(text);
  }}
/>
```

---

### Étape 7 : Gestion des états et erreurs

**Objectif** : Améliorer l'expérience utilisateur avec des indicateurs de chargement et gestion d'erreurs.

**États gérés** :
- `loading` - Pendant le chargement des données
- `error` - En cas d'erreur de requête

**Exemple de code** :

```javascript
import { ActivityIndicator } from 'react-native';

const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

// Dans le composant
if (loading) {
  return (
    
      
      Chargement des films...
    
  );
}

if (error) {
  return (
    
      
        Une erreur s'est produite. Veuillez réessayer.
      
      <Button title="Réessayer" onPress={() => fetchMovies()} />
    
  );
}
```


## 📚 Ressources utiles

### Documentation officielle

- [React Native](https://reactnative.dev/docs/getting-started)
- [Expo](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [TMDB API](https://developers.themoviedb.org/3/getting-started/introduction)

### Tutoriels et guides

- [React Native Tutorial](https://reactnative.dev/docs/tutorial)
- [Expo Guides](https://docs.expo.dev/guides/overview/)
- [Axios Documentation](https://axios-http.com/docs/intro)


## 🔍 Dépannage

### Problèmes courants

| Problème | Solution |
|----------|----------|
| Expo ne démarre pas | Vérifiez que Node.js est installé et à jour |
| QR code ne fonctionne pas | Assurez-vous d'être sur le même réseau Wi-Fi |
| API ne répond pas | Vérifiez votre clé API et votre connexion internet |
| Images ne s'affichent pas | Vérifiez l'URL de l'image et le `poster_path` |
| Erreur de navigation | Vérifiez l'installation de `react-navigation` |


### Problèmes d'installation

Suivez les instructions spécifiques à votre système d'exploitation :

- **Windows** : [Guide Windows](https://reactnative.dev/docs/environment-setup?os=windows)
- **macOS** : [Guide macOS](https://reactnative.dev/docs/environment-setup?os=macos)
- **Linux** : [Guide Linux](https://reactnative.dev/docs/environment-setup?os=linux)

## ⚙️ Configuration recommandée

### .gitignore

```gitignore
node_modules/
.expo/
.expo-shared/
npm-debug.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision
*.orig.*
web-build/
config.js
```

### Variables d'environnement

Pour la production, utilisez des variables d'environnement :

```bash
# .env
TMDB_API_KEY=votre_clé_api
```

## 👥 Contribution

Ce projet est réalisé dans un cadre pédagogique. Les améliorations et suggestions sont les bienvenues via pull requests.
