import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ResultScreen({ route, navigation }) {
  const { invalid, guess, feedback, attempts, win } = route.params;

  if (invalid) {
    return (
      <View style={styles.container}>
        <Text style={[styles.title, { color: "red" }]}>Erreur</Text>
        <Text style={styles.text}>Vous devez entrer exactement 4 chiffres.</Text>
        <Text style={styles.text}>Vous avez saisi : {guess || "(vide)"}</Text>

        <View style={{ marginTop: 20 }}>
          <Button title="Retour" onPress={() => navigation.goBack()} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Résultat</Text>

      <Text style={styles.text}>Votre essai : {guess}</Text>
      <Text style={styles.text}>Indice : {feedback}</Text>

      {win ? (
        <Text style={styles.win}>
           Bravo ! Trouvé en {attempts} tentative{attempts > 1 ? "s" : ""} !
        </Text>
      ) : (
        <Text style={styles.info}>
          + : bon chiffre, bonne position{"\n"}
          - : bon chiffre, mauvaise position
        </Text>
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="Nouvelle tentative" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  text: { fontSize: 18, textAlign: "center", marginTop: 10 },
  info: { marginTop: 20, textAlign: "center", color: "#666" },
  win: { marginTop: 20, fontSize: 18, fontWeight: "bold", color: "green" },
});
