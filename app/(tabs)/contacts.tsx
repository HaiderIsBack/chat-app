import { useRouter } from "expo-router";
import { Button, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Contacts = () => {
    const router = useRouter();
    return (
        <View style={style.container}>
            <Text>Contacts Screen</Text>
            <Button title="Go back Home" onPress={() => router.replace("/")} />
            <TouchableOpacity>
                <Text>Skip</Text>
            </TouchableOpacity>
            <Image source={require("@/assets/images/react-logo.png")} />
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        padding: 20
    }
})

export default Contacts;