// pages/Welcome.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet }from 'react-native';
import { SafeAreaView} from 'react-native-safe-area-context';

type Props = {
    navigation: any;
};

const Welcome: React.FC<Props> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.title}>Bienvenue sur l'appli pour voir les meilleurs films</Text>
                <Text style={styles.subtitle}>
                Découvre les films populaires, consulte les résumés et trouve ton prochain coup de cœur 
                </Text>

            <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Login')}
            >
            <Text style={styles.primaryButtonText}>Se connecter</Text>
            </TouchableOpacity>

            <TouchableOpacity
            style={styles.ghostButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('Home')}
            >
            <Text style={styles.ghostButtonText}>Voir les films (accès direct)</Text>
            </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Welcome;

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#9370DB',
    },

    container: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        color: '#fff',
        fontSize: 28,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 12,
    },

    subtitle: {
        color: '#F5E8FF',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 28,
        lineHeight: 22,
    },

    primaryButton: {
        backgroundColor: '#6A4FDB',
        paddingVertical: 14,
        paddingHorizontal: 36,
        borderRadius: 12,
        marginBottom: 12,
    },

    primaryButtonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },

    ghostButton: {
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 10,
    },

    ghostButtonText: {
        color: '#F5E8FF',
        fontSize: 14,
        textDecorationLine: 'underline',
    },
});
