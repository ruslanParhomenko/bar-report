import { Controller, useFormContext } from "react-hook-form";

export const parseQty = (v: unknown) => {
  const n = parseFloat(String(v ?? "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
};

export function QuantityInput({
  fieldName,
  className,
  numberOfDecimals = 4,
}: {
  fieldName: string;
  className?: string;
  numberOfDecimals?: number;
}) {
  const { control } = useFormContext();

  const formatQty = (v: unknown) => {
    const s = String(v ?? "").trim();
    return s === "" ? "" : parseQty(s).toFixed(numberOfDecimals);
  };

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
