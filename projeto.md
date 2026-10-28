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
.FAVORITAR UMA POSRTAGEM(INDIVIDUAL!)

# 12
LISTAR FAVORITOS(INDIVIDUAL!)

# 13
.CADA ANUNCIO VAI TER UM ICONE PARA ENTRAR EM CONTATO E O CLIENTE CONVERSAR COM O VENDEDOR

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
<!-- https://servicodados.ibge.gov.br/api/v1/localidades/aglomeracoes-urbanas/{aglomeracao-urbana} -->





No atualizarAnuncio eu tenho que por parecido na postagem é so entrar na postagem e ver como que faz 
(Eu nao fiz isso ainda!)
// ===================================================
// VALIDAÇÕES DE ANO (FABRICAÇÃO E MODELO)
// =================================================== 




















<!-- HOJE -->
1. FAZER O FECTH DESTAQUE CONFORME FALEI AQUI EM BAIXO

# Para o destaque eu posso fazer assim, eu posso fazer um script para carregar apenas um quantidade de objetos que eu quero, ja que eu tenho o banco de dados eu posso fazer isso, ai eu vejo se vai precisar um backend que retorna apenas alguns destaques e eu posso por para mudar de tantas em tantas horas ou se eu so coloco no meu fetch 

2. FAZER A LISTAGEM DE TODOS OS ANUNCIOS NO (TODOS OS ANUNCIO.HTML);

# USAR ESSA ESTRUTURA NOS 2 #
<!-- CARDS DOS ANUNCIOS -->
                <div class="anuncios-em-destaque">

                    <div class="container-imagem-do-anuncio">
                        <img class="imagem-do-anuncio" src="src/assets/img/Carro esportivo(R).png" alt="Foto anuncio">

                        <div class="salvar-anuncio-e-destaque">

                            <div class="destaque-anuncio">
                                <p>Destaque</p>
                            </div>

                            <div class="salvar-anuncio">
                                <span class="material-symbols-outlined">bookmark</span>
                            </div>

                        </div>
                        
                    </div>

                    <!-- descrição do anuncio -->
                    <div class="descricao-anuncio">

                        <div class="container-titulo-do-anuncio">
                            <h3>Yamaha Fazer 250</h3>
                        </div>

                        <div class="container-informacoes-do-anuncio">

                            <p class="informacao-anuncio">2022</p>

                            <p class="pontos-de-separacao">•</p>

                            <p class="informacao-anuncio">15.000km</p>

                            <p class="pontos-de-separacao">•</p>

                            <p class="informacao-anuncio">Flex</p>

                        </div>

                        <div class="container-estado">
                            <p>Estado: <strong class="estado">SP</strong></p>
                        </div>

                        <div class="container-preco">
                            <h2 class="preco">R$18.900</h2>
                        </div>

                        <div class="container-chamada-para-conversa">
                            <button type="submit" class="botao-conversar">
                                <span class="material-symbols-outlined">sms</span>
                                Conversar
                            </button>
                        </div>

                    </div>

                </div>