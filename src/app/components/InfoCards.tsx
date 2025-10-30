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
              <Card className={cn("p-6 cursor-pointer", colors[index % colors.length])}>
                <div className='flex flex-col  items-start'>
                  <div className='flex flex-col lg:flex-row items-start gap-2 w-full justify-between'>
                    <h3
                      className={cn(
                        "md:text-lg text-sm font-semibold text-start  line-clamp-5   overflow-hidden  p-1 rounded-md ",
                        index % colors.length == 2 ? " bg-fundo" : "",
                        index % colors.length == 1 ? " bg-fundo" : "",
                        index % colors.length == 0 ? " bg-primaria" : ""
                      )}
                    >
                      {info.title}
                    </h3>

                    <div className='lg:w-24 lg:h-24 w-16 h-16 bg-white [border-radius:28%_72%_70%_30%/30%_35%_65%_70%]'>
                      <Icon className='size-6 lg:size-8 top-50% left-50% transform translate-x-5 translate-y-5 lg:translate-x-7 lg:translate-y-8' />
                    </div>
                  </div>
                  <CardAction className='flex flex-col lg:flex-row lg:items-center justify-end mt-4 hover:underline hover:cursor-pointer gap-1'>
                    <ArrowUpRight
                      className={cn(
                        "w-8 h-8 rounded-full p-1 bg-dark text-primaria",
                        index % colors.length == 2 ? " bg-fundo" : "",
                        index % colors.length == 1 ? " bg-fundo " : ""
                      )}
                    />
                    <Button
                      variant='ghost'
                      className={cn(
                        "font-semibold text-start text-ellipsis overflow-hidden whitespace-nowrap p-4 rounded-md hover:bg-transparent md:text-lg text-sm",
                        index % colors.length == 2 ? " text-white hover:text-fundo/80 " : "",
                        index % colors.length == 1 ? " text-black hover:text-fundo/80" : "",
                        index % colors.length == 0 ? " text-primaria hover:text-primaria/70" : ""
                      )}
                    >
                      Saiba mais
                    </Button>
                  </CardAction>
                </div>
              </Card>
            </AlertDialogTrigger>
            <AlertDialogContent
              className={cn(
                index % colors.length == 2 ? " bg-black text-white" : "",
                index % colors.length == 1 ? " bg-primaria text-black" : "",
                index % colors.length == 0 ? " bg-fundo text-black" : ""
              )}
            >
              <AlertDialogHeader>
                <AlertDialogTitle>{info.title}</AlertDialogTitle>
                <AlertDialogDescription
                  className={cn(
                    index % colors.length == 2 ? " bg-black text-white" : "",
                    index % colors.length == 1 ? " bg-primaria text-black" : "",
                    index % colors.length == 0 ? " bg-fundo text-black" : ""
                  )}
                >
                  {info.description}
                </AlertDialogDescription>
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
