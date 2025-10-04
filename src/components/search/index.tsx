import { Feather } from "@expo/vector-icons";
import { TextInput, View } from "react-native";

export function Search() {
  return (
    <View className="w-ful flex items-center flex-row border border-slate-500 gap-2 px-4 rounded-full bg-transparent">
      <Feather name="search" size={24} color="#64748b" />
      <TextInput
        placeholder="Procure sua comida..."
        className="w-full flex-1 h-full bg-transparent"
      />
    </View>
  );
}
