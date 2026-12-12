# Site e LP fora do Typly: pixel, CAPI, GTM, clique no WhatsApp e telefone, gclid

Referencia da skill funil-zeos. Vale quando o lead entra por um site ou LP do cliente que NAO e o formulario do Typly (WordPress, Elementor, Webflow, Framer, LP propria, pagina de funil do GHL). O formulario do Typly continua nas secoes 3 e 4 da SKILL.md.

Tecnica adaptada da skill conversion-tracking (Corey Haines, licenca MIT, copia em `~/Agency-Machine/.claude/skills/conversion-tracking`). Aqui ficou so o que serve pra agencia: lead e WhatsApp. Ficou de fora: ecommerce, server-side pago (Stape, sGTM hospedado, ferramentas gerenciadas), LinkedIn, TikTok e Microsoft.

## 0. Regras da casa por cima de tudo

- **Skill de PREPARO.** Ler o site, o HTML, o container publicado do GTM e as estatisticas do pixel pela API pode. Instalar, trocar ou tirar tag, pixel, container do GTM, plugin, campo de formulario, acao de conversao no Google Ads ou configuracao do conjunto de dados na Meta: tudo vira PROPOSTA com o texto da mudanca, e so sai com o sim do Cleysson no chat, pra aquele cliente e aquela mudanca. Publicar container do GTM e acao externa.
- **Diagnostico nao e ordem de consertar.** Achou a causa, reporta, diz a mudanca exata que faria e PARA. Vale mesmo quando o conserto e pequeno e obvio.
- **Meta so por API.** Nada de facebook.com, business.facebook.com nem Gerenciador de Eventos no navegador, nem pra ler (`fb_meta_ads_browser.md`). O que so existe na tela da Meta (Testar eventos, Diagnostico, Permissoes de trafego) o Cleysson confere na mao, com o passo a passo que a skill entrega.
- **Navegador so o NATIVO do Claude**, nunca o Claude in Chrome (`fb_so_navegador_nativo.md`). Nele pode abrir o site do cliente.
- **Chave so do cofre e nunca impressa** (`07-Sistemas-da-Agencia/ref_cofre_chaves.md`).
- **Nao mexer nas automacoes.** Se o envio ao GHL ou a CAPI saem de um fluxo do GHL, o fluxo nao se abre pra conferir (`fb_nao_mexer_automacoes.md`). Pergunta pro Cleysson.
- **Google Ads so leitura** pela planilha da MCC (skill google-ads). Mudanca na conta e proposta.

## 1. Os tres fatos, antes de qualquer coisa

1. **O que conta como conversao.** No site, Lead e o envio CONFIRMADO do formulario. Se o formulario tem pergunta de faturamento ou renda, o Lead segue o padrao da casa: so pro qualificado (`05-Regras/F04-Trafego-Pago/fb_lead_event_qualified.md`), com as excecoes la anotadas. Clique no WhatsApp e no telefone e INTENCAO, nao Lead (secao 4).
2. **Pra onde vai.** Meta (pixel e talvez CAPI), Google Ads (tag e gclid), GA4, e o GHL (contato com UTM e gclid).
3. **O que roda no momento.** Qual ferramenta de formulario, em que o site e feito e se tem GTM.

**Olhar antes de perguntar.** Abrir a pagina no navegador nativo ou buscar o HTML e ler o que ja roda: `GTM-`, `fbq('init'`, `AW-`, `G-`, banner de cookie, ferramenta de formulario. Container publicado sem acesso a conta: `curl -s "https://www.googletagmanager.com/gtm.js?id=GTM-XXXX"` e procurar os IDs de pixel e as tags dentro. Conferir ID com espaco colado (`%20GTM-`), ja derrubou o GTM do Lucro Clinico (`06-Referencias/F04-Trafego-Pago/ref_meta_pixel_traffic_permissions.md`).

**Uma pergunta que sempre se faz:** ja tem alguma coisa mandando conversao por servidor ou integracao nativa? CAPI do plugin do WordPress, acao de CAPI num fluxo do GHL, Zapier, importacao offline. Nada disso aparece no HTML. Pagina sem tag visivel pode estar rastreada, e um segundo emissor sem `event_id` em comum conta tudo em dobro.

