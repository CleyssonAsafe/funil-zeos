---
name: funil-zeos
description: Funil de cliente da agencia, formulario Typebot no Typly + CRM Zeos (GoHighLevel em marca branca) + webhook entre os dois. Prepara conferencia, auditoria do formulario contra o CRM, conferencia do pixel de Lead e do Redirect, e o plano do teste ponta a ponta pelo caminho real, e para pra pedir o ok antes de qualquer acao externa. Use quando pedirem pra montar, conferir, auditar ou testar funil, formulario Typly, webhook Typly pro GHL, campo que nao chega no CRM, pixel de Lead, teste ponta a ponta, IA da subconta que responde por cima do humano, ou rastreio de site e LP fora do Typly (pixel da Meta no site, CAPI, GTM, clique no WhatsApp ou telefone, gclid e UTM chegando no GHL).
---

# funil-zeos

Skill de PREPARO. Ela le, compara e monta o plano. Nada externo sai daqui sem o sim do Cleysson no chat, pra aquele cliente e aquela acao. Leitura por API (GET) pode. Escrita no Typly, no GHL, na Meta ou no WhatsApp so depois do sim.

## 0. Antes de tudo

1. Abrir o hub `memory/00-Mapa/hub_funil_crm.md` e as regras de `memory/05-Regras/F09-Funil-CRM-e-Automacao/`.
2. Bater a subconta pelo ID antes de mexer: `05-Regras/F09-Funil-CRM-e-Automacao/fb_ghl_confirm_subconta.md`.
3. Pra cliente o nome e Zeos, nunca GoHighLevel. Link de login: confirmar o dominio por cliente, nem todo cliente esta na Zeos: `06-Referencias/F09-Funil-CRM-e-Automacao/ref_zeos_whitelabel_login.md`.

## 1. Regras HARD (nao negociaveis)

- **Escopo no GHL: so no de WhatsApp e numero de telefone.** Fluxo, gatilho, espera, condicao, ramo, Go To, tag, campo, valor personalizado, oportunidade, pipeline, calendario, agente de IA, base, fuso, snapshot: tudo PERGUNTAR antes. Nem pra consertar erro vermelho. Achou problema, anota e reporta no fim. Fonte: `05-Regras/F09-Funil-CRM-e-Automacao/fb_escopo_nao_viajar.md`.
- **Nao mexer nas automacoes, nem abrir fluxo pra conferir ou copiar link.** Abrir pode gravar versao nova sozinho. Bolinha vermelha no Salvar: NAO salvar, avisar. Fonte: `fb_nao_mexer_automacoes.md`.
- **O webhook Typly pro GHL e do Cleysson, sempre.** Ninguem abre o fluxo `0. Leads` pra pegar a URL nem cria Integracao Privada no lugar, e nao fica cobrando a URL. Fonte: `fb_nao_mexer_automacoes.md` e `06-Referencias/F09-Funil-CRM-e-Automacao/ref_ghl_inbound_webhook.md` (o endpoint `/hooks/` devolve 200 pra qualquer id, 200 nao prova nada, so o contato criado prova).
- **So 3 fluxos tem no de WhatsApp:** `0. Follow No Show`, `1. Lembrete dia da reunião`, `1. API - IA agendar para SDR`. Os outros nao se abrem. Fonte: `05-Regras/F10-WhatsApp-e-Atendimento/fb_ghl_so_3_fluxos_whatsapp.md`.
- **GHL nada em lote**, uma subconta por vez, nunca "selecionar todos", nunca tocar na subconta `vieira servicos digitais eireli`. Fonte: `fb_ghl_never_bulk.md`.
- **Apagar qualquer coisa so perguntando.** Nunca `DELETE /api/v1/typebots/{id}/results`, com parametro nenhum, apaga a tabela inteira. Fonte: `fb_typebot_nunca_deletar.md`.
- **Lead de teste nao se apaga**, fica no GHL como prova, nome "TESTE Cleysson <o que testa>". Fonte: `fb_lead_teste_nao_apagar.md`.
- **Agente de IA: nao mexer em comando nem identidade**, e a base e so texto rico de identidade e tom, nunca FAQ nem oferta. Fonte: `fb_agente_ia_nao_mexer.md` e `fb_ia_kb_sem_oferta_nem.md`.
- **Typebot/Typly de cliente sai com largura maxima 600px e multipla escolha na vertical.** Conferir no `publishedTypebot`, mudar so com o sim. Fonte: `fb_typebot_largura_600_vertical.md`.
- **Nao apontar o Redirect do funil pra pagina areadeaula antes do video dela estar tocando.** Fonte: `fb_link_so_com_video.md`.
- **Nada pra cliente sem o ok no texto exato.** Mostra o texto inteiro, espera ele dizer que pode enviar AQUELE texto, so entao envia pela Evolution. Fonte: `05-Regras/F10-WhatsApp-e-Atendimento/fb_envio_cliente_pela_evolution.md`.

