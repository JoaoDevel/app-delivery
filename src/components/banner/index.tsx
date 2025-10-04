import { Image, Pressable, View } from "react-native";
import PagerView from "react-native-pager-view";

export default function Banner() {
  return (
    <View className="w-full h-36 md:h-60 rounded-2xl mt-5 mb-4">
      <PagerView initialPage={0} pageMargin={14} style={{ flex: 1 }}>
        <Pressable
          className="rounded-2xl w-full h-36 md:h-60 overflow-hidden"
          key={1}
          onPress={() => console.log("Clicou no banner")}
        >
          <Image
            source={require("../../assets/banner1.png")}
            className="object-cover w-full h-36 md:h-60"
          />
        </Pressable>

        <Pressable
          className="rounded-2xl w-full h-36 md:h-60 overflow-hidden"
          key={2}
          onPress={() => console.log("Clicou no banner")}
        >
          <Image
            source={require("../../assets/banner2.png")}
            className="object-cover w-full h-36 md:h-60"
          />
        </Pressable>
      </PagerView>
    </View>
  );
}
