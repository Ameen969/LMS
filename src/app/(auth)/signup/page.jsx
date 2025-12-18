import Signup from "./signup.jsx";


import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default function Page() {
    return (
        <div className="flex flex-row w-full h-screen">
            <div className="w-3/4 flex items-center justify-center">
                <Signup />
            </div>

            <img
                src="back.jpg"
                alt="background"
                className="w-1/2 h-full object-cover"
            />
        </div>
    );
}