import { themeColors } from "@/utils/theme.utils";
import { Tabs } from "expo-router";
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function tabLayout () {
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: themeColors.darkBlue,
            headerStyle: { backgroundColor: themeColors.darkBlue },
            headerTintColor: "#fff",
        }}>
            <Tabs.Screen
            name="home"
            options={{
                title: "Home",
                headerShown: true,
                tabBarIcon:({color}) => (
                    <FontAwesome 
                    name="home" 
                    size={24} 
                    color={color} />
                )

            }}/>

            <Tabs.Screen
            name="accepted_Errands"
            options={{
                title: "Accepted Errands",
                headerShown: true,
                tabBarIcon:({color}) => (
                   <FontAwesome5 
                   name="tasks" 
                   size={24} 
                   color={color} />
                )

            }}/>

            <Tabs.Screen
            name="post"
            options={{
                title: "Post Errand",
                headerShown: true,
                tabBarIcon:({color}) => (
                    <AntDesign 
                    name="pluscircleo" 
                    size={24} 
                    color={color} />
                )
            }}/>

            <Tabs.Screen
            name="messages"
            options={{
                title: "Chat",
                headerShown: true,
                tabBarIcon:({color}) => (
                   <Ionicons 
                   name="chatbox-ellipses" 
                   size={24} 
                   color={color}/>
                )

            }}/>

            <Tabs.Screen
            name="profile"
            options={{
                title: "Profile",
                headerShown: true,
                tabBarIcon:({color}) => (
                    <FontAwesome 
                    name="user" 
                    size={24} 
                    color={color} />
                )
            
            }}/>

        </Tabs>
    )
}




