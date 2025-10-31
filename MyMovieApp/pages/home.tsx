import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput, ViewStyle, TextStyle, ImageStyle } from 'react-native';

type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
    overview?: string;
};

type Props = {
    movies: Movie[];
    navigation: any;
    API_KEY: string;
};

const Home: React.FC<Props> = ({ movies: initialMovies, navigation, API_KEY }) => {
    const [movies, setMovies] = useState(initialMovies);
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);

  // Débouncer la recherche
        useEffect(() => {
    const timer = setTimeout(() => {
        if (!query) {
            setMovies(initialMovies);
            setLoading(false);
            return;
        }

        setLoading(true);

        // Recherche locale d'abord
        const localResults = initialMovies.filter(movie =>
            movie.title.toLowerCase().includes(query.toLowerCase())
        );

        if (localResults.length > 0) {
            setMovies(localResults);
            setLoading(false);
            return;
        }

        // Sinon recherche sur l'API TMDB
        fetch(
            `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=fr-FR&query=${encodeURIComponent(query)}`
        )
        .then(res => res.json())
        .then(data => {
            setMovies(data.results || []);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setMovies([]);
            setLoading(false);
        });
    }, 500); // délai pour ne pas spammer l'API

    return () => clearTimeout(timer);
}, [query]);

    const renderItem = ({ item }: { item: Movie }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { movie: item })}
            activeOpacity={0.8}
        >

        {item.poster_path ? (
        <Image
            source={{ uri: `https://image.tmdb.org/t/p/w342${item.poster_path}` }}
            style={styles.image}
        />
        ) : (

        <View style={[styles.image, styles.noPoster]}>
            <Text style={styles.noPosterText}>Pas d'affiche</Text>
        </View>
        )}

        <Text style={styles.title} numberOfLines={2}>
            {item.title}
        </Text>
        </TouchableOpacity>
    );

    const goToLogin = () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    const goToWelcome = () => navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });

    return (
        <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
            <Text style={styles.headerTitle}>Films populaires</Text>
            <TouchableOpacity onPress={goToLogin} style={styles.buttonSmall}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
        </View>

        {/* Barre de recherche */}
        <TextInput
            placeholder="Rechercher un film..."
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
        />

        {/* Messages ou liste */}
        {loading ? (
            <Text style={styles.message}>Recherche en cours...</Text>
        ) : movies.length === 0 && query ? (
            <Text style={styles.message}>Aucun film trouvé</Text>
        ) : (

        <FlatList
            data={movies}
            keyExtractor={i => String(i.id)}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 100 }}
        />
        )}

        {/* Bouton Accueil */}
        <TouchableOpacity
            style={[styles.buttonBig, { position: 'absolute', bottom: 20, left: 20, right: 20 }]}
            onPress={goToWelcome}
        >
            <Text style={styles.buttonText}>Accueil</Text>
        </TouchableOpacity>
        </View>
    );
};

export default Home;

// Styles
type Styles = {
    container: ViewStyle;
    header: ViewStyle;
    headerTitle: TextStyle;
    card: ViewStyle;
    image: ImageStyle;
    noPoster: ViewStyle;
    noPosterText: TextStyle;
    title: TextStyle;
    searchInput: TextStyle;
    buttonSmall: ViewStyle;
    buttonBig: ViewStyle;
    buttonText: TextStyle;
    message: TextStyle;
};

const baseButton: ViewStyle = {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#6A4FDB',
};

const styles = StyleSheet.create<Styles>({
    container: { flex: 1, backgroundColor: '#9370DB', paddingTop: 50 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 },
    headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
    card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 10, margin: 12, alignItems: 'center' },
    image: { width: 80, height: 120, borderRadius: 8, marginRight: 12, backgroundColor: '#ddd' },
    noPoster: { justifyContent: 'center', alignItems: 'center' },
    noPosterText: { color: '#555', fontSize: 12 },
    title: { color: '#6A4FDB', fontSize: 16, fontWeight: '600', flexShrink: 1 },
    searchInput: { backgroundColor: '#fff', margin: 12, padding: 12, borderRadius: 12, fontSize: 16 },
    buttonSmall: { ...baseButton, paddingVertical: 6, paddingHorizontal: 12 },
    buttonBig: { ...baseButton },
    buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
    message: { color: '#fff', textAlign: 'center', marginTop: 20, fontSize: 16 },
});