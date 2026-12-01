import { Image, StyleSheet, Text, View } from "react-native";

export default function HeaderNav() {
  return (
    <View style={styles.barra}>
      <Image
        source={require("../../assets/images/flecha.png")}
        style={styles.imagen}
      />
      <Text style={styles.titulo}>Contact Us</Text>
      <View style={{ width: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  imagen: { width: 30, height: 30 },
  titulo: { fontSize: 20, fontWeight: "bold" },
});
