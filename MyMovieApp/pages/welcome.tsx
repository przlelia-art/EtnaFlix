import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

type Props = { navigation: any };

const { width } = Dimensions.get('window');

const Welcome: React.FC<Props> = ({ navigation }) => {
    const goToLogin = () => navigation.navigate('Login');
    const goToHome = () => navigation.navigate('Home');

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Bienvenue 🎬</Text>
            <TouchableOpacity style={styles.headerButton} onPress={goToLogin}>
                <Text style={styles.headerButtonText}>Login</Text>
            </TouchableOpacity>
            </View>

            <View style={styles.container}>
                <Text style={styles.title}>Découvre les films populaires !</Text>
                <Text style={styles.subtitle}>
                Parcours les films du moment et consulte leurs résumés.  
                Tu peux te connecter pour enregistrer tes favoris.
                </Text>

            <TouchableOpacity
                style={styles.ghostButton}
                activeOpacity={0.85}
                onPress={goToHome}
            >
                <Text style={styles.ghostButtonText}>Voir les films (accès direct)</Text>
            </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default Welcome;

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#9370DB' },

    header: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 50,
        paddingBottom: 12,
    },

    headerTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },

    headerButton: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 14,
    },

    headerButtonText: { color: '#fff', fontWeight: '600' },

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },

    title: { color: '#fff', fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
    subtitle: { color: '#F5E8FF', fontSize: 16, textAlign: 'center', lineHeight: 22, marginBottom: 24 },

    ghostButton: {
        borderWidth: 2,
        borderColor: '#fff',
        paddingVertical: 14,
        paddingHorizontal: width * 0.15,
        borderRadius: 12,
    },

    ghostButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
