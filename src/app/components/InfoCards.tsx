import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { infoList } from "@/Utils/lists/infoList";

import { Card, CardAction } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function InfoCards() {
  const colors = ["bg-fundo", "bg-primaria", "bg-dark"];
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 p-4'>
      {infoList.map((info, index) => {
        const Icon = info.icon;
        return (
          <AlertDialog key={index}>
            <AlertDialogTrigger>
              <Card className={cn("p-6", colors[index % colors.length])}>
                <div className='flex flex-col justify-between items-center'>
                  <div className='flex flex-col lg:flex-row lg:items-start '>
                    <h3
                      className={cn(
                        "text-lg font-semibold text-start text-ellipsis overflow-hidden whitespace-nowrap p-1 rounded-md",
                        index % colors.length == 2 ? " bg-fundo" : "",
                        index % colors.length == 1 ? " bg-fundo" : "",
                        index % colors.length == 0 ? " bg-primaria" : ""
                      )}
                    >
                      {info.title}
                    </h3>
                    <div className='w-fit flex justify-center items-center'>
                      <div className='w-24 h-24 bg-white [border-radius:70%_40%_50%_60%/60%_50%_40%_50%] relative'>
                        <Icon className='size-8 absolute top-50% left-50% transform translate-x-8 translate-y-8' />
                      </div>
                    </div>
                  </div>
                  <CardAction className='flex items-center justify-end mt-4 hover:underline hover:cursor-pointer '>
                    <ArrowUpRight className='w-8 h-8 rounded-full p-1 bg-dark text-primaria' />
                    <Button
                      variant='ghost'
                      className={cn(
                        "text-lg font-semibold text-start text-ellipsis overflow-hidden whitespace-nowrap p-1 rounded-md ",
                        index % colors.length == 2 ? " bg-fundo hover:bg-fundo/80" : "",
                        index % colors.length == 1 ? " bg-fundo hover:bg-fundo/80" : "",
                        index % colors.length == 0 ? " bg-primaria hover:bg-primaria/70" : ""
                      )}
                    >
                      Saiba mais
                    </Button>
                  </CardAction>
                </div>
              </Card>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{info.title}</AlertDialogTitle>
                <AlertDialogDescription>{info.description}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                {/* <AlertDialogCancel>Cancel</AlertDialogCancel> */}
                <AlertDialogAction>Fechar</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        );
      })}
    </div>
  );
}
