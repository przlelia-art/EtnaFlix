import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = { navigation: any };

const Welcome: React.FC<Props> = ({ navigation }) => {
    const goToLogin = () => navigation.navigate('Login');

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.loginButton} onPress={goToLogin}>
                    <Text style={styles.loginButtonText}>Login</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.container}>
                <Text style={styles.title}>Bienvenue sur l'application ou vous pouvez choisir vos meilleurs films </Text>
                <Text style={styles.subtitle}>
                Découvre les films populaires et consulte leurs résumés !
                </Text>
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
        justifyContent: 'flex-end', // pousse le bouton à droite
        paddingTop: 44,             // espace pour la barre de statut
        paddingHorizontal: 16,
        paddingBottom: 12,
    },

    loginButton: {
        backgroundColor: '#6A4FDB',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
    },

    loginButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },

  // Contenu principal centré
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
    title: { color: '#fff', fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
    subtitle: { color: '#F5E8FF', fontSize: 16, textAlign: 'center', lineHeight: 22 },
});