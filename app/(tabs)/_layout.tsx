import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';

import Contacts from './contacts';
import Home from "./index";
import Settings from './settings';

// const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// const RootLayout = () => {
//   return (
//     <Stack.Navigator screenOptions={{headerShown: false}}>
//       <Stack.Screen name="Home" component={Home} />
//     </Stack.Navigator>
//   );
// }
const RootLayout = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: style.tabBarStyle,
        tabBarActiveTintColor: '#001C38', 
        tabBarIcon: ({ focused, color }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Contacts') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Setting') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return (
            <View style={{ backgroundColor: focused ? '#D3E4FF' : 'transparent', paddingBlock: 3, paddingInline: 18, borderRadius: 30, marginBottom: 5 }}>
              <Ionicons name={iconName} size={20} color={color} />
            </View>
          );
        }
      })}>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Contacts" component={Contacts} />
      <Tab.Screen name="Setting" component={Settings} />
    </Tab.Navigator>
  );
}

const style = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: '#F3F4F9', 
    height: 65, 
    paddingTop: 8, 
    borderTopColor: 'transparent'
  }
});

export default RootLayout;