import { create } from 'zustand';

interface InvitedFriend {
  username: string;
  id: string;
}

interface InvitedFriendsState {
  invitedFriends: InvitedFriend[];
  invitedIds: string[];
  addInvitedFriend: (friend: InvitedFriend) => void;
  removeInvitedFriend: (id: string) => void;
  clearInvitedFriends: () => void;
  isInvited: (id: string) => boolean;
}

export const useInvitedFriendsStore = create<InvitedFriendsState>((set, get) => ({
  invitedFriends: [],
  invitedIds: [],
  
  addInvitedFriend: (friend: InvitedFriend) => {
    const { invitedIds } = get();
    if (!invitedIds.includes(friend.id)) {
      set((state) => ({
        invitedFriends: [...state.invitedFriends, friend],
        invitedIds: [...state.invitedIds, friend.id],
      }));
    }
  },
  
  removeInvitedFriend: (id: string) => {
    set((state) => ({
      invitedFriends: state.invitedFriends.filter((friend) => friend.id !== id),
      invitedIds: state.invitedIds.filter((invitedId) => invitedId !== id),
    }));
  },
  
  clearInvitedFriends: () => {
    set({
      invitedFriends: [],
      invitedIds: [],
    });
  },
  
  isInvited: (id: string) => {
    const { invitedIds } = get();
    return invitedIds.includes(id);
  },
}));
