import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { RestaurantItem } from "./horizontal";

export interface RestaurantsProps {
  id: string;
  name: string;
  image: string;
}

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState<RestaurantsProps[]>([]);

  useEffect(() => {
    const getFoods = async () => {
      const response = await fetch("http://26.152.149.94:3000/restaurants");
      const data = await response.json();
      setRestaurants(data);
    };

    getFoods();
  }, []);

  return (
    <FlatList
      horizontal={true}
      data={restaurants}
      contentContainerStyle={{ gap: 14, paddingLeft: 16, paddingRight: 16 }}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <RestaurantItem item={item} />}
    />
  );
}
