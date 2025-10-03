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

import {Card, CardAction} from "@/components/ui/card";

export function InfoCards() {
  return (
    <div className="">
      {infoList.map((info, index) => (
        <AlertDialog key={index}>
          <AlertDialogTrigger>
            <Card className={index % 2 === 0 ? "bg-primaria" : "bg-fundo"}>
              {info.title}
              <CardAction>
              <Button>Saiba mais</Button>
              </CardAction>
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
