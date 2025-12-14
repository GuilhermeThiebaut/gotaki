# Especificação do projeto

## Modelo de negócio (*Business Model Canvas*)


<img src="/docs/images/bmc.jpg" alt="GoTaki" width="100%">

## Personas

<img src="/docs/images/Persona1.png" alt="GoTaki" width="100%">
<img src="/docs/images/Persona2.png" alt="GoTaki" width="100%">
<img src="/docs/images/Persona3.png" alt="GoTaki" width="100%">
<img src="/docs/images/Persona4.png" alt="GoTaki" width="100%">
<img src="/docs/images/Persona5.png" alt="GoTaki" width="100%">

## Histórias de usuários

Com base na análise das personas, foram identificadas as seguintes histórias de usuários:

| EU COMO... `PERSONA`          | QUERO/PRECISO ... `FUNCIONALIDADE`                                                   | PARA ... `MOTIVO/VALOR`                                               |
|--------------------------------|--------------------------------------------------------------------------------------|-----------------------------------------------------------------------|
| Sistema                        | Registrar estatísticas de uso (fontes mais acessadas, mais bem avaliadas)            | Analisar padrões e melhorar o serviço                                  |
| Analista de Infraestrutura     | Conhecer fontes de água públicas acessíveis à PCD's em Belo Horizonte e registrá-las | Descomplicar a vida de pessoas que possuem dificuldade de locomoção         |
| Fiscal de Obras Públicas       | Conhecer e avaliar os bebedouros públicos da minha cidade                            | Melhorar suas condições estruturais e proporcionar qualidade de vida  |
| Vendedor ambulante             | Me programar antecipadamente em relação aos bebedouros públicos nas redondezas       | Me manter hidratado mesmo me deslocando durante o dia de feira         |
| Motoboy                        | Acessar site ou aplicativo que mostre fontes e me direcione via GPS                  | Encontrar pontos de hidratação de forma prática e rápida               |
| Turista                        | Ter um perfil em site ou aplicativo para registrar fontes próximas a pontos turísticos | Facilitar e guiar os trajetos de outros turistas                      |
| Turista                        | Pesquisar fontes de água por filtros (nível de acesso, público ou privado)           | Evitar locais que cobram tarifas de entrada                            |
| Cidadão                        | Validar a veracidade de uma fonte cadastrada                                         | Evitar que as pessoas sejam enganadas ou confundidas                   |
| Cidadão                        | Relatar problemas na qualidade das águas públicas                                    | Obter melhorias e qualidade de vida                                    |
| Usuário                        | Cadastrar novas fontes no sistema                                                    | Ajudar a comunidade a conhecer mais pontos de hidratação               |
| Usuário                        | Acessar meu histórico de fontes visitadas (timeline pessoal)                         | Acompanhar minha jornada de hidratação                                 |
| Usuário                        | Participar de ranking/gamificação ganhando pontos e recompensas                      | Incentivar minha participação na comunidade                            |
| Usuário                        | Filtrar fontes no mapa (potabilidade, acessibilidade, tipo da fonte)                 | Encontrar apenas as que atendem minhas necessidades                    |
| Usuário                        | Marcar as fontes que já visitei                                                      | Manter um histórico das minhas rotas                                   |
| Administrador                  | Validar e gerenciar os cadastros de fontes (aprovar, editar, remover)                | Garantir a qualidade dos dados no sistema                              |



## Requisitos

As tabelas a seguir apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade dos requisitos, aplique uma técnica de priorização e detalhe como essa técnica foi aplicada.

### Requisitos funcionais

