import { Image, Pressable, Text } from "react-native";
import { RestaurantsProps } from "..";
export function RestaurantItem({ item }: { item: RestaurantsProps }) {
  return (
    <Pressable
      className="flex items-center justify-center"
      onPress={() => console.log(`Clicou no restaurante ${item.name}`)}
    >
      <Image source={{ uri: item.image }} className="w-20 h-20 rounded-full" />
      <Text
        className="text-sm mt-2 w-20 leading-4 text-center"
        numberOfLines={2}
      >
        {item.name}
      </Text>
    </Pressable>
  );
}
