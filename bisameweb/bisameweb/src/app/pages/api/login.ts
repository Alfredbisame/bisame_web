import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const response = await axios.post(process.env.NEXT_PUBLIC_LOGIN_API_URL!, req.body, {
        headers: {
          'Authorization': 'Bearer 66dd8900b847f6d9246e2634',
          'Content-Type': 'application/json',
        }
      });
      res.status(200).json(response.data);
    } catch (_error) {
      res.status(500).json({ error: 'Authentication failed' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
