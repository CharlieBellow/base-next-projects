import logo from "@/../assets/logo-foco.png";
import telas from "@/../assets/telas.png";
import { Faq } from "@/app/components/Faq";
import HeaderItem from "@/app/components/HeaderItem";
import { InfoCards } from "@/app/components/InfoCards";
import { SignInBeta } from "@/app/components/SignInBeta";
import { Button } from "@/components/ui/button";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Heder";
import { navLinksPublic } from "@/lib/constants";
import Image from "next/image";
import { Content } from "./components/Content";
import Form from "@/app/formexemple/Form";

export default function landingPage() {


  return (
    <div className='lg:w-1/2 lg:mx-auto mx-4'>
      <Header navLinksList={navLinksPublic} />
      <div className='flex flex-col md:flex-row items-center justify-center gap-8 mt-20'>
        <div className='flex flex-col gap-4'>
          <h1 className='text-3xl font-bold lg:text-5xl'>Faz Os COrres</h1>
          <p>
            Faz Os COrres é uma rede social focada em serviços e relações profissionais e sem deixar
            de lado o fator humano. Entre para a comunidade e dê o FOCO que você precisava na sua
            carreira.
          </p>

          <Button className='w-1/2 p-6 hover:bg-fundo hover:text-black'>Entrar para o Beta</Button>
        </div>
        <Image src={logo} alt='Logomarca de Faz os Corres' width={320} className='p-2' />
      </div>

      <Content />
      <div className='w-full items-center justify-center flex rounded-lg'>
        <Image
          src={telas}
          alt='print das telas do Faz os Corres'
          width={500}
          className='p-2 justify-items-center w-full rounded'
        />
      </div>

      <InfoCards />
      <SignInBeta />
      <Faq />
      {/* TODO: adicionar form para a pessoa entrar em contato e dar dicas de como posso fazer o código */}
      <Form />
      <div className="bg-fundo rounded-lg p-4 space-y-7">

<HeaderItem title="Contribua conosco" description="Se você é desenvolvedor e gostaria de contribuir com o projeto, fique à vontade para nos enviar suas sugestões e melhorias!" />
     
      </div>
      <Footer />
    </div>
  );
}
