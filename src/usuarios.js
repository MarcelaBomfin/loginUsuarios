const usuarios = [

{
  id: "01",
  nome: "pedro silva",
  email: "pedro.silva",
  senha: "12345",
  expirado: true
},

{
  id: "02",
  nome: "marcela ramos",
  email: "marcela.ramos",
  senha: "030788",
  expirado: false
},

{
  id: "03",
  nome: "marcela elias ramos",
  email: "marcela.ramos",
  senha: "5698",
  expirado: false
},

{
  id: "04",
  nome: "juliana",
  email: "juliana.maia",
  senha: "1005",
  expirado: false
}

];

export function fazerLogin(email, senha) {
      
    for (let usuario of usuarios) {

        if (usuario.email === email) {
        
            if (usuario.expirado === true) {
                return 'Renove seu login';
            }

            if (usuario.senha === senha) {
                return 'Login realizado com sucesso';
            }

            return 'Senha incorreta';
        }
    }

    return 'Usuário não encontrado';
}