| ID | Descrição do Requisito | Prioridade |
|---|---|---|
| RF-001 | O sistema deve ser capaz de buscar a localização do usuário. | ALTA |
| RF-002 | O usuário deve ser capaz de visualizar um mapa com as fontes de água próximas. | ALTA |
| RF-003 | O sistema deve ser capaz de mostrar as fontes de água próximas ao usuário pelo mapa. | ALTA |
| RF-004 | O usuário deve ser capaz de fazer login. | ALTA |
| RF-005 | O usuário deve ser capaz de fazer logoff. | ALTA |
| RF-006 | O usuário deve ser capaz de cadastrar fontes de água no sistema. | ALTA |
| RF-007 | O usuário deve ser capaz de avaliar as fontes de água cadastradas (nota, comentário, foto). | ALTA |
| RF-008 | O usuário deve ser capaz de denunciar fontes de água incorretas ou desativadas. | ALTA |
| RF-009 | O sistema deve permitir que administradores validem/gerenciem os cadastros de fontes de água. | ALTA |
| RF-010 | O usuário deve ser capaz de editar seu perfil. | MÉDIA |
| RF-011 | O sistema deve permitir a filtragem de fontes de água no mapa pelos atributos(potabilidade, acessebilidade, etc.). | MÉDIA |
| RF-012 | O usuário deve ser capaz de marcar fontes de água favoritas. | MÉDIA |
| RF-013 | O usuário deve ser capaz de marcar as fontes de água visitadas. | MÉDIA |
| RF-014 | O usuário deve poder acessar um histórico das fontes de água visitadas (timeline pessoal). | MÉDIA |
| RF-015 | O usuário deve ser capaz de enviar sugestões/reclamações ao sistema. | MÉDIA |
| RF-016 | O usuário deve ser capaz de compartilhar fontes de água com outros usuários. | BAIXA |
| RF-017 | O sistema deve oferecer ranking ou gamificação. | BAIXA |



### Requisitos não funcionais

| ID      | Descrição do Requisito                                                                     | Prioridade |
|---------|--------------------------------------------------------------------------------------------|------------|
| RNF-001 | O mapa com as fontes deve carregar completamente em menos de 3 segundos em uma conexão 4G.   | MÉDIA      |
| RNF-002 | A busca pela localização atual do usuário deve retornar um resultado em menos de 2 segundos. | MÉDIA      |
| RNF-003 | O sistema deve suportar 200 usuários simultâneos sem degradação perceptível de performance. | MÉDIA      |
| RNF-004 | Um novo usuário deve ser capaz de se cadastrar e encontrar uma fonte no mapa em menos de 1 minuto.| ALTA       |
| RNF-005 | O sistema deve ter uma disponibilidade de 99.5% do tempo (uptime).                         | MÉDIA      |
| RNF-006 | Todas as senhas de usuários devem ser armazenadas no banco de dados utilizando hash e salt. | ALTA       |
| RNF-007 | Toda a comunicação entre o cliente (app/navegador) e o servidor deve ser criptografada (HTTPS).| ALTA       |
| RNF-008 | A aplicação deve ser compatível com as duas últimas versões dos navegadores Chrome, Firefox e Safari.| ALTA       |
| RNF-009 | O sistema deve realizar backups automáticos e diários do banco de dados.                  | ALTA       |
| RNF-010 | O código-fonte deve ser documentado para facilitar a integração de novos desenvolvedores.    | BAIXA      |
| RNF-011 | A localização GPS obtida pelo dispositivo do usuário deve ter uma precisão de até 10 metros.  | MÉDIA      |

## Restrições


O projeto está restrito aos itens apresentados na tabela a seguir.

| ID     | Restrição do Projeto                                                                                 |
|--------|------------------------------------------------------------------------------------------------------|
| 01 | O projeto está limitado por um cronograma fixo, com um prazo final não negociável.                   |
| 02 | Não há orçamento. O desenvolvimento deve utilizar exclusivamente ferramentas e serviços de custo zero. |
| 03 | Os recursos humanos são restritos à equipe, com competências técnicas em desenvolvimento.            |
| 04 | A pilha tecnológica pode ser restringida por diretrizes curriculares ou pela proficiência da equipe.   |
| 05 | O escopo do produto final é predefinido e limitado, exigindo priorização para entregar o essencial. |
| 06 | A infraestrutura de hardware para desenvolvimento e teste está limitada aos recursos pessoais da equipe.|
| 07 | A validação do sistema dependerá de uma massa de dados sintéticos, pela ausência de usuários reais.  |
| 08 | O projeto será desenvolvido sem o suporte de especialistas dedicados em áreas como design ou segurança.|

## Diagrama de casos de uso

<img src="/docs/images//Diagramas/DiagramaCasosDeUsoGotaki.png" alt="GoTaki" width="100%">



