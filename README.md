# Prancha de comunicação

App web (PWA) de comunicação aumentativa com imagens que falam, para tablet. Funciona sem internet depois de instalada.

- Tocar num cartão diz a palavra; os cartões juntam-se numa frase e o botão **Falar** lê a frase toda.
- **Menu dos adultos:** carregar sem largar (1,5 s) nos três pontos do canto superior. Permite pôr fotos reais, mudar nomes, criar e esconder cartões, mudar o tamanho e a velocidade da voz, e guardar ou repor uma cópia de segurança.
- As fotos e os cartões personalizados ficam só no aparelho (localStorage). Nada é enviado para a internet.

## Instalar
- **Android (Chrome):** abrir o link, menu ⋮, "Adicionar ao ecrã principal" ou "Instalar app".
- **iPad (Safari):** abrir o link, botão Partilhar, "Adicionar ao ecrã principal".

## Atualizar
Ao mudar ficheiros, aumentar `VERSAO` em `sw.js` para os tablets receberem a nova versão.

Os pictogramas são desenhos SVG próprios (`icons.js`).
