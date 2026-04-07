import { StyleSheet, View, Text } from 'react-native';

export default function MessageBubble({ direction, text }) {
  const isBot = direction === 'left';
  const leftSpacer  = isBot ? null : <View style={{ width: 60 }} />;
  const rightSpacer = isBot ? <View style={{ width: 60 }} /> : null;
  const bubbleStyle = isBot ? [styles.bubble, styles.botBubble] : [styles.bubble, styles.userBubble];
  const textStyle   = isBot ? styles.botText : styles.userText;

  return (
    <View style={styles.row}>
      {leftSpacer}
      <View style={bubbleStyle}>
        <Text style={textStyle}>{text}</Text>
      </View>
      {rightSpacer}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    marginHorizontal: 10,
  },
  bubble: {
    flex: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  botBubble: {
    backgroundColor: '#2a1a08',
    borderWidth: 1,
    borderColor: '#3d2a15',
  },
  userBubble: {
    backgroundColor: '#e19f25',
  },
  botText: {
    color: '#f0d5a0',
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 22,
  },
});
