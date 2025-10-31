import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { UserContext } from './user';

const Register = ({ navigation }: any) => {
    const { users, addUser } = useContext(UserContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = () => {
        setError('');

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
        setError('Veuillez remplir tous les champs.');
        return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(normalizedEmail)) {
        setError('Adresse email invalide.');
        return;
    }

    // Vérifie si le compte existe déjà
    if (users.some(u => u.email === normalizedEmail)) {
        setError('Un compte avec cet email existe déjà.');
        return;
    }

    // Ajoute l'utilisateur au contexte
    addUser({ email: normalizedEmail, password });

    // Retour au login
    navigation.navigate('Login');
    };

    const goBack = () => navigation.navigate('Welcome');

    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <TouchableOpacity onPress={goBack} style={styles.backButton}>
                <Text style={styles.backButtonText}>← Accueil</Text>
            </TouchableOpacity>

                <Text style={styles.title}>Inscription</Text>
                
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
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>S'inscrire</Text>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
};

export default Register;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#9370DB', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
    backButton: { position: 'absolute', top: 50, left: 20 },
    backButtonText: { color: '#fff', fontSize: 16 },
    title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 30 },
    input: { width: '100%', backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 16, fontSize: 16 },
    button: { width: '100%', backgroundColor: '#6A4FDB', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    errorText: { color: '#ffcccc', marginBottom: 10, fontWeight: '600' },
});

