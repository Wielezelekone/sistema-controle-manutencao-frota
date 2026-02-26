import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [veiculo, setVeiculo] = useState("");
  const [km, setKm] = useState("");
  const [lista, setLista] = useState([]);

  function adicionarVeiculo() {
    if (veiculo && km) {
      setLista([...lista, { id: Date.now().toString(), veiculo, km }]);
      setVeiculo("");
      setKm("");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Controle de Manutenção de Frota</Text>

      <TextInput
        placeholder="Nome do Veículo"
        style={styles.input}
        value={veiculo}
        onChangeText={setVeiculo}
      />

      <TextInput
        placeholder="Quilometragem"
        style={styles.input}
        keyboardType="numeric"
        value={km}
        onChangeText={setKm}
      />

      <Button title="Adicionar" onPress={adicionarVeiculo} />

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.veiculo} - {item.km} km
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10
  },
  item: {
    marginTop: 10,
    fontSize: 16
  }
});