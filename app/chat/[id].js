import React, {useState, useCallback, useEffect } from "react";
import { View, Text, SafeAreaView } from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { GiftedChat } from "react-native-gifted-chat";

export default function ChatScreen () {
   const [messages, setMessages] = useState([])

  const params = useLocalSearchParams(); // get the chat id
  const { id, name } = params;
  const navigation = useNavigation();

  useEffect(() => {
    if (name) {
      navigation.setOptions({
        title: String(name),// ✅ show user’s name in header
      });
    }
  }, [name]);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Hello developer',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'React Native',
          avatar: 'https://placeimg.com/140/140/any',
        },
      },
    ])
  }, [])

  const onSend = useCallback((messages = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, messages),
    )
  }, [])

  return (
        <GiftedChat
          messages={messages}
          onSend={messages => onSend(messages)}
          user={{
            _id: 1,
          }}/>      
  );
}
