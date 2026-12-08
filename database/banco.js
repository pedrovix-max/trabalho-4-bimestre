import * as SQLite from 'expo-sqlite';

const banco = SQLite.openDatabaseSync('taskup.db');

export function iniciarBanco() {
  banco.execSync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tarefas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      titulo TEXT NOT NULL,
      descricao TEXT,
      etiqueta TEXT NOT NULL,
      concluida INTEGER NOT NULL DEFAULT 0,
      criada_em TEXT NOT NULL,
      FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
    );
  `);
}

export function buscarUsuarioPorEmail(email) {
  return banco.getFirstSync('SELECT id FROM usuarios WHERE email = ?', email);
}

export function cadastrarUsuario(nome, email, senha) {
  const resultado = banco.runSync(
    'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
    nome,
    email,
    senha
  );
  return { id: resultado.lastInsertRowId, nome, email };
}

export function entrar(email, senha) {
  return banco.getFirstSync(
    'SELECT id, nome, email FROM usuarios WHERE email = ? AND senha = ?',
    email,
    senha
  );
}

export function listarTarefas(usuarioId) {
  return banco.getAllSync(
    'SELECT * FROM tarefas WHERE usuario_id = ? ORDER BY concluida ASC, id DESC',
    usuarioId
  );
}

export function adicionarTarefa(usuarioId, titulo, descricao, etiqueta) {
  banco.runSync(
    'INSERT INTO tarefas (usuario_id, titulo, descricao, etiqueta, criada_em) VALUES (?, ?, ?, ?, ?)',
    usuarioId,
    titulo,
    descricao,
    etiqueta,
    new Date().toISOString()
  );
}

export function editarTarefa(id, titulo, descricao, etiqueta) {
  banco.runSync(
    'UPDATE tarefas SET titulo = ?, descricao = ?, etiqueta = ? WHERE id = ?',
    titulo,
    descricao,
    etiqueta,
    id
  );
}

export function alternarTarefa(id, concluida) {
  banco.runSync('UPDATE tarefas SET concluida = ? WHERE id = ?', concluida ? 0 : 1, id);
}

export function excluirTarefa(id) {
  banco.runSync('DELETE FROM tarefas WHERE id = ?', id);
}

export function excluirConcluidas(usuarioId) {
  banco.runSync('DELETE FROM tarefas WHERE usuario_id = ? AND concluida = 1', usuarioId);
}
