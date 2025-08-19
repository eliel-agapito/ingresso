
function comprar(){
    let qtdPistaDisponivel = parseInt(document.getElementById('qtd-pista').textContent);    
    let qtdSuperiorDisponivel = parseInt(document.getElementById('qtd-superior').textContent);
    let qtdInferiorDisponivel = parseInt(document.getElementById('qtd-inferior').textContent);
    let area = document.getElementById('tipo-ingresso').value;    
    let qtdeSol = document.getElementById('qtd').value; 

   switch (area) {
    case 'pista':        
        if(qtdPistaDisponivel>0 && qtdeSol <= qtdPistaDisponivel ){
            document.getElementById('qtd-pista').textContent = qtdPistaDisponivel - qtdeSol;
        }else{
            alert(`Quantidade indisponível para ${area}!`);
        }                    
        break;

    case 'superior':
        if(qtdSuperiorDisponivel>0 && qtdeSol <= qtdSuperiorDisponivel){
            document.getElementById('qtd-superior').textContent = qtdSuperiorDisponivel - qtdeSol;
        }else{
            alert(`Quantidade indisponível para ${area}!`);
        }                    
        break;

    case 'inferior':
        if(qtdInferiorDisponivel>0 && qtdeSol <= qtdInferiorDisponivel){
            document.getElementById('qtd-inferior').textContent = qtdInferiorDisponivel - qtdeSol;
        }else{
            alert(`Quantidade indisponível para ${area}!`);
        }                    
        break;    
    default:
        break;
   }
 document.getElementById('qtd').value = "";  
}

