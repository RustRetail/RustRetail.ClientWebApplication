import React, { useState } from "react";
import { Gender, type UserProfileResponse } from "../../types";
import Button from "../../../../components/utils/Button";
import FormTextInput from "../../../../components/form/FormTextInput";
import { updateUserProfile } from "../../api/updateUserProfile";
import { isResult } from "../../../../types/apiResult";

type Props = {
  profile: UserProfileResponse;
  onCancel: () => void;
  onSave: (updatedProfile: UserProfileResponse) => void;
};

const ProfileDetailsForm = ({ profile, onCancel, onSave }: Props) => {
  const [formData, setFormData] = useState({ ...profile });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    const result = await updateUserProfile({
      firstName: formData.firstName ?? "",
      lastName: formData.lastName ?? "",
      gender: formData.gender ?? "Other",
      bio: formData.bio ?? null,
      dateOfBirth: formData.dateOfBirth ?? null,
    });
    setSaving(false);
    if (isResult(result)) {
      onSave({ ...formData });
    } else {
      setError(result.detail);
    }
  };

  return (
    <form className="w-full rounded-xl shadow-xl p-6" onSubmit={handleSubmit}>
      <FormTextInput
        label="First Name:"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        disabled={saving}
        required
      />
      <FormTextInput
        label="Last Name:"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
        disabled={saving}
        required
      />
      <div className="mb-4 w-full flex flex-col lg:flex-row">
        <label className="p-2 lg:w-1/6 text-gray-700">Gender:</label>
        <select
          name="gender"
          value={formData.gender ?? ""}
          onChange={handleChange}
          className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-full w-full"
        >
          <option value="">Select Gender</option>
          <option value={Gender.Male}>{Gender.Male}</option>
          <option value={Gender.Female}>{Gender.Female}</option>
          <option value={Gender.Other}>{Gender.Other}</option>
        </select>
      </div>
      <div className="mb-4 w-full flex flex-col lg:flex-row">
        <label className="p-2 lg:w-1/6 text-gray-700">Biography:</label>
        <textarea
          value={formData.bio ?? ""}
          onChange={handleChange}
          name="bio"
          className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-xl w-full"
        />
      </div>
      <div className="mb-4 w-full flex flex-col lg:flex-row">
        <label className="p-2 lg:w-1/6 text-gray-700">Date of Birth:</label>
        <input
          type="date"
          value={formData.dateOfBirth ?? ""}
          onChange={handleChange}
          name="dateOfBirth"
          className="border p-2 border-palette-1 focus:border-transparent focus:outline-none focus:ring-2 rounded-full w-full"
        />
      </div>
      {error && <p className="text-red-500">{error}</p>}
      <div className="flex gap-4 justify-end">
        <Button
          label={saving ? "Saving..." : "Save"}
          type="submit"
          disabled={saving}
        />
        <Button
          label="Cancel"
          variant="secondary"
          onClick={onCancel}
          disabled={saving}
        />
      </div>
    </form>
  );
};

export default ProfileDetailsForm;
