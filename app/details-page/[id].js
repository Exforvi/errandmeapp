import { View,Text, TouchableOpacity, } from "react-native";
import { errands } from "@/assets/local-data/errands";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import { useEffect,useState } from "react";


export default function myErrands () {
    const {id} = useLocalSearchParams();
    const [data,setData] = React.useState(undefined);


    React.useEffect(() => {
        if (id !== undefined && id !== null && id !=="") {
            const filteredData = errands.filter(item => item.id === id)[0];
            setData(filteredData);
        }
    },[id])



    if (data !== undefined) {
        return (
            <SafeAreaProvider>
                    <SafeAreaView>
                        <View className="p-4 gap-4">
                            <View className="bg-white rounded-xl shadow-md px-4 pt-4 pb-2 gap-3">

                                {/* Title details */}
                                <View >
                                    <Text className="text-md font-bold ">Title:</Text>
                                    <View>
                                        <Text className="text-xl">{data.title}</Text>
                                    </View>
                                </View>

                                {/* Title details */}
                                <View >
                                    <Text className="text-md font-bold ">Description:</Text>
                                    <View>
                                        <Text className="text-xl">{data.description}</Text>
                                    </View>
                                </View>

                                {/* Title details */}
                                <View >
                                    <Text className="text-md font-bold ">Reward:</Text>
                                    <View>
                                        <Text className="text-xl">{data.reward}</Text>
                                    </View>
                                </View>

                                {/* Title details */}
                                <View >
                                    <Text className="text-md font-bold ">Location:</Text>
                                    <View>
                                        <Text className="text-xl">{data.Location}</Text>
                                    </View>
                                </View>

                                {/* Title details */}
                                <View >
                                    <Text className="text-md font-bold ">Deadline:</Text>
                                    <View>
                                        <Text className="text-xl">{data.deadline}</Text>
                                    </View>
                                </View>

                                {/* Title details */}
                                <View >
                                    <Text className="text-md font-bold ">Status:</Text>
                                    <View>
                                        <Text className="text-xl">{data.status}</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Accept button */}
                            <View className="h-16 bg-[#2C2C7C] rounded-full justify-center items-center">
                                <TouchableOpacity>
                                    <Text className="text-xl text-white">Accept</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </SafeAreaView>
            </SafeAreaProvider>
        );
    }

}