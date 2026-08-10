import { supabase } from "@/lib/supabsae.config";
import { LoginPayload, SignupPayload, USER_ROLE, User } from "@/types/interface/auth.interface";
import { setCookie, deleteCookie, getCookie } from "cookies-next";

const AUTH_COOKIE_OPTIONS = {
  maxAge: 60 * 60 * 24 * 7,
  path: "/",
};

export const restoreSupabaseSession = async () => {
  const accessToken = getCookie("cookconnect_token");
  const refreshToken = getCookie("cookconnect_refresh_token");

  if (!accessToken || !refreshToken) {
    return false;
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session?.access_token === accessToken) {
    return true;
  }

  const { data, error } = await supabase.auth.setSession({
    access_token: accessToken as string,
    refresh_token: refreshToken as string,
  });

  if (error || !data.session) {
    return false;
  }

  setCookie("cookconnect_token", data.session.access_token, AUTH_COOKIE_OPTIONS);
  setCookie("cookconnect_refresh_token", data.session.refresh_token, AUTH_COOKIE_OPTIONS);

  return true;
};

export const signupSupabaseFns = async (payload: SignupPayload) => {
  try {
    if (!payload.password) {
      throw new Error("Password is required");
    }

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
    });
    if (authError) throw authError;
    if (!authData.user) throw new Error("Auth user not created");

    const authUserId = authData.user.id;

    let imagePublicUrl: string | null = null;
    if (payload.profilePic) {
      const filename = `${crypto.randomUUID()}.${payload.profilePic.name}`;
      const { error: imageUploadError, data: imageData } = await supabase.storage
        .from("profilePic-image")
        .upload(filename, payload.profilePic);

      if (imageUploadError) throw imageUploadError;

      const { data: image } = supabase.storage
        .from("profilePic-image")
        .getPublicUrl(filename);
      imagePublicUrl = image.publicUrl;
    }

    const { data: profileRegistration, error: profileRegistrationError } = await supabase
      .from("users")
      .insert({
        name: payload.name,
        email: payload.email,
        profilePic: imagePublicUrl,
        role: payload.role || USER_ROLE.USER,
        is_blocked: false,
        auth_user_id: authUserId,
      })
      .select("*")
      .single();

    if (profileRegistrationError) {
      await supabase.auth.admin.deleteUser(authUserId);
      throw profileRegistrationError;
    }

    return {
      success: true,
      message: "Signup successfully! Check your email for verification.",
      data: profileRegistration,
    };
  } catch (error) {
    const err = error as { message: string };
    return {
      success: false,
      message: err.message || "Signup failed",
    };
  }
};

export const loginSupabaseFns = async (payload: LoginPayload) => {
  try {
    if (!payload.password) {
      throw new Error("Password is required");
    }

    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: payload.email,
      password: payload.password,
    });

    if (authError) throw authError;
    if (!authData.user || !authData.session) throw new Error("Login failed");

    const { data: profile, error: profileFetchError } = await supabase
      .from("users")
      .select("*")
      .eq("auth_user_id", authData.user.id)
      .single();

    if (profileFetchError) throw profileFetchError;

    if (profile.is_blocked) {
      await supabase.auth.signOut();
      throw new Error("Your account has been blocked. Please contact the administrator.");
    }

    setCookie("cookconnect_token", authData.session.access_token, AUTH_COOKIE_OPTIONS);
    setCookie("cookconnect_refresh_token", authData.session.refresh_token, AUTH_COOKIE_OPTIONS);
    setCookie("cookconnect_role", profile.role, AUTH_COOKIE_OPTIONS);
    setCookie("cookconnect_user", JSON.stringify(profile), AUTH_COOKIE_OPTIONS);
    console.log("Profile:", profile);
    return {
      success: true,
      message: "Login successfully!",
      data: profile,
    };
  } catch (error) {
    const err = error as { message: string };
    return {
      success: false,
      message: err.message || "Login failed",
    };
  }
};

export const logoutSupabaseFns = async () => {
  try {
    const { error: logoutError } = await supabase.auth.signOut();
    if (logoutError) throw logoutError;

    deleteCookie("cookconnect_token", { path: "/" });
    deleteCookie("cookconnect_refresh_token", { path: "/" });
    deleteCookie("cookconnect_role", { path: "/" });
    deleteCookie("cookconnect_user", { path: "/" });

    return {
      success: true,
      message: "Logged out successfully!",
    };
  } catch (error) {
    const err = error as { message: string };
    return {
      success: false,
      message: err.message || "Logout failed",
    };
  }
};

export const getSessionUser = async () => {
  try {
    const { data: { user: authUser } } = await supabase.auth.getUser();

    if (authUser) {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('auth_user_id', authUser.id)
        .single();

      if (profile) {
        if (profile.is_blocked) {
          await supabase.auth.signOut();

          deleteCookie("cookconnect_token", { path: "/" });
          deleteCookie("cookconnect_refresh_token", { path: "/" });
          deleteCookie("cookconnect_role", { path: "/" });
          deleteCookie("cookconnect_user", { path: "/" });

          return null;
        }

        return profile as User;
      }
    }
    return null;
  } catch (error) {
    console.error("Error fetching session user:", error);
    return null;
  }
};
