import { useRouter } from "expo-router";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import { useState } from "react";
import {useFonts} from 'expo-font';

export default function IndexScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("")
  const [isSecure, setIsSecure] = useState(true)

  const [fontsLoaded] = useFonts({
    JetBrainsMono: require('../assets/fonts/JetBrainsMono-Regular.ttf'),
    JetBrainsMonoBold: require('../assets/fonts/JetBrainsMono-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return <Text>Loading fonts...</Text>;
  }

  return (
    <View className="flex-1 justify-center items-center bg-white px-4">
        <View className="flex-row mb-6">
        <Text className="text-6xl font-extrabold text-[#2C2C7C] tracking-tight">
          Errand
        </Text>
        <Text className="text-6xl font-extrabold text-[#98989a] tracking-tight">
          Me
        </Text>
      </View>
      
      {/* Heading */}
      <Text className="text-2xl font-semibold text-center text-gray-800 mb-6">
        Login
      </Text>

      {/* Email Input */}
      <TextInput
        placeholder="Email"
        className="w-full border border-gray-300 rounded-lg px-4 py-4 mb-4 text-base"
        keyboardType="email-address"
        />

      {/* Password Input */}
      <View className="flex-row items-center border border-gray-300 rounded-lg px-2 py-1 mb-4 text-sm">
        <TextInput
          className="flex-1"
          placeholder="Enter Password"
          secureTextEntry={isSecure}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            <Feather 
            name={isSecure ? "eye" : "eye-off"} 
            size={17} 
            color="black" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        className="bg-[#2C2C7C] px-6 py-3 rounded-full mb-4"
        onPress={() => router.push("/(tabs)/home")}
        >
        <Text className="text-white text-lg font-semibold">Get Started</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <View className="flex flex-row">
        <Text className="text-[#2C2C7C] text-center font-medium text-lg mr-1">Don't have an account?</Text>
        <Text className="text-[#2C2C7C] text-center font-bold text-lg">Sign up</Text>
      </View>
    </View>
  );
}



