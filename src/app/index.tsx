import Constants from "expo-constants";
import { ScrollView, View } from "react-native";
import Banner from "../components/banner";
import Header from "../components/header";
import Restaurants from "../components/restaurants";
import { Search } from "../components/search";
import Section from "../components/section";
import { TrendingFoods } from "../components/trending";

export default function Index() {
  const statusBarHeight = Constants.statusBarHeight;

  return (
    <ScrollView
      className="flex-1 bg-slate-200"
      showsVerticalScrollIndicator={false}
    >
      <View className="w-full px-4" style={{ marginTop: statusBarHeight + 8 }}>
        <Header />

        <Banner />

        <Search />
      </View>

      <Section
        name="Comidas em alta"
        size="text-2xl"
        label="Veja mais"
        action={() => console.log("CLICOU VEJA MAIS")}
      />

      <TrendingFoods />

      <Section
        name="Famosos no DevFood"
        label="Veja todos"
        size="text-2xl"
        action={() => console.log("clicou em veja todos")}
      />

      <Restaurants />
    </ScrollView>
  );
}
