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
import BotaoVoltar from '../components/BotaoVoltar';
import CampoTexto from '../components/CampoTexto';
import BotaoPrimario from '../components/BotaoPrimario';
import { UsuarioContexto } from '../contexto/UsuarioContexto';
import { buscarUsuarioPorEmail, cadastrarUsuario } from '../database/banco';
import { cores } from '../Estilos/cores';
import { fontes } from '../Estilos/fontes';

export default function Cadastro({ navigation }) {
  const { setUsuario } = useContext(UsuarioContexto);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');

  function criarConta() {
    const emailFormatado = email.trim().toLowerCase();

    if (!nome.trim() || !emailFormatado || !senha || !confirmacao) {
      Alert.alert('Campos vazios', 'Preencha todos os campos.');
      return;
    }

    if (!emailFormatado.includes('@') || !emailFormatado.includes('.')) {
      Alert.alert('E-mail inválido', 'Digite um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      Alert.alert('Senha muito curta', 'A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    if (senha !== confirmacao) {
      Alert.alert('Senhas diferentes', 'A confirmação não é igual à senha.');
      return;
    }

    if (buscarUsuarioPorEmail(emailFormatado)) {
      Alert.alert('E-mail já cadastrado', 'Use outro e-mail ou faça login.');
      return;
    }

    const usuario = cadastrarUsuario(nome.trim(), emailFormatado, senha);
    setUsuario(usuario);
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
          <BotaoVoltar onPress={() => navigation.goBack()} />

          <View style={estilos.textos}>
            <Text style={estilos.titulo}>Criar conta</Text>
            <Text style={estilos.subtitulo}>
              Cadastre-se para começar a organizar as suas tarefas.
            </Text>
          </View>

          <View style={estilos.formulario}>
            <CampoTexto
              rotulo="Nome"
              icone="person-outline"
              placeholder="Seu nome"
              value={nome}
              onChangeText={setNome}
            />
            <CampoTexto
              rotulo="E-mail"
              icone="mail-outline"
              placeholder="seuemail@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <CampoTexto
              rotulo="Senha"
              icone="lock-closed-outline"
              placeholder="Mínimo de 6 caracteres"
              senha
              value={senha}
              onChangeText={setSenha}
            />
            <CampoTexto
              rotulo="Confirmar senha"
              icone="lock-closed-outline"
              placeholder="Repita a senha"
              senha
              value={confirmacao}
              onChangeText={setConfirmacao}
            />
          </View>

          <BotaoPrimario titulo="Criar conta" icone="person-add-outline" onPress={criarConta} />

          <TouchableOpacity onPress={() => navigation.replace('Login')}>
            <Text style={estilos.link}>
              Já tem uma conta? <Text style={estilos.linkDestaque}>Entrar</Text>
            </Text>
          </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 28,
  },
  textos: {
    gap: 8,
  },
  titulo: {
    fontFamily: fontes.negrito,
    fontSize: 28,
    color: cores.texto,
  },
  subtitulo: {
    fontFamily: fontes.regular,
    fontSize: 15,
    lineHeight: 22,
    color: cores.textoSecundario,
  },
  formulario: {
    gap: 18,
  },
  link: {
    fontFamily: fontes.regular,
    fontSize: 14,
    color: cores.textoSecundario,
    textAlign: 'center',
  },
  linkDestaque: {
    fontFamily: fontes.seminegrito,
    color: cores.primaria,
  },
});
