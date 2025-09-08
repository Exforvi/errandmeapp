import { View, Text, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1,}}>
            <View className="p-4">

                {/* profile image box */}
                <View className="flex flex-row justify-center">
                <Image 
                source={require('../../assets/images/user.png')}
                alt="user profile photo"
                className="w-32 h-32 rounded-full"/>
                </View>
                                                                                                                                                                        
                <View className="flex border border-gray-400 rounded-md gap-3 p-4 mt-3 mb-3 bg-white">
                    <View className="flex flex-row justify-between">
                        <Text className="text-lg text-stone-700 tracking-wider">Account Name</Text>
                        <Text className="text-md text-stone-800">Obong Excellence</Text>
                    </View>

                    <View className="flex flex-row justify-between">
                        <Text className="font-jetbrains text-lg text-stone-700 tracking-wider">Email Address</Text>
                        <Text className="font-jetbrains text-md text-stone-800">Obongexcel5@gmail.com</Text>
                    </View>
                </View>

                {/*the task box*/}
                <View className="flex flex-row justify-center mb-3 gap-x-4">
                    <View className=" items-center justify-center border border-gray-400 rounded-md h-40 w-40 bg-white">
                        <Text className="flex flex-row text-2xl">Total</Text>
                        <Text className="text-2xl">Tasks</Text>
                        <Text className="text-2xl">0</Text>
                    </View>

                    <View className="items-center justify-center border border-gray-400 rounded-md h-40 w-40 bg-white gap-t-2">
                        <Text className="flex flex-row  text-2xl">Tasks</Text>
                        <Text className="text-2xl">Completed</Text>
                        <Text className="text-2xl">0</Text>
                    </View>
                </View>

                {/* Option box in profile */}
                <View className="gap-4 ">
                    <View className="border border-gray-400 rounded-md h-16 w-auto gap-y-4 bg-white items-center justify-center">
                        <Text className="text-2xl font-medium">My Errands</Text>
                    </View>

                    <View className="border border-gray-400 rounded-md h-16 w-auto gap-y-4 bg-white items-center justify-center">
                        <Text className="text-2xl font-medium">View History</Text>
                    </View>

                    <View className="border border-gray-400 rounded-md h-16 w-auto gap-y-4 bg-white items-center justify-center">
                        <Text className="text-2xl font-medium">Update Profile</Text>
                    </View>

                    <View className="border border-gray-400 rounded-md h-16 w-auto gap-y-4 bg-white items-center justify-center">
                        <Text className="text-2xl font-medium">Logout</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
      </SafeAreaProvider> 
    )
}



