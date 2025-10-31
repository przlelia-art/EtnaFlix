import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserProvider } from './pages/user';

import Welcome from './pages/welcome';
import Login from './pages/login';
import Register from './pages/register';
import Home from './pages/home';
import MovieDetails from './pages/movie_details'; // attention à la casse du fichier

const Stack = createNativeStackNavigator();

export default function App() {
  const [movies, setMovies] = useState ([]);

  const API_KEY = 'bccc4721b23a65f0269129c2f0394229';
  const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=fr-FR`;

  useEffect(() => {
    fetch(API_URL)
      .then(r => r.json())
      .then(data => setMovies(data.results || []))
      .catch(e => console.error(e));
  }, []);

  return (
    <UserProvider>
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"   // <--- bien respecter la casse et le nom d'écran déclaré
        screenOptions={{ headerShown: false }}
      >
        {/* Déclare Welcome comme écran d'accueil */}
        <Stack.Screen name="Welcome" component={Welcome} />

        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Home">
          {props => <Home {...props} movies={movies} />}
        </Stack.Screen>
        <Stack.Screen name="Details" component={MovieDetails} />
      </Stack.Navigator>
    </NavigationContainer>
    </UserProvider>
  );
}
