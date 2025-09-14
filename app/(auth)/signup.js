import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {

View,
Text,
TextInput,
TouchableOpacity,
ActivityIndicator,
StyleSheet,
KeyboardAvoidingView,
Platform,
ScrollView,
Alert,
} from 'react-native';
// Replace path below with your actual auth util. It should export a `signUp({ name, email, password })` async function.

export default function SignupScreen() {
const router = useRouter();
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

const [loading, setLoading] = useState(false);

const handleSignUp = async () => {
    if (!name.trim() || !email.trim() || !password) {
        Alert.alert('Validation', 'Please fill all fields.');
        return;
    }

    setLoading(true);
    try {
        console.log('Signing up', { name, email });
        router.replace('/login')
    } catch (err) {
        const message = err?.message || 'Failed to create account';
        Alert.alert('Sign up error', message);
        setLoading(false);
    }
};

return (
    <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
        <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.inner}>
                <Text style={styles.title}>Create account</Text>

                <View style={styles.field}>
                    <Text style={styles.label}>Full name</Text>
                    <TextInput
                        value={name}
                        onChangeText={setName}
                        placeholder="Your name"
                        style={styles.input}
                        editable={!loading}
                        returnKeyType="next"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        value={email}
                        onChangeText={setEmail}
                        placeholder="you@example.com"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        style={styles.input}
                        editable={!loading}
                        returnKeyType="next"
                    />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Password</Text>
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="At least 6 characters"
                        secureTextEntry
                        style={styles.input}
                        editable={!loading}
                        returnKeyType="done"
                    />
                </View>

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={handleSignUp}
                    disabled={loading}
                    accessibilityRole="button"
                >
                    {loading ? (
                        <View style={styles.loadingRow}>
                            <ActivityIndicator color="#fff" />
                            <Text style={styles.buttonText}>  Creating...</Text>
                        </View>
                    ) : (
                        <Text style={styles.buttonText}>Create account</Text>
                    )}
                </TouchableOpacity>

                <View style={styles.bottomRow}>
                    <Text style={styles.bottomText}>Already have an account?</Text>
                    <TouchableOpacity
                        onPress={() => router.replace('/(auth)/login')}
                        disabled={loading}
                    >
                        <Text style={styles.link}> Sign in</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    </KeyboardAvoidingView>
);
}

const styles = StyleSheet.create({
flex: { flex: 1 },
container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 36,
    backgroundColor: '#fff',
},
inner: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
},
title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 18,
    textAlign: 'left',
},
field: {
    marginBottom: 14,
},
label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
},
input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
},
button: {
    marginTop: 12,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#007aff',
    justifyContent: 'center',
    alignItems: 'center',
},
buttonDisabled: {
    opacity: 0.8,
},
buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
},
loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
},
bottomRow: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
},
bottomText: {
    color: '#666',
},
link: {
    color: '#007aff',
    fontWeight: '600',
},
});