import { create } from 'zustand';
import { User, SeekerProfile, UserRole } from '../types';
import { INITIAL_USERS } from '../data/mockData';

interface AuthState {
  currentUser: User | null;
  users: User[];
  loading: boolean;
  error: string | null;
  
  login: (email: string, role: UserRole) => Promise<User>;
  register: (name: string, email: string, role: UserRole) => Promise<User>;
  logout: () => void;
  updateProfile: (profile: Partial<SeekerProfile>) => void;
  updateUserAvatar: (avatarUrl: string) => void;
  forgotPassword: (email: string) => Promise<void>;
  verifyEmail: () => Promise<void>;
  
  // Admin features
  adminCreateUser: (user: Omit<User, 'id' | 'isVerified'>) => void;
  adminDeleteUser: (userId: string) => void;
  adminToggleVerifyUser: (userId: string) => void;
}

const getStoredUsers = (): User[] => {
  const stored = localStorage.getItem('portal_users');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_USERS;
    }
  }
  localStorage.setItem('portal_users', JSON.stringify(INITIAL_USERS));
  return INITIAL_USERS;
};

const getStoredCurrentUser = (): User | null => {
  const stored = localStorage.getItem('portal_current_user');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  currentUser: getStoredCurrentUser(),
  users: getStoredUsers(),
  loading: false,
  error: null,

  login: async (email: string, role: UserRole) => {
    set({ loading: true, error: null });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 600));

    const users = get().users;
    // Find user with exact email and role
    let user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    );

    if (!user) {
      // If mock login and email contains example or we want easy testing, auto-register them
      // But let's check if the email exists for OTHER roles. If not, auto-create to make life easy,
      // or we can throw error. Let's look up by email first:
      const existingEmailUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (existingEmailUser) {
        set({ loading: false, error: `This email is registered as an ${existingEmailUser.role}. Please select the correct role.` });
        throw new Error('Role mismatch');
      }

      // Auto-create for a seamless testing experience if they are trying to log in as a new user!
      // But standard behavior is registering. Let's raise error for unrecognized emails so registration is used properly.
      set({ loading: false, error: 'User not found. Please register first.' });
      throw new Error('User not found');
    }

    localStorage.setItem('portal_current_user', JSON.stringify(user));
    set({ currentUser: user, loading: false });
    return user;
  },

  register: async (name: string, email: string, role: UserRole) => {
    set({ loading: true, error: null });
    await new Promise((resolve) => setTimeout(resolve, 800));

    const users = get().users;
    const emailExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());

    if (emailExists) {
      set({ loading: false, error: 'Email already registered.' });
      throw new Error('Email exists');
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email: email.toLowerCase(),
      name,
      role,
      isVerified: false,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      profile: role === 'seeker' ? {
        title: 'New Job Seeker',
        bio: '',
        skills: [],
        education: [],
        experience: [],
        certifications: []
      } : undefined,
      companyId: role === 'employer' ? `stripe-id` : undefined // default company for employers
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));
    localStorage.setItem('portal_current_user', JSON.stringify(newUser));
    
    set({ users: updatedUsers, currentUser: newUser, loading: false });
    return newUser;
  },

  logout: () => {
    localStorage.removeItem('portal_current_user');
    set({ currentUser: null });
  },

  updateProfile: (profileUpdates: Partial<SeekerProfile>) => {
    const { currentUser, users } = get();
    if (!currentUser || currentUser.role !== 'seeker') return;

    const updatedProfile = {
      ...(currentUser.profile || {
        title: '',
        bio: '',
        skills: [],
        education: [],
        experience: [],
        certifications: []
      }),
      ...profileUpdates
    };

    const updatedUser = {
      ...currentUser,
      profile: updatedProfile
    };

    const updatedUsers = users.map((u) => (u.id === currentUser.id ? updatedUser : u));

    localStorage.setItem('portal_current_user', JSON.stringify(updatedUser));
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));

    set({ currentUser: updatedUser, users: updatedUsers });
  },

  updateUserAvatar: (avatarUrl: string) => {
    const { currentUser, users } = get();
    if (!currentUser) return;

    const updatedUser = { ...currentUser, avatar: avatarUrl };
    const updatedUsers = users.map((u) => (u.id === currentUser.id ? updatedUser : u));

    localStorage.setItem('portal_current_user', JSON.stringify(updatedUser));
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));

    set({ currentUser: updatedUser, users: updatedUsers });
  },

  forgotPassword: async (email: string) => {
    set({ loading: true, error: null });
    await new Promise((resolve) => setTimeout(resolve, 500));
    const users = get().users;
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    set({ loading: false });
    if (!exists) {
      throw new Error('Email not found');
    }
  },

  verifyEmail: async () => {
    const { currentUser, users } = get();
    if (!currentUser) return;

    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 500));

    const updatedUser = { ...currentUser, isVerified: true };
    const updatedUsers = users.map((u) => (u.id === currentUser.id ? updatedUser : u));

    localStorage.setItem('portal_current_user', JSON.stringify(updatedUser));
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));

    set({ currentUser: updatedUser, users: updatedUsers, loading: false });
  },

  // Admin Features
  adminCreateUser: (userData) => {
    const users = get().users;
    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}`,
      isVerified: true,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(userData.name)}`,
      profile: userData.role === 'seeker' ? {
        title: 'Job Seeker',
        bio: '',
        skills: [],
        education: [],
        experience: [],
        certifications: []
      } : undefined
    };
    const updatedUsers = [...users, newUser];
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));
    set({ users: updatedUsers });
  },

  adminDeleteUser: (userId) => {
    const { users, currentUser } = get();
    const updatedUsers = users.filter((u) => u.id !== userId);
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));
    
    // If deleted user was current user (though admin can't delete themselves easily)
    if (currentUser?.id === userId) {
      localStorage.removeItem('portal_current_user');
      set({ users: updatedUsers, currentUser: null });
    } else {
      set({ users: updatedUsers });
    }
  },

  adminToggleVerifyUser: (userId) => {
    const { users, currentUser } = get();
    const updatedUsers = users.map((u) => {
      if (u.id === userId) {
        return { ...u, isVerified: !u.isVerified };
      }
      return u;
    });
    localStorage.setItem('portal_users', JSON.stringify(updatedUsers));

    const updatedCurrentUser = currentUser?.id === userId 
      ? { ...currentUser, isVerified: !currentUser.isVerified } 
      : currentUser;

    if (updatedCurrentUser) {
      localStorage.setItem('portal_current_user', JSON.stringify(updatedCurrentUser));
    }

    set({ users: updatedUsers, currentUser: updatedCurrentUser });
  }
}));
