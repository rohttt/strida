import { apiClient } from './apiClient';

interface Friend {
  id: string;
  name: string;
  username: string;
  steps?: number;
  avatar?: string;
  rank?: number;
}

interface Group {
  id: string;
  groupName: string;
  description: string;
  members: {
    id: string;
    username: string;
  }[];
  createdAt?: string;
  updatedAt?: string;
}

interface ApiResponse {
  success?: boolean;
  data?: any[];
  count?: number;
  message?: string;
  [key: string]: any;
}

interface FriendRequestPayload {
  friendId: string;
  username: string;
}

interface FriendRequestResponse {
  success: boolean;
  message: string;
  data?: any;
}

interface FriendAcceptPayload {
  friendId: string;
  username: string;
}

interface FriendAcceptResponse {
  success: boolean;
  message: string;
  data?: any;
}

interface GroupCreatePayload {
  groupName: string;
  description: string;
  members: {
    id: string;
    username: string;
  }[];
}

interface GroupCreateResponse {
  success: boolean;
  message: string;
  data?: any;
}

interface NudgePayload {
  nudge: string;
}

interface NudgeResponse {
  success: boolean;
  message: string;
  data?: any;
}

export const sendFriendRequest = async (payload: FriendRequestPayload): Promise<FriendRequestResponse> => {
  const { friendId, username } = payload;
  
  try {
    const responseData = await apiClient.post<FriendRequestResponse>('/api/friends/request', {
      friendId,
      username,
    });

    console.log('Friend request sent successfully:', responseData);
    return responseData;
  } catch (error) {
    console.error('Error sending friend request:', error);
    throw error;
  }
};

export const acceptFriendRequest = async (payload: FriendAcceptPayload): Promise<FriendAcceptResponse> => {
  const { friendId, username } = payload;
  
  try {
    const responseData = await apiClient.post<FriendAcceptResponse>('/api/friends/accept', {
      friendId,
      username,
    });

    console.log('Friend request accepted successfully:', responseData);
    return responseData;
  } catch (error) {
    console.error('Error accepting friend request:', error);
    throw error;
  }
};

export const createGroup = async (payload: GroupCreatePayload): Promise<GroupCreateResponse> => {
  const { groupName, description, members } = payload;
  
  try {
    const responseData = await apiClient.post<GroupCreateResponse>('/api/groups', {
      groupName,
      description,
      members,
    });

    console.log('Group created successfully:', responseData);
    return responseData;
  } catch (error) {
    console.error('Error creating group:', error);
    throw error;
  }
};

export const fetchFriends = async (): Promise<Friend[]> => {
  try {
    const responseData = await apiClient.get<ApiResponse>('/api/friends');
    console.log('Successfully fetched friends:', responseData);
    
    // Handle different API response structures
    let friendsData: any[] = [];
    if (responseData.data && Array.isArray(responseData.data)) {
      friendsData = responseData.data;
    } else if (responseData.success && responseData.data) {
      friendsData = responseData.data;
    } else if (Array.isArray(responseData)) {
      friendsData = responseData;
    }
    
    // Transform the data to match our Friend interface
    const transformedFriends: Friend[] = friendsData.map((friend: any) => ({
      id: friend.id.toString(),
      name: friend.name,
      username: friend.username,
      steps: friend.steps || Math.floor(Math.random() * 15000) + 5000,
      avatar: friend.avatar || friend.profilePicture,
      rank: friend.rank
    }));
    
    console.log(`Successfully processed ${transformedFriends.length} friends`);
    return transformedFriends;
  } catch (error) {
    console.error('Error fetching friends:', error);
    throw error;
  }
};

export const fetchGroups = async (): Promise<Group[]> => {
  try {
    const responseData = await apiClient.get<ApiResponse>('/api/groups');
    console.log('Successfully fetched groups:', responseData);
    
    // Handle different API response structures
    let groupsData: any[] = [];
    if (responseData.data && Array.isArray(responseData.data)) {
      groupsData = responseData.data;
    } else if (responseData.success && responseData.data) {
      groupsData = responseData.data;
    } else if (Array.isArray(responseData)) {
      groupsData = responseData;
    }
    
    // Transform the data to match our Group interface
    const transformedGroups: Group[] = groupsData.map((group: any) => ({
      id: group.id.toString(),
      groupName: group.groupName || group.name,
      description: group.description,
      members: group.members || group.invitedFriends || [],
      createdAt: group.createdAt,
      updatedAt: group.updatedAt
    }));
    
    console.log(`Successfully processed ${transformedGroups.length} groups`);
    return transformedGroups;
  } catch (error) {
    console.error('Error fetching groups:', error);
    throw error;
  }
};

export const fetchGroupById = async (groupId: string): Promise<Group> => {
  try {
    const responseData = await apiClient.get<ApiResponse>(`/api/groups/${groupId}`);
    console.log('Successfully fetched group:', responseData);
    
    // Handle different API response structures
    let groupData: any;
    if (responseData.data) {
      groupData = responseData.data;
    } else if (responseData.success && responseData.data) {
      groupData = responseData.data;
    } else {
      groupData = responseData;
    }

    console.log('Group data:', JSON.stringify(groupData, null, 2));
    
    // Transform the data to match our Group interface
    const transformedGroup: Group = {
      id: groupData._id.toString(),
      groupName: groupData.groupName || groupData.name,
      description: groupData.description,
      members: groupData.members || groupData.invitedFriends || [],
      createdAt: groupData.createdAt,
      updatedAt: groupData.updatedAt
    };
    
    console.log('Successfully processed group:', transformedGroup);
    return transformedGroup;
  } catch (error) {
    console.error('Error fetching group:', error);
    throw error;
  }
};

export const sendNudge = async (payload: NudgePayload): Promise<NudgeResponse> => {
  const { nudge } = payload;
  
  // Validate nudge length (should be 50 characters)
  if (nudge.length >= 50) {
    throw new Error('Nudge can be at most 50 characters long');
  }
  
  try {
    const responseData = await apiClient.put<NudgeResponse>('/api/user/nudge', {
      nudge,
    });

    console.log('Nudge sent successfully:', responseData);
    return responseData;
  } catch (error) {
    console.error('Error sending nudge:', error);
    throw error;
  }
};

export type { Friend, FriendAcceptPayload, FriendAcceptResponse, FriendRequestPayload, FriendRequestResponse, Group, GroupCreatePayload, GroupCreateResponse, NudgePayload, NudgeResponse };

