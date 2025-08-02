import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { getUserProfile } from "../../features/users/api/getUserProfile";
import { useEffect, useState } from "react";
import { isValueResult } from "../../types/apiResult";
import type { UserProfileResponse } from "../../features/users/types";
import LoadingSpinner from "../../components/utils/LoadingSpinner";
import ProfileDetails from "../../features/users/components/profile/ProfileDetails";
import ProfileDetailsForm from "../../features/users/components/profile/ProfileDetailsForm";
import ProfileNavigation from "../../features/users/components/profile/profileNavigation/ProfileNavigation";

const Profile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userProfile, setUserProfile] = useState<UserProfileResponse | null>(
    null
  );
  const [isEditing, setIsEditing] = useState(false);
  const handleEditClick = () => setIsEditing(true);
  const handleCancelEdit = () => setIsEditing(false);

  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      setLoading(true);
      const result = await getUserProfile();
      if (isMounted) {
        setLoading(false);
        isValueResult(result)
          ? setUserProfile(result.data)
          : setError(result.detail);
      }
    };
    if (isAuthenticated) load();
    return () => {
      isMounted = false;
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <main>
        <h1>Please log in to view your profile</h1>
      </main>
    );
  }

  const handleSave = (updatedProfile: UserProfileResponse) => {
    setUserProfile(updatedProfile);
    setIsEditing(false);
  };

  return (
    <>
      <h1 className="text-center text-palette-1 text-3xl">User Profile</h1>
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">{error}</p>}
      <div className="lg:grid lg:grid-cols-4 gap-4 w-full ">
        <div className="col-span-1">
          <ProfileNavigation />
        </div>
        <div className="col-span-3">
          {userProfile &&
            (isEditing ? (
              <ProfileDetailsForm
                profile={userProfile}
                onCancel={handleCancelEdit}
                onSave={handleSave}
              />
            ) : (
              <ProfileDetails profile={userProfile} onEdit={handleEditClick} />
            ))}
        </div>
      </div>
    </>
  );
};

export default Profile;
