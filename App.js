import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import BoasVindas from './src/BoasVindas';
import Contador from './src/Contador';
import CampoNome from './src/CampoNome';

export default function App() {
  const [titulo, setTitulo] = useState('Meu App');
  const [aba, setAba] = useState('contador');

  return (
    <View style={estilos.tela}>
      {/* barra de titulo da tela */}
      <View style={estilos.barra}>
        <Text style={estilos.tituloBarra}>{titulo}</Text>
      </View>

      <View style={estilos.conteudo}>
        <BoasVindas />

        <View style={estilos.abas}>
          <TouchableOpacity
            style={[estilos.aba, aba === 'contador' && estilos.abaAtiva]}
            onPress={() => setAba('contador')}
          >
            <Text style={estilos.textoAba}>Contador</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[estilos.aba, aba === 'nome' && estilos.abaAtiva]}
            onPress={() => setAba('nome')}
          >
            <Text style={estilos.textoAba}>Seu nome</Text>
          </TouchableOpacity>
        </View>

        {aba === 'contador' ? <Contador /> : <CampoNome trocarTitulo={setTitulo} />}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#11152a' },
  barra: { backgroundColor: '#4a5cff', paddingTop: 50, paddingBottom: 16, alignItems: 'center' },
  tituloBarra: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  conteudo: { padding: 20 },
  abas: { flexDirection: 'row', backgroundColor: '#1c2235', borderRadius: 10, padding: 4 },
  aba: { flex: 1, padding: 10, borderRadius: 8, alignItems: 'center' },
  abaAtiva: { backgroundColor: '#4a5cff' },
  textoAba: { color: '#fff', fontWeight: '600' },
});