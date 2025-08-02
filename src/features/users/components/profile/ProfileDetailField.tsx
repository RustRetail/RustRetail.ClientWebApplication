type Props = {
  label: string;
  value?: string | null;
};

const ProfileDetailField = ({ label, value }: Props) => {
  return (
    <div className="mb-4 flex flex-col lg:flex-row w-full">
      <label className="block text-gray-700 p-2 lg:w-1/6">{label}</label>
      <p className="text-palette-1 font-semibold p-2">{value || "N/A"}</p>
    </div>
  );
};

export default ProfileDetailField;
