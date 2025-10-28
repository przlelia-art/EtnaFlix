import React, {useState, useEffect} from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './pages/login';
import Register from './pages/register';
import Home from './pages/home';

const Stack = createNativeStackNavigator();

export default function App() {
  const [movies, setMovies] = useState([]);

const API_KEY = 'bccc4721b23a65f0269129c2f0394229';
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=fr-FR`;

useEffect(() => {
  fetch(API_URL)
  .then(response => response.json())
  .then(data => {
   console.log(data.results); // Affiche les films dans la console
   setMovies(data.results); // Stocke les films dans le state
  })
  .catch(error => console.error(error));
}, []);


  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Home">
          {props => <Home {...props} movies={movies} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

