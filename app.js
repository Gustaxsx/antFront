'use strict'

/*********************************************************************************************************************************
 * Objetivo: EndPoints referente a API de estados e cidades 
 * Data: 15/09/2025
 * Autor: Gustavo Mathias
 * Versão: 1.0
 * 
 * Observações: Instalação do Express, Cors, Body-Parser 
 * npm install express     --save
 * npm install cors        --save
 * npm install body-parser --save
 *********************************************************************************************************************************/

//Impor dependencias da API 
const express        = require ('express')       //Responsavel pela API
const cors           = require ('cors')          //Responsavel pelas permissoes do API (APP)
const bodyParser     = require ('body-parser')   //Responsavel por gerenciar a chegada dos dados da API com front


const dados          = require ('./modulo/funcoes.js') //Import do arquivo de funcoes

//Retorna a porta do servidor atual ou colocamos uma porta local 
const PORT = process.PORT || 8080

//Criando uma instancia de uma classe do express
const app = express()

//Configuração de permissões
app.use((request, response, next)=>{
response.header('Access-Control-Allow-Origin', '*')     // O '*' diz qual servidor pode acessar a API 
response.header('Access-Control-Allow-Methods', 'GET')  // Quais verbos (metodos) podem acessar a API

//Carrega as configurações do CORS da API
app.use(cors())
next() //Proximo, carregar os proximos EndPoints

})

//request -> chegada de dados na API
//response -> retorna de dados da API (retorno)

//EndPoints
app.get('/v1/estados', function(request, response){

    //Pesquisa na função de estados 
    let estados = dados.getAllEstados()

    //Retorna o status code
    response.status(estados.status_code)

    //Retorna o JSON
    response.json(estados)
})

app.get('/v1/estados/:uf', function(request, response){
    let sigla = request.params.uf
    
    //Pesquisa na função de estados 
    let estado = dados.getEstadoBySigla(sigla)

    //Retorna o status code
    response.status(estado.status_code)

    //Retorna o JSON
    response.json(estado)
})

app.get('/v1/estados/capital/:uf', function(request, response){
    
    let sigla = request.params.uf
   //Pesquisa na função de estados
   let capital = dados.getCapitalBySigla(sigla)

   //Retorna o status code
   response.status(capital.status_code)

    //Retorna o JSON
    response.json(capital)
})

app.get('/v1/estados/regiao/:id', function(request, response){

 
})

app.get('/v1/estados/cidades', function(request, response){


})


//Start do servidor
app.listen(PORT, function(){
    console.log('API aguardando requisições.... ')
})
