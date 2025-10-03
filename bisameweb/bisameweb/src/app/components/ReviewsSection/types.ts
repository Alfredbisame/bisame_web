export interface Reply {
  userid: string;
  reply: string;
  postdate: string;
  name: string;
  profile: string;
}

export interface Review {
  reviewid: string;
  name: string;
  profile: string;
  productname: string;
  image: string;
  description: string;
  price: string;
  comment: string;
  rating: number;
  postdate: string;
  reply?: Reply[];
}

export interface ReviewsResponse {
  reviews: Review[];
  total: number;
  average_rating: number;
} 