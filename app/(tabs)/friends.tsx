import boy from '@/assets/images/icons/boy.png';
import firstPrize from '@/assets/images/icons/first-prize.png';
import secondPrize from '@/assets/images/icons/second-prize.png';
import { useDebounce } from '@/hooks/useDebounce';
import { useFriends } from '@/hooks/useFriends';
import { useUserSearch } from '@/hooks/useUserSearch';
import { sendFriendRequest } from '@/services/api';
import { SearchUser } from '@/services/searchApi';
import { MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, Card, Searchbar } from 'react-native-paper';

const Friends = () => {
  const [text, setText] = useState('');
  const [friendRequestStatus, setFriendRequestStatus] = useState<{[key: string]: 'idle' | 'loading' | 'success' | 'error'}>({});
  const [friendRequestMessage, setFriendRequestMessage] = useState<{[key: string]: string}>({});
  const { data: friends = [], isLoading: loading, error, refetch } = useFriends();
  
  // Debounce the search query
  const debouncedSearchQuery = useDebounce(text, 500);
  
  // Use the search hook for API calls
  const { searchResults, isLoading: isSearching, error: searchError } = useUserSearch(debouncedSearchQuery, 500, 2);

  const filteredFriends = friends.filter((friend) =>
    friend.username.toLowerCase().includes(text.toLowerCase())
  );

  const handleAddFriend = async (user: SearchUser) => {
    const userId = user.id;
    
    // Set loading state
    setFriendRequestStatus(prev => ({ ...prev, [userId]: 'loading' }));
    setFriendRequestMessage(prev => ({ ...prev, [userId]: '' }));
    
    try {
      
      const response = await sendFriendRequest({
        friendId: user.id,
        username: user.username || user.name,
      });
      
      
      if (response.success) {
        setFriendRequestStatus(prev => ({ ...prev, [userId]: 'success' }));
        setFriendRequestMessage(prev => ({ ...prev, [userId]: response.message || 'Friend request sent successfully!' }));
      } else {
        setFriendRequestStatus(prev => ({ ...prev, [userId]: 'error' }));
        setFriendRequestMessage(prev => ({ ...prev, [userId]: response.message || 'Failed to send friend request' }));
      }
    } catch (error) {
      console.error('Failed to send friend request:', error);
      setFriendRequestStatus(prev => ({ ...prev, [userId]: 'error' }));
      setFriendRequestMessage(prev => ({ 
        ...prev, 
        [userId]: error instanceof Error ? error.message : 'Failed to send friend request' 
      }));
    }
  }

  return (
    <View style={styles.screenContainer}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Friends</Text>
        <TouchableOpacity>
          <MaterialIcons name="notifications" size={24} color="black" />
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <Card style={styles.searchInputCard}>
          <Card.Content style={styles.searchInputCardContent}>
            <Searchbar
              placeholder="Search or add new friend"
              onChangeText={setText}
              value={text}
            />
          </Card.Content>
        </Card>
        <ScrollView style={styles.scrollView}>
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
          ) : (
            <>
              {text.length > 0 ? (
                /* Search Results */
                <>
                  {isSearching ? (
                    <View style={styles.loadingContainer}>
                      <ActivityIndicator size="large" color="#007AFF" />
                      <Text style={styles.loadingText}>Searching users...</Text>
                    </View>
                  ) : searchError ? (
                    <View style={styles.errorContainer}>
                      <Text style={styles.errorText}>Search error: {searchError.message}</Text>
                    </View>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((user) => (
                      <Card key={user.id} style={styles.nameContainer}>
                        <Card.Content style={styles.nameContainerContent}>
                          <View style={{ gap: 5 }}>
                            <Image
                              source={user.avatar ? { uri: user.avatar } : boy}
                              style={styles.avatarImage}
                            />
                            <Text style={styles.nameText}>{user.name}</Text>
                            {user.username && <Text style={styles.usernameText}>@{user.username}</Text>}
                            <Text>{(user.steps || 0).toLocaleString()} steps</Text>
                          </View>
                          <View style={{ alignItems: 'flex-end', gap: 5 }}>
                            {friendRequestStatus[user.id] === 'loading' ? (
                              <ActivityIndicator size="small" color="#007AFF" />
                            ) : friendRequestStatus[user.id] === 'success' ? (
                              <Button mode="outlined" disabled style={{ backgroundColor: '#4CAF50' }}>
                                Sent
                              </Button>
                            ) : friendRequestStatus[user.id] === 'error' ? (
                              <Button mode="outlined" onPress={() => handleAddFriend(user)} style={{ borderColor: '#FF3B30' }}>
                                Retry
                              </Button>
                            ) : (
                              <Button mode="contained" onPress={() => handleAddFriend(user)}>
                                Add
                              </Button>
                            )}
                            {friendRequestMessage[user.id] && (
                              <Text style={[
                                styles.statusMessage,
                                friendRequestStatus[user.id] === 'success' ? styles.successMessage : styles.errorMessage
                              ]}>
                                {friendRequestMessage[user.id]}
                              </Text>
                            )}
                          </View>
                        </Card.Content>
                      </Card>
                    ))
                  ) : (
                    <View style={styles.noResultsContainer}>
                      <Text style={styles.noResultsText}>No users found for &quot;{text}&quot;</Text>
                    </View>
                  )}
                </>
              ) : (
                /* Friends List */
                filteredFriends.map((friend, index) => (
                  <Card key={friend.id} style={styles.nameContainer}>
                    <Card.Content style={styles.nameContainerContent}>
                    <View style={{ gap: 5, flexDirection: 'row', alignItems: 'center' }}>
                                            <Image
                                                source={boy}
                                                style={styles.avatarImage}
                                            />
                                            <View style={{ gap: 2 }}>
                                                <Text style={styles.nameText}>{friend.name}</Text>
                                                {friend.username && <Text style={styles.usernameText}>@{friend.username}</Text>}
                                                <Text>{(0).toLocaleString()} steps</Text>
                                            </View>
                                        </View>
                      <View>
                        {index === 0 && (
                          <Image
                            style={styles.nameImage}
                            source={firstPrize}
                          />
                        )}
                        {index === 1 && (
                          <Image
                            style={styles.nameImage}
                            source={secondPrize}
                          />
                        )}
                      </View>
                    </Card.Content>
                  </Card>
                ))
              )}
            </>
          )}
        </ScrollView>
      </View>
    </View >
  )
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 15,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#e6f2ff',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 100,
    gap: 10,
  },
  header: {
    height: 100, // Increased height to account for status bar
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 44, // Account for status bar height
    backgroundColor: 'white',
    elevation: 4, // adds subtle shadow on Android
    marginBottom: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  nameContainer: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
    marginBottom: 10,
  },
  searchInputCard: {
    width: '100%',
    borderRadius: 16,
    padding: 5,
    backgroundColor: '#ffffff',
    marginBottom: 5,
  },
  searchInputCardContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  nameCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  stepCount: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
  },
  nameImage: {
    width: 30,
    height: 30,
  },
  scrollView: {
    width: '100%',
    height: '100%',
  },
  nameContainerContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  usernameText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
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
  },
});

export default Friends