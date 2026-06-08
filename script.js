let hora = new Date().getHours();

function horas(){

    if(hora > 12 && hora < 18) {
        alert("boa tarde!!!!")

    }else if ( hora > 4 && hora < 12) {
        alert("bom diaa!!!!!")

    }else if ( hora > 18 && hora < 4 )
    alert("boa noite!!!!")

}