
"use client";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";

export function Faq() {
  // TODO: fazer a lista de perguntas para quebrar objeções

  const faqList = [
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

   const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <h3 className='md:text-3xl text-sm p-3 rounded-md bg-secundaria font-bold w-fit'>
        Perguntas Frequentes
      </h3>
      <div className='flex flex-col gap-4 mt-4 mb-8 w-full items-start justify-baseline'>
        {faqList.map((item, index) => (
          <Collapsible key={index }
            open={isOpen}
            onOpenChange={setIsOpen}
            className='flex w-[350px] flex-col gap-2'
          >
            <div className='flex items-center justify-between gap-4 px-4'>
              <h4 className='text-sm font-semibold'>{item.question}</h4>
              <CollapsibleTrigger asChild>
                <Button variant='ghost' size='icon' className='size-8'>
                  {isOpen ? <ChevronUp /> : <ChevronDown />}
                  <span className='sr-only'>Toggle</span>
                </Button>
              </CollapsibleTrigger>
            </div>
          
            <CollapsibleContent className='flex flex-col gap-2'>
              <div className='rounded-md border px-4 py-2 font-mono text-sm'>{item.answer}</div>
           
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
