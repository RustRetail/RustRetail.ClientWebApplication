import Button from "../../../../components/utils/Button";
import { formatDate } from "../../../../utils/datetimeUtil";
import type { UserProfileResponse } from "../../types";
import ProfileDetailField from "./ProfileDetailField";

type Props = {
  profile: UserProfileResponse | null;
  onEdit?: () => void;
};

const ProfileDetails = ({ profile, onEdit }: Props) => {
  return (
    <div className="w-full rounded-xl shadow-xl p-6">
      <ProfileDetailField label="First Name:" value={profile?.firstName} />
      <ProfileDetailField label="Last Name:" value={profile?.lastName} />
      <ProfileDetailField label="Gender:" value={profile?.gender} />
      <ProfileDetailField label="Biography:" value={profile?.bio} />
      <ProfileDetailField
        label="Date of Birth:"
        value={profile?.dateOfBirth ? formatDate(profile?.dateOfBirth) : null}
      />
      {onEdit && (
        <div className="flex gap-4 justify-end">
          <Button label="Edit Profile" variant="primary" onClick={onEdit} />
        </div>
      )}
    </div>
  );
};

export default ProfileDetails;