**Dizer como sabe.** Todo achado leva a origem: **observado** (vi no HTML, no container, na requisicao de rede, na resposta da API), **relatado** (o Cleysson ou o cliente disse) ou **inferido** (deduzi). Nunca escrever observado no que foi deduzido. "Nao achei a causa" e resposta valida: dizer o que foi descartado, o que nao deu pra ver e o proximo passo que resolve.

## 2. Como o formulario avisa que deu certo

Disparar no sucesso confirmado, nunca no clique do botao enviar (conta erro de validacao e robo). Pagina de obrigado precisa de trava contra recarregar e contra acesso direto.

| Jeito do formulario | O que quebra | Gancho certo |
|---|---|---|
| Envia e redireciona pra /obrigado | Tag faltando na pagina de obrigado, recarga conta de novo, redirecionamento perde a UTM e o gclid | Visualizacao da pagina de obrigado, com trava |
| Envia por AJAX e mostra mensagem na mesma pagina | URL nao muda, pagina de obrigado conta ZERO. Falha numero 1 | Evento de sucesso da ferramenta, ou visibilidade da mensagem de sucesso |
| Formulario em iframe de outro dominio | O GTM da pagina nao enxerga o envio, e o iframe nao le os cookies da pagina | Mensagem `postMessage` da ferramenta, redirecionamento pra /obrigado do site, ou webhook da ferramenta |
| Termina em dominio de terceiro | A conversao acontece fora do site | Redirecionamento de volta pra /obrigado, ou webhook |

Sinal de sucesso das ferramentas mais comuns em cliente nosso:

- **Elementor Pro:** evento jQuery `submit_success` no document. `addEventListener` puro NAO pega, precisa de `jQuery(document).on('submit_success', ...)`.
- **Contact Form 7:** evento `wpcf7mailsent` no document (o `wpcf7submit` dispara ate com erro).
- **WPForms:** padrao recarrega a pagina e mostra `.wpforms-confirmation-container-full`. Com AJAX ligado, evento jQuery `wpformsAjaxSubmitSuccess`.
- **Webflow:** some o form e aparece `div.w-form-done`. Sem evento nem mudanca de URL.
- **Formulario e pagina de funil do GHL:** nao coberto pela skill de origem. Conferir o comportamento real no navegador nativo e marcar como inferido ate provar.

Outras ferramentas (Gravity, HubSpot, Calendly, Typeform, Jotform, Wix, Squarespace e mais): os detectores prontos e testados estao em `~/Agency-Machine/.claude/skills/conversion-tracking/assets/snippets/` e o catalogo em `references/conversion-moments.md` de la. Entregar o arquivo como esta, nunca reescrever de memoria.

Formulario feito sob medida: abrir o codigo do envio. Falha silenciosa comum: o ramo de sucesso (`setSubmitted(true)` depois do `fetch`) sem nenhuma chamada de rastreio.

## 3. Pixel da Meta no site

- **Um pixel, uma instalacao.** Ou pelo GTM, ou colado no head do site, ou pelo plugin. Duas instalacoes = Lead em dobro. Pixel de outra agencia antiga no site tambem acontece: comparar o ID da requisicao `facebook.com/tr?id=` com o pixel da conta do cliente.
- **Lead nunca no carregamento.** O caso de uma clinica (pixel Lead como primeiro bloco, 126 "leads" a R$2,70 e a Meta indo cacar curioso) vale pro site tambem (`06-Referencias/F04-Trafego-Pago/ref_pixel_carregamento.md`).
- **Evento padrao, nao personalizado.** `Lead` pro envio confirmado, `Contact` pro clique no WhatsApp ou telefone. Nome personalizado fica bloqueado ate liberar e precisa de conversao personalizada pra otimizar.
- **Sem GTM:** o detector empurra o evento no `dataLayer` e um vigia pequeno chama `fbq('track', 'Lead')`. Com GTM: gatilho de Evento personalizado com o nome EXATO do evento e uma tag com `fbq('track', 'Lead')`.
- **Permissoes de trafego.** Dominio novo fora da lista do pixel = `fbevents.js` carrega e nenhum evento sai. Prova so por API e curl, como esta em `ref_meta_pixel_traffic_permissions.md` (procurar `unavailable on this website` na config do pixel pro dominio).
- **Correspondencia avancada automatica** e gratis e liga no Gerenciador de Eventos. Sobe a qualidade da correspondencia sem servidor. Ligar e mudanca na Meta, vai como proposta pro Cleysson fazer na mao.

