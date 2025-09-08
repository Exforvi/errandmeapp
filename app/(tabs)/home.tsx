import { errands } from "@/assets/local-data/errands";
import { Link, useNavigation } from "expo-router";
import { Dimensions, FlatList, Pressable, Text, TouchableOpacity, View, Image, TextInput } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import {FormatTime} from "@/utils/time.utils";



const screenWidth=Dimensions.get("window").width;


function Separator() {
    return(
        <View style={{height:10, backgroundColor:"tranparent"}}></View>
    )
}

export default function home() {

    type SortOption = "reward_low" | "reward_high" | "deadline_soon" | "deadline_late" | null;
    
    const [searchQuery, setSearchQuery] = useState(""); // what user types
    const [searchText, setSearchText] = useState(""); // confirmed search text
    const [filteredErrands, setFilteredErrands] = useState(errands);

    // handle search on button press
    const handleSearch = () => {
        if (searchQuery.trim() === "") {
            setFilteredErrands(errands); // reset if empty
        } else {
          const filtered = errands.filter((item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.Location.toLowerCase().includes(searchQuery.toLowerCase()) 
        );
        setFilteredErrands(filtered);
        setSearchText(searchQuery); // save the last searched text
        }
    };

 
    return(
        <SafeAreaProvider>
            <SafeAreaView style={{flex: 1}}>

                {/* 🔍 Search bar with button */}
                <View className="px-4 py-2 flex-row space-x-2">
                    <TextInput
                        placeholder="Search errands..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        className="flex-1 bg-gray-200 rounded-lg px-4 py-3 text-base"
                    />
                    <TouchableOpacity
                        onPress={handleSearch}
                        className="bg-[#2C2C7C] rounded-lg px-4 justify-center"
                    >
                        <Text className="text-white font-semibold">Search</Text>
                    </TouchableOpacity>
                </View>

                {/* Errand List */}
                <FlatList
                data={filteredErrands}
                ItemSeparatorComponent={Separator}
                renderItem={({item}) => {
                    return (
                        <View>
                            <View className="px-4">
                                <Link
                                    href={{
                                        pathname: "/details-page/[id]",
                                        params: { id: item.id }, // pass id here
                                    }}
                                    asChild
                                    >
                                    <Pressable>
                                       <View className="bg-white rounded-xl shadow-md px-4 pt-4 pb-2">
                                            <View className="flex-row items-start space-x-4">
                                                {/* Avatar */}
                                                <View className="w-12 h-12 rounded-full justify-center items-center">
                                                <Image
                                                        source={require("../../assets/images/user.png")}
                                                        style={{ width: 42, height: 42,}}
                                                        />
                                                </View>

                                                {/* Text Content */}
                                                <View className="flex-1">
                                                    <Text className="text-xl font-bold text-gray-900 ml-3">{item.title}</Text>
                                                    <Text className="text-md font-medium text-gray-600 ml-3">{item.description.slice(0, 49)}...</Text>
                                                    <View className="flex-row justify-between items-center pt-4 mr-16">
                                                        <Text className="text-lg  font-semibold text-gray-700 mr-4">Reward: {item.reward}</Text>
                                                        <Text className="text-lg  font-light text-gray-300 mr-4">|</Text>
                                                        <Text className="text-lg font-semibold text-gray-700 ">{item.Location.slice(0,30)}</Text>
                                                    </View>
                                                </View>
                                            </View>

                                            {/* Bottom Row: Time & Date */}
                                            <View className="flex-row justify-end">
                                                <Text className="mt-1 text-xs text-[#6B6B6B] ">{FormatTime(item.createdAt)}</Text>
                                            </View>
                                        </View>
                                    </Pressable>
                                </Link>
                            </View>
                        </View>
                    )
                }} keyExtractor={(item) => item.id}
                ListEmptyComponent={() => (
                    <View className="flex-1 justify-center items-center mt-10">
                        <Text className="text-gray-500 text-lg">No errands found.</Text>
                    </View>
                )}/>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}


