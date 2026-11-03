const selectEstado = document.getElementById("estado") as HTMLSelectElement;

function carregarEstados() {

    try {
      
        fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados", {
            method:"GET",
            headers: {
            "Content-Type": "application/json"
            }
        })
        .then((res) => res.json())
        .then((estado) => {

            estado.forEach((item: any) => {
                selectEstado.innerHTML += 
                `
                    <option value="${item.nome}">${item.nome}</option>
                `
            });

        });

        
    } catch (error) {
        return alert("Erro no servidor");
    };

};
carregarEstados();