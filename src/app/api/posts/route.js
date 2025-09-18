import {supabase} from "../../lib/supabaseClient";
import {NextResponse}from"next/server";

export async function GET() {
    const {data} = await supabase
    .from("posts")
    .select("*")
    .order("id",{ascending: false});
    return NextResponse.json(data);
}
