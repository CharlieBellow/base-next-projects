import Image from "next/image";


export default function Footer (){
 
    return (
      <div className='bg-dark text-white w-full  rounded-t-3xl p-8'>
        <div className='flex items-start justify-between p-8'>
          <Image src='/logo.svg' alt='Logo' width={100} height={100} />
          <div>navlinks</div>

          <div>redes sociais</div>
        </div>
        

        <p className='font-bold bg-secundaria rounded-lg text-black w-fit p-2'>Contate-nos: </p>
        <div>Email: info@positivus.com</div>
        <div>Phone: 555-567-8901</div>
        <div>Address: 1234 Main St Moonstone City, Stardust State 12345</div>
        <div className='flex items-center justify-between border-b-1 border border-white' />
        <div>© 2023 Positivus. All Rights Reserved.</div>
        <div>Privacy Policy</div>
      </div>
    );
  
}
