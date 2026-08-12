function ListaNomes() {
 const nomes = ['Maria', 'João', 'Pedro'];
 return (
 <ul>
 {nomes.map((nome, index) => (
 <li key={index}>{nome}</li>
 ))}
 </ul>
 );
}
export default ListaNomes;