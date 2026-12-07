import { useState, useContext, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { UsuarioContexto } from '../contexto/UsuarioContexto';
import { listarTarefas, excluirConcluidas } from '../database/banco';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function Perfil() {
  const { usuario, setUsuario } = useContext(UsuarioContexto);
  const [tarefas, setTarefas] = useState([]);

  useFocusEffect(
    useCallback(() => {
      setTarefas(listarTarefas(usuario.id));
    }, [])
  );

  const concluidas = tarefas.filter((tarefa) => tarefa.concluida === 1).length;
  const pendentes = tarefas.length - concluidas;

  function limparConcluidas() {
    if (concluidas === 0) {
      Alert.alert('Nada para limpar', 'Você não tem tarefas concluídas.');
      return;
    }

    Alert.alert('Limpar concluídas', `Excluir ${concluidas} tarefa(s) concluída(s)?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirConcluidas(usuario.id);
          setTarefas(listarTarefas(usuario.id));
        },
      },
    ]);
  }

  function sair() {
    Alert.alert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => setUsuario(null) },
    ]);
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <ScrollView contentContainerStyle={estilos.conteudo} showsVerticalScrollIndicator={false}>
        <Text style={estilos.tituloTela}>Perfil</Text>

        <View style={estilos.cartaoUsuario}>
          <View style={estilos.avatar}>
            <Text style={estilos.avatarTexto}>{usuario.nome.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={estilos.dados}>
            <Text style={estilos.nome}>{usuario.nome}</Text>
            <Text style={estilos.email}>{usuario.email}</Text>
          </View>
        </View>

        <View style={estilos.estatisticas}>
          <View style={estilos.estatistica}>
            <Text style={estilos.numero}>{tarefas.length}</Text>
            <Text style={estilos.legenda}>Total</Text>
          </View>
          <View style={estilos.estatistica}>
            <Text style={[estilos.numero, { color: cores.alerta }]}>{pendentes}</Text>
            <Text style={estilos.legenda}>Pendentes</Text>
          </View>
          <View style={estilos.estatistica}>
            <Text style={[estilos.numero, { color: cores.sucesso }]}>{concluidas}</Text>
            <Text style={estilos.legenda}>Concluídas</Text>
          </View>
        </View>

        <View style={estilos.opcoes}>
          <TouchableOpacity style={estilos.opcao} onPress={limparConcluidas}>
            <Ionicons name="trash-outline" size={20} color={cores.texto} />
            <Text style={estilos.opcaoTexto}>Limpar tarefas concluídas</Text>
            <Ionicons name="chevron-forward" size={18} color={cores.textoSecundario} />
          </TouchableOpacity>

          <TouchableOpacity style={[estilos.opcao, estilos.opcaoUltima]} onPress={sair}>
            <Ionicons name="log-out-outline" size={20} color={cores.perigo} />
            <Text style={[estilos.opcaoTexto, { color: cores.perigo }]}>Sair da conta</Text>
            <Ionicons name="chevron-forward" size={18} color={cores.textoSecundario} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 20,
  },
  tituloTela: {
    fontFamily: fontes.negrito,
    fontSize: 28,
    color: cores.texto,
  },
  cartaoUsuario: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTexto: {
    fontFamily: fontes.negrito,
    fontSize: 24,
    color: cores.branco,
  },
  dados: {
    flex: 1,
    gap: 2,
  },
  nome: {
    fontFamily: fontes.seminegrito,
    fontSize: 18,
    color: cores.texto,
  },
  email: {
    fontFamily: fontes.regular,
    fontSize: 14,
    color: cores.textoSecundario,
  },
  estatisticas: {
    flexDirection: 'row',
    gap: 10,
  },
  estatistica: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  numero: {
    fontFamily: fontes.negrito,
    fontSize: 24,
    color: cores.primaria,
  },
  legenda: {
    fontFamily: fontes.media,
    fontSize: 12,
    color: cores.textoSecundario,
  },
  opcoes: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    overflow: 'hidden',
  },
  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: cores.borda,
  },
  opcaoUltima: {
    borderBottomWidth: 0,
  },
  opcaoTexto: {
    flex: 1,
    fontFamily: fontes.media,
    fontSize: 15,
    color: cores.texto,
  },
});
