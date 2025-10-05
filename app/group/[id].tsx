import boy from '@/assets/images/icons/boy.png';
import { fetchGroupById, Group } from '@/services/api';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActivityIndicator, Button, Card, IconButton } from 'react-native-paper';
const GroupDetailScreen = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [group, setGroup] = useState<Group | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchGroupDetails = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            if (!id) {
                setError('Group ID is required');
                setIsLoading(false);
                return;
            }

            const response = await fetchGroupById(id);
            setGroup(response);
        } catch (err) {
            console.error('Error fetching group:', err);
            setError(err instanceof Error ? err.message : 'Failed to load group details');
        } finally {
            setIsLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchGroupDetails();
    }, [fetchGroupDetails]);

    if (isLoading) {
        return (
            <><Stack.Screen
                options={{
                    title: 'Group Details', // Title at top bar
                    headerBackTitle: 'Back',
                    headerStyle: { backgroundColor: '#fff' },
                    headerTintColor: '#000',
                    headerTitleStyle: { fontWeight: 'bold' },
                }} /><></><View style={styles.screenContainer}>
                    <StatusBar style="dark" />
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#007AFF" />
                        <Text style={styles.loadingText}>Loading group...</Text>
                    </View>
                </View></>
        );
    }

    if (error || !group) {
        return (
            <View style={styles.screenContainer}>
                <StatusBar style="dark" />
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error || 'Group not found'}</Text>
                    <Button mode="contained" onPress={fetchGroupDetails}>
                        Retry
                    </Button>
                </View>
            </View>
        );
    }

    return (
        <><Stack.Screen
            options={{
                title: 'Group Details', // Title at top bar
                headerBackTitle: 'Back',
                headerStyle: { backgroundColor: '#fff' },
                headerTintColor: '#000',
                headerTitleStyle: { fontWeight: 'bold' },
            }} /><>
                <View style={styles.screenContainer}>
                    <StatusBar style="dark" />
                    <ScrollView style={styles.container}>
                        {
                            group.members.map((member) => (
                                <Card key={member.id} style={styles.nameContainer}>
                                    <Card.Content style={styles.nameContainerContent}>
                                        <View style={{ gap: 5, flexDirection: 'row', alignItems: 'center' }}>
                                            <Image
                                                source={boy}
                                                style={styles.avatarImage}
                                            />
                                            <View style={{ gap: 2 }}>
                                                <Text style={styles.nameText}>{member.username}</Text>
                                                {member.username && <Text style={styles.usernameText}>@{member.username}</Text>}
                                                <Text>{(0).toLocaleString()} steps</Text>
                                            </View>
                                        </View>

                                        <View style={{ alignItems: 'flex-end', gap: 5 }}>
                                            <IconButton
                                                icon="chevron-right"
                                                size={30}
                                            />
                                        </View>
                                    </Card.Content>
                                </Card>
                            ))
                        }
                    </ScrollView>
                </View>
            </></>
    );
};

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: 15,
    },
    container: {
        flex: 1,
        backgroundColor: '#e6f2ff',
        borderRadius: 16,
        paddingVertical: 15,
        paddingHorizontal: 15,
        marginBottom: 20,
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
    avatarImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
});

export default GroupDetailScreen;
