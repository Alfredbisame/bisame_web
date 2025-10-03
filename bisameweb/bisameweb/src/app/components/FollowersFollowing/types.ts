export interface FollowerUser {
  userid: string;
  name: string;
  profile: string;
  status: string;
}

export interface FollowersResponse {
  follows: FollowerUser[];
  following: FollowerUser[];
}