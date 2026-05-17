import React from "react";
import WelcomeScreen from "../screens/WelcomeScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";
import LoginScreen  from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import MoodScreen from "../screens/MoodScreen";
import ActionScreen from "../screens/ActionScreen";
import PeliculasScreen from "../screens/PeliculasScreen";
import RetosScreen from "../screens/RetosScreen";
import HistorialScreen from "../screens/HistorialScreen";


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Welcome" component={WelcomeScreen}/>
                <Stack.Screen name="Login" component={LoginScreen}/>
                <Stack.Screen name="Register" component={RegisterScreen}/>
                <Stack.Screen name="Mood" component={MoodScreen}/>
                <Stack.Screen name="Action" component={ActionScreen}/>
                <Stack.Screen name="Peliculas" component={PeliculasScreen}/>
                <Stack.Screen name="Retos" component={RetosScreen}/>
                <Stack.Screen name="Historial" component={HistorialScreen}/>
            </Stack.Navigator>
        </NavigationContainer>
        
    );
}