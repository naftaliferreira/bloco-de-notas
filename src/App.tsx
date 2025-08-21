import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // 1. Criar um estado para a nota. O valor inicial será uma string vazia.
  const [note, setNote] = useState<string>('');

  // 2. Usar o useEffect para carregar a nota do localStorage quando o componente é montado.
  useEffect(() => {
    const savedNote = localStorage.getItem('notes-app-note');
    if (savedNote) {
      setNote(savedNote);
    }
  }, []); // O array vazio [] garante que este efeito rode apenas uma vez, na montagem do componente.

  // 3. Usar o useEffect para salvar a nota no localStorage sempre que o estado 'note' mudar.
  useEffect(() => {
    localStorage.setItem('notes-app-note', note);
  }, [note]); // O array [note] garante que este efeito rode sempre que a variável 'note' for atualizada.

  // 4. Função para lidar com a mudança no textarea.
  const handleNoteChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNote(event.target.value);
  };

  return (
    <div className="container">
      <div className="notes-card">
        <h1>Bloco de Notas</h1>
        <textarea
          className="notes-input"
          placeholder="Digite suas anotações aqui..."
          value={note} // Conecta o valor do textarea ao estado 'note'.
          onChange={handleNoteChange} // Chama a função de atualização em cada digitação.
        ></textarea>
      </div>
    </div>
  );
}

export default App;