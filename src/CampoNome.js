import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function CampoNome({ trocarTitulo }) {
  const [nome, setNome] = useState('');

  useEffect(() => {
    if (nome.trim() !== '') {
      trocarTitulo(`Olá, ${nome}!`);
    } else {
      trocarTitulo('Meu App');
    }
  }, [nome]);

  return (
    <View style={estilos.area}>
      <Text style={estilos.legenda}>Qual é o seu nome?</Text>
      <TextInput
        style={estilos.input}
        placeholder="Escreva aqui..."
        placeholderTextColor="#6c7593"
        value={nome}
        onChangeText={texto => setNome(texto)}
      />
      <Text style={estilos.dica}>título lá em cima ta mudando 👆</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  area: { paddingVertical: 20 },
  legenda: { color: '#fff', fontSize: 16, marginBottom: 8 },
  input: { backgroundColor: '#1c2235', color: '#fff', borderRadius: 10, padding: 14, fontSize: 16 },
  dica: { color: '#9aa4c2', marginTop: 10, fontSize: 13 },
});