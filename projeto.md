# Nome: Falkor

# COISAS QUE O ADMIN VAI TER

1. POSTAGENS QUE ESTÃO PARA ANALISE (O USUARIO SÓ VAI TER A POSTAGEM ACEITA QUANDO EU O ADMIN APROVAR!) EU TEREI DOIS BOTÃO QUE VOU APROVAR OU REPROVAR A POSTAGEM, AI VAI APARECER PARA O USUARIO.


# ANOTAÇÕES 
Você anotou que o usuário só poderá publicar o veículo depois da aprovação do administrador. Eu faria isso usando um campo de status no banco, por exemplo:
- PENDING — aguardando análise.
- APPROVED — aprovado.
- REJECTED — reprovado.


# COISAS QUE TERÃO NO BACKEND/ +- FRONTEND

# 1
.CADASTRO ✔

# 2
.LOGIN ✔

# 3
.REFRESH TOKEN ✔

# 4 
.POSTAGEM DOS VEICULOS ✔

# 5 
.POSTAGEM VAI TER FOTO, TIPO DO VEICULO, MARCA, MODELO, ANO, QUILOMETRAGEM, COMBUSTIVEL, CAMBIO, COR, VALOR, CIDADE ✔


...
Eu tambem tenho que por a parte do update para o admin aprovar! ✔

Eu tambem tenho que por a parte do update para o admin reprovar! ✔
...

# 
.Usuario ver o anuncio
bom agora no momento tou fazendo a parte do prisma para dar continuação, ai para eu nao cometer o erro que eu cometi em um projeto passado que depois me deu problema eu ja vou aplicar tudo certinho desde de agora!, primeiro sobre a postagem, os usuarios podem favoritar algum anuncio e com isso eu vou ter que fazer mutio relacionamentos de dados, eu nao é so o favorito tem a parte de chat ao vivo, no caso eu vou fazer o seguinte o usuario gostou do carro de tal anuncio ele clica no anuncio, ai tera os dados do carro etc embaixo tera um botao de conversar ai o usuario que quer comprar pega e manda mensagem para o vendedor de anuncio, mas essa parte nao vai contecer agora eu so nao posso esquecer dela quando eu for usar

# 6
.LISTAR AS POSTAGEM PARA A PESSOA QUE CRIOU A POSTAGEM ✔

# 7
.LISTAR AS POSTAGEM DOS VEICULOS PARA TODOS VER ✔

# 8
.DONO DA POSTAGEM PODE DELETAR A POSTAGEM ✔

# 9 
.DONO DA POSTAGEM PODE EDITAR POSTAGEM ✔

# 10
.BUSCADOR (BARRA DE PESQUISA) ✔

# 11 
.FAVORITAR UMA POSRTAGEM(INDIVIDUAL!) ✔

# 12
LISTAR FAVORITOS(INDIVIDUAL!) ✔

# 13
.CADA ANUNCIO VAI TER UM ICONE PARA ENTRAR EM CONTATO E O CLIENTE CONVERSAR COM O VENDEDOR ✔

# 14
.CHAT EM TEMPO REAL

# 15 
.LUGAR AONDE VAI APARECER AS PESSOAS QUE MANDARAM MENSAGENS

# 16 
.PARA O USUARIO VAI TER O ICONE TIPO DE POSTAGENS EM ANALISES, AI A UNICA COISA QUE EU MUDO É O STATUS, DE ANALISE PARA APROVADO ✔



# PARTE DE SEGURANÇA

PROTEJER O SITE DE ATAQUE SLQINJECTION NO CASO NO MEU BUSCADOR QUE EU VOU TER NA PARTE DE CADASTRO DAS POSTAGENS ETC, 



SQL Injection	Usar consultas parametrizadas do Prisma e evitar montar SQL concatenando dados do usuário.

Senhas	Armazenar hashes com bcrypt ou Argon2, nunca senhas em texto puro.

Autenticação	Proteger rotas privadas e validar corretamente os tokens.

Refresh token	Planejar expiração, revogação e rotação segura dos tokens.

Permissões	O backend verifica se o usuário é dono do anúncio antes de editar ou excluir.

Área administrativa	Verificar a função de administrador no servidor; esconder o botão no frontend não é proteção.

Upload de fotos	Validar tipo real do arquivo, tamanho e quantidade; não confiar apenas na extensão.

Chat	Verificar se o usuário participa daquela conversa antes de permitir ler ou enviar mensagens.

Tentativas de login	Aplicar limites de requisições para dificultar ataques automatizados.


APLICAR UM ROLE PARA OS USUARIOS, COM ISSO SERIA MAIS UMA CAMADA PARA QUE OS USUARIOS NAO ENTREM COM AS URLS EXPOSTAS

<!-- API DO IBGE -->

Fazer o backend de anuncios aprovados e anuncios reprovados 





No atualizarAnuncio eu tenho que por parecido na postagem é so entrar na postagem e ver como que faz 
(Eu nao fiz isso ainda!)
// ===================================================
// VALIDAÇÕES DE ANO (FABRICAÇÃO E MODELO)
// =================================================== 











# ######################################################
                        Amanha
# ######################################################
01. FAZER O DESFAVORITAR
02. MUDAR O HEADER NO FAVORITOS

#===
O REFRESH TOKEN DOS USUARIOS SERA MEIO DIFERENTE, PORQUE TEM PAGINAS QUE O USUARIO NAO VAI PRECISAR ESTAR LOGADO
#===

1. Fazer o favorito (FRONTEND) 
2. Fazer o refresh token dos usuarios! 
3. Perfil do usuario para ele ver os anuncios que ele postou e poder deletar ou editar.
4. Listar os anuncios individuais dos usuarios.





hOJE RESOLVER O ERRO DO FAVORITAR!
(iMPORTAÇÃO!)














<!-- HOJE -->
1. # POR UM HTML COM ICONE DE SEM IMAGEM E O NOME DO USUARIO E O ENTRAR RECEBE DISPLAY NONE ISSO IRA ACONTECER QUANDO O USUARIO FIZER LOGIN =

2. # FAZER A BARRA DE PESQUISA ✔

3. # POR O ICONE DE MENSAGEM! E COMEÇAR A FAZER O SISTEMA DE MENSAGEM, NO CASO O COMEÇO DO FRONTEND E DEPOIS O BACKEND

4. # FAZER O PAINEL DE ADMINISTRADOR

5. # FAZER O PAINEL DO USUARIO
<!-- CARDS DOS ANUNCIOS -->   

## POR O ATUALIZADO QUANDO EU APROVAR UM ANUNCIO PARA ELE APARECER AUTOMATICAMENTE QUANDO EU APROVAR✔

CONSERTAR O ERRO QUE ESTA DANDO AO CARREGAR O ANUNCIOS PENDENTES PARA O ADMIN x





<!-- COISAS PARA ARRUMAR -->


1. NA HORA DE LISTAR OS ANUNCIOS O VALOR ESTA SAINDO ERRADO!

2. POR UM BOTÃO NO PAINEL DE LOGIN PARA O USUARIO CONSEGUIR VOLTAR PARA INICIO 

3. QUANDO EU HOSPEDAR O BACKEND, NOS ANUNCIOS QUE CARREGAM A IMAGEM EU TENHO QUE MUDAR PARA O SERVIDOR BACKEND exemplo > <img class="imagem-do-anuncio" src="http://localhost:3000/upload/${item.imagem}" alt="Imagem do anuncio">