
import { signIn } from "@/auth"

const providers =  [
  { id: "google", name: "Google" },
  { id: "github", name: "GitHub" },
]
 
export default function SignIn() {
  return (
    <div className="flex flex-col gap-2">
      {providers.map((provider) => (
        <form
          action={async () => {
          "use server"
          await signIn(provider.id)
        }}
      >
        <button type="submit" className='w-full'>Signin with {provider.name}</button>
      </form>
      ))}
    </div>
  )
} 