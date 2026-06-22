# VacinaKids 👶🛡️ - Plataforma de Acompanhamento de Saúde Infantil

Esta é uma solução digital desenvolvida em conformidade com o desafio técnico para estágio, focada em auxiliar pais e responsáveis no acompanhamento da jornada de vacinação das crianças, substituindo e otimizando a caderneta física de vacinação.

O projeto foi construído utilizando **Ionic Framework c/ Angular** com arquitetura moderna baseada em **Standalone Components**, persistência de dados em **LocalStorage** e estilizado com **Vanilla CSS (CSS Variables)** respeitando a paleta de cores obrigatória.

---

## 🎨 Paleta de Cores Obrigatória Utilizada

Toda a identidade visual, botões, ícones, alertas e contrastes utilizam estritamente os códigos obrigatórios definidos no desafio, mapeados no tema do Ionic (`src/theme/variables.scss`):

*   🟢 **Verde Oliva (`#ABC270`)**: Indica sucesso, doses concluídas/realizadas, botões de confirmação e progresso.
*   🟡 **Amarelo Claro (`#FEC868`)**: Indica status pendente (próximas vacinas agendadas).
*   🟠 **Laranja Accent (`#FDA769`)**: Indica alerta máximo, status de atraso de doses de vacinas e banners de campanhas ativas.
*   🟤 **Escuro Neutro (`#473C33`)**: Cor base para textos de alta legibilidade, cabeçalhos, barras de navegação e componentes estruturais.

---

## ✨ Funcionalidades Principais & Como Resolvem os Cenários

O aplicativo atende a todos os requisitos do edital através das seguintes telas estruturadas em abas:

### 🏠 Painel de Saúde (Tab 1)
*   **Resumo de Imunização**: Exibe a porcentagem de cobertura vacinal da criança selecionada (calculada em tempo real) e contagem de doses tomadas, pendentes e em atraso.
*   **Cenário 2 (Alerta de Atrasos)**: Se a criança possuir vacinas com datas ultrapassadas que não foram tomadas, o sistema exibe de forma clara e chamativa um **card de alerta laranja (`#FDA769`) com animação pulso**, listando as doses atrasadas e estimulando a regularização. Se tudo estiver correto, exibe um card verde de sucesso.
*   **Cenário 3 (Campanhas Ativas)**: Exibição das campanhas nacionais de vacinação vigentes (ex: Influenza, Poliomielite). O sistema calcula dinamicamente se a criança ativa está no público-alvo da campanha por idade e exibe um selo customizado: **"Indicada para [Nome]"** em verde, ou **"Público específico"** em cinza.
*   **Próxima Vacinação**: Indica qual a próxima dose prevista conforme o cronograma oficial.

### 📅 Caderneta Virtual (Tab 2)
*   **Cenário 1 (Vacinas Previstas e Realizadas)**: Exibição completa e cronológica de todas as vacinas infantis obrigatórias (PNAV/SUS adaptado) agrupadas por faixas etárias (Ao Nascer, 2 Meses, 3 Meses, 4 Meses, etc.). Cada dose possui um indicativo visual claro e bordas de status coloridas (Verde = Realizada, Amarelo = Pendente, Laranja = Atrasada).
*   **Filtros Inteligentes**: Permite filtrar a caderneta por status ("Atrasadas", "Pendentes", "Realizadas") e pesquisar por texto no nome da vacina.
*   **Registro e Estorno de Aplicação**: Ao clicar em uma vacina, abre-se um modal interativo:
    *   *Se Pendente/Atrasada*: Formulário para registrar a aplicação informando Data, Lote e Posto de Saúde.
    *   *Se Realizada*: Visualização dos dados da aplicação gravados e botão "Desfazer Registro" para estornar o status.

### 👥 Gestão de Família (Tab 3)
*   **Cenário 4 (Múltiplos Filhos Isolados)**: Permite o acompanhamento individual de cada filho. Os dados de cada criança (como doses aplicadas, idade e status) são completamente isolados, sem gerar qualquer confusão entre os históricos.
*   **Cadastro Simplificado**: Formulário completo para cadastrar novos filhos informando Nome, Data de Nascimento, Gênero Biológico e escolha de Avatar representativo.
*   **Troca Rápida de Perfil**: Switcher de perfil rápido disponível tanto no topo do Painel e Caderneta quanto na listagem da Família, permitindo alternar de perfil com um clique.

---

## 🛠️ Detalhes de Programação & POO

Visando atender aos critérios de estruturação, reutilização de código e **Programação Orientada a Objetos (POO)**:
*   A classe **`Child`** ([models.ts](file:///c:/Users/Ramon/Desktop/PROGRAMAÇÃO/Projetos%20Antigravity/projeto-teste-cyrrus/src/app/models/models.ts)) foi modelada contendo propriedades do perfil e métodos de domínio encapsulados:
    *   `getAgeInMonths()`: calcula dinamicamente a idade atual em meses comparando o nascimento com o dia atual.
    *   `getFormattedAge()`: formata a idade legivelmente (ex: "3 meses", "1 ano e 6 meses").
    *   `getDoseStatus(dose)`: avalia o status da vacina (se está aplicada, pendente no futuro, ou atrasada em relação à idade atual).
*   Os dados recuperados do `localStorage` são re-instanciados como objetos da classe `Child` para garantir a preservação do comportamento de POO em tempo de execução.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
Certifique-se de possuir o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Passos para Rodar

1.  Clone o repositório em sua máquina local:
    ```bash
    git clone <URL_DO_REPOSITORIO>
    ```
2.  Navegue até a pasta do projeto:
    ```bash
    cd projeto-teste-cyrrus
    ```
3.  Instale todas as dependências necessárias:
    ```bash
    npm install
    ```
4.  Inicie o servidor de desenvolvimento:
    ```bash
    npm start
    ```
5.  A aplicação estará disponível em seu navegador no endereço: **[http://localhost:4200/](http://localhost:4200/)**.

---

## 🧪 Perfis Iniciais de Teste (Carregados Automaticamente)

Para facilitar a avaliação sem necessidade de cadastro manual prévio, o aplicativo pré-carrega dois perfis representativos:

1.  **Lucas Silva (3 meses)**: Representa o cenário de um bebê com vacinas iniciais aplicadas (BCG, Hepatite B, Pentavalente 1, VIP 1 e Pneumo 10V) e com a dose de Meningocócica C prevista para os 3 meses pendente (Cenário 1).
2.  **Sophia Silva (18 meses)**: Representa o cenário de atrasos na imunização. Sophia possui vacinas como Pneumo 10V (Reforço), DTP (Reforço) e Tetra Viral em atraso, gerando alertas imediatos em laranja no Painel (Cenário 2).
