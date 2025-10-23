"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  // TODO: fazer a lista de perguntas para quebrar objeções

  // TODO: monitorar estados separadamente

  // TODO: quando open for true mudar a cor para primaria

  const faqList = [
    {
      question: "Para quem é o Faz os Corres?",
      answer:
        "Profissionais liberais, autônomos, freelancers, pequenos empresários e qualquer pessoa que busca serviços ou oportunidades de emprego.",
    },
    {
      question: "Como funciona",
      answer:
        "Crie um perfil, publique seus serviços ou ofertas de emprego, conecte-se com outros profissionais e clientes, e gerencie suas interações tudo em um só lugar.",
    },
    {
      question: "Como funciona o programa Beta?",
      answer:
        "O programa Beta permite que usuários selecionados testem novas funcionalidades antes do lançamento oficial.",
    },
    {
      question: "Quais são os benefícios de participar do Beta?",
      answer:
        "Participantes do Beta têm acesso antecipado a recursos e podem influenciar o desenvolvimento do produto.",
    },
    {
      question: "Como posso me inscrever?",
      answer: "Você pode se inscrever clicando no botão 'Entrar para o Beta' na página inicial.",
    },
  ];

  return (
    <div>
      <div className='flex gap-2 items-center'>
        <h3 className='md:text-3xl text-sm p-3 rounded-md bg-secundaria font-bold w-fit'>
          Perguntas Frequentes
        </h3>
        <div className='text-md '>Tire suas dúvidas e descubra se a FOCO é para você!</div>
      </div>
      <div className='flex flex-col gap-4 mt-4 mb-8 w-full items-start justify-baseline'>
        {faqList.map((item, index) => (
          <Accordion
            key={index}
            type='single'
            collapsible
            className='w-full hover:bg-secundaria rounded-lg px-8 border border-black shadow-md shadow-black '
          >
            <AccordionItem value={item.question} className='border-b border-muted/50 pb-4 mb-4 '>
              <AccordionTrigger className='text-md lg:text-3xl'>
                <div className='flex flex-row justify-center items-center'>
                  <div className='pr-4 font-bold lg:text-7xl text-4xl'>{index + 1}</div>
                  <div>{item.question}</div>
                </div>
              </AccordionTrigger>
              <AccordionContent className='flex flex-col gap-4 text-balance text-sm lg:text-base'>
                <div className='flex items-center justify-between border-b-1 border border-black' />
                <p>{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </div>
    </div>
  );
}
