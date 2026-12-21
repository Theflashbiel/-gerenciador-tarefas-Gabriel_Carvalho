# Semana 06 - Angular Parte 2

## O que foi feito

- Continuei o Gerenciador de Tarefas da semana 5 e troquei as tarefas em memória por uma API feita com o **JSON Server** (`db.json`)
- Toda a lógica das tarefas ficou no `TarefaService`, que usa o `HttpClient` para buscar, criar, editar e remover tarefas na API
- O estado das tarefas fica guardado em **signals**, e os componentes só leem esses signals
- Criei o componente **Aviso**, que mostra:
    - um gif do Naruto enquanto as tarefas carregam
    - uma imagem diferente para cada tipo de erro: sem conexão, tarefa não encontrada e erro do servidor
- Troquei o formulário por um **formulário reativo**, com mensagens de erro para cada campo:
    - título obrigatório, de 5 a 60 letras
    - descrição de até 200 letras
    - prazo obrigatório, e que não pode ser uma data que já passou
- Criei os validadores próprios em `validadores/validadores.ts`
- Na edição, uma tarefa atrasada mostra um aviso amarelo, mas ainda pode ser salva
- Criei um **guard** (`canDeactivate`) que avisa quando você tenta sair do formulário sem salvar
- Usei o `takeUntilDestroyed` para cancelar a busca da tarefa se a pessoa sair da página antes, evitando vazamento de memória
- Cada card mostra um Pikachu: andando nas tarefas pendentes e em andamento, e acenando nas concluídas
- Em telas grandes, aparece o Eren no canto da tela
- ##### Bônus Realizados
    - **Lazy loading:** as páginas usam `loadComponent`, então cada uma só é baixada quando é aberta
    - **Interceptor:** o `logInterceptor` mostra no console cada requisição, com o status e o tempo que levou

## Dificuldades
-  Na hora de editar as tarefas tive alguns problemas que precisei adaptar o que tinha pensado para arrumar o problema
- As tarefas eram salvas mas não mostrava o conteúdo na tela

## Estrutura das Pastas
```
gerenciador-tarefas/
├── public/
│   ├── erros/
│   │   ├── meliodas.png
│   │   ├── pikachu.png
│   │   └── sasuke.png
│   ├── bookshelf.png
│   ├── eren.png
│   ├── favicon.ico
│   ├── naruto.gif
│   ├── pikachu-andando.webp
│   └── pikachu-feliz.gif
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── aviso/
│   │   │   ├── card/
│   │   │   ├── filtro/
│   │   │   └── header/
│   │   ├── guards/
│   │   │   └── sair-semsalvar-guard.ts
│   │   ├── interceptors/
│   │   │   └── log-interceptor.ts
│   │   ├── models/
│   │   │   └── tarefa_modelo.ts
│   │   ├── pages/
│   │   │   ├── lista/
│   │   │   └── tarefa-form/
│   │   ├── pipes/
│   │   │   └── data_pipe.ts
│   │   ├── services/
│   │   │   └── tarefa_services.ts
│   │   ├── validadores/
│   │   │   └── validadores.ts
│   │   ├── app.config.ts
│   │   ├── app.html
│   │   ├── app.routes.ts
│   │   └── app.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── db.json
├── package.json
└── README.md
```

## Link do Site
[Gerenciador de Tarefas](https://theflashbiel.github.io/-gerenciador-tarefas-Gabriel_Carvalho/)

> O site publicado não tem a API, porque o JSON Server só roda no computador. Para ver as tarefas, rode o projeto localmente.

## Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado

### Passo a passo
```bash
git clone https://github.com/Theflashbiel/-gerenciador-tarefas-Gabriel_Carvalho.git
cd -gerenciador-tarefas-Gabriel_Carvalho
git checkout semana-06-angular
npm install
```

Em um terminal, suba a API:
```bash
npm run api
```

Em **outro** terminal, suba o site:
```bash
npm start
```

Depois, abra `http://localhost:4200` no navegador. As tarefas ficam em `http://localhost:3000/tarefas`.