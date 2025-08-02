type Props = {
  label: string;
};

const ProfileNavigationItem = (data: Props) => {
  return (
    <button className="my-2 pl-2 py-2 rounded-tr rounded-br text-palette-1 text-start hover:border-l-2 hover:bg-palette-2 hover:font-semibold">
      {data.label}
    </button>
  );
};

export default ProfileNavigationItem;
