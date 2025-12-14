
# Metodologia

<span style="color:red">Pré-requisitos: <a href="02-Especificacao.md"> Especificação do projeto</a></span>

A metodologia de trabalho adotada pelo grupo foi baseada no framework ágil Scrum, com o objetivo de organizar as atividades de forma eficiente, promover entregas contínuas e possibilitar melhorias incrementais ao longo do desenvolvimento. Foram realizadas reuniões semanais para planejamento, acompanhamento e revisão das tarefas, assegurando a qualidade do produto e o alinhamento com os objetivos do projeto. O acompanhamento das atividades foi feito por meio de um quadro Kanban no GitHub Projects, permitindo visualizar o progresso, priorizar demandas e monitorar cada etapa do desenvolvimento.

O desenvolvimento do sistema ocorreu em ambientes configurados individualmente por cada integrante da equipe, complementados por ambientes compartilhados em nuvem para testes de integração. As tecnologias utilizadas foram React.js para o frontend, .NET para o backend e MySQL como banco de dados, compondo uma arquitetura capaz de atender aos requisitos de desempenho e escalabilidade do sistema. A integração entre as camadas foi realizada de forma estruturada, garantindo consistência dos dados e segurança no processamento das informações.

Para a gestão do código-fonte, utilizou-se o GitHub, onde foi mantido um repositório centralizado com as pastas de frontend, backend e documentação técnica. Foram aplicadas boas práticas de versionamento, como a criação de branches por funcionalidade, abertura de pull requests e revisões de código, o que assegurou rastreabilidade, colaboração e integridade do código ao longo do projeto.

Na organização da equipe, foram empregadas ferramentas complementares: Figma, para a prototipação e definição da interface do usuário; Google Drive, para compartilhamento de documentos e materiais de apoio; e canais de comunicação via WhatsApp, utilizados para interações rápidas, além do Microsoft Teams, para reuniões semanais e acompanhamento das atividades.

O processo de desenvolvimento seguiu etapas bem definidas: levantamento de requisitos (incluindo a definição de personas e histórias de usuários), definição dos requisitos funcionais e não funcionais, prototipação, implementação incremental das funcionalidades no frontend e backend, configuração do banco de dados e realização de testes contínuos.


## Controle de versão

