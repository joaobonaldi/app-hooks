import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Contador() {
  const [valor, setValor] = useState(0);

  useEffect(() => {
    console.log('O contador foi alterado!');
  }, [valor]);

  return (
    <View style={estilos.area}>
      <Text style={estilos.legenda}>Valor atual</Text>
      <Text style={estilos.numero}>{valor}</Text>

      <View style={estilos.linha}>
        <TouchableOpacity style={[estilos.botao, estilos.menos]} onPress={() => setValor(v => v - 1)}>
          <Text style={estilos.sinal}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[estilos.botao, estilos.mais]} onPress={() => setValor(v => v + 1)}>
          <Text style={estilos.sinal}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  area: { alignItems: 'center', paddingVertical: 20 },
  legenda: { color: '#9aa4c2', fontSize: 14 },
  numero: { color: '#fff', fontSize: 64, fontWeight: 'bold', marginVertical: 12 },
  linha: { flexDirection: 'row', gap: 30 },
  botao: { width: 70, height: 70, borderRadius: 35, justifyContent: 'center', alignItems: 'center' },
  menos: { backgroundColor: '#c0392b' },
  mais: { backgroundColor: '#27ae60' },
  sinal: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
});