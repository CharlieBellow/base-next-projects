

export default function Footer (){
 
    return (
      <div className='bg-primary mx-8 w-full h-32 rounded-t-3xl'>
        <div style={{ backgroundColor: "#9EABE2" }} className='p-4 text-white'>
          Teste DIRETO com style (deveria ser azul)
        </div>
        <div className='bg-blue-500 p-4 text-white'>Teste Tailwind azul padrão</div>
        <div className='bg-primaria p-4 text-white'>Teste sua cor primária</div>
        <div className="bg-test">teste</div>
        Footer
        <div className='bg-red-500 text-white p-4'>Teste vermelho padrão do Tailwind</div>
        <div className='bg-primaria text-white p-4'>Teste sua cor primária</div>
        <div className='bg-primaria text-white p-4 m-2'>Primária: #9EABE2</div>
        <div className='bg-secundaria text-white p-4 m-2'>Secundária: #CABBE9</div>
        <div className='bg-dark text-white p-4 m-2'>Dark: #191A23</div>
        <div className='bg-error text-white p-4 m-2'>Error: #D75847</div>
        <div className='bg-alert text-black p-4 m-2'>Alert: #FFC945</div>
        <div className='bg-alternative text-white p-4 m-2'>Alternative: #5C3BA1</div>
        <div className='text-text'>Texto na cor #666666</div>
      </div>
    );
  
}
