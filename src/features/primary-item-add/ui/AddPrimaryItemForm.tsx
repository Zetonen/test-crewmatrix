"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Input,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui";
import {
  primaryItemFormSchema,
  usePrimaryItemsStore,
  type PrimaryItemFormData,
  type PrimaryItemUnit,
  DEFAULT_PRIMARY_ITEM_FORM_VALUES,
} from "@/entities/primary-item";

const ITEM_OPTIONS = ["Brick", "Wood", "Paint", "Flooring"] as const;
const UNIT_OPTIONS: PrimaryItemUnit[] = ["EACH", "SQ-M"];

export function AddPrimaryItemForm() {
  const addItem = usePrimaryItemsStore((state) => state.addItem);

  const form = useForm<PrimaryItemFormData>({
    resolver: zodResolver(primaryItemFormSchema),
    defaultValues: DEFAULT_PRIMARY_ITEM_FORM_VALUES,
  });

  const onSubmit = (data: PrimaryItemFormData) => {
    addItem({
      id: crypto.randomUUID(),
      ...data,
    });
    form.reset();
  };

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-2 md:flex-row md:items-start"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="itemName"
          render={({ field }) => (
            <FormItem className="flex flex-col w-full md:w-[280px]">
              <FormLabel>Select Item</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {ITEM_OPTIONS.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="unit"
          render={({ field }) => (
            <FormItem className="flex flex-col w-full md:w-[100px]">
              <FormLabel>Unit</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {UNIT_OPTIONS.map((unitOption) => (
                    <SelectItem key={unitOption} value={unitOption}>
                      {unitOption}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="laborUnitRate"
          render={({ field }) => (
            <FormItem className="flex flex-col w-full md:w-[200px]">
              <FormLabel>Enter Labor Unit Rate</FormLabel>
              <FormControl>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#101828]">
                    $
                  </span>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0"
                    className="pl-7"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value))}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 md:w-[80px] md:mt-[22px]"
        >
          Add Item
        </Button>
      </form>
    </Form>
  );
}
