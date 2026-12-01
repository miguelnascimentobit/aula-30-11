async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios",
        {
            method: "POST",

            headers: {
                "content-type": "application/json"

            },
            body: JSON.stringify(data)
        });
    return RESPONSE

}


let form = document.querySelector("form")

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form)

    let nome = dados.get("nome") || ""
    let email = dados.get("email") || ""
    let senha = dados.get("senha") || ""



    if (nome.trim() === "" || email.trim() === "" || senha.trim() === "") {
       alert("Não pode enviar em branco")
        return;
    }
    else if (senha.length > 8) {
       alert("Senha muito extensa!")
        return;
    }


    let sendData = {
        id: crypto.randomUUID(),
        nome: nome,
        email: email,
        senha: senha,
    }

    if (await create(sendData)) {
        alert("Dados enviados com sucesso")
    }
})