import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';

type Movie = {
    id: number;
    title: string;
    poster_path: string | null;
    overview?: string;
};

type Props = {
    movies: Movie[];
    navigation: any;
};

const Home: React.FC<Props> = ({ movies, navigation }) => {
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
            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={movies}
                keyExtractor={(i) => String(i.id)}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 12 }}
            />
        </View>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#9370DB' },

    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 10,
        marginBottom: 10,
        alignItems: 'center',
    },

    image: { width: 80, height: 120, borderRadius: 8, marginRight: 12, backgroundColor: '#ddd' },
    noPoster: { justifyContent: 'center', alignItems: 'center' },
    noPosterText: { color: '#555', fontSize: 12 },
    title: { color: '#6A4FDB', fontSize: 16, fontWeight: '600', flexShrink: 1 },
});
