import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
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
      {infoList.map((info, index) => (
        <AlertDialog key={index}>
          <AlertDialogTrigger>
            <Card className={colors[index % colors.length]}>
              <div className='flex flex-row justify-between items-center'>
                <div className='flex flex-col'>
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
                  <CardAction className='flex items-center justify-end mt-4 hover:underline hover:cursor-pointer hover:bg-fundo'>
                    <ArrowUpRight className='w-8 h-8 rounded-full p-1 bg-dark text-primaria' />
                    <Button variant='ghost'>Saiba mais</Button>
                  </CardAction>
                </div>
                <div className='w-92'>imagem</div>
              </div>
            </Card>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{info.title}</AlertDialogTitle>
              <AlertDialogDescription>{info.description}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </div>
  );
}
