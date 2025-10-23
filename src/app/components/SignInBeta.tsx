import { Button } from "@/components/ui/button";
import Image from "next/image";
import foto from "@/../assets/logo-foco.png";
import Link from "next/link";

export function SignInBeta() {
  return (
    <div className='bg-fundo/60 rounded-lg p-8 space-8'>
      <h4 className='font-bold text-lg lg:text-3xl'>Vamos Fazer isso acontecer?!</h4>
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2 items-center lg:text-xl'>
        <p>Entre para o programa Beta e seja um dos primeiros a experimentar as novidades!</p>
        <Image src={foto} alt='Descrição da imagem' className='w-auto rounded-lg lg:w-auto lg:h-auto' />
      </div>
      <Link href='https://forms.gle/tUHim27LHJKomuAh6' target='_blank' rel='noopener noreferrer'>
        <Button className='p-6 lg:text-2xl'>Entrar para o Beta</Button>
      </Link>
    </div>
  );
}
