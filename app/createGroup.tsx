import NoGroups from '@/assets/images/icons/group-128-128.png';
import { createGroup } from '@/services/api';
import { useInvitedFriendsStore } from '@/stores/invitedFriendsStore';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput as TextArea, View } from 'react-native';
import { Button, Chip, TextInput } from 'react-native-paper';

export default function CreateGroupScreen() {
  const [groupName, setGroupName] = useState('');
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { invitedFriends, removeInvitedFriend, clearInvitedFriends } = useInvitedFriendsStore();

  const handleSave = async () => {
    // Validate form
    if (!groupName.trim()) {
      setError('Group name is required');
      return;
    }

    if (!text.trim()) {
      setError('Description is required');
      return;
    }

    setIsLoading(true);
    setError(null);

    console.log('invitedFriends', JSON.stringify(invitedFriends, null, 2));

    try {
      const response = await createGroup({
        groupName: groupName.trim(),
        description: text.trim(),
        members: invitedFriends,
      });

      if (response.success) {
        Alert.alert(
          'Success', 
          response.message || 'Group created successfully!', 
          [
            {
              text: 'OK',
              onPress: () => {
                // Clear the form and invited friends after successful save
                setGroupName('');
                setText('');
                clearInvitedFriends();
                // Navigate back to groups screen
                router.back();
              }
            }
          ]
        );
      } else {
        setError(response.message || 'Failed to create group');
      }
    } catch (error) {
      console.error('Error creating group:', error);
      setError(error instanceof Error ? error.message : 'Failed to create group');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemove = (id: string) => {
    removeInvitedFriend(id);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Create Group', // Title at top bar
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
                source={NoGroups}
                style={styles.image}
              />
              <TextInput
                label="Name of the group"
                value={groupName}
                onChangeText={setGroupName}
                mode="outlined"
                style={styles.input}
                outlineColor="#ccc"
                placeholderTextColor="#999"
              />
              <TextArea
                multiline={true}
                numberOfLines={4}
                placeholder="Description"
                placeholderTextColor="#999"
                value={text}
                onChangeText={setText}
                style={styles.textInput}
              />
              {invitedFriends.length > 0 ?
                                <>
                                    <View style={styles.chipContainer}>
                                        <View style={styles.chipView}>
                                            {
                                                invitedFriends.map((friend) => (
                                                    <Chip key={friend.id} onPress={() => console.log('Pressed')} style={styles.chip} onClose={() => handleRemove(friend.id)}>{friend.username}</Chip>
                                                ))
                                            }
                                        </View>
                                    </View>
                                </>
                                : null}
              <Button icon="plus" mode="elevated" onPress={() => router.push({pathname: '/inviteFriends', params: { showInvite: 'true' }})}>
                Invite Friends
              </Button>
              {error && (
                <View style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}
              <Button
                mode="contained"
                onPress={handleSave}
                style={{ marginTop: 10 }}
                disabled={isLoading}
                loading={isLoading}
              >
                {isLoading ? 'Creating Group...' : 'Save'}
              </Button>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View >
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
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
    marginTop: 50,
  },
  textInput: {
    width: '100%',
    height: 100,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  chipContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 5,
    marginBottom: 10,
},
chipView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    alignItems: 'flex-start',
    padding: 10,
    paddingBottom: 0,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 10,
},
chip: {
    maxWidth: 90,
    marginBottom: 3,
},
errorContainer: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
    marginBottom: 10,
},
errorText: {
    color: '#c62828',
    fontSize: 14,
    textAlign: 'center',
}
});

