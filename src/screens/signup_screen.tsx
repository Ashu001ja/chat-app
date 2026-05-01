import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';
export default function SignUpScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showCf, setShowCf] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const getStrength = pw => {
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColor = ['#2A2A38', '#E24B4A', '#BA7517', '#1D9E75', '#0F6E56'];
  const score = getStrength(password);

  const handleSignup = async () => {
    if (!email || !password || !confirm) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert('Error', 'Enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    if (!agreed) {
      Alert.alert('Error', 'Please accept the Terms of Service.');
      return;
    }
    setLoading(true);
    // Replace with your auth logic (Firebase, Supabase, etc.)
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    Alert.alert('Success', 'Account created!');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.inner}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoMark}>
          <FontAwesome name={'angle-double-down'} size={50} color={'white'} />
        </View>
        <Text style={styles.heading}>Create account</Text>
        <Text style={styles.sub}>Sign up with your email and password</Text>

        {/* Email */}
        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor="#3E3D56"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <Text style={styles.label}>PASSWORD</Text>
        <View style={styles.pwRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Min. 8 characters"
            placeholderTextColor="#3E3D56"
            secureTextEntry={!showPw}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPw(!showPw)}
            style={styles.eyeBtn}
          >
            <Text style={styles.eyeText}>{showPw ? '🙈' : '👁'}</Text>
          </TouchableOpacity>
        </View>

        {/* Strength bar */}
        {password.length > 0 && (
          <View style={styles.strengthWrap}>
            <View style={styles.strengthBars}>
              {[1, 2, 3, 4].map(i => (
                <View
                  key={i}
                  style={[
                    styles.sbar,
                    {
                      backgroundColor:
                        i <= score ? strengthColor[score] : '#2A2A38',
                    },
                  ]}
                />
              ))}
            </View>
            <Text
              style={[styles.strengthLabel, { color: strengthColor[score] }]}
            >
              {strengthLabel[score]}
            </Text>
          </View>
        )}

        {/* Confirm */}
        <Text style={styles.label}>CONFIRM PASSWORD</Text>
        <View style={styles.pwRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Re-enter password"
            placeholderTextColor="#3E3D56"
            secureTextEntry={!showCf}
            value={confirm}
            onChangeText={setConfirm}
          />
          <TouchableOpacity
            onPress={() => setShowCf(!showCf)}
            style={styles.eyeBtn}
          >
            <Text style={styles.eyeText}>{showCf ? '🙈' : '👁'}</Text>
          </TouchableOpacity>
        </View>
        {confirm.length > 0 && password !== confirm && (
          <Text style={styles.errText}>Passwords do not match.</Text>
        )}

        {/* Terms */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAgreed(!agreed)}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxOn]}>
            {agreed && <Text style={styles.checkMark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn}
          onPress={handleSignup}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Create Account</Text>
          )}
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('login')}>
            <Text style={styles.loginLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F14' },
  inner: { padding: 28, paddingTop: 64, paddingBottom: 40 },
  logoMark: {
    justifyContent:'center',
    alignItems:'center',
    width: 50,
    height: 50,
    backgroundColor: '#7B5CE5',
    borderRadius: 15,
    marginBottom: 22,
  },
  heading: {
    fontSize: 27,
    fontWeight: '700',
    color: '#F0EEF8',
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  sub: { fontSize: 14, color: '#7A7890', marginBottom: 28 },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: '#7A7890',
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  input: {
    height: 52,
    backgroundColor: '#1A1A24',
    borderWidth: 1,
    borderColor: '#2A2A38',
    borderRadius: 14,
    paddingHorizontal: 16,
    color: '#F0EEF8',
    fontSize: 14,
    marginBottom: 16,
  },
  pwRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  eyeBtn: { position: 'absolute', right: 12, padding: 8 },
  eyeText: { fontSize: 16 },
  strengthWrap: { marginBottom: 16 },
  strengthBars: { flexDirection: 'row', gap: 5, marginBottom: 4 },
  sbar: { flex: 1, height: 3, borderRadius: 2 },
  strengthLabel: { fontSize: 11 },
  errText: { fontSize: 11, color: '#E24B4A', marginBottom: 12, marginTop: -4 },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 24,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: '#1A1A24',
    borderWidth: 1,
    borderColor: '#2A2A38',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: { backgroundColor: '#7B5CE5', borderColor: '#7B5CE5' },
  checkMark: { color: '#fff', fontSize: 12, fontWeight: '700' },
  termsText: { fontSize: 12, color: '#7A7890', flex: 1, lineHeight: 18 },
  termsLink: { color: '#7B5CE5', fontWeight: '500' },
  btn: {
    height: 54,
    backgroundColor: '#7B5CE5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  loginRow: { flexDirection: 'row', justifyContent: 'center' },
  loginText: { fontSize: 13, color: '#7A7890' },
  loginLink: { fontSize: 13, color: '#7B5CE5', fontWeight: '600' },
});
