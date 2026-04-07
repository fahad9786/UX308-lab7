import React, { useRef } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableHighlight } from 'react-native';

export default function InputBar({ text, onChangeText, onSizeChange, onSendPressed }) {
  const inputRef = useRef(null);

  return (
    <View style={styles.inputBar}>
      <TextInput
        style={styles.textBox}
        ref={inputRef}
        multiline={true}
        placeholder="Type a message..."
        placeholderTextColor="#7a5c3a"
        onChangeText={(t) => onChangeText(t)}
        onContentSizeChange={onSizeChange}
        value={text}
      />
      <TouchableHighlight
        style={styles.sendButton}
        underlayColor="#c8891a"
        onPress={() => onSendPressed()}
      >
        <Text style={styles.sendText}>Send</Text>
      </TouchableHighlight>
    </View>
  );
}

const styles = StyleSheet.create({
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#120a04',
    borderTopWidth: 1,
    borderTopColor: '#3d2a15',
  },
  textBox: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3d2a15',
    backgroundColor: '#2a1a08',
    color: '#f0d5a0',
    fontSize: 15,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  sendButton: {
    marginLeft: 8,
    backgroundColor: '#e19f25',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendText: {
    color: '#1a0e08',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
