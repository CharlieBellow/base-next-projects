import { Button } from "@/components/ui/button";
import Image from "next/image";
import foto from "@/../assets/foco-logo.jpeg";
import Link from "next/link";

export function SignInBeta() {
  return (
    <div className='bg-fundo/30 rounded-lg p-8 space-y-8'>
      <h4 className='font-bold text-lg'>Vamos Fazer isso acontecer</h4>
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2 items-center'>
        <p>Entre para o programa Beta e seja um dos primeiros a experimentar as novidades!</p>
        <Image src={foto} alt='Descrição da imagem' className='w-50 h-50 lg:w-80 lg:h-80' />
      </div>
      <Link href='https://forms.gle/tUHim27LHJKomuAh6' target='_blank' rel='noopener noreferrer'>
        <Button className='p-6'>Entrar para o Beta</Button>
      </Link>
    </div>
  );
}
