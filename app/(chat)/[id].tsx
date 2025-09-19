import MessageBubble from '@/components/ui/message-bubble';
import { MaterialIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, ImageSourcePropType, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type Message = {
  id: string;
  text: string;
  sender: 'me' | 'other';
  image?: ImageSourcePropType | undefined;
};

const dummyImage = require("@/assets/images/man.jpg");

const messages: Message[] = [
  { id: "1", text: "Looking forward to the trip.", sender: "other", image: dummyImage },
  { id: "2", text: "Same! Can’t wait.", sender: "me" },
  { id: "3", text: "Antelope Canyon guide tour. What should I do Next???", sender: "other", image: dummyImage },
  { id: "4", text: "What do you think?", sender: "other", image: dummyImage },
  { id: "5", text: "Oh yes this looks great!", sender: "me" },
];

const ChatHeader = () => {
    return (
        <View style={style.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                <Pressable onPress={() => router.back()}>
                    <MaterialIcons name="arrow-back" size={22} />
                </Pressable>
                <Text style={style.chatPersonName}>Bryan</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                <MaterialIcons name="phone" size={22} />
                <MaterialIcons name="search" size={22} />
                <MaterialIcons name="more-vert" size={22} />
            </View>
        </View>
    );
}

const ChatFooter = () => {
    return (
        <View style={style.footer}>
            <MaterialIcons name="photo-camera" size={24} color='#1B72C0' />
            <MaterialIcons name="image" size={24} color='#1B72C0' />
            <TextInput placeholder='Message' style={style.messageInput} />
        </View>
    );
}

const ChatScreen = () => {
    const chatId = useLocalSearchParams().id;
    return (
        <View style={style.container}>
            <ChatHeader />
            <FlatList data={messages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <MessageBubble message={item} />}
                inverted
            />
            <ChatFooter />
        </View>
    );
}

const style = StyleSheet.create({
    header: {
        height: 64,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    container: {
        paddingHorizontal: 16
    },
    chatPersonName: {
        fontSize: 18,
        fontWeight: 500,
    },
    footer: {
        height: 64,
        position: 'fixed',
        bottom: 0,
        left: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingHorizontal: 16,
        width: '100%',
    },
    messageInput: {
        flex: 1,
        backgroundColor: '#ddd',
        borderRadius: 20,
        paddingHorizontal: 16,
        height: 40,
        lineHeight: 20,
    }
});

export default ChatScreen;