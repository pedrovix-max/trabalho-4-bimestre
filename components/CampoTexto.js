import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function CampoTexto({ rotulo, icone, senha, multiline, ...props }) {
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  return (
    <View style={estilos.container}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <View style={[estilos.caixa, multiline && estilos.caixaMultilinha]}>
        {icone && <Ionicons name={icone} size={20} color={cores.textoSecundario} />}
        <TextInput
          style={[estilos.campo, multiline && estilos.campoMultilinha]}
          placeholderTextColor={cores.textoSecundario}
          secureTextEntry={senha && !senhaVisivel}
          multiline={multiline}
          {...props}
        />
        {senha && (
          <TouchableOpacity onPress={() => setSenhaVisivel(!senhaVisivel)}>
            <Ionicons
              name={senhaVisivel ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={cores.textoSecundario}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    gap: 8,
  },
  rotulo: {
    fontFamily: fontes.media,
    fontSize: 14,
    color: cores.texto,
  },
  caixa: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  caixaMultilinha: {
    alignItems: 'flex-start',
    paddingVertical: 14,
  },
  campo: {
    flex: 1,
    fontFamily: fontes.regular,
    fontSize: 15,
    color: cores.texto,
    paddingVertical: 0,
  },
  campoMultilinha: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
});
