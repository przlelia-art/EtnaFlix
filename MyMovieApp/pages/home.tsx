import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';

// Définition du type d'un film
type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
};

// Props de Home
type HomeProps = {
    movies: Movie[];
};

const Home: React.FC<HomeProps> = ({ movies }) => {

  // Fonction pour afficher chaque film
    const renderItem = ({ item }: { item: Movie }) => (
    <View style={styles.card}>
            {item.poster_path && (
        <Image
            source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
            style={styles.image}
        />
        )}
        <Text style={styles.movieTitle}>{item.title}</Text>
    </View>
    );

    return (
    <View style={styles.container}>
        <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 20 }}
        />
    </View>
    );
};

export default Home;

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#9370DB', // fond violet
        padding: 10,
    },

    card: {
        marginBottom: 20,
        alignItems: 'center',
    },

    image: {
        width: 150,
        height: 220,
        borderRadius: 12,
        marginBottom: 10,
    },

    movieTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
});

