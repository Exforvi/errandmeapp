import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { router } from "expo-router";

const chats = [
  { id: "1", name: "John Doe", lastMessage: "Hey, how are you?" },
  { id: "2", name: "Jane Smith", lastMessage: "The errand is ready!" },
];

export default function MessagesScreen () {
  return (
    <View style={{ flex: 1, paddingHorizontal: 6 }}>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push({
               pathname: `/chat/${item.id}`,
                params: { name: item.name },
            })} // navigate to chat screen
            style={{
              padding: 15,
              marginBottom: 2,
              backgroundColor: "white",
              borderRadius: 2,
              borderColor:""
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
            <Text style={{ color: "black" }}>{item.lastMessage}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
