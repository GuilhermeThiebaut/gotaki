# Arquitetura da solução

<span style="color:red">Pré-requisitos: <a href="06-Arquitetura-solucao.md"> Projeto de Interface</a></span>

![Arquitetura da Solução](images/arquitetura.png)

## Diagrama de classes
![DiagramaDeClasses Gotaki](images/Diagramas/DiagramaDeClassesGotaki.png "Diagrama de Classes.")  




##  Modelo de dados

O desenvolvimento da solução proposta requer a existência de bases de dados que permitam realizar o cadastro de dados e os controles associados aos processos identificados, assim como suas recuperações.

### Modelo conceitual 

![Modelo conceitual Gotaki](images/Diagramas/DER_Gotaki.drawio.png "Modelo conceitual Gotaki.")


### Modelo relacional

![Modelo relacional Gotaki](images/modelo_relacional.png "Modelo relacional Gotaki.")  


### Modelo físico

```sql
CREATE TABLE Tabela_Usuario (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255),
    Email VARCHAR(255) UNIQUE,
    Senha VARCHAR(255),
    Cidade VARCHAR(100),
    Estado VARCHAR(2),
    Foto VARCHAR(2083)
);

CREATE TABLE Tabela_Administrador (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Senha VARCHAR(255)
);

CREATE TABLE Tabela_Fonte (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255),
    Localizacao TEXT,
    Imagem VARCHAR(2083),
    
    Acessibilidade VARCHAR(255),
    Sabor VARCHAR(255),
    Funcionamento VARCHAR(255),
    Seguranca VARCHAR(255),
    
    ID_Usuario INT NOT NULL,
    ID_Admin INT NOT NULL,
    
    FOREIGN KEY (ID_Usuario) 
        REFERENCES Tabela_Usuario(ID),
        
    FOREIGN KEY (ID_Admin) 
        REFERENCES Tabela_Administrador(ID)
);

CREATE TABLE Tabela_Mensagem (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Conteudo VARCHAR(255),
    
    ID_Usuario INT NOT NULL,
    ID_Admin INT NOT NULL,
    
    FOREIGN KEY (ID_Usuario) 
        REFERENCES Tabela_Usuario(ID),
        
    FOREIGN KEY (ID_Admin) 
        REFERENCES Tabela_Administrador(ID)
);
```

## Tecnologias

Descreva as tecnologias utilizadas para implementar a solução proposta. Liste todas as tecnologias envolvidas, incluindo linguagens de programação, frameworks, bibliotecas, serviços web, IDEs, ferramentas de apoio e quaisquer outros recursos relevantes para o desenvolvimento.  

Apresente também um diagrama ou figura que ilustre a visão operacional, mostrando como as tecnologias interagem entre si durante o uso do sistema, desde a ação do usuário até a obtenção da resposta.

| **Dimensão**   | **Tecnologia**  |
| ---            | ---             |
| Front-end      | HTML + CSS + JS + React |
| Back-end       | Node.js         |
| SGBD           | MySQL           |
| Deploy         | Vercel          |


## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foram realizados.

> **Links úteis**:
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando seu site no Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de software

Para assegurar que o "Gotaki" cumpra seus objetivos de forma eficaz, a definição de atributos de qualidade é fundamental. Baseando-se na norma ISO/IEC 25010, que padroniza um modelo de qualidade para produtos de software, selecionamos e priorizamos as seguintes características e subcaracterísticas, pois elas impactam diretamente o sucesso do projeto e a experiência do usuário final.

O contexto de uso do Gotaki é predominantemente móvel, muitas vezes em trânsito (a pé, bicicleta), com potencial limitação de conexão de dados (4G) e com uma necessidade imediata do usuário (encontrar água). Portanto, a falha em ser rápido, fácil ou confiável invalida a proposta de valor do aplicativo.

#### 1. Usabilidade

Esta é a característica de maior prioridade para o Gotaki. Se o aplicativo não for intuitivamente fácil de usar, o usuário desistirá e recorrerá à compra de água engarrafada, falhando no objetivo central do projeto.

* Subcaracterísticas-chave:
    * Aprendizibilidade: O usuário precisa ser capaz de usar o app na primeira vez que o abre, sem necessidade de tutorial.
    * Operabilidade: A interface deve ser clara e os botões de ação (como "encontrar fonte mais próxima") devem ser óbvios.
    * Acessibilidade: O design deve considerar diferentes usuários, incluindo Pessoas com Deficiência (PCD), conforme previsto em uma das histórias de usuário ("Analista de Infraestrutura").

