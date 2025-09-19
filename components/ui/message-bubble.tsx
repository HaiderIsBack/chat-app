import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

type Message = {
  id: string;
  text: string;
  sender: 'me' | 'other';
  image?: ImageSourcePropType | null;
};

type MessageBubbleProps = {
  message: Message;
};

const MessageBubble = ({ message }: MessageBubbleProps) => {
    const isMe = message.sender === 'me';
    return (
    <View style={{ flexDirection: 'row', gap: 8, justifyContent: isMe ? 'flex-end' : 'flex-start', marginVertical: 5, alignItems: 'center' }}>
        {message.image && (
        <Image source={message.image} style={styles.otherAvatar} />
        )}
        <View
        style={[
            styles.bubble,
            isMe ? styles.myBubble : styles.otherBubble,
        ]}
        >
        <Text style={isMe ? styles.myText : styles.otherText}>{message.text}</Text>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    marginVertical: 4,
    padding: 12,
    borderRadius: 16,
    maxWidth: "75%",
  },
  myBubble: {
    backgroundColor: "#1B72C0",
    alignSelf: "flex-end",
    borderBottomRightRadius: 0,
  },
  otherBubble: {
    backgroundColor: "#E5E5EA",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 0,
  },
  myText: { color: "white", lineHeight: 16, marginTop: -3 },
  otherText: { color: "black", lineHeight: 20 },
  otherAvatar: {
    width: 44,
    height: 44,
    borderRadius: 999,
    marginBottom: 5,
  },
});

export default MessageBubble;