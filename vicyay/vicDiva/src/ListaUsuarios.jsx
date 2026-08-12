function ListaUsuarios() {
const usuarios = [
{ id: 1, nome: "Mariajanaina" },
{ id: 2, nome: "Joãocancas" },
{ id: 3, nome: "Pedropedras" },
];
return (
<ul>
{usuarios.map((usuario) => (
<li key={usuario.id}>{usuario.nome}</li>
))}
</ul>
);
}
export default ListaUsuarios;