## 2. Formulario inteiro no CRM (auditoria, so leitura)

Fonte: `05-Regras/F09-Funil-CRM-e-Automacao/fb_formulario_inteiro_no_crm.md`.

1. Comparar as variaveis dos resultados do Typly (`GET /api/v1/typebots/{id}/results`) com os `customFields` do contato no GHL, campo por campo. Script de leitura: `~/scripts-temporarios/form-crm/audita.py <cliente> [n]`.
2. Antes de dizer que um campo nao chega, conferir se a variavel e PERGUNTA do form (bloco com variableId) e nao rotulo de URL ou variavel orfa.
3. Furo comum: o snapshot so liga Dor Principal, Urgência, Faturamento Mensal, Segmento, [Tentativas Anteriores] e as UTMs. Pergunta com outro nome ou pergunta nova nao chega.
4. Faltou campo = funil NAO esta pronto. O conserto fica na acao Criar/atualizar contato do `0. Leads`, que so se abre com o sim dele. Pergunta nova que vira campo: `fb_typebot_ghl_field.md`.
5. Prova do mapeamento sem abrir no: fluxo > Registros de execucao > Criar contato > Visualizar detalhes (`Fields included`), como esta na mesma nota. Esse caminho entra na tela do fluxo, e fluxo nao se abre nem pra conferir (`fb_nao_mexer_automacoes.md`), entao so com o sim do Cleysson, sem clicar em no nenhum, e se aparecer bolinha vermelha no Salvar, sair sem salvar e avisar.

## 3. Pixel de Lead

- ViewContent no inicio, Lead so no fim e so pro qualificado. Fonte: `05-Regras/F04-Trafego-Pago/fb_lead_event_qualified.md` e `06-Referencias/F09-Funil-CRM-e-Automacao/ref_funil_completo_typebot.md`.
- Pixel condicional e teste pela chat API (`clientSideActions[].pixel`): `ref_typebot_pixel_gating.md`.
- Antes de dizer que o pixel quebrou, conferir pela PROFUNDIDADE (tamanho de `answers` em `/results`), nunca pela faixa declarada: `ref_typebot_conferir_pixel_por_profundidade.md`.
- Ramo duplicado com saida orfa mata o pixel em silencio: `ref_typebot_editar_rota_e_publicar_api.md`.

## 4. Redirect em laco (conferir ANTES de publicar bot que nao montamos)

Fonte: `06-Referencias/F09-Funil-CRM-e-Automacao/ref_typebot_redirect_laco_derruba_typly.md`.

- Nenhum bloco Redirect com `outgoingEdgeId`. Redirect e fim de caminho.
- Nenhuma seta com `from.blockId == to.blockId`.
- Conferir no `publishedTypebot` depois de publicar, so entao testar.
- Chat API com timeout de 20s. Travou, PARAR e nao repetir: derruba o Typly de todos os clientes.
- Leitura que pega isso: `~/scripts-temporarios/airon/rota2.py`.

## 4b. Site e LP fora do Typly (pixel, CAPI, GTM, WhatsApp, gclid)

Fonte: `references/site-fora-do-typly.md` (abrir antes de agir). Tecnica adaptada da skill conversion-tracking (MIT), so lead e WhatsApp, sem ecommerce e sem server-side pago.

- **Toda mudanca de tag, pixel, GTM, plugin, campo de formulario ou acao de conversao vira PROPOSTA** com o texto exato e so sai com o sim. Publicar container do GTM e acao externa.
- **Diagnostico antes de mudar.** Achou a causa, reporta, diz a mudanca e para. Cada achado diz se foi observado, relatado ou inferido. "Nao achei a causa" vale.
- **Lead so no envio CONFIRMADO**, nunca no clique do botao nem no carregamento (`ref_pixel_carregamento.md`). Com pergunta de faturamento, Lead so pro qualificado (`fb_lead_event_qualified.md`).
- **Clique no WhatsApp ou telefone e intencao:** `Contact` na Meta e conversao SECUNDARIA no Google, nunca Lead. Detector: `assets/clique-whatsapp-telefone.js`.
- **Antes de por emissor novo, perguntar se ja tem envio por servidor** (CAPI do plugin, do GHL, Zapier). Pixel e CAPI juntos so com o mesmo `event_name` e `event_id`.
- **gclid, fbclid e as 5 UTMs chegam e GRAVAM no GHL.** Detector: `assets/captura-click-id.js`. Campo novo no GHL so com o sim (`fb_typebot_ghl_field.md`).
- **Meta so por API** (stats e `last_fired_time` do pixel). Testar eventos, Diagnostico e Permissoes de trafego o Cleysson confere na mao com o passo a passo.
- **Teste pelo caminho real e com as mensagens mapeadas** (secao 6). Teste real dispara conversao real na conta do cliente: URL exata e sim na mesma rodada. Lead de teste fica.

