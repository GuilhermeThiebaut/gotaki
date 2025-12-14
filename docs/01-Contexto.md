<img src="/docs/images/templatePadrao/GotakiFundoPretoBordaAzul.png" alt="GoTaki" width="15%">

# Introdução

Gotaki é um projeto que visa desenvolver uma plataforma digital colaborativa para o mapeamento de fontes de água potável em centros urbanos. O projeto nasce do contexto da crescente dificuldade em encontrar acesso gratuito à água em cidades, o que gera uma dependência excessiva de água engarrafada.

## Problema
A principal dificuldade a ser resolvida pelo Gotaki é a desinformação e a falta de acesso a um direito básico: água potável. Em grandes e médias cidades, apesar da existência de bebedouros públicos e estabelecimentos parceiros, esses pontos são muitas vezes desconhecidos pela população, mal conservados ou de difícil localização.

Este problema se desdobra em três consequências diretas:

#### Impacto ambiental: 
A solução mais comum para a sede na rua é a compra de água engarrafada. O Brasil está entre os maiores consumidores de plástico do mundo, e grande parte desse resíduo não é reciclado. As garrafas PET contribuem significativamente para a poluição de rios, oceanos e para o acúmulo de lixo em aterros sanitários.

#### Impacto financeiro:
A compra diária de água engarrafada representa um custo considerável no orçamento de estudantes, trabalhadores e famílias, transformando um recurso que deveria ser público e acessível em uma mercadoria.

#### Impacto na saúde e bem-estar:
A dificuldade em encontrar água pode levar à desidratação, especialmente para pessoas que passam longos períodos fora de casa, como praticantes de esportes, turistas ou trabalhadores de rua.

#### Contexo da aplicação:
O contexto de uso da aplicação é predominantemente móvel. O usuário estará "em movimento", caminhando, pedalando ou utilizando transporte público, e precisará de uma solução rápida e geolocalizada para encontrar o ponto de água mais próximo. A plataforma deve ser intuitiva para ser usada em situações de necessidade imediata, sob diferentes condições de luz e com acesso limitado à internet.

# Objetivos

### Objetivo geral
Desenvolver uma plataforma web e móvel colaborativa, denominada Gotaki, para o mapeamento, cadastro e validação de pontos de acesso gratuito à água potável em áreas urbanas, a fim de promover a sustentabilidade e facilitar o acesso a este recurso essencial.

### Objetivos específicos
- Desenvolver um sistema de geolocalização que permita aos usuários visualizar em um mapa interativo os pontos de água próximos e cadastrar novas fontes de forma simples, informando tipo (bebedouro, filtro, etc.), qualidade e acessibilidade.

- Implementar um mecanismo de validação social (*crowdsourcing*), permitindo que usuários avaliem (com notas de 1 a 5 estrelas), comentem sobre o estado de conservação e enviem fotos recentes dos pontos de água, garantindo a confiabilidade e a atualização constante dos dados.

- Projetar uma interface de usuário (UI) e experiência do usuário (UX) intuitiva e acessível, focada em dispositivos móveis, que simplifique a jornada do usuário desde a busca por um ponto de água até a contribuição com novas informações na plataforma.

# Justificativa

A criação do Gotaki é fundamental e se justifica por sua relevância em múltiplas esferas:

### Relevância ambiental:
A principal motivação do projeto é o combate à poluição plástica, um dos desafios ambientais mais urgentes da era atual. A produção global de plástico ultrapassou 400 milhões de toneladas anuais, e uma parcela significativa desse volume é composta por itens de uso único, como as garrafas de bebida, que se tornam resíduos em um curto espaço de tempo. O Brasil, especificamente, enfrenta um cenário crítico, sendo um dos maiores produtores de lixo plástico do mundo e despejando cerca de 1,3 milhão de toneladas de plástico nos oceanos a cada ano, segundo dados do WWF Brasil (WWF Brasil, 2019).

Globalmente, a situação é alarmante: estima-se que apenas 9% de todo o plástico já produzido foi reciclado. Ao oferecer uma alternativa viável e acessível para a obtenção de água potável, o Gotaki ataca diretamente a causa do problema, incentivando uma mudança de hábito do descartável para o reutilizável. A plataforma tem o potencial de reduzir o consumo de garrafas PET, diminuindo a pegada de carbono associada à sua produção e o volume de resíduos destinados a aterros, ou pior, aos ecossistemas naturais.

### Relevância social e de saúde pública:
O acesso à água potável e segura não é apenas uma conveniência, mas um direito humano fundamental. Este direito foi formalmente reconhecido pela Assembleia Geral das Nações Unidas por meio da Resolução 64/292 em 28 de julho de 2010, que o declarou como "essencial para o pleno gozo da vida e de todos os direitos humanos".

Facilitar esse acesso em centros urbanos é uma questão de saúde pública. A desidratação, mesmo em níveis leves, pode causar dores de cabeça, tontura, fadiga e redução da capacidade cognitiva. Em casos mais severos, pode levar a complicações graves, como problemas renais e cardiovasculares, conforme alertam diversas autoridades de saúde. Ao mapear pontos de hidratação, o Gotaki garante o bem-estar da população, especialmente de grupos vulneráveis como crianças, idosos, praticantes de atividades físicas e trabalhadores de rua. Além disso, a plataforma promove a cidadania ativa, transformando os usuários em agentes de melhoria do ambiente urbano em que vivem.

### Inovação e tecnologia cívica:
O projeto se alinha às tendências globais de *Smart Cities* (Cidades Inteligentes) e Tecnologia Cívica (*Civic Tech*), que utilizam a conectividade e a colaboração onlíne para resolver problemas urbanos concretos. A tecnologia cívica, em particular, foca em fortalecer o engajamento cívico e aprimorar a governança com o suporte da tecnologia.

Gotaki emprega um modelo de *crowdsourcing* (colaboração coletiva) para a validação social dos dados, o que é essencial para garantir a confiança e a utilidade da plataforma. Este modelo participativo, no qual os próprios usuários cadastram, avaliam e atualizam as informações, assegura que o mapa de fontes seja dinâmico e confiável. Sem dados precisos e atualizados, o aplicativo perderia seu valor. Portanto, a escolha por aprofundar nos mecanismos de validação social não é apenas uma decisão técnica, mas o pilar que sustenta a proposta de valor do projeto.

# Público-alvo

O público-alvo do Gotaki é diversificado, englobando qualquer pessoa que circule pelo ambiente urbano. Não há uma restrição demográfica rígida, sendo possível identificar perfis de usuários com base em seus comportamentos e necessidades.

Os usuários do Gotaki são, em geral, habitantes de centros urbanos com acesso a smartphones e familiaridade com aplicativos de geolocalização (como Google Maps, Waze ou Uber). Eles se dividem em dois grandes grupos: os "Consumidores de Informação", que utilizam o app primariamente para encontrar água, e os "Colaboradores Ativos", que se engajam no cadastro e na validação dos pontos. Dentro desses grupos, foram encontrados perfis variados: estudantes universitários, turistas (nacionais e internacionais), praticantes de esportes ao ar livre (corredores, ciclistas), trabalhadores que se deslocam pela cidade, e famílias com crianças. O conhecimento prévio sobre sustentabilidade varia, mas a motivação principal costuma ser a conveniência, a economia ou a consciência ambiental.
