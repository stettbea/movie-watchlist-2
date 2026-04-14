import db from "$lib/db";
import { redirect } from "@sveltejs/kit";


export const actions = {
  default: async ({ request }) => {
    console.log("läuft");

    const data = await request.formData();

    let movie = {
      title: data.get("title"),
      year: Number(data.get("year")),
      length: data.get("length")
    };

    await db.createMovie(movie);
  }
};