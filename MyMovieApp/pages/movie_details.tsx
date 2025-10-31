import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
    overview?: string;
};

type Props = {
    route: any;
    navigation: any;
};

const MovieDetails: React.FC<Props> = ({ route, navigation }) => {
    const { movie } = route.params as { movie: Movie };

    const goToLogin = () => {
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    };

    const goToWelcome = () => {
        navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
    };

    const goBack = () => {
        if (navigation.canGoBack()) navigation.goBack();
        else navigation.navigate('Home'); // fallback si la pile est vide
    };

    return (
        <View style={styles.container}>
            {/* Header avec bouton Retour et Login */}
            <View style={styles.header}>
                <TouchableOpacity onPress={goBack} style={styles.backButton}>
                    <Text style={{ color: '#fff', fontSize: 20 }}>←</Text>
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Détails du film</Text>

                <TouchableOpacity onPress={goToLogin} style={styles.headerButton}>
                    <Text style={styles.headerButtonText}>Login</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}> {movie.poster_path ? (
                <View style={styles.posterWrap}>
                    <Image
                        source={{ uri: `https://image.tmdb.org/t/p/w342${movie.poster_path}` }}
                        style={styles.posterInner}
                        resizeMode="cover" // ou "contain" si tu veux zéro découpe
                        />
                </View>
            ) : (
                <View style={[styles.posterWrap, styles.noPoster]}>
                    <Text style={styles.noPosterText}>Pas d'affiche</Text>
                </View>
    )}

                    <Text style={styles.title}>{movie.title}</Text>
    <               Text style={styles.overview}>{movie.overview || 'Pas de résumé disponible.'}</Text>
            </ScrollView>


            {/* Bouton Accueil en bas */}
            <TouchableOpacity style={styles.footerButton} onPress={goToWelcome}>
                <Text style={styles.footerButtonText}>Accueil</Text>
            </TouchableOpacity>
        </View>
    );
};

export default MovieDetails;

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
    backButton: {
        padding: 6,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
    },
    headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
    headerButton: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 14,
    },
    headerButtonText: { color: '#fff', fontWeight: '600' },

    image: { width: '100%', height: 400, borderRadius: 12, marginBottom: 16, backgroundColor: '#ddd' },
    noPoster: { justifyContent: 'center', alignItems: 'center' },
    noPosterText: { color: '#555', fontSize: 14 },

    title: { color: '#fff', fontSize: 24, fontWeight: '700', marginBottom: 12 },
    overview: { color: '#F5E8FF', fontSize: 16, lineHeight: 22 },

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

    posterWrap: {
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        backgroundColor: '#ddd',
    },


    posterInner: {
        width: '100%',
        height: undefined,
        aspectRatio: 2 / 3, // ratio portrait 2:3
},

});

