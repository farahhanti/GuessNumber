import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

const SECRET_CODE = "1000";

function getFeedback(secret, guess) {
  const secretArr = secret.split("");
  const guessArr = guess.split("");
  const feedback = new Array(4).fill("");
  const used = new Array(4).fill(false);

  for (let i = 0; i < 4; i++) {
    if (guessArr[i] === secretArr[i]) {
      feedback[i] = "+";
      used[i] = true;
    }
  }

  for (let i = 0; i < 4; i++) {
    if (feedback[i] === "+") continue;

    let found = false;
    for (let j = 0; j < 4; j++) {
      if (!used[j] && secretArr[j] === guessArr[i]) {
        found = true;
        used[j] = true;
        break;
      }
    }

    feedback[i] = found ? "-" : guessArr[i];
  }

  return feedback.join("");
}

export default function GuessScreen({ navigation }) {
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = () => {
    if (guess.length !== 4 || !/^\d{4}$/.test(guess)) {
      navigation.navigate("Result", {
        invalid: true,
        guess,
      });
      return;
    }

    const feedback = getFeedback(SECRET_CODE, guess);
    const newAttempts = attempts + 1;
    const win = guess === SECRET_CODE;
    setAttempts(newAttempts);

    navigation.navigate("Result", {
      invalid: false,
      guess,
      feedback,
      attempts: newAttempts,
      win,
    });

    setGuess("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Devine un code à 4 chiffres</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={4}
        value={guess}
        onChangeText={setGuess}
      />

      <Button title="Valider" onPress={handleSubmit} />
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
  input: {
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    width: 120,
    padding: 10,
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
  },
});
