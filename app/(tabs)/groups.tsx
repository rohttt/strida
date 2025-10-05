import NoGroups from '@/assets/images/icons/group-128-128.png';
import groupImage from '@/assets/images/icons/group.png';
import { useMerriweatherFont } from '@/hooks/useFonts';
import { useGroups } from '@/hooks/useGroups';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator, Button, Card, Chip } from 'react-native-paper';

const Groups = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const { data: groups = [], isLoading, error, refetch } = useGroups();
  const { fontsLoaded } = useMerriweatherFont();

  // Filter groups based on selected filter
  const filteredGroups = groups.filter((group) => {
    switch (selectedFilter) {
      case 'my-groups':
        // For now, show groups where user is a member (can be enhanced later with owner info)
        return group.members.length > 0;
      case 'active':
        // For now, show groups with recent activity (can be enhanced later with activity info)
        return group.members.length > 1;
      case 'all':
      default:
        return true;
    }
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.screenContainer}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Groups</Text>
        <TouchableOpacity>
          <MaterialIcons name="notifications" size={24} color="black" />
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        {/* Header UI with Search and Actions */}
        <View style={styles.headerSection}>
          {/* Filter Chips and Create Button Row */}
          <View style={styles.topRowContainer}>
            {/* Filter Chips */}
            <View style={styles.filterContainer}>
              <Chip
                onPress={() => setSelectedFilter('all')}
                style={[styles.filterChip, selectedFilter === 'all' && styles.selectedChip]}
                textStyle={[styles.chipText, selectedFilter === 'all' && styles.selectedChipText]}
              >
                <View style={styles.chipContent}>
                  {selectedFilter === 'all' && (
                    <MaterialIcons name="check" size={16} color="white" style={styles.chipIcon} />
                  )}
                  <Text style={[styles.chipText, selectedFilter === 'all' && styles.selectedChipText]}>All</Text>
                </View>
              </Chip>
              <Chip
                onPress={() => setSelectedFilter('my-groups')}
                style={[styles.filterChip, selectedFilter === 'my-groups' && styles.selectedChip]}
                textStyle={[styles.chipText, selectedFilter === 'my-groups' && styles.selectedChipText]}
              >
                <View style={styles.chipContent}>
                  {selectedFilter === 'my-groups' && (
                    <MaterialIcons name="check" size={16} color="white" style={styles.chipIcon} />
                  )}
                  <Text style={[styles.chipText, selectedFilter === 'my-groups' && styles.selectedChipText]}>My</Text>
                </View>
              </Chip>
            </View>

            {/* Create Button */}
            <TouchableOpacity 
              style={styles.createButtonCompact}
              onPress={() => router.push('/createGroup')}
            >
              <MaterialIcons name="add" size={20} color="white" />
              <Text style={styles.actionButtonText}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Groups List */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Loading groups...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {error.message}</Text>
            <Button mode="contained" onPress={() => refetch()} style={styles.retryButton}>
              Retry
            </Button>
          </View>
        ) : filteredGroups.length > 0 ? (
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {filteredGroups.map((group) => (
              <Card key={group.id} style={styles.groupCard} onPress={() => router.push(`/group/${group.id}` as any)}>
                <Card.Content style={styles.groupCardContent}>
                  <View>
                  <Image source={groupImage} style={styles.groupImage}/>
                  </View>
                  <View style={styles.groupInfo}>
                    <Text style={styles.groupName}>{group.groupName}</Text>
                    <Text style={styles.groupDescription}>{group.description}</Text>
                    <Text style={styles.memberCount}>
                      {group.members.length} member{group.members.length !== 1 ? 's' : ''}
                    </Text>
                  </View>
                  <View style={styles.groupActions}>
                    <MaterialIcons name="chevron-right" size={24} color="#007AFF" />
                  </View>
                </Card.Content>
              </Card>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.noGroupsContainer}>
            <Image source={NoGroups} style={styles.noGroupsImage} />
            <Text style={styles.noGroupsText}>No groups found</Text>
            <Text style={styles.noGroupsSubtext}>Create your first group to get started</Text>
            <TouchableOpacity onPress={() => router.push('/createGroup')}>
              <Button mode="contained" style={styles.createButton}>Create Group</Button>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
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
    backgroundColor: '#e6f2ff',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 100,
  },
  headerSection: {
    marginBottom: 15,
    gap: 12,
  },
  topRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  searchCard: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  searchCardContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  searchBar: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },
  searchInput: {
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  filterChip: {
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    flex: 1,
  },
  selectedChip: {
    backgroundColor: '#4A90E2',
    color: 'white',
  },
  chipText: {
    fontSize: 14,
    color: '#5A6C7D',
  },
  selectedChipText: {
    color: 'white',
    fontWeight: '600',
  },
  createButtonCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#369E59',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    minWidth: 100,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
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
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 5,
    gap: 10,
    borderRadius: 16,
    width: '100%',
  },
  scrollView: {
    width: '100%',
    flex: 1,
  },
  noGroupsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  noGroupsImage: {
    width: 80,
    height: 80,
    opacity: 0.6,
  },
  noGroupsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginTop: 15,
    textAlign: 'center',
  },
  noGroupsSubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
    marginBottom: 20,
  },
  createButton: {
    marginTop: 10,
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
  groupCard: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#4A90E2',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  groupCardContent: {
    flex: 1,
    paddingVertical: 0,
    paddingHorizontal: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  groupInfo: {
    flex: 1,
    gap: 0,
  },
  groupName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  groupDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  memberCount: {
    fontSize: 12,
    color: '#4A90E2',
    marginTop: 2,
  },
  groupActions: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupImage: {
    width: 40,
    height: 40,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  chipIcon: {
    marginRight: 0,
  },
});

export default Groups