### Conferir sem abrir a Meta

1. No site, pelo navegador nativo: `typeof fbq === 'function'` no console e, ao enviar o formulario de teste, uma requisicao `facebook.com/tr?...&ev=Lead` com resposta 2xx, UMA vez por envio.
2. Pela API com o token do cofre, sem imprimir: `GET /{pixel_id}?fields=last_fired_time` e `GET /{pixel_id}/stats?aggregation=event` ou `aggregation=host`. O evento e o dominio do teste tem que aparecer.
3. O que so a tela mostra (Testar eventos, linha "Desduplicado", aba Diagnostico, inclusive "Detectado anteriormente"): passo a passo pro Cleysson, com o resultado esperado. A resposta dele entra como relatado.

### CAPI (Conversions API), so o caminho gratuito

Serve pra recuperar o que bloqueador de anuncio e limite de cookie do Safari comem, e pra mandar email e telefone com hash. Opcoes que cabem, sem custo de ferramenta:

- **Integracao nativa que o site ou o CRM ja tem** (plugin oficial da Meta no WordPress, CAPI que sai do GHL). Perguntar antes se ja esta ligada. Se o GHL ja manda, nao criar outro emissor.
- **Envio proprio pela Graph API** com o token do cofre: `POST /{pixel_id}/events` com `event_name`, `event_time` (ate 7 dias), `action_source: website`, `event_id` e `user_data` com pelo menos um identificador (email e telefone em SHA-256, minusculo e sem espaco, telefone com DDI 55). Escrita na Meta, entao proposta e sim antes, no maximo 1 escrita a cada 8s e nunca tentativa e erro em conta real (`05-Regras/F04-Trafego-Pago/fb_meta_ads_api_rate.md`).

Regra de ouro quando pixel e CAPI rodam juntos: o MESMO `event_name` e o MESMO `event_id` nos dois, igual ate na caixa e no separador (`lead` e `Lead` sao diferentes, `ord-123` e `ord_123` tambem). Sem isso cada lead conta duas vezes. Teste com `test_event_code` pela API.

Fora do escopo: Stape, sGTM hospedado, ferramenta gerenciada de server-side. Se a pergunta for "vale ir pra server-side pago?", responder que esta fora do que a casa usa e levar a decisao pro Cleysson.

## 4. Clique no WhatsApp e no telefone

- E intencao, nao lead. Muito clique no `tel:` do computador nunca vira ligacao, e o `wa.me` dentro do navegador do Instagram ja caiu em tela de login do Facebook (`05-Regras/F09-Funil-CRM-e-Automacao/fb_leadform_whatsapp.md`).
- Por isso: evento `Contact` na Meta e conversao SECUNDARIA no Google Ads. Nunca `Lead`, nunca Primaria, nunca evento de otimizacao, a nao ser que o Cleysson decida outra coisa pra aquele cliente.
- Detector pronto: `assets/clique-whatsapp-telefone.js`. Empurra `clique_whatsapp` ou `clique_telefone` no `dataLayer`, com trava contra duplo toque, e pega `wa.me`, `api.whatsapp.com`, `web.whatsapp.com`, `whatsapp://` e `tel:`. Nao manda dado do visitante.
- Teste do botao de WhatsApp sempre em celular real, pelo Instagram, antes de dar como certo.

## 5. gclid, fbclid e UTM chegando no GHL

Cadeia do Google: autotag ligado na conta, `?gclid=` (ou `gbraid` e `wbraid` no iOS) chega na pagina, sobrevive aos redirecionamentos, o Vinculador de conversoes guarda no cookie `_gcl_aw`, a tag de conversao le e manda. O Google guarda o gclid por 90 dias.

- **Redirecionamento que come o gclid** (http pra https, sem www pra www, barra no fim, encurtador) e invisivel. Teste so de leitura: `curl -sIL "https://site/lp?gclid=TESTE123"` e olhar cada salto.
- **Vinculador de conversoes** no GTM em TODAS as paginas, antes das tags de conversao.
- **Pro GHL:** formulario do site precisa de campo oculto pra `gclid`, `fbclid` e as 5 UTMs padrao da casa (`fb_meta_ads_utm_padrao.md`). Ler da URL so na primeira pagina perde o dado se a pessoa navegar: guardar e preencher. Detector pronto: `assets/captura-click-id.js` (guarda por 90 dias, preenche os campos ocultos e repassa os parametros pros links que levam pro Typly). Campo novo no GHL e mudanca de CRM, so com o sim (`fb_typebot_ghl_field.md`).
- **fbclid:** o pixel grava o cookie `_fbc` so se carregar na pagina de entrada com o `fbclid` na URL. Banner de cookie que segura o pixel na entrada = nunca tem `_fbc`.
- **Consentimento (LGPD):** se o site tem banner que nega por padrao, as tags esperam o aceite. Nunca tirar a exigencia de consentimento pra forcar a tag.

