import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/services/authApi';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Card } from 'react-native-paper';

const Account = ({ navigation }: any) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await authApi.logout();
            } catch (error) {
              console.warn('Logout API call failed:', error);
            } finally {
              await logout();
              // Let the layout handle navigation automatically
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screenContainer}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Account</Text>
        <TouchableOpacity>
          <MaterialIcons name="notifications" size={24} color="black" />
        </TouchableOpacity>
      </View>
      <View style={styles.container}>
        <Card style={styles.nameContainer}>
          <Card.Content style={styles.nameContainerContent}>
            <View>
              <Text style={styles.nameText}>{user?.name || 'User'}</Text>
              <Text>{user?.email || 'user@example.com'}</Text>
              {user?.phoneNumber && <Text>{user.phoneNumber}</Text>}
            </View>
            <MaterialIcons name="account-circle" size={28} color="black" />
          </Card.Content>
        </Card>
        <View style={styles.menuList}>
        <TouchableOpacity
            onPress={() => router.push('/profile')}
          > 
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <MaterialIcons name="person" size={20} color="black" />
              <Text style={styles.menuText}>Profile</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="black" />
            </View>
        </View>
        </TouchableOpacity>
        <TouchableOpacity
            onPress={() => router.push('/password')}
          >
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <MaterialIcons name="key" size={20} color="black" />
              <Text style={styles.menuText}>Password</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="black" />
            </View>
        </View>
        </TouchableOpacity>
        <TouchableOpacity
            onPress={handleLogout}
          >
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <MaterialIcons name="logout" size={20} color="black" />
              <Text style={styles.menuText}>Logout</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="black" />
            </View>
        </View>
        </TouchableOpacity>
        </View>
        <View style={styles.menuList}>
        <TouchableOpacity
            onPress={() => router.push('/profile')}
          >
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <MaterialIcons name="info-outline" size={20} color="black" />
              <Text style={styles.menuText}>About us</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="black" />
            </View>
        </View>
        </TouchableOpacity>
        <TouchableOpacity
            onPress={() => router.push('/password')}
          >
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <MaterialIcons name="contact-page" size={20} color="black" />
              <Text style={styles.menuText}>Contact us</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="black" />
            </View>
        </View>
        </TouchableOpacity>
        <TouchableOpacity
            onPress={() => router.push('/password')}
          >
        <View style={styles.menuContainer}>
            <View style={styles.menuItem}>
              <View style={styles.menuItemText}>
                <MaterialIcons name="question-answer" size={20} color="black" />
              <Text style={styles.menuText}>Faqs</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="black" />
            </View>
        </View>
        </TouchableOpacity>
        </View>
        <View style={styles.socialsContainer}>
          <FontAwesome name="facebook" size={40} color="black" />
          <FontAwesome name="twitter" size={40} color="black" />
          <FontAwesome name="instagram" size={40} color="black" />
        </View>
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
    alignItems: 'center',
    backgroundColor: '#e6f2ff',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 100,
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
    padding: 16,
    backgroundColor: '#ffffff'
  },
  nameContainerContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nameText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'black',
    marginBottom: 10,
  },
  menuList:{
    flexDirection: 'column',
    width: '100%',
    marginTop:40,
  },
  menuContainer: {
    width: '100%',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  menuContainerContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItem: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'black',
  },
  socialsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    padding: 16,
    marginTop: 40,
  },
});

export default Account