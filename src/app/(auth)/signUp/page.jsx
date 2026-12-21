"use client";
import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";
import toast from "react-hot-toast/headless";

const signUpPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());
    console.log(user);
    const { data, error } = await authClient.signUp.email({
      email: user.email,
      password: user.password,
      name: user.name,
      image: user.image,
    });
    console.log({ error });
    if (data) {
      toast.success("Account created successfully!");
      redirect("/");
    }
    if (error) {
      toast.error(error.message);
    }
  };

  const googleSignIn = async () => {
    await authClient.signIn.social({
      provider: "google",
    });
  };

  return (
    <div className="flex justify-center items-center mt-10">
      <Form
        className="flex w-96 flex-col gap-4 rounded-3xl bg-white p-9 shadow-lg border border-gray-200"
        onSubmit={onSubmit}
      >
        <h2 className="font-bold text-3xl text-black text-center">Register</h2>
        {/* Name */}
        <TextField isRequired name="name" type="text">
          <Label className="text-gray-800">Name</Label>
          <Input
            className="bg-white text-gray-900 border border-gray-300"
            placeholder="Your name"
          />
          <FieldError />
        </TextField>
        {/* PhotoUrl */}
        <TextField isRequired name="photo" type="text">
          <Label className="text-gray-800">Photo</Label>
          <Input
            className="bg-white text-gray-900 border border-gray-300"
            placeholder="Photo URL"
          />
          <FieldError />
        </TextField>
        {/* Email */}
        <TextField isRequired name="email" type="email">
          <Label className="text-gray-800">Email</Label>
          <Input
            className="bg-white text-gray-900 border border-gray-300"
            placeholder="john@example.com"
          />
          <FieldError />
        </TextField>

        <TextField
          isRequired
          minLength={8}
          name="password"
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }

            return null;
          }}
        >
          <Label className="text-gray-800">Password</Label>
          <Input
            className="bg-white text-gray-900 border border-gray-300"
            placeholder="Enter your password"
          />
          <Description>
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>
          <FieldError />
        </TextField>

        <div className="flex gap-2">
          <Button type="submit">
            <Check />
            Register
          </Button>
          <Button onClick={googleSignIn} type="reset" variant="secondary">
            Login with Google{" "}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default signUpPage;