## 5. IA hiberna quando humano responde

Fonte: `05-Regras/F09-Funil-CRM-e-Automacao/fb_ia_pausa_humano.md`.

Nos 3 agentes (Agenda SDR, Confirma, Reagenda), Construir > Tempo e ritmo: Mensagem manual LIGADO, Mensagem do fluxo de trabalho DESLIGADO, Reativar bot em seguida DESMARCADO. Conferir e reportar. Mudar so com o sim, mexendo so nesse bloco, sem tocar em comando nem identidade. Ver tambem `06-Referencias/F09-Funil-CRM-e-Automacao/ref_ghl_ia_responde_qualquer_contato.md`.

## 6. Teste ponta a ponta pelo caminho real

Fontes: `fb_teste_seguir_fluxo_real.md`, `fb_teste_ponta_so_depois_mapear.md`, `fb_funil_deploy_teste.md`, `06-Referencias/F09-Funil-CRM-e-Automacao/ref_numero_teste_cleysson.md`, `05-Regras/F10-WhatsApp-e-Atendimento/fb_teste_responder_pelo_whatsapp.md`.

Pre-requisito: modelos ATIVOS na Meta e MAPEADOS nos fluxos pelo Paulo. Antes disso nao existe teste, no maximo conferir o formulario sozinho pela chat API, sem disparar o webhook (parar antes do grupo final, `ref_typebot_pixel_gating.md` e `ref_typebot_preview.md`). Na chat API a `{{variavel}}` sai vazia na mensagem seguinte e no navegador sai certa, nao e defeito (`06-Referencias/F09-Funil-CRM-e-Automacao/ref_typebot_chatapi_nao_substitui_variavel.md`).

Plano que a skill monta e leva pro sim:
1. Ler PELA API, sem abrir o fluxo, o if_else de faturamento do `0. Leads` e os caminhos do pixel Lead, e comparar TEXTO A TEXTO com as opcoes publicadas do Typly. Diferenca = erro, avisar.
2. Testar pelo formulario no NAVEGADOR, uma vez por faixa: pelo menos 1 nao qualificada (IA nao liga, sem Lead) e 1 qualificada (IA liga, Lead). Valor DIFERENTE em cada pergunta e UTM.
3. Numero de teste do Cleysson, contato "TESTE Cleysson <o que testa>". Lembrar: preview do Typebot ja cria lead real (`ref_typebot_preview.md`).
4. Seguir ate o fim: modelo chega no numero, toca o BOTAO, IA agenda no SDR, CLOSER marcado pelo caminho de verdade. Nada de reuniao por API, nada de texto no lugar de botao.
5. Algo nao saiu: PARAR, achar a causa, reportar, corrigir so com o sim, testar de novo.
6. Busca por telefone no GHL atrasa e o canvas carrega pela metade: conferir pelos contatos mais recentes, nunca afirmar vazio (`ref_ghl_canvas_e_busca_enganam.md`, `ref_ghl_contato_upsert.md`).
7. Prova: prints tela cheia com URL e nome da subconta (`05-Regras/F01-Operacao-e-Comando/fb_print_tela_cheia.md`), lead de teste fica, video so de fluxo que rodou sozinho. Checklist: `06-Referencias/F09-Funil-CRM-e-Automacao/ref_checklist_implementacao.md`.

## 7. No de WhatsApp (antes era o agente Paulo; desde 10/12 a propria sessao faz, ligacao direta, `fb_ligacao_direta.md`)

- Escrever, revisar ou MAPEAR modelos de WhatsApp nos 3 fluxos com WhatsApp, e trocar o numero de telefone no no.
- No texto livre (`None - Free form message`) so troca o TELEFONE, o texto fica (`05-Regras/F10-WhatsApp-e-Atendimento/fb_snapshot_texto_generico.md`).
- Depois de mapear, entregar o relatorio item a item (`fb_relatorio_mapeamento_nos.md`).
- Ordem fixa: modelos ativos na Meta, a sessao mapeia, so entao o teste ponta a ponta desta skill.
- So com ordem do Cleysson pra aquele cliente.

## 8. Saida da skill

Entregar em topicos: o que foi conferido e como (observado, relatado ou inferido), o que esta certo, o que esta errado com a nota-fonte, o que nao deu pra conferir e quem confere, e a lista de acoes propostas, cada uma esperando o sim. Nao executar nenhuma.
