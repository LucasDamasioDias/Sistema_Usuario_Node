rodando = true;
const prompt = require('prompt-sync')(); 
const fs = require('fs');
const bcrypt = require("bcryptjs");
let usuarios = [];
let isAdmin = true;


function registrar(){    
    try{
        let nome = prompt('Insira o nome do usuário:');
        if (!nome){
            console.log("O nome não pode ser vazio!");
            return
        };

        let email = prompt('Insira o e-mail do usuário:');
        if (!email.includes("@")){
            console.log("O e-mail precisa conter @!");
            return
        };

        if (usuarios.some(u => u.email === email)) {
            console.log("Este e-mail já foi usado!");
            return;
        };

        let senha = prompt('Insira a senha do usuário:');
        if (senha.length < 4){
            console.log("A senha de ter no mínimo 4 carácteres!");
            return
        };
        
        let hash = bcrypt.hashSync(senha, 10);
        let usuario = { nome, email, senhaHash: hash };
        usuarios.push(usuario);

        console.log("Usuário registrado com sucesso!");
    } catch(e){
        console.log(e);
    }
};

function login() {
    let emailDigitado = prompt('Digite o e-mail do usuário:');
    let senhaDigitada = prompt('Digite a senha do usuário:');    
    let usuario = usuarios.find(u => u.email === emailDigitado);

    if (!usuario) {
        console.log("Usuário não encontrado!");
        return;
    }
  
    if (bcrypt.compareSync(senhaDigitada, usuario.senhaHash)) {
        console.log("Login efetuado com sucesso!");
    } else {
        console.log("Senha incorreta!");
    }
};

function listarUsuarios(){
    if (usuarios.length === 0) {
    console.log("Nenhum usuário cadastrado.");
    return;
    };

     usuarios.forEach((u, i) => {
     console.log(`${i} - ${u.nome} - ${u.email}`);
    });
};

function removerUsuario(){
    if (usuarios.length === 0) {
    console.log("Nenhum usuário cadastrado.");
    return;
    };
    
    let email = prompt('Digite o e-mail do usuário a ser excluído:');
    let indice = usuarios.findIndex(u => u.email === email);
    
    if (indice === -1) {
    console.log("Usuário não encontrado!");
    return;
    };

    usuarios.splice(indice, 1);
    console.log("Usuário removido!");; 
};

function importar_lista() {
     try {
         const data = fs.readFileSync('usuarios.json', 'utf8');
         usuarios = JSON.parse(data); 
         console.log("Lista importada com sucesso!"); 
        } catch (error) {
             console.log("Erro ao importar:", error.message); 
            } 
        }; 
        
function exportar_lista() {
     try {
         fs.writeFileSync('usuarios.json', JSON.stringify(usuarios, null, 2));
         console.log("Lista exportada com sucesso!"); 
        } catch (error) {
             console.log("Erro ao exportar:", error.message); 
            } 
        };

function menu(){
     console.log("Escolha uma das opções a seguir: "); 
     console.log("1 - Registrar usuário."); 
     console.log("2 - Para fazer login."); 
     console.log("3 - Listar usuários (admin)."); 
     console.log("4 - Para remover por usuário."); 
     console.log("5 - Exportar JSON."); 
     console.log("6 - Importar JSON."); 
     console.log("7 - Para sair.");    
     let opcao = Number(prompt()); 
     return opcao; 
    } 
    
while(rodando){
    try{
        switch(menu()){
            case 1: 
                registrar(); 
                break; 
            case 2: 
                login();
                break; 
            case 3:
                if (!isAdmin) {
                    console.log("Acesso negado. Apenas administradores.");
                    break;
                }
                listarUsuarios();
                break;
            case 4:
                if (!isAdmin) {
                    console.log("Acesso negado. Apenas administradores.");
                    break;
                }
                removerUsuario();
                break;
            case 5: 
                exportar_lista(); 
                break;                      
            case 6: 
                importar_lista(); 
                break;
            case 7: 
                rodando = false; 
                console.log("Encerrando..."); 
                break;  
            default:
                console.log("Opção inválida!"); 
            } 
        } catch(e){ 
            console.log("Digite uma opção válida!") 
    }; 
};