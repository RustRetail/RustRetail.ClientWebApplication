import ProfileNavigationItem from "./ProfileNavigationItem";

const ProfileNavigation = () => {
  return (
    <section className="container rounded-xl shadow-xl p-4">
      <div className="flex flex-col">
        <ProfileNavigationItem label="Personal Information" />
        <ProfileNavigationItem label="Account Settings" />
      </div>
    </section>
  );
};

export default ProfileNavigation;
