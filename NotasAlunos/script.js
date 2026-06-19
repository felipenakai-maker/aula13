let notas = [];
function processarDados(){
    let aprovados = 0;
    let recuperacao = 0;
    let somaNotas = 0;
    for(let i = 0; i < notas.length; i++){
        if(notas[i] >= 7){
            aprovados++
        }
        else{
            recuperacao++
        }
        somaNotas += notas[i]
    }
    let media = somaNotas/notas.length;
    let resultado = document.getElementById("resultado")
    resultado.innerText = `Total de notas: ${notas.length}\n Aprovados: ${aprovados}\n Recuperações: ${recuperacao}\n Média da sala: ${media.toFixed(2)}`
}
function cadastroNota(){
    let input = document.getElementById("nota-input");
    let nota = parseFloat(input.value);
    if(nota >= 0 && nota <= 10 && !isNaN(nota)){
        notas.push(nota);
        input.value= ""
        processarDados()
    }
    else{
        alert("Digite uma nota entre 0 e 10.")
    }
} 