import React, {useState, useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
const API_KEY = 'bccc4721b23a65f0269129c2f0394229';
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=fr-FR`;

import Login from './pages/login';
import Register from './pages/register';
import Home from './pages/home';

const Stack = createNativeStackNavigator();
const [movies, setMovies] = useState([]);

useEffect(() => {
  fetch(API_URL)
  .then(response => response.json())
  .then(data => {
   console.log(data.results); // Affiche les films dans la console
   setMovies(data.results); // Stocke les films dans le state
  })
  .catch(error => console.error(error));
}, []);

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

