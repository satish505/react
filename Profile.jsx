import React, { useState } from "react";
import "./Profile.css";
import InputField from "../components/InputField";
import defaultProfile from "../assets/profile.jpg";

const Profile = () => {
  const initialData = {
    fullName: "satish b",
    email: "usb@gmail.com",
    phone: "99123456",
    location: "Hyderabad",
    jobTitle: "Frontend Developer",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [image, setImage] = useState(defaultProfile);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImage = (e) => {
    if (e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const validate = () => {
    let temp = {};

    if (!formData.fullName.trim())
      temp.fullName = "Full Name is required";

    if (!formData.email.trim())
      temp.email = "Email is required";

    if (!formData.phone.trim())
      temp.phone = "Phone Number is required";

    if (!formData.location.trim())
      temp.location = "Location is required";

    if (!formData.jobTitle.trim())
      temp.jobTitle = "Job Title is required";

    if (
      formData.newPassword &&
      formData.newPassword !== formData.confirmPassword
    ) {
      temp.confirmPassword = "Passwords do not match";
    }

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      setSuccess("Profile updated successfully!");

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    }
  };

  const handleCancel = () => {
    setFormData(initialData);
    setErrors({});
    setSuccess("");
    setImage(defaultProfile);
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-header">
          <img src={image} alt="Profile" />

          <label className="upload-btn">
            Upload Photo
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleImage}
            />
          </label>
        </div>

        <div className="form-section">
          <h2>Personal Information</h2>

          <InputField
            label="Full Name"
            required
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <p className="error">{errors.fullName}</p>}

          <InputField
            label="Email Address"
            type="email"
            required
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <InputField
            label="Phone Number"
            required
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}

          <InputField
            label="Location"
            required
            name="location"
            value={formData.location}
            onChange={handleChange}
          />
          {errors.location && <p className="error">{errors.location}</p>}

          <InputField
            label="Job Title"
            required
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
          />
          {errors.jobTitle && <p className="error">{errors.jobTitle}</p>}

          <h2>Change Password</h2>

          <InputField
            label="Current Password"
            type="password"
            name="currentPassword"
            value={formData.currentPassword}
            onChange={handleChange}
          />

          <InputField
            label="New Password"
            type="password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleChange}
          />

          <InputField
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}

          <div className="button-group">
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>

            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>

          {success && <p className="success">{success}</p>}
        </div>

      </div>
    </div>
  );
};

export default Profile;