## 6. GTM

- Ler sempre o container PUBLICADO. Tag que so existe no rascunho do espaco de trabalho nao roda. Publicar e acao externa, so com o sim.
- Importacao de receita pronta: os containers de deteccao e envio estao em `~/Agency-Machine/.claude/skills/conversion-tracking/assets/gtm-recipes/` e o `scripts/build_recipe.py` de la monta um arquivo so com os IDs do cliente (roda local, sem rede). Importar sempre com MESCLAR, revisar a diferenca no Visualizar antes de publicar.
- Nomes de gatilho tem que bater letra por letra com o evento do `dataLayer`. Copiar, nunca redigitar.

## 7. Teste: caminho real, depois de mapear

Valem por cima de tudo as regras do teste da secao 6 da SKILL.md:

- **Caminho real.** Formulario do site no navegador, como o lead de verdade. Nada de criar contato por API como prova. Atalho por API so pra diagnostico.
- **So depois de mapear.** Se o envio do site cai num fluxo do GHL que manda WhatsApp, o teste ponta a ponta so existe com os modelos ATIVOS na Meta e MAPEADOS pelo Paulo (`fb_teste_ponta_so_depois_mapear.md`). Antes disso, no maximo conferir a tag disparando no navegador.
- **Teste real dispara conversao real** na conta de anuncio do cliente e alimenta o lance. Precisa da URL exata e do sim do Cleysson na mesma rodada.
- **Lead de teste nao se apaga.** Numero de teste do Cleysson, nome "TESTE Cleysson <o que testa>", fica no GHL como prova (`fb_lead_teste_nao_apagar.md`). Isso vence o "depois apagar o teste" que sobrou na nota de UTM.
- **Uma vez por faixa** quando tem faturamento: pelo menos 1 nao qualificada (sem Lead) e 1 qualificada (Lead). Valor diferente em cada pergunta e UTM.
- **Conferir as UTMs e o gclid gravados no contato do GHL**, nao so saindo do anuncio.
- **Google Ads:** conversao de site so conta depois de clique em anuncio. Envio direto prova que a tag dispara, nao que a conversao chega. gclid inventado (`TESTE123`) testa o transporte, nunca a atribuicao.
- **Nao julgar os ultimos 3 dias.** Conversao cai na data do clique e atrasa ate 72 horas. "Nao verificada" no Google ate 48 horas e normal.
- **Prova:** prints de tela cheia com URL (`fb_print_tela_cheia.md`).

## 8. Quando os numeros nao batem (ler antes de dizer que quebrou)

- GA4 e Google Ads diferindo 10 a 30% e normal. Investigar acima de uns 40%, inversao de lado, mudanca brusca numa diferenca estavel, ou zero cravado.
- Mesmo instalado certo, o rastreio pelo navegador perde em geral 10 a 30% (bloqueador, Safari, troca de aparelho). E do ambiente, nao defeito.
- Lead em dobro: duas instalacoes do pixel, pixel e CAPI sem `event_id` igual, tag do site e importacao do GA4 as duas como Primaria no Google, contagem "Todas" em vez de "Uma", recarga da pagina de obrigado.
- Leitura estatica do site nunca prova que "esta funcionando". O maximo honesto e "nao vi defeito no que conferi".

## 9. Saida

Em topicos: o que foi conferido e como (observado, relatado, inferido), o que esta certo, o que esta errado com a nota-fonte, o que nao deu pra conferir e quem confere, e a lista de mudancas propostas, cada uma com o texto exato e esperando o sim. Fechar com o status: montado, instalado, disparo confirmado, chegada confirmada, ou chegada pendente com a conferencia que fecha. Checklist de site antes de publicar: `06-Referencias/F11-Sites-Paginas-e-Tecnologia/ref_checklist_site_20_itens.md` (itens 9, 12 e 14).
