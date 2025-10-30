import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = { navigation: any };

const Welcome: React.FC<Props> = ({ navigation }) => {
    const goToLogin = () => navigation.navigate('Login');
    const goToHome = () => navigation.navigate('Home');

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.title}>Bienvenue sur l'application pour voir vos meilleurs films</Text>
                <Text style={styles.subtitle}>
                Découvre les films populaires et consulte leurs résumés !
                </Text>

        
                <TouchableOpacity style={styles.loginButton} onPress={goToLogin}>
                    <Text style={styles.loginButtonText}>Login</Text>
                </TouchableOpacity>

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
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },

    title: { color: '#fff', fontSize: 28, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
    subtitle: { color: '#F5E8FF', fontSize: 16, textAlign: 'center', marginBottom: 24, lineHeight: 22 },

    loginButton: {
        backgroundColor: '#6A4FDB',
        paddingVertical: 14,
        paddingHorizontal: 36,
        borderRadius: 12,
        marginBottom: 12,
    },

    loginButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },

    ghostButton: {
        borderWidth: 2,
        borderColor: '#fff',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
    },

    ghostButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
