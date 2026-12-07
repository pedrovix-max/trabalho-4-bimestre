import { useState, useContext, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ItemTarefa from '../components/ItemTarefa';
import { UsuarioContexto } from '../contexto/UsuarioContexto';
import { listarTarefas, alternarTarefa, excluirTarefa } from '../database/banco';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

const filtros = ['Todas', 'Pendentes', 'Concluídas'];

const dias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const meses = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

function dataDeHoje() {
  const hoje = new Date();
  return `${dias[hoje.getDay()]}, ${hoje.getDate()} de ${meses[hoje.getMonth()]}`;
}

export default function Tarefas({ navigation }) {
  const { usuario } = useContext(UsuarioContexto);
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState('Todas');

  function carregarTarefas() {
    setTarefas(listarTarefas(usuario.id));
  }

  useFocusEffect(
    useCallback(() => {
      carregarTarefas();
    }, [])
  );

  function marcarTarefa(tarefa) {
    alternarTarefa(tarefa.id, tarefa.concluida === 1);
    carregarTarefas();
  }

  function confirmarExclusao(tarefa) {
    Alert.alert('Excluir tarefa', `Deseja excluir "${tarefa.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirTarefa(tarefa.id);
          carregarTarefas();
        },
      },
    ]);
  }

  const concluidas = tarefas.filter((tarefa) => tarefa.concluida === 1).length;
  const progresso = tarefas.length > 0 ? (concluidas / tarefas.length) * 100 : 0;

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === 'Pendentes') return tarefa.concluida === 0;
    if (filtro === 'Concluídas') return tarefa.concluida === 1;
    return true;
  });

  const primeiroNome = usuario.nome.split(' ')[0];

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={estilos.lista}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            <View style={estilos.saudacao}>
              <Text style={estilos.data}>{dataDeHoje()}</Text>
              <Text style={estilos.titulo}>Olá, {primeiroNome}</Text>
            </View>

            <View style={estilos.cartaoProgresso}>
              <View style={estilos.progressoTopo}>
                <Text style={estilos.progressoTitulo}>Seu progresso</Text>
                <Text style={estilos.progressoContador}>
                  {concluidas} de {tarefas.length} concluídas
                </Text>
              </View>
              <View style={estilos.barra}>
                <View style={[estilos.barraPreenchida, { width: `${progresso}%` }]} />
              </View>
            </View>

            <View style={estilos.filtros}>
              {filtros.map((opcao) => (
                <TouchableOpacity
                  key={opcao}
                  style={[estilos.filtro, filtro === opcao && estilos.filtroAtivo]}
                  onPress={() => setFiltro(opcao)}
                >
                  <Text style={[estilos.filtroTexto, filtro === opcao && estilos.filtroTextoAtivo]}>
                    {opcao}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <ItemTarefa
            tarefa={item}
            onMarcar={() => marcarTarefa(item)}
            onAbrir={() => navigation.navigate('FormularioTarefa', { tarefa: item })}
            onExcluir={() => confirmarExclusao(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        ListEmptyComponent={
          <View style={estilos.vazio}>
            <Ionicons name="clipboard-outline" size={48} color={cores.borda} />
            <Text style={estilos.vazioTitulo}>Nenhuma tarefa por aqui</Text>
            <Text style={estilos.vazioTexto}>
              Toque no botão + para adicionar uma nova tarefa.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={estilos.botaoAdicionar}
        onPress={() => navigation.navigate('FormularioTarefa')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={30} color={cores.branco} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 110,
  },
  cabecalho: {
    gap: 20,
    marginBottom: 16,
  },
  saudacao: {
    gap: 4,
  },
  data: {
    fontFamily: fontes.media,
    fontSize: 14,
    color: cores.textoSecundario,
  },
  titulo: {
    fontFamily: fontes.negrito,
    fontSize: 28,
    color: cores.texto,
  },
  cartaoProgresso: {
    backgroundColor: cores.primaria,
    borderRadius: 20,
    padding: 20,
    gap: 14,
  },
  progressoTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressoTitulo: {
    fontFamily: fontes.seminegrito,
    fontSize: 16,
    color: cores.branco,
  },
  progressoContador: {
    fontFamily: fontes.media,
    fontSize: 13,
    color: cores.primariaSuave,
  },
  barra: {
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
  },
  barraPreenchida: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: cores.branco,
  },
  filtros: {
    flexDirection: 'row',
    gap: 8,
  },
  filtro: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  filtroAtivo: {
    backgroundColor: cores.texto,
    borderColor: cores.texto,
  },
  filtroTexto: {
    fontFamily: fontes.media,
    fontSize: 13,
    color: cores.textoSecundario,
  },
  filtroTextoAtivo: {
    color: cores.branco,
  },
  separador: {
    height: 10,
  },
  vazio: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 40,
  },
  vazioTitulo: {
    fontFamily: fontes.seminegrito,
    fontSize: 16,
    color: cores.texto,
  },
  vazioTexto: {
    fontFamily: fontes.regular,
    fontSize: 14,
    color: cores.textoSecundario,
    textAlign: 'center',
  },
  botaoAdicionar: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 20px rgba(79, 70, 229, 0.35)',
  },
});
