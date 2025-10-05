import boy from '@/assets/images/icons/boy.png';
import { useFriends } from '@/hooks/useFriends';
import { useInvitedFriendsStore } from '@/stores/invitedFriendsStore';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, IconButton, MD3Colors } from 'react-native-paper';

export default function InviteFriendsScreen() {
    const { data: friends = [], isLoading: loading, error, refetch } = useFriends();
    const { invitedIds, addInvitedFriend, removeInvitedFriend, isInvited } = useInvitedFriendsStore();

    const handleAdd = (username: string, id: string) => {
        if (isInvited(id)) {
            removeInvitedFriend(id);
        } else {
            addInvitedFriend({ username, id });
        }
    };

    return (
        <>
            <Stack.Screen
                options={{
                    title: `Invite Friends ${invitedIds.length > 0 ? `(${invitedIds.length})` : ''}`, // Title at top bar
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
                            {loading ? (
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="large" color="#007AFF" />
                                    <Text style={styles.loadingText}>Loading friends...</Text>
                                </View>
                            ) : error ? (
                                <View style={styles.errorContainer}>
                                    <Text style={styles.errorText}>Error: {error.message}</Text>
                                    <Button mode="contained" onPress={() => refetch()} style={styles.retryButton}>
                                        Retry
                                    </Button>
                                </View>
                            ) : friends.length > 0 ? (
                                <>
                                    {friends.map((friend) => (
                                        <Card key={friend.id} style={styles.nameContainer}>
                                            <Card.Content style={styles.nameContainerContent}>
                                                <View style={{ gap: 5, flexDirection: 'row', alignItems: 'center' }}>
                                                    <Image
                                                        source={boy}
                                                        style={styles.avatarImage}
                                                    />
                                                    <View>
                                                        <Text style={styles.nameText}>{friend.name}</Text>
                                                        {friend.username && <Text style={styles.usernameText}>@{friend.username}</Text>}
                                                    </View>
                                                </View>
                                                <View>
                                                    <IconButton
                                                        icon={invitedIds.includes(friend.id) ? "check-circle" : "plus-circle"}
                                                        iconColor={MD3Colors.primary50}
                                                        size={30}
                                                        onPress={() => handleAdd(friend.username, friend.id)}
                                                    />
                                                </View>
                                            </Card.Content>
                                        </Card>
                                    ))}
                                </>
                            ) : (
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyText}>No friends found</Text>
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
    usernameText: {
        fontSize: 14,
        color: '#666',
        fontStyle: 'italic',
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
    }
});

