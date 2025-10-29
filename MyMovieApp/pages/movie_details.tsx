import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const MovieDetails = ({ route, navigation }: any) => {
    const movie = route.params?.movie;

    if (!movie) {
        return (
            <View style={styles.center}>
                <Text style={{ color: '#fff' }}>Aucun film sélectionné.</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
        {/* Barre du haut */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>← Retour</Text>
                </TouchableOpacity>
            </View>

        {movie.poster_path && (
            <Image
                source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
                style={styles.poster}
            />
        )}

        <Text style={styles.title}>{movie.title}</Text>

        <Text style={styles.heading}>Résumé</Text>
        <Text style={styles.overview}>
            {movie.overview && movie.overview.length > 0
            ? movie.overview
            : "Pas de résumé disponible."}
        </Text>
        </ScrollView>
    );
};

export default MovieDetails;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#9370DB',
        paddingHorizontal: 20,
        paddingBottom: 40,
        alignItems: 'center',
    },

    header: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginTop: 50, // espace avec le haut de l’écran
        marginBottom: 20,
    },

    backButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)', // léger fond transparent
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
    },

    backText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },

    poster: {
        width: '100%',
        height: 400,
        borderRadius: 12,
        marginBottom: 20,
    },

    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 16,
    },

    heading: {
        alignSelf: 'flex-start',
        color: '#F5E8FF',
        fontWeight: '700',
        fontSize: 18,
        marginBottom: 8,
    },
    
    overview: {
        color: '#fff',
        fontSize: 16,
        lineHeight: 22,
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#9370DB',
    },
});

