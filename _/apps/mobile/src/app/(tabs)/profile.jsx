import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  ActivityIndicator,
  Platform,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Camera, Check, X } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from "@expo-google-fonts/plus-jakarta-sans";
import useUser from "@/utils/auth/useUser";
import { useAuthModal } from "@/utils/auth/store";

export default function Profile() {
  const insets = useSafeAreaInsets();
  const { user, loading: userLoading } = useUser();
  const { open: openAuthModal } = useAuthModal();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [screenName, setScreenName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [dobVisible, setDobVisible] = useState(false);
  const [gender, setGender] = useState("Male");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      loadProfile();
    } else if (!userLoading) {
      setLoading(false);
    }
  }, [user, userLoading]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/profile", {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to load profile");
      }

      const data = await response.json();
      if (data.profile) {
        setProfile(data.profile);
        populateFormFields(data.profile);
      }
    } catch (error) {
      console.error("Error loading profile:", error);
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const populateFormFields = (profileData) => {
    setName(profileData.name);
    setScreenName(profileData.screen_name);

    // Convert YYYY-MM-DD to MM-DD-YYYY for display
    const dbDate = profileData.date_of_birth;
    if (dbDate) {
      const [year, month, day] = dbDate.split("-");
      setDateOfBirth(`${month}-${day}-${year}`);
    }

    setDobVisible(profileData.dob_visible);
    setGender(profileData.gender);
    setAvatarUrl(profileData.avatar_url || "");
  };

  const handleEditProfile = () => {
    setIsEditing(true);
    setError("");
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setError("");
    if (profile) {
      populateFormFields(profile);
    }
  };

  const handleSaveProfile = async () => {
    try {
      setError("");
      setSaving(true);

      // Validate fields
      if (!name.trim() || !screenName.trim() || !dateOfBirth || !gender) {
        setError("Please fill in all required fields");
        setSaving(false);
        return;
      }

      // Validate date format (MM-DD-YYYY)
      const dateRegex = /^\d{2}-\d{2}-\d{4}$/;
      if (!dateRegex.test(dateOfBirth)) {
        setError(
          "Date format should be MM-DD-YYYY (e.g., 01-15-1990). Tap Clear to start over.",
        );
        setSaving(false);
        return;
      }

      // Validate date values
      const [month, day, year] = dateOfBirth.split("-");
      const monthNum = parseInt(month);
      const dayNum = parseInt(day);
      const yearNum = parseInt(year);

      if (monthNum < 1 || monthNum > 12) {
        setError("Month must be between 01 and 12. Tap Clear to start over.");
        setSaving(false);
        return;
      }

      if (dayNum < 1 || dayNum > 31) {
        setError("Day must be between 01 and 31. Tap Clear to start over.");
        setSaving(false);
        return;
      }

      if (yearNum < 1900 || yearNum > new Date().getFullYear()) {
        setError("Please enter a valid birth year. Tap Clear to start over.");
        setSaving(false);
        return;
      }

      // Convert MM-DD-YYYY to YYYY-MM-DD for database
      const dbDateFormat = `${year}-${month}-${day}`;

      const response = await fetch("/api/profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          screenName: screenName.trim(),
          dateOfBirth: dbDateFormat,
          dobVisible,
          gender,
          avatarUrl: avatarUrl || null,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to save profile");
      }

      const data = await response.json();
      setProfile(data.profile);
      setIsEditing(false);
      setError("");
    } catch (error) {
      console.error("Error saving profile:", error);
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleUploadPhoto = async () => {
    try {
      // Request permission
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Please grant photo library access to upload a profile photo.",
        );
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const imageUri = result.assets[0].uri;

        // Read the file as base64
        const base64 = await FileSystem.readAsStringAsync(imageUri, {
          encoding: FileSystem.EncodingType.Base64,
        });

        // Send to backend
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
          body: JSON.stringify({
            file: base64,
            filename: "profile.jpg",
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to upload image");
        }

        const data = await response.json();
        if (data.url) {
          setAvatarUrl(data.url);
        }
      }
    } catch (error) {
      console.error("Error uploading photo:", error);
      Alert.alert(
        "Upload Failed",
        error.message || "Could not upload photo. Please try again.",
      );
    }
  };

  const handleDateChange = (text) => {
    // Allow completely clearing the field
    if (text === "") {
      setDateOfBirth("");
      return;
    }

    // Remove any non-digit characters except dashes
    const cleaned = text.replace(/[^\d-]/g, "");

    // Allow free typing up to 10 characters
    if (cleaned.length <= 10) {
      setDateOfBirth(cleaned);
    }
  };

  const handleDateBlur = () => {
    // Only auto-format if we have enough digits
    const digitsOnly = dateOfBirth.replace(/\D/g, "");

    if (digitsOnly.length === 8 && !dateOfBirth.includes("-")) {
      // Auto-format MMDDYYYY to MM-DD-YYYY
      const formatted = `${digitsOnly.substring(0, 2)}-${digitsOnly.substring(
        2,
        4,
      )}-${digitsOnly.substring(4, 8)}`;
      setDateOfBirth(formatted);
    }
    // If it already has dashes or is incomplete, leave it as-is
  };

  if (!fontsLoaded || loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#000000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#FC5200" />
      </View>
    );
  }

  // Show auth prompt if not logged in
  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: "#000000" }}>
        <StatusBar style="light" />
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_700Bold",
              fontSize: 28,
              color: "#FFFFFF",
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            Create Your Profile
          </Text>
          <Text
            style={{
              fontFamily: "PlusJakartaSans_400Regular",
              fontSize: 16,
              color: "#999999",
              marginBottom: 32,
              textAlign: "center",
            }}
          >
            Sign up to track your workouts and join the community
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: "#FC5200",
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 32,
            }}
            onPress={() => openAuthModal()}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              Sign Up / Log In
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Show signup/edit form if no profile or editing
  if (!profile || isEditing) {
    return (
      <View style={{ flex: 1, backgroundColor: "#000000" }}>
        <StatusBar style="light" />

        {/* Header */}
        <View
          style={{
            paddingTop: insets.top + 20,
            paddingHorizontal: 24,
            paddingBottom: 16,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_700Bold",
              fontSize: 28,
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            {isEditing ? "Edit Profile" : "Complete Your Profile"}
          </Text>
          <Text
            style={{
              fontFamily: "PlusJakartaSans_400Regular",
              fontSize: 14,
              color: "#999999",
              textAlign: "center",
              marginTop: 8,
            }}
          >
            {isEditing
              ? "Update your information"
              : "Other features unlock after signup"}
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingBottom: insets.bottom + 24,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Avatar Upload */}
          <TouchableOpacity
            style={{
              alignSelf: "center",
              marginBottom: 24,
              alignItems: "center",
            }}
            onPress={handleUploadPhoto}
          >
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: "#1A1A1A",
                }}
              />
            ) : (
              <View
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 50,
                  backgroundColor: "#1A1A1A",
                  justifyContent: "center",
                  alignItems: "center",
                  borderWidth: 2,
                  borderColor: "#FC5200",
                  borderStyle: "dashed",
                }}
              >
                <Camera size={32} color="#FC5200" />
              </View>
            )}
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 12,
                color: "#FC5200",
                marginTop: 8,
              }}
            >
              {avatarUrl ? "Change Photo" : "Add Photo"}
            </Text>
          </TouchableOpacity>

          {/* Name */}
          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 12,
                color: "#999999",
                marginBottom: 8,
              }}
            >
              NAME *
            </Text>
            <TextInput
              style={{
                backgroundColor: "#1A1A1A",
                borderRadius: 12,
                padding: 16,
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 16,
                color: "#FFFFFF",
                borderWidth: 1,
                borderColor: "#2A2A2A",
              }}
              placeholder="Enter your name"
              placeholderTextColor="#666666"
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Screen Name */}
          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 12,
                color: "#999999",
                marginBottom: 8,
              }}
            >
              SCREEN NAME *
            </Text>
            <TextInput
              style={{
                backgroundColor: "#1A1A1A",
                borderRadius: 12,
                padding: 16,
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 16,
                color: "#FFFFFF",
                borderWidth: 1,
                borderColor: "#2A2A2A",
              }}
              placeholder="Choose a unique screen name"
              placeholderTextColor="#666666"
              value={screenName}
              onChangeText={setScreenName}
              autoCapitalize="none"
            />
          </View>

          {/* Date of Birth */}
          <View style={{ marginBottom: 16 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_500Medium",
                    fontSize: 12,
                    color: "#999999",
                  }}
                >
                  DATE OF BIRTH *
                </Text>
                {dateOfBirth !== "" && (
                  <TouchableOpacity
                    onPress={() => {
                      setDateOfBirth("");
                      setError("");
                    }}
                    style={{
                      backgroundColor: "#2A2A2A",
                      borderRadius: 4,
                      paddingHorizontal: 6,
                      paddingVertical: 2,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <X size={10} color="#999999" />
                    <Text
                      style={{
                        fontFamily: "PlusJakartaSans_500Medium",
                        fontSize: 10,
                        color: "#999999",
                      }}
                    >
                      Clear
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                }}
                onPress={() => setDobVisible(!dobVisible)}
              >
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 4,
                    backgroundColor: dobVisible ? "#FC5200" : "#1A1A1A",
                    borderWidth: 1,
                    borderColor: "#FC5200",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {dobVisible && <Check size={14} color="#FFFFFF" />}
                </View>
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_500Medium",
                    fontSize: 12,
                    color: "#999999",
                  }}
                >
                  Visible
                </Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={{
                backgroundColor: "#1A1A1A",
                borderRadius: 12,
                padding: 16,
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 16,
                color: "#FFFFFF",
                borderWidth: 1,
                borderColor: "#2A2A2A",
              }}
              placeholder="MM-DD-YYYY"
              placeholderTextColor="#666666"
              value={dateOfBirth}
              onChangeText={handleDateChange}
              onBlur={handleDateBlur}
              keyboardType="numbers-and-punctuation"
              maxLength={10}
            />
          </View>

          {/* Gender */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 12,
                color: "#999999",
                marginBottom: 8,
              }}
            >
              GENDER *
            </Text>
            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: gender === "Male" ? "#FC5200" : "#1A1A1A",
                  borderRadius: 12,
                  padding: 16,
                  alignItems: "center",
                  borderWidth: 1,
                  borderColor: gender === "Male" ? "#FC5200" : "#2A2A2A",
                }}
                onPress={() => setGender("Male")}
              >
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_600SemiBold",
                    fontSize: 16,
                    color: "#FFFFFF",
                  }}
                >
                  Male
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  backgroundColor: gender === "Female" ? "#FC5200" : "#1A1A1A",
                  borderRadius: 12,
                  padding: 16,
                  alignItems: "center",
                  borderWidth: 1,
                  borderColor: gender === "Female" ? "#FC5200" : "#2A2A2A",
                }}
                onPress={() => setGender("Female")}
              >
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_600SemiBold",
                    fontSize: 16,
                    color: "#FFFFFF",
                  }}
                >
                  Female
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Error Message */}
          {error ? (
            <View
              style={{
                backgroundColor: "#2A1A1A",
                borderRadius: 12,
                padding: 16,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: "#FC5200",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_500Medium",
                  fontSize: 14,
                  color: "#FC5200",
                  textAlign: "center",
                }}
              >
                {error}
              </Text>
            </View>
          ) : null}

          {/* Save Button */}
          <TouchableOpacity
            style={{
              backgroundColor: "#FC5200",
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: "center",
              opacity: saving ? 0.6 : 1,
              marginBottom: isEditing ? 12 : 0,
            }}
            onPress={handleSaveProfile}
            disabled={saving}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              {saving
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Complete Signup"}
            </Text>
          </TouchableOpacity>

          {/* Cancel Button (only when editing) */}
          {isEditing && (
            <TouchableOpacity
              style={{
                backgroundColor: "#1A1A1A",
                borderRadius: 12,
                paddingVertical: 16,
                alignItems: "center",
                borderWidth: 1,
                borderColor: "#2A2A2A",
              }}
              onPress={handleCancelEdit}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 16,
                  color: "#999999",
                }}
              >
                Cancel
              </Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    );
  }

  // Show profile view if profile exists
  const memberSince = new Date(profile.created_at).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: 16,
        }}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 28,
            color: "#FFFFFF",
            textAlign: "center",
          }}
        >
          Profile
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View
          style={{
            alignSelf: "center",
            marginBottom: 16,
            alignItems: "center",
          }}
        >
          {profile.avatar_url ? (
            <Image
              source={{ uri: profile.avatar_url }}
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: "#1A1A1A",
                borderWidth: 3,
                borderColor: "#FC5200",
              }}
            />
          ) : (
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                backgroundColor: "#1A1A1A",
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 3,
                borderColor: "#FC5200",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_700Bold",
                  fontSize: 48,
                  color: "#FC5200",
                }}
              >
                {profile.name.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>

        {/* Name */}
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 24,
            color: "#FFFFFF",
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          {profile.name}
        </Text>

        {/* Screen Name */}
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 16,
            color: "#999999",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          @{profile.screen_name}
        </Text>

        {/* Member Since */}
        <Text
          style={{
            fontFamily: "PlusJakartaSans_400Regular",
            fontSize: 14,
            color: "#666666",
            textAlign: "center",
            marginBottom: 24,
          }}
        >
          Member since {memberSince}
        </Text>

        {/* Info Cards */}
        <View
          style={{
            backgroundColor: "#1A1A1A",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: "#2A2A2A",
          }}
        >
          <View style={{ marginBottom: 16 }}>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 12,
                color: "#999999",
                marginBottom: 4,
              }}
            >
              GENDER
            </Text>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              {profile.gender}
            </Text>
          </View>

          {profile.dob_visible && (
            <View>
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_500Medium",
                  fontSize: 12,
                  color: "#999999",
                  marginBottom: 4,
                }}
              >
                AGE
              </Text>
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 16,
                  color: "#FFFFFF",
                }}
              >
                {calculateAge(profile.date_of_birth)} years old
              </Text>
            </View>
          )}
        </View>

        {/* Edit Button */}
        <TouchableOpacity
          style={{
            backgroundColor: "#1A1A1A",
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#FC5200",
          }}
          onPress={handleEditProfile}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 16,
              color: "#FC5200",
            }}
          >
            Edit Profile
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
