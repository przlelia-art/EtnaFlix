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

        if (!email || !password) {
            setError("Veuillez remplir tous les champs.");
            return;
        }

        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(email)) {
            setError("Adresse email invalide.");
            return;
        }

        const exists = users.some(u => u.email === email);
        if (exists) {
            setError("Un compte avec cet email existe déjà.");
            return;
        }

        addUser({ email, password });
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    };

    return (
        <View style={styles.container}>
            {/* --- Flèche retour --- */}
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.backText}>← Retour</Text>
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
        </View>
    );
};

export default Register;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#9370DB', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
    title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 30 },
    input: { width: '100%', backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 16, fontSize: 16 },
    button: { width: '100%', backgroundColor: '#6A4FDB', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    errorText: { color: '#ffcccc', marginBottom: 10, fontWeight: '600' },
    backButton: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(255,255,255,0.15)', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, },
    backText: { color: '#fff', fontSize: 16, fontWeight: '600', },
});
