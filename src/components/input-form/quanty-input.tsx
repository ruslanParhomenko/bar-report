import { Controller, useFormContext } from "react-hook-form";

export const parseQty = (v: unknown) => {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
};

const formatQty = (v: unknown) => {
  const s = String(v ?? "").trim();
  return s === "" ? "" : parseQty(s).toFixed(4);
};

export function QuantityInput({
  fieldName,
  className,
}: {
  fieldName: string;
  className?: string;
}) {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={fieldName}
      render={({ field }) => (
        <input
          {...field}
          value={field.value ?? ""}
          inputMode="decimal"
          onChange={(e) =>
            field.onChange(e.target.value.replace(/[^0-9.,]/g, ""))
          }
          onBlur={() => {
            field.onChange(formatQty(field.value));
            field.onBlur();
          }}
          className={className}
        />
      )}
    />
  );
}
