import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@nomes_v1";

export default function App() {
  const [nome, setNome] = useState("");
  const [nomes, setNomes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const lista = raw ? JSON.parse(raw) : [];
        setNomes(Array.isArray(lista) ? lista : []);
      } catch (e) {
        Alert.alert("Erro", "Não foi possível carregar os nomes.");
      } finally {
        setCarregando(false);
      }
    })();
  }, []);

  const salvarNoBanco = async (lista) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  };

  const adicionar = async () => {
    const n = nome.trim();
    if (!n) return Alert.alert("Atenção", "Digite um nome.");

    const novo = { id: String(Date.now()), nome: n };
    const lista = [novo, ...nomes];

    setNomes(lista);
    await salvarNoBanco(lista);
    setNome("");
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Salvar e listar nomes (AsyncStorage)</Text>

        <View style={styles.card}>
          <TextInput
            value={nome}
            onChangeText={setNome}
            placeholder="Digite um nome..."
            placeholderTextColor="#94a3b8"
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={adicionar}
          />

          <TouchableOpacity style={styles.btn} onPress={adicionar}>
            <Text style={styles.btnText}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitulo}>
          {carregando ? "Carregando..." : `Salvos: ${nomes.length}`}
        </Text>

        <FlatList
          data={nomes}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            !carregando ? (
              <Text style={styles.vazio}>Nenhum nome salvo ainda.</Text>
            ) : null
          }
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.itemText}>{item.nome}</Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b1220" },
  container: { flex: 1, padding: 16 },
  titulo: { color: "white", fontSize: 18, fontWeight: "800", marginBottom: 12 },
  card: {
    backgroundColor: "#101a33",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#223055",
  },
  input: {
    backgroundColor: "#0b1220",
    borderWidth: 1,
    borderColor: "#223055",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "white",
    marginBottom: 10,
  },
  btn: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: { color: "white", fontWeight: "800" },
  subtitulo: { color: "#cbd5e1", marginTop: 10, marginBottom: 8 },
  vazio: { color: "#94a3b8", marginTop: 12 },
  item: {
    backgroundColor: "#0f1930",
    borderWidth: 1,
    borderColor: "#223055",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  itemText: { color: "white", fontSize: 16, fontWeight: "700" },
});