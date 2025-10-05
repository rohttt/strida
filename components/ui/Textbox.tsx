import React, { useState } from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Card, TextInput } from 'react-native-paper';

const Textbox = () => {
  const [text, setText] = useState('');
  return (
    <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  >
    <ScrollView contentContainerStyle={styles.scrollContainer}>
    <Card style={styles.textInputCard}>
    <Card.Content style={styles.textInputCardContent}>
      <TextInput
        style={styles.textInput}
        placeholder="Write something for your friends..."
        placeholderTextColor="#999"
        value={text}
        onChangeText={setText}
      />
    </Card.Content>
  </Card>
  </ScrollView>
  </KeyboardAvoidingView>
  )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
      },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 20,
    },
    textInputCard: {
        width: '100%',
        borderRadius: 16,
        padding: 16,
        backgroundColor: '#ffffff',
      },
      textInputCardContent: {
        paddingVertical: 0,
        paddingHorizontal: 0,
      },
      label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'black',
        marginBottom: 10,
      },
      textInput: {
        width: '100%',
        height: 100,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: 0,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
      },
});




export default Textbox