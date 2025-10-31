import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { UserContext } from './user';

const Login = ({ navigation }: any) => {
    const { users } = useContext(UserContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        setError('');

        if (!email || !password) {
            setError("Veuillez remplir tous les champs.");
            return;
        }

        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(email)) {
            setError("Adresse email invalide.");
            return;
        }

        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            setError("Compte inexistant ou mot de passe incorrect.");
            return;
        }

        navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    };

    const goToHome = () => {
        navigation.navigate('Welcome'); // Retour à l'accueil
    };


    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            {/* Bouton Retour */}
            <TouchableOpacity onPress={goToHome} style={styles.backButton}>
                <Text style={styles.backButtonText}>← Accueil</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Connexion</Text>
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
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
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
    backButton: { position: 'absolute', top: 50, left: 20 }, // bouton en haut à gauche
    backButtonText: { color: '#fff', fontSize: 16 },
    title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 30 },
    input: { width: '100%', backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 16, fontSize: 16 },
    button: { width: '100%', backgroundColor: '#6A4FDB', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    link: { marginTop: 15, color: '#F5E8FF', textDecorationLine: 'underline' },
    errorText: { color: '#ffcccc', marginBottom: 10, fontWeight: '600' },
});
