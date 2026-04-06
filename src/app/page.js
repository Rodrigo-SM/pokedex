import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (


<div>

<div className="Card1">
    
  
    {/* Conteúdo do card */}
    <h2 style={{color:'#dfbf0a'}}>Bem-Vindo ao Mundo pokemon!</h2>
    <p style={{color:'black'}}>Principais notícias, informações e curiosidades são aqui mesmo!!!</p>
 

    <img src='pikachu.png'
    style={{marginLeft:"40%", marginTop:"8%", height:"20rem"}}
    />



</div>


</div>

  );
}
