import { Feather, Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export default function Header() {
  return (
    <View className="w-full flex items-center flex-row justify-between">
      <Pressable className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
        <Ionicons name="menu" size={20} color="#121212" />
      </Pressable>

      <View className="flex flex-col items-center justify-center">
        <Text className="text-center text-sm text-slate-800 ">Localização</Text>

        <View className="flex items-center flex-row  justify-center gap-1">
          <Feather name="map-pin" size={14} color="#ff0000" />
          <Text className="text-lg font-bold">Salvador</Text>
        </View>
      </View>

      <Pressable className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
        <Feather name="bell" size={20} color="#121212" />
      </Pressable>
    </View>
  );
}
