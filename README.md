# ChatGPT — Windows 98 Edition

![Version](https://img.shields.io/badge/version-2.1-000080)
![Manifest](https://img.shields.io/badge/Manifest-V3-008080)
![License](https://img.shields.io/badge/license-Proprietary-808080)

> A nostalgia dos computadores dos anos 90 em uma interface contemporânea.

Extensão para Google Chrome que personaliza a interface do ChatGPT com uma estética inspirada no Windows 98. O projeto explora a combinação de design retrô, manipulação do DOM e personalização de interfaces web, sem substituir o serviço original do ChatGPT.

**Autoria e direção visual:** Millena Kappaun. Projeto desenvolvido com auxílio de inteligência artificial.

## Funcionalidades

- Paleta clássica em cinza, azul-marinho e verde-petróleo.
- Molduras em relevo e barras de título nas mensagens.
- Ícones de pastas na navegação lateral, desenhados em SVG incorporado ao CSS.
- Personalização do editor de mensagens e dos botões.
- Tipografia baseada em Tahoma e MS Sans Serif, com fontes alternativas do sistema.
- Fundo com animação sutil e respeito à preferência de movimento reduzido.
- Popup para ativar/desativar o tema e sua animação.
- Preferências armazenadas localmente com `chrome.storage.local`.

## Instalação manual

1. Baixe o ZIP da versão 2.1 na [página de lançamentos](https://github.com/MillenaKappaun/ChatGPT-Windows98-Edition/releases).
2. Extraia o arquivo em uma pasta permanente no computador.
3. No Google Chrome, acesse `chrome://extensions`.
4. Ative **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação** e selecione a pasta que contém `manifest.json`.
6. Abra ou recarregue [chatgpt.com](https://chatgpt.com/).
7. Utilize o ícone da extensão para controlar o tema e a animação.

Desative outros temas do ChatGPT para evitar conflitos. Não exclua a pasta enquanto a extensão estiver instalada.

> A instalação é manual. Este projeto não é apresentado como uma extensão oficialmente publicada na Chrome Web Store.

## Tecnologias

- **JavaScript:** manipulação do DOM, MutationObserver e preferências locais.
- **CSS:** variáveis de tema, seletores, animações, SVG incorporado e estilos retrô.
- **HTML:** interface do popup de configuração.
- **Chrome Extensions API:** Manifest V3 e Storage API.

## Estrutura

```text
ChatGPT-Windows98-Edition/
├── manifest.json   # Configuração e escopo da extensão
├── content.js      # Aplicação e atualização do tema
├── theme.css       # Estilos da interface
├── popup.html      # Painel de configuração
├── popup.css       # Estilos do painel
├── popup.js        # Preferências do painel
├── LEIA-ME.txt     # Instruções rápidas
├── README.md       # Documentação
└── LICENSE         # Condições de uso
```

## Privacidade e permissões

O manifesto declara a permissão `storage` para salvar as opções do tema e da animação. Os scripts de conteúdo são restritos a `https://chatgpt.com/*`. A extensão interage com elementos da página para aplicar estilos; nesta versão, o código não inclui chamadas de rede próprias, telemetria nem mecanismos de transmissão do conteúdo das conversas. O funcionamento e as políticas de dados do próprio ChatGPT são independentes desta extensão.

## Versão 2.1 e limitações

A versão 2.1 acrescenta molduras às mensagens do usuário e às respostas do assistente e ajusta a paleta local do renderizador de respostas. O tema depende da estrutura interna da interface do ChatGPT, que pode mudar sem aviso. A compatibilidade com todos os componentes, em particular o editor de e-mails, ainda não foi validada. Algumas áreas podem manter a aparência original ou exigir ajustes futuros.

## Licença e autoria

**Copyright © 2026 Millena Kappaun. All rights reserved.**

Software proprietário, gratuito para uso pessoal e não comercial, conforme as condições do arquivo [LICENSE](LICENSE). A disponibilização pública do projeto não constitui uma licença de código aberto.

As marcas e os componentes de terceiros pertencem aos respectivos titulares. Este projeto é independente e não possui vínculo oficial com Microsoft, Google ou OpenAI.

[GitHub — Millena Kappaun](https://github.com/MillenaKappaun)
