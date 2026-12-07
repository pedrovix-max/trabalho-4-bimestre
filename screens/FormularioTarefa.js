import { useState, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import BotaoVoltar from '../components/BotaoVoltar';
import CampoTexto from '../components/CampoTexto';
import BotaoPrimario from '../components/BotaoPrimario';
import { UsuarioContexto } from '../contexto/UsuarioContexto';
import { adicionarTarefa, editarTarefa, excluirTarefa } from '../database/banco';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

const etiquetas = ['Estudos', 'Trabalho', 'Pessoal', 'Urgente'];

export default function FormularioTarefa({ navigation, route }) {
  const { usuario } = useContext(UsuarioContexto);
  const tarefa = route.params?.tarefa;
  const editando = !!tarefa;

  const [titulo, setTitulo] = useState(tarefa ? tarefa.titulo : '');
  const [descricao, setDescricao] = useState(tarefa ? tarefa.descricao : '');
  const [etiqueta, setEtiqueta] = useState(tarefa ? tarefa.etiqueta : 'Pessoal');

  function salvar() {
    if (!titulo.trim()) {
      Alert.alert('Título obrigatório', 'Dê um título para a tarefa.');
      return;
    }

    if (editando) {
      editarTarefa(tarefa.id, titulo.trim(), descricao.trim(), etiqueta);
    } else {
      adicionarTarefa(usuario.id, titulo.trim(), descricao.trim(), etiqueta);
    }

    navigation.goBack();
  }

  function excluir() {
    Alert.alert('Excluir tarefa', 'Essa ação não pode ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirTarefa(tarefa.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <KeyboardAvoidingView
        style={estilos.tela}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={estilos.conteudo}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={estilos.topo}>
            <BotaoVoltar onPress={() => navigation.goBack()} />
            <Text style={estilos.titulo}>{editando ? 'Editar tarefa' : 'Nova tarefa'}</Text>
          </View>

          <View style={estilos.formulario}>
            <CampoTexto
              rotulo="Título"
              icone="create-outline"
              placeholder="Ex: Estudar para a prova"
              value={titulo}
              onChangeText={setTitulo}
            />
            <CampoTexto
              rotulo="Descrição (opcional)"
              placeholder="Detalhes da tarefa"
              multiline
              value={descricao}
              onChangeText={setDescricao}
            />

            <View style={estilos.grupo}>
              <Text style={estilos.rotulo}>Etiqueta</Text>
              <View style={estilos.etiquetas}>
                {etiquetas.map((opcao) => (
                  <TouchableOpacity
                    key={opcao}
                    style={[estilos.etiqueta, etiqueta === opcao && estilos.etiquetaAtiva]}
                    onPress={() => setEtiqueta(opcao)}
                  >
                    <Text
                      style={[
                        estilos.etiquetaTexto,
                        etiqueta === opcao && estilos.etiquetaTextoAtiva,
                      ]}
                    >
                      {opcao}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          <View style={estilos.acoes}>
            <BotaoPrimario
              titulo={editando ? 'Salvar alterações' : 'Adicionar tarefa'}
              icone="checkmark"
              onPress={salvar}
            />

            {editando && (
              <TouchableOpacity style={estilos.botaoExcluir} onPress={excluir}>
                <Ionicons name="trash-outline" size={18} color={cores.perigo} />
                <Text style={estilos.textoExcluir}>Excluir tarefa</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 28,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  titulo: {
    fontFamily: fontes.negrito,
    fontSize: 22,
    color: cores.texto,
  },
  formulario: {
    flex: 1,
    gap: 18,
  },
  grupo: {
    gap: 10,
  },
  rotulo: {
    fontFamily: fontes.media,
    fontSize: 14,
    color: cores.texto,
  },
  etiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  etiqueta: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  etiquetaAtiva: {
    backgroundColor: cores.primariaSuave,
    borderColor: cores.primaria,
  },
  etiquetaTexto: {
    fontFamily: fontes.media,
    fontSize: 14,
    color: cores.textoSecundario,
  },
  etiquetaTextoAtiva: {
    color: cores.primaria,
  },
  acoes: {
    gap: 12,
  },
  botaoExcluir: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 16,
    backgroundColor: cores.perigoSuave,
  },
  textoExcluir: {
    fontFamily: fontes.seminegrito,
    fontSize: 15,
    color: cores.perigo,
  },
});
