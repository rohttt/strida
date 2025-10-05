import winning from '@/assets/images/icons/winning.png';
import Steps from '@/components/ui/Steps';
import { useMerriweatherFont } from '@/hooks/useFonts';
import { sendNudge } from '@/services/api';
import { useAuthStore } from '@/stores/authStore';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Alert, Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Card } from 'react-native-paper';

// Strida
// Stride Together, Smile Always

export default function HomeScreen() {
  const [nudge, setNudge] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const { user } = useAuthStore();
  const { fontsLoaded } = useMerriweatherFont();

  useEffect(() => {

    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      // Scroll just enough to show the input
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ y: 150, animated: true });
      }, 100);
    });

    return () => {
      keyboardDidShowListener?.remove();
    };
  }, []);

  const handleTextInputFocus = () => {
    // Scroll just enough to show the input
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 150, animated: true });

    }, 100);
  };

  const handleNudgeSubmit = async () => {
    console.log('handleNudgeSubmit called!');
    console.log('Nudge:', nudge);
    console.log('Nudge length:', nudge.length);
    
    if (nudge.trim().length === 0) {
      Alert.alert('Error', 'Please enter a nudge message');
      return;
    }

    if (nudge.length >= 50) {
      Alert.alert('Error', `Nudge must be exactly 50 characters. Current: ${nudge.length} characters`);
      return;
    }

    setIsSubmitting(true);
    try {
      await sendNudge({ nudge: nudge.trim() });
      Alert.alert('Success', 'Your nudge has been sent!');
      setNudge(''); // Clear the input after successful submission
    } catch (error) {
      console.error('Error sending nudge:', error);
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to send nudge');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!fontsLoaded) {
    return;
  }

  return (
    <KeyboardAvoidingView 
      style={styles.screenContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Strida</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.headerButton} onPress={() => router.push('/notifications')}>
            <MaterialIcons name="notifications" size={24} color="black" />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView 
        ref={scrollViewRef}
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
          <View style={{ flex: 1, gap: 20, alignItems: 'center' }}>
            <Steps />
            <View style={styles.middleContainer}>
              <View style={styles.nudgeContainer}>
              <Card style={styles.nudgeCard}>
                <Card.Content>
                    <TouchableOpacity onPress={() => router.push('/friends')} style={styles.cardButton}>
                      <Text>Your Nudge</Text>
                      {/* <MaterialIcons name="arrow-forward" size={20} color="black" /> */}
                    </TouchableOpacity>
                </Card.Content>
              </Card>
              <View style={styles.nudgeTextView}>
              <Text>{user?.nudge || 'Hey 👋 time to stretch your legs a bit!'}</Text>
              </View>
              </View>
              <Card style={styles.card}>
                <Card.Content>
                  <Image
                    source={winning}
                    style={styles.image}
                  />
                  <Text style={styles.winnerText}>Rohit Mishra</Text>
                </Card.Content>
              </Card>
            </View>
            <Card style={styles.textInputCard}>
              <Card.Content style={styles.textInputCardContent}>
                <View style={styles.labelContainer}>
                  <Text style={styles.label}>Say something...</Text>
                  <Text style={styles.characterCount}>{nudge.length}/50</Text>
                </View>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Write something for your WalkAlong crew..."
                    placeholderTextColor="#999"
                    value={nudge}
                    onChangeText={setNudge}
                    onFocus={handleTextInputFocus}
                    maxLength={50}
                    multiline
                  />
                  <TouchableOpacity 
                    onPress={handleNudgeSubmit}
                    disabled={isSubmitting || nudge.length >= 50}
                    style={[
                      styles.sendButton,
                      (isSubmitting || nudge.length >= 50) && styles.sendButtonDisabled
                    ]}
                  >
                    <MaterialIcons 
                      name="send" 
                      size={24} 
                      color={isSubmitting || nudge.length >= 50 ? "#ccc" : "black"} 
                    />
                  </TouchableOpacity>
                </View>
              </Card.Content>
            </Card>
          </View>
        </ScrollView>
    </KeyboardAvoidingView>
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
  container: {
    backgroundColor: '#e6f2ff',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 15
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120, // Reduced padding since we're using controlled scrolling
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
    fontFamily: 'Merriweather',
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  headerButton: {
    padding: 5,
  },
  middleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 5,
    gap: 10,
    borderRadius: 16,
  },
  card: {
    width: '50%',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  cardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  cardText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',  // Keeps aspect ratio
  },
  winnerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginTop: 10,
  },
  cardContent: {
    padding: 10,
    width: '100%',
  },
  textInputCard: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
    marginBottom: 10,
  },
  textInputCardContent: {
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black',
  },
  characterCount: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  inputContainer: {
    position: 'relative',
    width: '100%',
  },
  textInput: {
    width: '100%',
    height: 100,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 10,
    paddingRight: 50, // Make room for the send button
    backgroundColor: '#fff',
  },
  sendButton: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
    minWidth: 40,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  nudgeContainer: {
    width: '50%',
    borderRadius: 16,
    paddingHorizontal: 10,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  nudgeCard: {
    borderRadius: 16,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  nudgeTextView: {
    padding:8,
    paddingVertical: 16,
  }
});
