/*********************************************************************************************************************************
 * Objetivo: Arquivo de funcoes para gerenciar a API de estados e cidades 
 * Data: 15/09/2025
 * Autor: Gustavo Mathias
 * Versão: 1.0
 * 
 *********************************************************************************************************************************/
const MESSAGE_ERROR = {status: false, status_code: 500, development: 'Gustavo Mathias'}

//Import do arquivo de dados (estados e cidades)
const dados = require ('./estados_cidades.js')

//Retorna todos os estados
const getAllEstados = function(){

    let message = {status: true, status_code: 200, development: 'Gustavo Mathias', uf : []}


//Percorrer o array de estados e retornar apenas as siglas
dados.listaDeEstados.estados.forEach(function (item){
    message.uf.push(item.sigla)
})

//Para adicionar um elemento novo no JSON
message.quantidade = message.uf.length

//Para remover um atributo do JSON
//delete message.status
//Para remover um elemento do array
//message.uf.pop()

if(message.uf.length > 0)
    return message //Verdadeira 200

else
    return MESSAGE_ERROR //Falsa 500
}

//Retorna um estado pesquisando pela sigla
const getEstadoBySigla = function(sigla){
    let message = {status: true, status_code: 200, development: 'Gustavo Mathias', estado : []}

    //Percorrer o array de estados e retornar apenas as siglas
    dados.listaDeEstados.estados.forEach(function (item){
        if(item.sigla == sigla.toUpperCase()){
            message.estado = item
           
            delete message.estado.cidades
            
        }
    })

    //Para adicionar um elemento novo no JSON
    if(Object.keys(message.estado).length > 0)
        return message //Verdadeira 200
    
    else
        return MESSAGE_ERROR //Falsa 500

}

//Retorna a capital do estado pesquisando pela sigla
const getCapitalBySigla = function(sigla){
    let message = {status: true, status_code: 200, development: 'Gustavo Mathias', capital : []}

    //Percorrer o array de estados e retornar apenas as siglas
    dados.listaDeEstados.estados.forEach(function (item){
        if(item.sigla == sigla.toUpperCase()){
            message.uf        =  item.sigla
            message.descricao =  item.nome
            message.capital   =  item.capital
           
        }
    })

    //Para adicionar um elemento novo no JSON
    if(message.capital.length > 0)
        return message //Verdadeira 200
    
    else
        return MESSAGE_ERROR //Falsa 500
    

}

//Retorna uma lista de estados pesquisando por regiao
const getEstadosByRegiao = function(regiao){
    let message = {status: true, status_code: 200, development: 'Gustavo Mathias', estados : []}


}

//Retorna uma lista de estados referente as capitais do pais 
const getVerifyCapitalDoPais = function(){

}

//Retorna uma lista de cidades pesquisando pela sigla do estado 
const getCidadesBySigla = function(sigla){

}

module.exports = {
    getAllEstados,
    getEstadoBySigla,
    getCapitalBySigla,
    getEstadosByRegiao

}