import boy from '@/assets/images/icons/boy.png';
import { useAuth } from '@/hooks/useAuth';
import { acceptFriendRequest } from '@/services/api';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';

export default function NotificationsScreen() {
    const { user } = useAuth();
    const receivedRequests = user?.notifications?.receivedRequests || [];
    
    const [acceptStatus, setAcceptStatus] = useState<{[key: string]: 'idle' | 'loading' | 'success' | 'error'}>({});
    const [acceptMessage, setAcceptMessage] = useState<{[key: string]: string}>({});

    const handleAccept = async (username: string, id: string) => {
        const friendId = id;
        
        // Set loading state
        setAcceptStatus(prev => ({ ...prev, [friendId]: 'loading' }));
        setAcceptMessage(prev => ({ ...prev, [friendId]: '' }));
        
        try {
            const response = await acceptFriendRequest({
                friendId,
                username
            });
            
            if (response.success) {
                setAcceptStatus(prev => ({ ...prev, [friendId]: 'success' }));
                setAcceptMessage(prev => ({ ...prev, [friendId]: response.message || 'Friend request accepted successfully!' }));
            } else {
                setAcceptStatus(prev => ({ ...prev, [friendId]: 'error' }));
                setAcceptMessage(prev => ({ ...prev, [friendId]: response.message || 'Failed to accept friend request' }));
            }
        } catch (error) {
            setAcceptStatus(prev => ({ ...prev, [friendId]: 'error' }));
            setAcceptMessage(prev => ({ 
                ...prev, 
                [friendId]: error instanceof Error ? error.message : 'Failed to accept friend request' 
            }));
        }
    };

    return (
        <>
            <Stack.Screen
                options={{
                    title: `Notifications`, 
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
                            {receivedRequests.length > 0 ? (
                                <>
                                    {receivedRequests.map((friend) => (
                                        <Card key={friend.id} style={styles.nameContainer}>
                                            <Card.Content style={styles.nameContainerContent}>
                                                <View style={{ gap: 5, flexDirection: 'row', alignItems: 'center' }}>
                                                    <Image 
                                                        source={ boy} 
                                                        style={styles.avatarImage}
                                                    />
                                                    <Text style={styles.nameText}>{friend.name}</Text>
                                                </View>
                                                <View style={{ alignItems: 'flex-end', gap: 5 }}>
                                                    {acceptStatus[friend.id] === 'loading' ? (
                                                        <ActivityIndicator size="small" color="#007AFF" />
                                                    ) : acceptStatus[friend.id] === 'success' ? (
                                                        <Button mode="outlined" disabled style={{ backgroundColor: '#4CAF50' }}>
                                                            Accepted
                                                        </Button>
                                                    ) : acceptStatus[friend.id] === 'error' ? (
                                                        <Button mode="outlined" onPress={() => handleAccept(friend.username, friend.id)} style={{ borderColor: '#FF3B30' }}>
                                                            Retry
                                                        </Button>
                                                    ) : (
                                                        <Button mode="contained" onPress={() => handleAccept(friend.username, friend.id)}>
                                                            Accept
                                                        </Button>
                                                    )}
                                                    {acceptMessage[friend.id] && (
                                                        <Text style={[
                                                            styles.statusMessage,
                                                            acceptStatus[friend.id] === 'success' ? styles.successMessage : styles.errorMessage
                                                        ]}>
                                                            {acceptMessage[friend.id]}
                                                        </Text>
                                                    )}
                                                </View>
                                            </Card.Content>
                                        </Card>
                                    ))}
                                </>
                            ) : (
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyText}>You have no notifications</Text>
                                </View>
                            )}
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
        marginTop: 100,
    },
    nameContainer: {
        width: '100%',
        borderRadius: 16,
        padding: 16,
        backgroundColor: '#ffffff',
        marginBottom: 10,
    },
    nameContainerContent: {
        paddingVertical: 0,
        paddingHorizontal: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nameText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'black',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    errorText: {
        fontSize: 16,
        color: '#FF3B30',
        textAlign: 'center',
        marginBottom: 20,
    },
    retryButton: {
        marginTop: 10,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 50,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    avatarImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    statusMessage: {
        fontSize: 12,
        textAlign: 'right',
        maxWidth: 120,
    },
    successMessage: {
        color: '#4CAF50',
    },
    errorMessage: {
        color: '#FF3B30',
    }
});

