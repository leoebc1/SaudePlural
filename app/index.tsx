import { View, Image, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
import Background from "@/components/BackgroundGradient";
import Button from "../components/Button";

const { width, height } = Dimensions.get("window");

export default function HomeScreen() {
  return (
    <Background showOverlay={true} contentPadding={20} contentMaxWidth={width}>
      <View style={styles.container}>
        <View style={styles.logoArea}>
          <Image
            source={require("../assets/images/logo_lgbtqia_saude.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Botões */}
        <View style={styles.buttonsArea}>
          <Button
            title="Cadastre-se"
            variant="primary"
            onPress={() => router.push("/introducao")}
          />

          <Button
            title="Já tenho uma conta"
            variant="secondary"
            onPress={() => router.push("/login")}
          />
        </View>
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "space-between",
  },
  logoArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 700, 
    height: 700, 
    alignSelf: "center",
    marginLeft: 45,
  },
  buttonsArea: {
    width: "100%",
    marginBottom: 30,
    gap: 15,
    paddingBottom: 80
  },
});
