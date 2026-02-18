// auth-google.js

// 1. Configurar o provedor
const provider = new firebase.auth.GoogleAuthProvider();

async function logarComGoogle() {
    try {
        // 2. Abrir o Pop-up
        const result = await firebase.auth().signInWithPopup(provider);
        const user = result.user;

        // 3. Criar um username único
        const username = user.displayName.split(' ')[0].toLowerCase() + Math.floor(Math.random() * 1000);
        
        // 4. Salvar no Firestore (Coleção 'users')
        await firebase.firestore().collection('users').doc(username).set({
            u: username,
            email: user.email,
            pfp: user.photoURL,
            isPrime: false,
            p: "google_login" // Senha padrão para logins sociais
        }, { merge: true });

        // 5. Salvar na sessão e entrar
        localStorage.setItem('aura_user', username);
        alert("Logado com sucesso!");
        location.reload();

    } catch (error) {
        console.error("Erro no Google Login:", error);
        alert("Erro ao logar: " + error.message);
    }
}
