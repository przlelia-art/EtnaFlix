import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

const Login = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); // ← state pour le message d'erreur

    const handleLogin = () => {
        // Ici tu peux mettre ta logique réelle de connexion, API ou validation
        if (email === '' || password === '') {
            setError('Veuillez remplir tous les champs.');
            return;
        }

        // Exemple simple : utilisateur fictif
        if (email === 'test@test.com' && password === '1234') {
            setError('');
            navigation.replace('Home'); // accès à la page avec tous les films
        } else {
            setError('Email ou mot de passe incorrect.');
        }
    };

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            {/* Bouton Retour vers l’accueil */}
            <TouchableOpacity onPress={() => navigation.navigate('Welcome')} style={styles.backButton}>
                <Text style={styles.backButtonText}>← Accueil</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Connexion</Text>

            {/* Affichage du message d'erreur */}
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TextInput
                placeholder="Email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                placeholder="Mot de passe"
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Se connecter</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.link}>Pas encore de compte ? Inscrivez-vous</Text>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#9370DB', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
    backButton: { position: 'absolute', top: 50, left: 20 },
    backButtonText: { color: '#fff', fontSize: 16 },
    title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 10 },
    errorText: { color: '#FF5555', marginBottom: 10 },
    input: { width: '100%', backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 16, fontSize: 16 },
    button: { width: '100%', backgroundColor: '#6A4FDB', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    link: { marginTop: 15, color: '#F5E8FF', textDecorationLine: 'underline' },
});
