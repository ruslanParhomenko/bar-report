"use client";

import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useTheme } from "next-themes";

type Option = {
  value: string;
  label: string;
};

type Props = {
  fieldName: string;
  placeHolder?: string;
  data: string[] | Option[];
  disabled?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
};

function SelectFieldWithSearch({
  fieldName,
  placeHolder,
  data,
  disabled,
  className,
  onValueChange,
}: Props) {
  const { theme } = useTheme();
  const { control } = useFormContext();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const options = useMemo<Option[]>(
    () =>
      data.map((item) =>
        typeof item === "string" ? { value: item, label: item } : item,
      ),
    [data],
  );

  const filteredOptions = useMemo(() => {
    const query = search.toLowerCase();

    return options.filter((item) => item.label.toLowerCase().includes(query));
  }, [search, options]);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [open]);

  return (
    <Controller
      control={control}
      name={fieldName}
      render={({ field }) => {
        const selected = options.find(
          (item) => item.value === String(field.value ?? ""),
        );

        return (
          <FormField
            control={control}
            name={fieldName}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <button
                        ref={field.ref}
                        type="button"
                        className={cn(
                          "flex h-8 w-full items-center justify-between rounded-md border px-2",
                          field.value
                            ? "overflow-hidden border-0 text-ellipsis whitespace-nowrap"
                            : "",
                          className,
                          theme === "dark" ? "bg-background border-0" : "",
                        )}
                        disabled={disabled}
                      >
                        <span className="truncate">
                          {selected?.label || placeHolder}
                        </span>
                      </button>
                    </PopoverTrigger>

                    <PopoverContent className="w-full p-0">
                      <Command>
                        <CommandInput
                          ref={inputRef}
                          placeholder="Search..."
                          className="h-9"
                          value={search}
                          onValueChange={setSearch}
                          disabled={disabled}
                        />

                        <CommandList>
                          <CommandEmpty>No results found.</CommandEmpty>

                          <CommandGroup>
                            {filteredOptions.map((item) => (
                              <CommandItem
                                key={item.value}
                                value={item.label}
                                onSelect={() => {
                                  field.onChange(item.value);
                                  onValueChange?.(item.value);
                                  setOpen(false);
                                  setSearch(item.label);
                                }}
                              >
                                {item.label}

                                <Check
                                  className={cn(
                                    "ml-auto",
                                    field.value === item.value
                                      ? "opacity-100"
                                      : "opacity-0",
                                  )}
                                />
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
        );
      }}
    />
  );
}

export default SelectFieldWithSearch;
