import { Button } from '@/components/ui/button';
import Header from '@/components/ui/Heder'
import { navLinksPublic } from "@/lib/constants";
import logo from "@/../assets/foco-logo.jpeg";
import Image from "next/image";
import Footer from '@/components/ui/Footer';

export default function landingPage() {
  return (
    <div className='w-1/2 mx-auto'>
      <Header navLinksList={navLinksPublic} />
      <div className='flex flex-col md:flex-row items-center justify-center gap-8 mt-20'>
        <div className='flex flex-col gap-4'>
          
      <h1 className="text-3xl font-bold lg:text-5xl">Faz Os COrres</h1>
      <p>
        Faz Os COrres é uma rede social focada em serviços e relações profissionais e sem deixar de
        lado o fator humano. Entre para a comunidade e dê o FOCO que você precisava na sua carreira.
      </p>
      <Button>Entrar para o Beta</Button>
        </div>
        <Image src={logo} alt='Logomarca de Faz os Corres' width={320} className='p-2' />
      </div>
      <Footer/>
    </div>
  );
}

