"use client";
import { ExempleForm } from "@/app/formexemple/formexemple";
import z from "zod";

export default function Form() {
  const schema = z
    .object({
      username: z.string().min(2),
      email: z.email(),
      confirmEmail: z.email(),
      role: z.enum(["user", "admin", "moderator"]),
      age: z.number().min(0).nullable(),
      acceptTerms: z.boolean(),
      bio: z.string().optional(),
      empresa: z.string().optional(),
      motivo: z.string().optional(),
    })
    .refine(
      (data) => {
        // Se acceptTerms for true, bio é obrigatória
        if ((data.acceptTerms && !data.bio) || data?.bio?.trim() === "") {
          return false;
        }
        return true;
      },
      {
        message: "Biografia é obrigatória quando você aceita os termos",
        path: ["bio"], // Mostra o erro no campo bio
      }
    );
  return (
    // a ordem dos campos implica na ordem que eles vão aparecer na tela

    // TODO: adicionar opção de colocar grid layout para alguns campos selecionando quantas colunas quer e quantos inputs serão adicionados nesse grid. ex.: 3 colunas com 6 inputs ou 3 colunas 5 inputs (as duas iopções deveriam funcionar)
    <ExempleForm
      formSchema={schema}
      fields={[
        { name: "username", label: "Nome de usuário", defaultValue: "" },
        { name: "age", label: "Idade", defaultValue: null, type: "number" },
        { name: "acceptTerms", label: "Aceito os termos", defaultValue: false, type: "checkbox" },
        {
          name: "bio",
          label: "Biografia",
          defaultValue: "",
          description: "Obrigatorio se vc aceitar os termos",
          conditionToShow: (values) => values.acceptTerms === true,
        },
        {
          name: "role",
          label: "Função",
          type: "select",
          defaultValue: "user",
          selectOptions: [
            { label: "Usuário", value: "user" },
            { label: "Administrador", value: "admin" },
            { label: "Moderador", value: "moderator" },
          ],
        },
        { name: "email", label: "E-mail", type: "email", defaultValue: "" },

        {
          name: "empresa",
          label: "Empresa",
          type: "text",
          defaultValue: "",
          conditionToShow: (values) => values.role === "admin",
        },
        {
          name: "motivo",
          label: "Motivo",
          type: "textarea",
          defaultValue: "",
          conditionToShow: (values) => (values.age || 0) > 65,
        },
        {
          name: "confirmEmail",
          label: "Confirme o e-mail",
          type: "email",
          defaultValue: "",
          conditionToShow: (values) => !!values.email,
        },
      ]}
      submitAction='Enviar'
    />
  );
}
