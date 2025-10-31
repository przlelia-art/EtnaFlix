import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
    overview?: string;
};

type Props = {
    movies: Movie[];
    navigation: any;
    API_KEY: string; // passe la clé API en prop
};

const Home: React.FC<Props> = ({ movies: initialMovies, navigation, API_KEY }) => {
    const [movies, setMovies] = useState(initialMovies);
    const [query, setQuery] = useState('');
    const [error, setError] = useState('');

    const searchMovies = (text: string) => {
        setQuery(text);
        setError(''); // reset de l'erreur à chaque nouvelle recherche

        if (!text) {
            setMovies(initialMovies);
            return;
        }

        fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${text}`)
            .then(res => res.json())
            .then(data => {
                if (data.results && data.results.length > 0) {
                    setMovies(data.results);
                } else {
                    setMovies([]);
                    setError("Aucun film trouvé pour cette recherche.");
                }
            })
            .catch(() => setError("Une erreur est survenue. Veuillez réessayer."));
    };

    const goToLogin = () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    const goToWelcome = () => navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });

    const renderItem = ({ item }: { item: Movie }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Details', { movie: item })} activeOpacity={0.8}>
            {item.poster_path ? (
                <Image source={{ uri: `https://image.tmdb.org/t/p/w342${item.poster_path}` }} style={styles.image} />
            ) : (
                <View style={[styles.image, styles.noPoster]}>
                    <Text style={styles.noPosterText}>Pas d'affiche</Text>
                </View>
            )}
            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Films populaires</Text>
                <TouchableOpacity onPress={goToLogin} style={styles.headerButton}>
                    <Text style={styles.headerButtonText}>Login</Text>
                </TouchableOpacity>
            </View>

            {/* Barre de recherche */}
            <TextInput
                placeholder="Rechercher un film..."
                style={styles.searchInput}
                value={query}
                onChangeText={searchMovies}
            />

            {/* Message d'erreur */}
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            {/* Liste des films */}
            <FlatList
                data={movies}
                keyExtractor={(i) => String(i.id)}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 12, paddingBottom: 100 }}
            />

            {/* Bouton Accueil */}
            <TouchableOpacity style={styles.footerButton} onPress={goToWelcome}>
                <Text style={styles.footerButtonText}>Accueil</Text>
            </TouchableOpacity>
        </View>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#9370DB' },

    header: {
        width: '100%',
        paddingHorizontal: 16,
        paddingTop: 50,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
    headerButton: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 14,
    },
    headerButtonText: { color: '#fff', fontWeight: '600' },

    searchInput: { backgroundColor: '#fff', margin: 12, padding: 12, borderRadius: 12, fontSize: 16 },

    errorText: { color: '#ffcccc', textAlign: 'center', marginBottom: 8 },

    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        marginBottom: 10,
        marginHorizontal: 12,
        alignItems: 'center',
    },
    image: { width: 80, height: 120, borderRadius: 8, marginRight: 12, backgroundColor: '#ddd' },
    noPoster: { justifyContent: 'center', alignItems: 'center' },
    noPosterText: { color: '#555', fontSize: 12 },
    title: { color: '#6A4FDB', fontSize: 16, fontWeight: '600', flexShrink: 1 },

    footerButton: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: '#6A4FDB',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    footerButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
