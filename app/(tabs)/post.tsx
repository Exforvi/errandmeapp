import { StyleSheet, Text, TextInput, TouchableOpacity, View,FlatList,Button } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useState,} from "react";

export default function Post() {
    
    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")
    const [reward,setReward] = useState("")
    const [location,setLocation] = useState("")   

    const handleSubmitButton = () => {
        if(!title.trim() || !description.trim() || !reward.trim() || !location.trim()) {
            alert("Please fill in all fields");
            return;
        }

        const newErrand ={
        id: Date.now().toString(),
        title: title,
        description: description,
        reward: reward,
        location: location,
        createdAt:new Date(),
        createdBy: "Me"
        }

       navigation.navigate("Home", { newErrand });

        // Clear form inputs
        setTitle("");
        setDescription("");
        setReward("");
        setLocation("");

    }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 12}}>
            <View style={{ padding: 16, backgroundColor: "#d8d8df", borderRadius:12}}>
                {/* Title box */}
                <View style={{paddingBottom:8}}>
                    <Text style={{fontWeight: "bold",}}>Title</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Walk my dog"
                        placeholderTextColor="black"
                        value={title}
                        onChangeText={(text) => setTitle(text)}
                    />
                </View>
                
                <View style={{paddingBottom:8}}>
                    {/* Description block */}
                     <Text style={{fontWeight: "bold",}}>Description</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. A detailed description of the task"
                        placeholderTextColor="black"
                        textAlignVertical="top"
                        multiline
                        value={description}
                        onChangeText={(text) => setDescription(text)}
                    />
                </View>

                {/* Reward block */}
                <View style={{paddingBottom:8}}>
                    <Text style={{fontWeight: "bold",}}>Reward</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. ₦200"
                        placeholderTextColor="black"
                        value={reward}
                        onChangeText={(text) => setReward(text)}
                    />
                </View>

                {/* Location block */}
                <View style={{paddingBottom:8}}>
                    <Text style={{fontWeight: "bold",}}>Location</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. city/town, State" 
                        placeholderTextColor="black"
                        value={location}
                        onChangeText={(text) => setLocation(text)}
                    />
                </View>
            </View>
            {/* Submit button */}
            <TouchableOpacity
                onPress={handleSubmitButton}
                style={{
                backgroundColor: "#2C2C7C",
                borderRadius: 999,
                justifyContent: "center",
                alignItems: "center",
                height: 64,
                width: "100%",
                marginTop: 24,
                }}
                activeOpacity={0.3}
            >
                <Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>Submit</Text>
            </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "black",
        borderRadius:8,
        fontSize: 16,
    }
})

