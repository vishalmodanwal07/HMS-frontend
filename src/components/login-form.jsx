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
import toast from "react-hot-toast"
import { validEmail } from "../Utils/validation"
import { API_ENDPOINT } from "../Utils/apiEndpoints"
import { useState } from "react"
import axiosConfig from "../Utils/axiosConfig"
import {  useNavigate } from "react-router-dom"

export default function LoginForm({
  className,
  ...props
}) {
  const[email ,  setEmail] = useState("");
  const[password , setPassword] = useState("");
  const navigate = useNavigate();
  const loginHandler = async(e)=>{
     e.preventDefault();
     if(!validEmail(email)){
      toast("Please Entre your correct email") 
      return;
    }
     if(!password.trim()){
      toast("Please Entre your password");
      return;
    }
    //login api call
    try {
      console.log(email , password);
      const response = await axiosConfig.post(API_ENDPOINT.LOGIN , {
     
        email,
        password,
   
      });
      if(response.status===200){
        toast.success(`Welcome ${response.data.data.user.name}`);
        navigate("/");
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong");
    }
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" placeholder="m@example.com" value={email} onChange={(e)=>setEmail(e.target.value)}required />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                 
                </div>
                <Input id="password" type="password"  value={password} onChange={(e)=>setPassword(e.target.value)}required />
              </Field>
              <Field>
                <Button type="submit" onClick={loginHandler}>Login</Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="/register">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
