import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { validEmail } from "../Utils/validation"
import axiosConfig from "../Utils/axiosConfig"
import { API_ENDPOINT } from "../Utils/apiEndpoints"

export function SignupForm({
  className,
  ...props
}) {
  const[name , setName]= useState("");
  const[email ,  setEmail] = useState("");
  const[password , setPassword] = useState("");
  const[role , setRole] = useState("");
  

  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();
    if(!name.trim()){
       toast("Please Entre your FullName");
      return;
    }
     if(!validEmail(email)){
      toast("Please Entre your correct email") 
      return;
    }
     if(!password.trim()){
      toast("Please Entre your password");
      return;
    }
     if(!role.trim()){
      toast("Please Entre your role");
    }
    console.log({ name, email, password, role });

   //signup api call
    try {
   const response = await axiosConfig.post(API_ENDPOINT.REGISTER , {
        name ,
        email,
        password,
        role
      });
      if(response.status===201){
        toast.success("Profile created successfully");
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
      toast.fail("something went wrong");
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input id="name" type="text" placeholder="John Doe" value={name} onChange={(e)=>setName(e.target.value)}required />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} required />
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input id="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="role">
                      Role
                    </FieldLabel>
                    <Input id="role" type="password" value={role} onChange={(e)=>setRole(e.target.value)} required />
                  </Field>
                </Field>
                <FieldDescription>
                  Must be at least 8 characters long.
                </FieldDescription>
              </Field>
              <Field>
                <Button onClick={handleSubmit}>Create Account</Button>
                <FieldDescription className="text-center">
                  Already have an account? <a href="/login">Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
