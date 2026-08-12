function UsuarioLogado() {
 return <h1>Você está logado!</h1>;
}

function UsuarioDeslogado() {
 return <h1>Você não está logado!</h1>;
}
function Saudacao({ isLogado }) {
 return (
 <div>
 {isLogado ? <UsuarioLogado /> : <UsuarioDeslogado />}
 </div>
 );
}



export default Saudacao;