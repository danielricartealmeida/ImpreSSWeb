<p align="left">
  <a href="README.md"><img src="assets/english-badge.png" alt="English"></a>
  <a href="README.pt-BR.md"><img src="assets/portuguese-badge.png" alt="Português"></a>
</p>

# Impre$$ — site institucional (v1.0)

Site estático e independente do aplicativo desktop, para apresentar o projeto interno da Lubrileste. Não altera o repositório do Impre$$ nem envia mensagens. Sem instalação de dependências, serviços de backend ou cobrança própria.

## Antes de publicar

1. Abra a pasta no VS Code. Edite os campos de `config.js` com os **dados oficiais e públicos da empresa**: razão social, CNPJ, endereço, cidade, e-mail institucional, telefone comercial e data de revisão. Não use dados pessoais de particulares, tokens da Meta, credenciais nem PDFs de clientes.
2. Confira se os dados coincidem com o cadastro empresarial e documentos oficiais. A data de revisão deve ser a data real da aprovação das minutas. O aviso de prévia desaparece quando todos os campos estão preenchidos; isso não valida os dados.
3. Revise `privacidade.html` e `termos.html` com os responsáveis pela empresa. São minutas, não uma certificação de conformidade com a LGPD. Confirme responsável pelo tratamento, finalidades, bases legais aplicáveis, fornecedores, compartilhamento, transferências internacionais, prazos de retenção, medidas de segurança e atendimento aos direitos dos titulares. Ajuste conforme a operação real e a hospedagem escolhida. Revise novamente se a API oficial for ativada.
4. Abra `index.html` no navegador. Confira as três páginas, o contato, o tema claro/escuro (preferência momentânea, sem cookies) e o layout no celular.
5. Para teste via HTTP, opcionalmente execute `python -m http.server 8000` dentro da pasta e abra http://localhost:8000/ (Ctrl+C para encerrar).

## Publicar no GitHub Pages, se adequado

O site é informativo, não contém comércio eletrônico, login ou SaaS. Confira os [limites de uso](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) do GitHub Pages antes de publicar. A Meta ainda precisa confirmar se aceita um subdomínio `github.io` para o processo específico de verificação.

- Crie um **repositório separado** (sugestão: `ImpreSS-Web`), vazio, sem README inicial.
- No plano GitHub Free, Pages exige repositório público; planos compatíveis permitem origem privada, embora a página publicada normalmente seja pública.
- Abra o terminal PowerShell na pasta extraída, onde está o `index.html`, e execute:

```powershell
git init -b main
git add .
git status
git commit -m "Site institucional do ImpreSS"
git remote add origin https://github.com/SEU-USUARIO/ImpreSS-Web.git
git push -u origin main
```

Substitua `SEU-USUARIO` e confirme a URL real. No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. Aguarde o deploy e abra a URL exibida pelo GitHub. Confira HTTPS.

- URL provável: `https://SEU-USUARIO.github.io/ImpreSS-Web/`
- Privacidade: acrescente `privacidade.html` à URL.
- Termos: acrescente `termos.html` à URL.

Veja a [documentação de publicação](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Visibilidade e verificação

Todas as páginas têm uma meta tag `noindex/noarchive`, solicitando aos buscadores que não indexem nem arquivem a página. `robots.txt` permite a leitura dessa instrução. Isso não garante invisibilidade: qualquer pessoa com a URL pode acessar e compartilhar os dados publicados; buscadores podem não respeitar a instrução. Não é uma restrição de acesso.

O site descreve o aplicativo atual honestamente; não afirma que o envio automático funciona, que a empresa é Tech Provider ou que foi aprovada pela Meta. Não garante que o domínio será aceito ou que a restrição 130497 será removida. Caso a Meta exija domínio próprio, será necessário seguir esse requisito ou escolher outro caminho autorizado.

## Arquivos

- `index.html`: apresentação do aplicativo e identificação empresarial.
- `privacidade.html` e `termos.html`: minutas institucionais.
- `config.js`: dados editáveis em um único ponto.
- `app.js`: preenchimento dos dados e tema.
- `style.css`: identidade visual responsiva.
- `assets/`: logotipo fornecido e favicon.
- `robots.txt` e `.nojekyll`: configuração de publicação estática.

Referência legal: [Lei 13.709/2018 (LGPD)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).
