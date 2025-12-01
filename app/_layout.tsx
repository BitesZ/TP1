import { Stack } from "expo-router";
import { View, Text, Image } from "react-native";
import estilo from "../styles/style";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>

      {/*Banner fixo em todas as telas */}
      <View style={estilo.bannerContainer}>
        <Image 
          source={require("../assets/React-icon.png")}
          style={estilo.bannerImage}
        />
        <Text style={estilo.bannerTitle}>App Expo</Text>
      </View>

      {/*Conteúdo das telas */}
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}
