type Props = {
  label: string;
  name: string;
  value?: string | null;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
};

const FormTextInput = ({
  label,
  name,
  value,
  onChange,
  disabled,
  required = true,
}: Props) => {
  return (
    <div className="mb-4 w-full flex flex-col lg:flex-row">
      <label className="p-2 lg:w-1/6 text-gray-700">{label}</label>
      <input
        type="text"
        name={name}
        value={value ?? ""}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-full w-full"
      />
    </div>
  );
};

export default FormTextInput;
