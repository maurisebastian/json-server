const url =  'http://localhost:4000/clientes';

export async function getclientes(){
    try{
        const resultado = await fetch(url, { method: 'GET'});
        const clientes = await resultado.json();

        return clientes;

    }catch(error){
        console.log(error);
    }
}

export async function postclientes(cliente) {
    try{
        await fetch(url,
        {    
            method: 'POST',
            body: JSON.stringify(cliente),
            headers:{'content-type': 'application/json'}
           
           
        })

       // window.location.href = 'index.html'

    }catch(error){
        console.log(error);
    }
}

export async function deleteclientes(id){
  try{
     await fetch(`${url}/${id}`,{ method : 'DELETE'})
     

  }catch(error){
    console.log(error);
  }

}
