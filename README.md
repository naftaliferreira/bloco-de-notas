# Bloco de Notas no Navegador

Este é um aplicativo de anotações rápidas, leve e minimalista, que funciona diretamente no seu navegador. O principal objetivo é oferecer uma solução simples para anotações rápidas, sem a necessidade de contas de usuário, login ou dependência de serviços externos.

## Tecnologias

- **React**: Biblioteca JavaScript para a construção de interfaces de usuário reativas.
- **TypeScript**: Adiciona tipagem estática ao JavaScript, o que ajuda a prevenir erros e melhora a manutenibilidade do código.
- **Local Storage**: Usado como banco de dados local para persistir o texto da nota no navegador do usuário.
- **Vite**: Ferramenta de build moderna e rápida para um ambiente de desenvolvimento ágil.

## Funcionalidades

- **Anotações Persistentes**: O texto é salvo automaticamente no `localStorage` do navegador a cada nova digitação.
- **Sem Perda de Dados**: A anotação permanece salva mesmo que o navegador seja fechado ou a página seja recarregada.
- **Interface Limpa**: Design minimalista e intuitivo, focado na experiência de escrita.

## Como Executar o Projeto

Para rodar a aplicação localmente, siga os passos abaixo no seu terminal:

1. **Instale as dependências:**

    ```bash
    npm install
    ```

2. **Inicie o servidor de desenvolvimento:**

    ```bash
    npm run dev
    ```

A aplicação estará disponível em `http://localhost:5173/`.

---

## Estrutura do Projeto

- **`src/App.tsx`**: Contém toda a lógica e a estrutura visual do Bloco de Notas. Ele gerencia o estado da nota e a interação com o `localStorage` usando os hooks `useState` e `useEffect`.
- **`src/App.css`**: Define todos os estilos e o layout da aplicação.

## Funcionalidades Futuras

O projeto pode ser expandido com as seguintes funcionalidades para se tornar ainda mais robusto:

1. **Multi-notas**: Permitir que o usuário crie, salve e navegue entre várias notas diferentes.
2. **Edição de Texto**: Adicionar opções de formatação (negrito, itálico, listas, etc.) usando bibliotecas como o `React-Quill`.
3. **Download da Nota**: Adicionar um botão para exportar o conteúdo da nota como um arquivo de texto.
4. **Sincronização**: Implementar uma funcionalidade para sincronizar as notas com um serviço de nuvem (como Firebase ou Supabase).

---

## Detalhe do projeto

![captura-de-projeto](./src/media/image/Captura.png)
