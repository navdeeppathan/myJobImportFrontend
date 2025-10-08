import axios from "axios";

export async function GET() {
  try {
    const resp = await axios.get(process.env.SERVER_URL + "/api/imports");
    return Response.json(resp.data);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
