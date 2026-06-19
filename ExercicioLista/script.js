let nomes = [];
let precos = [];

function processarDados(){
    let conta = 0;
    for(let i = 0; i < precos.length; i++){
        conta += precos[i]
        if(conta >= 200){
           conta = conta - (conta*0.10)
        }
        let resultado = document.getElementById("resultado")
        resultado.innerText = `O preço total é de: ${conta} \n E os produtos são: ${nomes.join(", ")}`
     }
}

function fazerLista(){
    let inputP = document.getElementById("precos");
    let preco = parseFloat(inputP.value);
    if(!isNaN(preco)){
        precos.push(preco);
        inputP.value= ""
    }
    else{
         alert("Digite o preço do produto.")
    }

    let input = document.getElementById("produtos");
    let nomeProduto = input.value;
    if(nomeProduto != ""){
        nomes.push(nomeProduto);
        input.value = "";
        input.focus();
    }
    else{
        alert("Digite o nome do produto.")
    }
    processarDados()
} 