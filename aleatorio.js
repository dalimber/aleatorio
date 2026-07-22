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
    /*Declarar e inicializar arreglo*/
    let aleatorios=[];
    /*Recuperar valor ingresado por usuario*/
    let numeroCiclo=recuperarInt("CmpAleatorio");
    /*Inicializar for para generar numeros aleatorios*/
    for (let index = 0; index < numeroCiclo; index++) 
        {
        let numeroRandom=numeroAleatorio();
        aleatorios.push(numeroRandom);
        }
    /*Mostrar el arreglo*/
    console.log(aleatorios);
    
}