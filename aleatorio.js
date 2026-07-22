function numeroAleatorio() 
{
    const inicio=1;
    const final=100;
    let random=0;
    random=Math.floor(Math.random() * (final - inicio + 1) + inicio);
    console.log(random);
    
}