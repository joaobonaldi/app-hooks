import React, { useEffect } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';

export default function BoasVindas() {
  useEffect(() => {
    Alert.alert('Bem-vindo ao sistema!');
  }, []);

  return (
    <View style={estilos.faixa}>
      <Text style={estilos.texto}>Seja bem-vindo!</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  faixa: { backgroundColor: '#2d3a5a', padding: 12, borderRadius: 10, marginBottom: 14 },
  texto: { color: '#cfd8ff', textAlign: 'center', fontSize: 16 },
});