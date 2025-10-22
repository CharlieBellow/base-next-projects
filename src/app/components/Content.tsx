import googlemeunegocio from "@/../assets/servicos/googlemeunegocio.png";
import linkedin from "@/../assets/servicos/linkedin.jpg";
import reddit from "@/../assets/servicos/reddit.png";
import tinder from "@/../assets/servicos/tinder.png";
import uber from "@/../assets/servicos/uber.png";
import Image from "next/image";

export function Content() {
  const listServices = [
    { name: "Linkedin", href: linkedin },
    { name: "Google Meu Negócio", href: googlemeunegocio },
    { name: "Uber (de serviços)", href: uber },
    { name: "Reddit", href: reddit },
    { name: "Tinder/Grindr (de Serviços e Empregos)", href: tinder },
  ];
  return (
    <div className='flex flex-col items-center m-5'>
      <h2 className="text-xl font-bold">Você terá tudo isso junto:</h2>
      <div className='flex flex-col gap-2 md:flex-row md:gap-8 mt-4'>
        {listServices.map((service) => (
          <Image
            key={service.name}
            src={service.href}
            alt={service.name}
            width={130}
            height={100}
          />
        ))}
      </div>
    </div>
  );
}
