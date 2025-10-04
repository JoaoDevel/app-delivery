import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import CardFood from "./food";

export interface FoodProps {
  id: string;
  name: string;
  price: number;
  time: string;
  delivery: number;
  rating: number;
  image: string;
  restaurantId: string;
}

export function TrendingFoods() {
  const [foods, setFoods] = useState<FoodProps[]>([]);

  useEffect(() => {
    const getFoods = async () => {
      const response = await fetch("http://26.152.149.94:3000/foods");
      const data = await response.json();
      setFoods(data);
    };

    getFoods();
  }, []);

  return (
    <FlatList
      horizontal={true}
      data={foods}
      contentContainerStyle={{ gap: 14, paddingLeft: 16, paddingRight: 16 }}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <CardFood food={item} />}
    />
  );
}
