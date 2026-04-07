import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import InputBar from './InputBar';

const QUICK_PROMPTS = [
  '🔥 Recommend something',
  '🌿 Something light',
  '🏺 I\'ll have a tagine',
  '🌾 I\'ll have couscous',
];

export default function WelcomeView({ sendMessage, setInputBarText, inputBarText, scrollToBottom }) {
  const handleQuickPrompt = (text) => {
    setInputBarText(text);
    setTimeout(() => sendMessage(text), 50);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.moon}>🌙</Text>
        <Text style={styles.title}>Dar Medina</Text>
        <Text style={styles.subtitle}>🇲🇦 Moroccan Kitchen</Text>
      </View>

      {/* AI nudge */}
      <View style={styles.nudgeRow}>
        <Text style={styles.nudge}>
          ✨ Just type what you feel — "I'm starving", "something warm", "surprise me"...
        </Text>
      </View>

      {/* Quick-prompt buttons */}
      <View style={styles.prompts}>
        <Text style={styles.orLabel}>— or pick a prompt —</Text>
        {QUICK_PROMPTS.map((label) => (
          <TouchableOpacity
            key={label}
            style={styles.promptButton}
            onPress={() => handleQuickPrompt(label)}
          >
            <Text style={styles.promptText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Input bar */}
      <InputBar
        onSendPressed={() => sendMessage()}
        onSizeChange={() => scrollToBottom(false)}
        onChangeText={setInputBarText}
        text={inputBarText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#1a0e08',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: '#1a0e08',
  },
  moon: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#e19f25',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#c8a96e',
    marginTop: 6,
  },
  nudgeRow: {
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  nudge: {
    color: '#c8a96e',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 22,
  },
  prompts: {
    paddingHorizontal: 24,
    gap: 10,
  },
  orLabel: {
    color: '#6b4a2a',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 2,
    letterSpacing: 1,
  },
  promptButton: {
    backgroundColor: '#2a1a08',
    borderWidth: 1,
    borderColor: '#e19f25',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  promptText: {
    color: '#f0d5a0',
    fontSize: 16,
  },
});
