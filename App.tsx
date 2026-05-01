/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import {StyleSheet, useColorScheme, View } from 'react-native';

import {createNativeStackNavigator} from "@react-navigation/native-stack"
import {NavigationContainer} from "@react-navigation/native";
import LoginScreen from "./src/screens/login_screen.tsx";
import SignUpScreen from "./src/screens/signup_screen.tsx";
import HomeScreen from './src/screens/home_screen.jsx.tsx';
import ChatScreen from './src/screens/chat_screen.tsx';
const stack = createNativeStackNavigator();
function App() {


  return (
      <NavigationContainer>
            <stack.Navigator screenOptions={{headerShown: false}}>
                <stack.Screen name={"login"} component={LoginScreen} />
                <stack.Screen name={"signup"} component={SignUpScreen}/>
                <stack.Screen name={'HomeScreen'} component={HomeScreen}/>
                <stack.Screen name={'Chat'} component={ChatScreen}/>
            </stack.Navigator>
      </NavigationContainer>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
