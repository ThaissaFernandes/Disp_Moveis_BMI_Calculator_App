import React from 'react';
import { useState } from "react";
import { View, Text } from "react-native";

import Campo from "./components/Campo";
import Botao from "./components/Botao";

import styles from "./styles/styles"


export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcularIMC() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    if (isNaN(p) || isNaN(a) || a <= 0) {
      setResultado("Informe os dados corretamente.");
      return;
    }

    const imc = p / (a * a);

    setResultado(`Seu IMC é: ${imc.toFixed(2)}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora IMC</Text>

      <Campo
        placeholder="Digite seu peso (kg)"
        value={peso}
        onChangeText={setPeso}
      />

      <Campo
        placeholder="Digite sua altura (m)"
        value={altura}
        onChangeText={setAltura}
      />

      <Botao titulo="Calcular IMC" onPress={calcularIMC} />

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}