A ferramenta de controle de versão adotada no projeto foi o [Git](https://git-scm.com/), sendo que o [GitHub](https://github.com) foi utilizado para hospedagem do repositório.

O projeto segue a seguinte convenção para o nome de branches:

- `main`: versão estável já testada do software
- `unstable`: versão já testada do software, porém instável
- `testing`: versão em testes do software
- `dev`: versão de desenvolvimento do software

Quanto à gerência de issues, o projeto adota a seguinte convenção para etiquetas:

- `documentation`: melhorias ou acréscimos à documentação
- `bug`: uma funcionalidade encontra-se com problemas
- `enhancement`: uma funcionalidade precisa ser melhorada
- `feature`: uma nova funcionalidade precisa ser introduzida

Discuta como a configuração do projeto foi feita na ferramenta de versionamento escolhida. Exponha como a gestão de tags, merges, commits e branches é realizada. Discuta também como a gestão de issues foi feita.


## Planejamento do projeto

###  Divisão de papéis



#### Sprint 1
- _Scrum master_: Lilianne
- Contexto: Guilherme
- Especificação: Erik
- Especificação: Franklin

#### Sprint 2
- _Scrum master_: Guilherme
- Projeto de Interface: Lilianne
- Fluxo do Usuário: Erik
- Template Padrão: Franklin

#### Sprint 3
- _Scrum master_: Franklin
- Diagrama de Entidade-Relacionamento: Lilianne
- Qualidade de Software: Erik
- Modelos do Banco de Dados: Guilherme

#### Sprint 4
- _Scrum master_: Erik
- Plano de testes: Lilianne
- ...: Guilherme
- ...: Franklin

###  Quadro de tarefas

#### Sprint 1

Atualizado em: 21/04/2024

| Responsável   | Tarefa/Requisito | Iniciado em    | Prazo      | Status | Terminado em    |
| :----         |    :----         |      :----:    | :----:     | :----: | :----:          |
| Erik       | Histórias de Usuários | 11/08/2025     | 01/09/2025 | ✔️    | 01/09/2025      |
| Franklin        | Personas    | 11/08/2025     | 01/09/2025 | ✔️    | 01/09/2025      |           |
| Guilherme       | Contexto, Canvas  | 11/08/2025     | 01/09/2025 | ✔️    | 01/09/2025      |              |
| Lilianne        | Diagrama CSU, apresentação  |   11/08/2025     | 01/09/2025 | ✔️    | 01/09/2025      |

#### Sprint 2

Atualizado em: 21/04/2024

| Responsável   | Tarefa/Requisito | Iniciado em    | Prazo      | Status | Terminado em    |
| :----         |    :----         |      :----:    | :----:     | :----: | :----:          |
| Erik          | Apresentação   | 02/09/2025    | 06/10/2025 | ✔️    | 06/10/2025      |
| Franklin      | Feedbacks, Github    | 02/09/2025    | 06/10/2025 | ✔️    | 06/10/2025      |
| Guilherme     | Jornada do Usuário  | 02/09/2025    | 06/10/2025 | ✔️    | 06/10/2025      |
| Lilianne      | Projeto de Interface, Template Padrão  | 02/09/2025    | 06/10/2025 | ✔️    | 06/10/2025      |

#### Sprint 3

Atualizado em: 21/04/2024

| Responsável   | Tarefa/Requisito | Iniciado em    | Prazo      | Status | Terminado em    |
| :----         |    :----         |      :----:    | :----:     | :----: | :----:          |
| Erik          | Qualidade de Software   | 08/10/2025    | 10/11/2025 | ✔️    | 10/11/2025      |
| Franklin      | Feedbacks, Diagrama de Classes    | 08/10/2025    | 10/11/2025 | ✔️    | 10/11/2025      |
| Guilherme     | Diagrama base da Arquitetura, Modelo Físico e Relacional do Banco  | 08/10/2025    | 10/11/2025 | ✔️    | 10/11/2025      |
| Lilianne      | DER, Apresentação  | 08/10/2025    | 10/11/2025 | ✔️    | 10/11/2025      |

#### Sprint 4

Atualizado em: 21/04/2024

| Responsável   | Tarefa/Requisito | Iniciado em    | Prazo      | Status | Terminado em    |
| :----         |    :----         |      :----:    | :----:     | :----: | :----:          |
| Erik          |    | 11/11/2025    | 24/11/2025 | ✔️    | 24/11/2025      |
| Franklin      |    | 11/11/2025    | 24/11/2025 | ✔️    | 24/11/2025      |
| Guilherme     |    | 11/11/2025    | 24/11/2025 | ✔️    | 24/11/2025      |
| Lilianne      |    | 11/11/2025    | 24/11/2025 | ✔️    | 24/11/2025      |

Legenda:
- ✔️: terminado
- 📝: em execução
- ⌛: atrasado
- ❌: não iniciado


### Processo

Coloque informações sobre detalhes da implementação do Scrum seguido pelo grupo. O grupo deverá fazer uso do recurso de gerenciamento de projeto oferecido pelo GitHub, que permite acompanhar o andamento do projeto, a execução das tarefas e o status de desenvolvimento da solução.
#### Backlog Sprint 1
![](images/ProjectsSprint_1.png)


#### Backlog Sprint 2
![](images/ProjectsSprint_2.png)


## Ferramentas

Os artefatos do projeto são desenvolvidos a partir de diversas plataformas. A relação dos ambientes com seus respectivos propósitos deverá ser apresentada em uma tabela que especifique e detalhe Ambiente, Plataforma e Link de Acesso. Sempre que possível, inclua também frameworks, bibliotecas e demais tecnologias utilizadas, indicando seu uso em contextos específicos, como aplicações móveis, web ou outros.

Exemplo: os artefatos do projeto são desenvolvidos a partir de diversas plataformas e a relação dos ambientes com seu respectivo propósito é apresentada na tabela que se segue.

| Ambiente                            | Plataforma                         | Link de acesso                         |
|-------------------------------------|------------------------------------|----------------------------------------|
| Repositório de código fonte         | GitHub                             | > - [Repositório Gotaki](https://github.com/ICEI-PUC-Minas-PCO-ADS-TI/2025-2-p3-tidai-gotaki.git)                           |
| Documentos do projeto               | GitHub                             |  > - [Documentação ](https://github.com/ICEI-PUC-Minas-PCO-ADS-TI/2025-2-p3-tidai-gotaki/tree/main/docs)                          |
| Projeto de interface                | Figma                              | > - [Protótipo interativo Gotaki](https://www.figma.com/proto/Gnz0hmXIqw90cRuXdsnV5Z/Gotaki?page-id=0%3A1&node-id=17-2&p=f&viewport=304%2C265%2C0.09&t=wLYKS2B9Ms6k2LJS-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=17%3A2&show-proto-sidebar=1)                        |
| Gerenciamento do projeto            | GitHub Projects                    |> - [Backlog Gotaki](https://github.com/ICEI-PUC-Minas-PCO-ADS-TI/2025-2-p3-tidai-gotaki/projects?query=is%3Aopen)                          |
| Hospedagem                          | Vercel                             | http://....                            |
