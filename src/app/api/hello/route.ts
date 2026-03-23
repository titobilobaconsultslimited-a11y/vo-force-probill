import type { NextApiRequest, NextApiResponse } from "next";

type ResponseData = {
  message: string;
  status: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  res.status(200).json({ message: "API routes coming soon", status: "ok" });
}
