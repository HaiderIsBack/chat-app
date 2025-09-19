import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";

const DATA = [
  {
    id: "1",
    name: "Farhan Qamer ZPayso",
    message: "What do you think?",
    time: "4:30 PM",
    avatar: require("@/assets/images/man.jpg"),
    unread: 2,
  },
  {
    id: "2",
    name: "Kara",
    message: "Looks great!",
    time: "4:23 PM",
    avatar: require("@/assets/images/woman-2.jpg"),
    unread: 1,
  },
  {
    id: "3",
    name: "Diana",
    message: "Lunch on Monday?",
    time: "4:12 PM",
    avatar: require("@/assets/images/woman.jpg"),
  },
  {
    id: "4",
    name: "Maryam",
    message: "Lunch on Monday?",
    time: "4:12 PM",
    avatar: require("@/assets/images/woman.jpg"),
  },
];

type Item = {
    id: string;
    name: string;
    message: string;
    time: string;
    avatar: any;
    unread?: number;
};

const Home = () => {
    
    const renderItem = (item: Item) => (
        <Pressable onPress={() => router.push({ pathname: "/(chat)/[id]", params: { id: item.id } })} style={({pressed}) => [{backgroundColor: pressed ? '#ddd' : 'transparent', borderRadius: 12, paddingBlock: 8}]}>
            <View style={style.chatRow}>
                <Image source={item.avatar} style={style.chatAvatar} />
                <View style={style.infoContainer}>
                    <Text style={style.chatPersonName}>{item.name}</Text>
                    <Text style={style.chatDescription}>{item.message}</Text>
                </View>
                <View style={style.chatDetails}>
                    <Text style={{color: '#74777F', fontSize: 12}}>{item.time}</Text>
                    {item.unread && (
                        <View style={style.chatUnreadMessage}>
                            <Text style={{color: '#fff', fontSize: 12, fontWeight: '400', lineHeight: 12}}>{item.unread}</Text>
                        </View>
                    )}
                </View> 
            </View>
        </Pressable>
    );
    return (
        <SafeAreaView>
            <View style={style.container}>
                <View style={style.searchContainer}>
                    <MaterialIcons name="search" size={18} color="#74777F" style={style.searchIcon} />
                    <TextInput placeholder="Search" style={style.searchInput} />
                </View>

                <View style={{marginTop: 14}}>
                    <FlatList data={DATA} renderItem={({item}) => renderItem(item)} keyExtractor={item => item.id} />
                </View>
            </View>
        </SafeAreaView>
    )
}

const style = StyleSheet.create({
    container: {
        padding: 16
    },
    searchContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ddd',
        paddingBlock: 10,
        paddingInline: 16,
        borderRadius: 32
    },
    searchInput: {
        marginLeft: 8,
        fontSize: 16,
        flex: 1,
    },
    searchIcon: {
        marginBottom: -2
    },
    chatRow: {
        display: 'flex',
        flexDirection: 'row',
        gap: 12,
    },
    chatAvatar: {
        width: 56, 
        height: 56, 
        borderRadius: 999
    },
    infoContainer: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
    },
    chatPersonName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#001E2F'
    },
    chatDescription: {
        color: '#74777F',
    },
    chatUnreadMessage: {
        backgroundColor: '#1974E6', 
        borderRadius: 999, 
        width: 22, 
        height: 22, 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',  
        marginTop: 4
    },
    chatDetails: {
        display: 'flex', 
        alignItems: 'flex-end', 
        justifyContent: 'center'
    }
});

export default Home;