import { Stack } from "expo-router";
import "./globals.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "ErrandMe",
          headerShown: false,
        }}
      />

      <Stack.Screen
      name="(tabs)"
      options={{
        title:"tab",
        headerShown: false,
      }}/>

      <Stack.Screen
      name="details-page/[id]"
      options={{
        headerShown:true,
        title:"Details",
      }}/>

      <Stack.Screen
      name="chat/[id]"
      options={{
        headerShown:true,
        headerStyle: {backgroundColor:"#2C2C7C"},
        headerTintColor: "white",
      }}/>
    </Stack>
  )
}