* Justificativa: O requisito RNF-004 ("Um novo usuário deve ser capaz de se cadastrar e encontrar uma fonte no mapa em menos de 1 minuto") é uma métrica direta de usabilidade. As personas "Turista" e "Motoboy" estão com pressa e não têm tempo para um app complexo.

* Métricas de Avaliação:
    * Métrica Quantitativa: Taxa de Sucesso da Tarefa (TSR). Em testes de usabilidade, medir o percentual de novos usuários que conseguem encontrar e iniciar a rota para a fonte mais próxima em menos de 60 segundos. Meta: > 90%.
    * Métrica Qualitativa: Questionário SUS (System Usability Scale). Aplicar um questionário padronizado ao final dos testes para obter uma pontuação de usabilidade percebida. Meta: Pontuação > 75 (de 100).
    * Métrica de Auditoria: Verificação de Conformidade WCAG. Avaliar se a interface (contraste, tamanho de fonte, navegação) atende aos critérios de Nível AA das diretrizes WCAG 2.1.

#### 2. Confiabilidade

A proposta de valor do Gotaki é construída sobre dados de crowdsourcing (colaborativos). A confiança do usuário nesses dados é o que determina a retenção e o sucesso do app.

* Subcaracterísticas-chave:
    * Disponibilidade: O sistema precisa estar no ar quando o usuário precisar dele.
    * Integridade: Os dados exibidos (localização, qualidade, status da fonte) devem refletir a realidade.

* Justificativa: Se a persona "Vendedor Ambulante" se desloca 500 metros até um ponto de água mapeado (RF-003) e descobre que ele está desativado, a confiança no aplicativo é quebrada. Os mecanismos de RF-007 (Avaliar), RF-008 (Denunciar) e RF-009 (Gerenciamento do Admin) existem para garantir essa integridade.

* Métricas de Avaliação:
    * Métrica Quantitativa: Percentual de Uptime. Monitoramento do tempo de atividade do servidor da aplicação e do banco de dados. Meta: 99.5% (conforme RNF-005).
    * Métrica Qualitativa: Taxa de Confirmação de Denúncias. Percentual de denúncias de fontes (RF-008) que são validadas como "procedentes" pela administração (RF-009).
    * Métrica Quantitativa: Tempo Médio para Resolução (TMR). Tempo médio entre uma denúncia (RF-008) ser criada e ela ser moderada por um administrador (RF-009). Meta: < 48 horas.

#### 3. Eficiência de Desempenho

O aplicativo será usado na rua, dependente de redes móveis (4G/5G) que podem ser instáveis. A velocidade de resposta é crucial para evitar a frustração e o abandono do app.

* Subcaracterísticas-chave:
    * Comportamento em relação ao tempo: Rapidez com que o sistema processa as solicitações de localização e carregamento do mapa.

* Justificativa: Um mapa que demora 10 segundos para carregar é inútil para alguém com sede. Os requisitos RNF-001 (Mapa carregar em < 3s) e RNF-002 (Localização em < 2s) são definições contratuais dessa característica.

* Métricas de Avaliação:
    * Métrica Quantitativa: Tempo de Carregamento do Mapa (LCP). Medir o tempo para a renderização completa do mapa com as fontes de água em uma conexão 4G simulada. Meta: < 3 segundos (conforme RNF-001).
    * Métrica Quantitativa: Tempo de Resposta da API (TTFB). Medir o tempo que o backend leva para processar a geolocalização e retornar as fontes próximas. Meta: < 2 segundos (conforme RNF-002).

#### 4. Adequação Funcional

Esta característica define o quão bem o software faz o que ele promete fazer. Não basta "funcionar", ele precisa funcionar *corretamente*.

* Subcaracterísticas-chave:
    * Correção Funcional: O sistema deve fornecer resultados precisos.
    * Completude Funcional: Todas as funções essenciais (prioridade ALTA) devem estar implementadas.

* Justificativa: A função principal é "mostrar a fonte de água". Se o app mostra a fonte (Completude), mas o pino no mapa está a 50 metros de distância do bebedouro real, a função está incorreta. O RNF-011 (Precisão de 10 metros) é o requisito que define a correção funcional.

* Métricas de Avaliação:
    * Métrica Quantitativa: Índice de Precisão de Geocalização. Percentual de fontes cadastradas cuja localização GPS (latitude/longitude) está dentro da margem de 10 metros da sua localização física real. Meta: > 95% (validado por amostragem).
    * Métrica Qualitativa: Cobertura de Requisitos. Percentual de Requisitos Funcionais de prioridade "ALTA" (RF-001 a RF-009) que foram implementados, testados e aprovados. Meta: 100%.
