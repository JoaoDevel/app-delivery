import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
import { FoodProps } from "..";

export default function CardFood({ food }: { food: FoodProps }) {
  return (
    <Pressable className="flex flex-col rounded-xl relative">
      <Image source={{ uri: food.image }} className="w-44 h-36 rounded-xl" />

      <View className="flex flex-row items-center justify-center gap-1 bg-neutral-900/90 w-fit rounded-full absolute right-3 top-2 px-2 py-1">
        <Ionicons name="star" size={14} color="#ca8a04" />
        <Text className="text-white">{food.rating}</Text>
      </View>

      <Text className="text-green-700 font-bold text-lg">R${food.price}</Text>
      <Text className="text-black mt-1">R${food.name}</Text>
      <Text className="text-neutral-600 text-sm ">
        R${food.time} - {food.delivery}
      </Text>
    </Pressable>
  );
}
