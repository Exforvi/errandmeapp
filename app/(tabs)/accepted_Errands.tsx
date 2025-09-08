import { errands } from "@/assets/local-data/errands";
import React, { useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import DetailsPage from "../details-page/[id]"; // Adjust import if needed

function Seperator() {
    return (
        <View style={{ height: 10, backgroundColor: "transparent" }}></View>
    );
}

export default function AcceptedErrands () {
    const [acceptedId, setAcceptedId] = useState<string | null>(null);

    if (acceptedId) {
        // Render the details page for the accepted errand
    
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
               <View className="px-4">
                   <FlatList
                       data={errands}
                       renderItem={({ item }) => (
                           <View className="bg-white shadow-md flex p-4">
                               {/* Left side: stacked texts */}
                               <View className="">
                                   {/* Title */}
                                   <Text className="text-2xl text-[#000000] font-semibold">{item.title}</Text>

                                   {/* Location */}
                                   <Text className="text-lg text-[#4B4B4B] mt-1">{item.Location}</Text>

                                   {/* Additional Info (e.g., time, category, etc.) */}
                                   <Text className="text-sm text-[#6B6B6B] mt-1">{item.deadline}</Text>
                               </View>

                               {/* Right side: Details button */}
                               <TouchableOpacity className="bg-[#2C2C7C] rounded-md justify-center items-center h-16 w-full">
                                    <Text className="text-white text-xl font-bold">Mark as Complete</Text>
                               </TouchableOpacity>
                           </View>
                       )}
                       keyExtractor={(item) => item.id}
                       ItemSeparatorComponent={Seperator}
                   />
               </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}