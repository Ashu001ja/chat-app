import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, ActivityIndicator, KeyboardAvoidingView,
    Platform, Alert,
} from 'react-native';

import {FontAwesome} from "@react-native-vector-icons/fontawesome"

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        // Replace with your auth logic
        await new Promise(r => setTimeout(r, 2000));
        setLoading(false);
        Alert.alert('Success', 'Signed in!');
        navigation.navigate('HomeScreen');
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.inner}>
                <View style={styles.logoMark} ><FontAwesome name={"angle-double-down"} size={50} color={'white'} /></View>
                <Text style={styles.heading}>Welcome back</Text>
                <Text style={styles.subheading}>Sign in to continue</Text>

                <Text style={styles.label}>EMAIL</Text>
                <TextInput
                    style={styles.input}
                    placeholder="you@example.com"
                    placeholderTextColor="#44425A"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={styles.label}>PASSWORD</Text>
                <View style={styles.pwWrap}>
                    <TextInput
                        style={[styles.input, { flex: 1 }]}
                        placeholder="Enter password"
                        placeholderTextColor="#44425A"
                        secureTextEntry={!showPw}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPw(!showPw)} style={styles.eyeBtn}>
                        <Text style={styles.eyeText}>{showPw ? '🙈' : '👁'}</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text style={styles.forgot}>Forgot password?</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
                    {loading
                        ? <ActivityIndicator color="#fff" />
                        : <Text style={styles.loginBtnText}>Sign In</Text>
                    }
                </TouchableOpacity>

                <View style={styles.signupRow}>
                    <Text style={styles.signupText}>Don't have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('signup')}>
                        <Text style={styles.signupLink}>Sign up</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0F0F14' },
    inner: { flex: 1, padding: 28, paddingTop: 60 },
    logoMark: {
        justifyContent:'center',
        alignItems: 'center',
        width: 48, height: 48,
        backgroundColor: '#7B5CE5',
        borderRadius: 14, marginBottom: 20,
    },
    heading: { fontSize: 28, fontWeight: '700', color: '#F0EEF8', marginBottom: 6 },
    subheading: { fontSize: 14, color: '#7A7890', marginBottom: 36 },
    label: { fontSize: 12, fontWeight: '600', color: '#7A7890', letterSpacing: 0.6, marginBottom: 8 },
    input: {
        height: 52, backgroundColor: '#1A1A24',
        borderWidth: 1, borderColor: '#2A2A38',
        borderRadius: 14, paddingHorizontal: 16,
        color: '#F0EEF8', fontSize: 15, marginBottom: 16,
    },
    pwWrap: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
    eyeBtn: { position: 'absolute', right: 14, padding: 8 },
    eyeText: { fontSize: 16 },
    forgot: { color: '#7B5CE5', fontSize: 13, textAlign: 'right', marginBottom: 28},
    loginBtn: {
        height: 54, backgroundColor: '#7B5CE5',
        borderRadius: 16, alignItems: 'center',
        justifyContent: 'center', marginBottom: 24,
    },
    loginBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 'auto' },
    signupText: { fontSize: 14, color: '#7A7890' },
    signupLink: { fontSize: 14, color: '#7B5CE5', fontWeight: '600' },
});