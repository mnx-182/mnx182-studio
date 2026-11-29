# MNX182 Studio — Diretrizes de design e expansão

Base funcional de referência: versão 0.4.8, ainda sujeita à validação técnica.

## Design
- Início: Apple Fitness — indicadores circulares e evolução.
- Studio: Todoist — tarefas, prioridades e simplicidade.
- Pessoal: Apple Fitness e Habitica — hábitos e progresso.
- Agenda: Google Calendar — calendário e retrospectiva.
- Ateliê: Artwork Archive e Gesso — galeria, coleções e fichas.
- Negócios: Stripe e Craftybase — indicadores, custos e vendas.
- Mídia: Metricool — planejamento visual de conteúdo.

Referências de linguagem visual, não cópias. Identidade MNX182 predominantemente escura, imagens reais do acervo, hierarquia clara, interface responsiva, categorias personalizáveis. Evitar aparência de planilha, botões duplicados e menus profundos. Preservar as sete abas e funcionalidades existentes.

## Arquitetura modular proposta (não implementada)
Núcleo compartilhado: obras com identificadores estáveis, coleções, tarefas, eventos, vendas, publicações, anexos e configurações. Separar interface, regras de negócio e armazenamento. Definir contratos de integração, versão do esquema e migrações; validar backup e restauração. Módulos opcionais registrados por identificador, versão, permissões e dependências. Ativar/desativar sem apagar dados; manter navegação principal simples. Não executar código externo arbitrário. Começar com módulos internos, não uma loja de plugins.

Expansões candidatas: Catálogo (PDF e portfólio); Documentação (certificados e fichas); Produção 3D (máquinas e materiais); Laboratório (experimentos); Comercial Pro (estoque e clientes); Ateliê virtual (gamificação). Nenhuma é requisito imediato.

## Ordem de trabalho
1. Preservar cópia da versão 0.4.8 e validar funcionalidades.
2. Hospedar código sem dados pessoais; GitHub Pages não implica privacidade do código nem sincronização.
3. Refinar design responsivo sem alterar regras funcionais.
4. Implementar armazenamento robusto, migrações, backup e restauração.
5. Preparar contratos modulares e testar ativação/desativação.
6. Implementar PWA, sincronização privada e notificações conforme viabilidade.

Este documento registra decisões e propostas; não certifica implementação nem testes. Revisar antes de alterar o aplicativo.
