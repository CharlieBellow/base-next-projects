import logo from "@/../assets/foco-logo.jpeg";
import { InfoCards } from "@/app/components/InfoCards";
import { Button } from "@/components/ui/button";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Heder";
import { navLinksPublic } from "@/lib/constants";
import Image from "next/image";
import { Content } from "./components/Content";
import { SignInBeta } from "@/app/components/SignInBeta";
import { Faq } from "@/app/components/Faq";

export default function landingPage() {
  return (
    <div className='w-1/2 mx-auto'>
      <Header navLinksList={navLinksPublic} />
      <div className='flex flex-col md:flex-row items-center justify-center gap-8 mt-20'>
        <div className='flex flex-col gap-4'>
          <h1 className='text-3xl font-bold lg:text-5xl'>Faz Os COrres</h1>
          <p>
            Faz Os COrres é uma rede social focada em serviços e relações profissionais e sem deixar
            de lado o fator humano. Entre para a comunidade e dê o FOCO que você precisava na sua
            carreira.
          </p>
          <Button>Entrar para o Beta</Button>
        </div>
        <Image src={logo} alt='Logomarca de Faz os Corres' width={320} className='p-2' />
      </div>

      <Content />
      <div className="w-full items-center justify-center flex">print das telas

      <Image
        src=""
        alt='print das telas do Faz os Corres'
        width={320}
        className='p-2 justify-items-center'
        />
        </div>

      <InfoCards />
      <SignInBeta />
      <Faq />
      <Footer />
    </div>
  );
}
