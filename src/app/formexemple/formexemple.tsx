"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Control,
  ControllerRenderProps,
  DefaultValues,
  FieldValues,
  useForm,
  useWatch,
  type Path,
  type PathValue,
  type Resolver,
} from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup } from "@radix-ui/react-dropdown-menu";
import { toast } from "sonner";

type FieldType =
  | "text"
  | "number"
  | "email"
  | "password"
  | "select"
  | "checkbox"
  | "radio"
  | "textarea"
  | "date"
  | "tel"
  | "url"
  | "time"
  | "zipcode"
  | "file";

type SelectOption = {
  label: string;
  value: string | number;
};
type FormFields<TValues extends FieldValues> = {
  name: Path<TValues>;
  label: string;
  type?: FieldType;
  defaultValue: PathValue<TValues, Path<TValues>>;
  placeholder?: string;
  description?: string;
  selectOptions?: SelectOption[];
  conditionToShow?: (values: TValues) => boolean;
};

type FormTypes<
  TSchema extends z.ZodObject<z.ZodRawShape>,
  TValues extends FieldValues = z.infer<TSchema>
> = {
  formSchema: TSchema;
  fields: FormFields<TValues>[];
  submitAction: string;
};

function convertValueToFieldType(value: string | boolean, type: FieldType) {
  switch (type) {
    case "number":
      return value === "" ? undefined : Number(value);
    case "checkbox":
      return Boolean(value);
    case "time":
      return value === "" ? undefined : value;
    case "date":
      return value === "" ? undefined : new Date(value as string);
    default:
      return value;
  }
}

function RenderField<TValues extends FieldValues>({
  campo,
  field,
}: {
  campo: FormFields<TValues>;
  field: ControllerRenderProps<TValues, Path<TValues>>;
}) {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    field.onChange(convertValueToFieldType(e.target.value, campo.type || "text"));
  };

  switch (campo.type) {
    case "textarea":
      return (
        <textarea
          placeholder={campo.placeholder || campo.label}
          {...field}
          onChange={handleChange}
        />
      );
    case "select":
      return (
        <Select onValueChange={field.onChange} defaultValue={field.value}>
          <SelectTrigger>
            <SelectValue placeholder={campo.placeholder || `Selecione ${campo.label}`} />
          </SelectTrigger>
          <SelectContent>
            {campo.selectOptions?.map((option) => (
              <SelectItem key={option.value} value={String(option.value)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    case "radio":
      return <RadioGroup {...field} />;
    case "checkbox":
      return (
        <>
          <Input
            type='checkbox'
            checked={Boolean(field.value)}
            onChange={(e) => field.onChange(e.target.checked)}
          />{" "}
          <label className='pl-2'>{campo.label}</label>
        </>
      );
    case "number":
      return (
        <Input
          type='number'
          placeholder={campo.placeholder || campo.label}
          onBlur={field.onBlur}
          onChange={(e) => {
            const val = e.target.value;
            field.onChange(val === "" ? undefined : Number(val));
          }}
          value={field.value ?? ""}
        />
      );

    case "file":
      return <Input type='file' onChange={(e) => field.onChange(e.target.files)} />;
    default:
      return (
        <Input
          type={campo.type || "text"}
          placeholder={campo.placeholder || campo.label}
          {...field}
          onChange={handleChange}
          value={field.value ?? ""}
        />
      );
  }
}

function ConditionalFormField<TValues extends FieldValues>({
  campo,
  control,
}: {
  campo: FormFields<TValues>;
  control: Control<TValues>;
}) {
  const formValues = useWatch({ control }) as TValues;

  const shouldShow = campo.conditionToShow ? campo.conditionToShow(formValues) : true;

  if (!shouldShow) {
    return null;
  }

  return (
    <FormField
      key={campo.name}
      control={control}
      name={campo.name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{campo.label}</FormLabel>
          <FormControl>
            <RenderField campo={campo} field={field} />
          </FormControl>
          {campo.description && <FormDescription>{campo.description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

export function ExempleForm<
  TSchema extends z.ZodObject<z.ZodRawShape>,
  TValues extends FieldValues
>({ formSchema, fields, submitAction }: FormTypes<TSchema, TValues>) {
  const form = useForm<TValues>({
    resolver: zodResolver(formSchema) as unknown as Resolver<TValues>,
    defaultValues: Object.fromEntries(
      fields.map((field) => [field.name, field.defaultValue])
    ) as DefaultValues<TValues>,
  });

  const onSubmit = (data: TValues) => {
    console.log("Form submitted successfully!", data);
    toast.success(`Form submitted successfully! ${JSON.stringify(data)}`);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
        {fields.map((campo) => (
          <ConditionalFormField key={campo.name} campo={campo} control={form.control} />
        ))}

        <Button type='submit'>{submitAction}</Button>
      </form>
    </Form>
  );
}
