import password from '@/assets/images/icons/reset-password.png';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

export default function PasswordScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const handleSave = () => {
        Alert.alert('Form Saved', `Name: ${name}\nEmail: ${email}\nPhone: ${phone}`);
        // Add your save logic here
    };

    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Change Password', // Title at top bar
                    headerBackTitle: 'Back',
                    headerStyle: { backgroundColor: '#fff' },
                    headerTintColor: '#000',
                    headerTitleStyle: { fontWeight: 'bold' },
                }} />
            <View style={styles.screenContainer}>
                <StatusBar style="dark" />
                <KeyboardAvoidingView
                    style={styles.keyboardAvoidingView}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 20}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.container}>
                            <Image
                                source={password}
                                style={styles.image}
                            />
                            <TextInput
                                label="Current Password"
                                value={name}
                                onChangeText={setName}
                                mode="outlined"
                                style={styles.input}
                                outlineColor="#ccc"
                                secureTextEntry
                            />
                            <TextInput
                                label="New Password"
                                value={name}
                                onChangeText={setName}
                                mode="outlined"
                                style={styles.input}
                                outlineColor="#ccc"
                                secureTextEntry
                            />

                            <TextInput
                                label="Confirm New Password"
                                value={email}
                                onChangeText={setEmail}
                                mode="outlined"
                                style={styles.input}
                                outlineColor="#ccc"
                                secureTextEntry
                            />
                            <Button
                                mode="contained"
                                onPress={handleSave}
                                style={styles.button}
                            >
                                Save
                            </Button>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: 15,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    container: {
        flex: 1,
        backgroundColor: '#e6f2ff',
        borderRadius: 16,
        paddingHorizontal: 15,
        paddingVertical: 20,
        marginBottom: 20,
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#fff',
        width: '100%',
    },
    button: {
        marginTop: 10,
        paddingVertical: 8,
        backgroundColor: '#369E59',
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        alignSelf: 'center',
        marginBottom: 20,
        marginTop: 120,
    }
});

