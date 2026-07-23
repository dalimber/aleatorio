/*Declarar e inicializar arreglo*/
let aleatorios=[];

function numeroAleatorio() 
{
    const inicio=1;
    const final=100;
    let random=0;
    random=Math.floor(Math.random() * (final - inicio + 1) + inicio);
    /*console.log(random);*/
    return random;
}

function generarAleatorios() 
{
    aleatorios=[];
    /*Recuperar valor ingresado por usuario*/
    let numeroCiclo=recuperarInt("CmpAleatorio");
    /*Inicializar for para generar numeros aleatorios*/
    if (numeroCiclo>=5&&numeroCiclo<=20) 
        {
        for (let index = 0; index < numeroCiclo; index++) 
            {
            let numeroRandom=numeroAleatorio();
            aleatorios.push(numeroRandom);
            }
            /*Mostrar el arreglo*/
            console.log(aleatorios);
            mostrarResultados(aleatorios);
        } 
    else {alert("¡El numero ingresado no es VALIDO!");return;}
}

function mostrarResultados(arregloNumeros) 
{
    /*Recuperar DIV  donde se ubica la tabla*/
    //let cmpTabla=document.getElementById("tablaDinamica");
    /*Declarar e inicializar variable que contiene esquema de tabla*/
    let contenidoTabla="<table><tr><th>NUMEROS</tr></th>";
    /*Variable para guardar valor de arreglo*/
    let numero;
    /*Inicializamos for para mostrar datos del arreglo*/
    for (let index = 0; index < arregloNumeros.length; index++) 
        {
            contenidoTabla+="<tr><td>";
            contenidoTabla+=aleatorios[index];
            contenidoTabla+="</td></tr>";
        }
        contenidoTabla+="</table>";
        return mostrarHtml("tablaDinamica",contenidoTabla);
}