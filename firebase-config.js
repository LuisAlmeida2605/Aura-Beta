// auth-google.js

// Inicializa o Provedor do Google
const provider = new firebase.auth.GoogleAuthProvider();
const auth = firebase.auth();

// Função que será chamada pelo botão no HTML
async function logarComGoogle() {
    try {
        const result = await auth.signInWithPopup(provider);
        const user = result.user;

        // Criar um nome de usuário baseado no nome do Google
        const username = user.displayName.split(' ')[0].toLowerCase() + Math.floor(Math.random() * 100);
        
        // Referência no banco de dados
        const userRef = db.collection('users').doc(username);
        const doc = await userRef.get();

        // Se o usuário não existir, criamos o perfil dele
        if (!doc.exists) {
            await userRef.set({
                u: username,
                email: user.email,
                pfp: user.photoURL,
                isPrime: false,
                p: "login_google" // senha fictícia para manter compatibilidade
            });
        }

        // Salva na sessão e entra no app
        localStorage.setItem('aura_user', username);
        alert(`Olá, ${user.displayName}!`);
        location.reload();

    } catch (error) {
        console.error("Erro ao logar:", error);
        alert("Erro na conexão com o Google.");
    }
}
