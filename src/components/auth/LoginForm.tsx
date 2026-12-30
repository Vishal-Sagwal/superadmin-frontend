import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useEffect,
  // useRef,
  useState,
} from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { z } from "zod";
import mandatory from "@/utils/mandatory";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Eye,
  EyeOff,
  // RefreshCcw
} from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import loader from "@/assets/loading.svg";
import { config } from "@/api/client";
import {
  // NavLink,
  useNavigate,
} from "react-router";
import { useAuth } from "@/hooks/use-auth";
// import { LoginUsingOTP } from "./LoginUsingOTP";

// const serverEnv = import.meta.env.VITE_SIB_SERVER_ENV;

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"form">) {
  // const { t } = useTranslation();
  // const [captchaData, setCaptchaData] = useState({
  //   hash: "",
  //   image: "",
  // });
  // const [otpModal, setOtpModal] = useState<boolean>(false);
  // const [otpHash, setOtpHash] = useState<string>("");
  // const intervalRef = useRef<number>(undefined);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // const delay = 60000;
  const navigate = useNavigate();
  const {
    setToken,
    // setUser
  } = useAuth();

  const formSchema = z.object({
    email: z.email({ message: "Email is not valid." }),
    password: z.string().min(5, { message: "Invalid user credentials." }),
    // captcha: z.string().min(6, { message: "Please enter correct captcha." }),
  });

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    document.addEventListener("contextmenu", handleContextMenu);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  // const generateCaptcha = async () => {
  //   try {
  //     const response = await axios.get(
  //       `${config.apiBaseUrl}/auth/authentication/captcha/250/42`
  //     );
  //     setCaptchaData(response.data.data);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // useEffect(() => {
  //   generateCaptcha();
  //   intervalRef.current = setInterval(() => {
  //     generateCaptcha();
  //   }, delay);

  //   return () => clearInterval(intervalRef.current);
  // }, []);

  // const resetInterval = () => {
  //   clearInterval(intervalRef.current);
  //   intervalRef.current = setInterval(() => {
  //     generateCaptcha();
  //   }, delay);
  // };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: undefined,
      password: "",
      // captcha: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true);

      const response = await axios.post(
        `${config.apiBaseUrl}/auth/login`,
        values,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const token = response.data.data.accessToken;
      const user = {
        // userId: String(response.data.data.info_id),
        name: `${response.data.data.firstName} ${response.data.data.lastName}`,
        email: response.data.data.emain,
        isActive: response.data.data.isActive,
        userRoles: response.data.data.userRoles,
        avatar: "",
      };

      setToken(token);
      sessionStorage.setItem("userDetails", JSON.stringify(user));
      sessionStorage.setItem("token", token);
      navigate("/admin/dashboard");

      // if (response.data.data.user_type === 5) {
      //   navigate("/admin");
      // }
      // else if (response.data.data.user_type === 6) {
      //   navigate("/auditor");
      // } else {
      //   navigate("/general");
      // }
    } catch (error) {
      setIsLoading(false);
      // generateCaptcha();
      // resetInterval();
      // setToken(null);
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message || "An error occurred.");
      } else if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Form {...form}>
        <form
          className={cn("flex flex-col gap-6", className)}
          {...props}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-bold">Login to your account</h1>
            <p className="text-balance text-sm text-muted-foreground">
              Enter your email below to login to your account
            </p>
          </div>
          <div className="grid gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Email
                    {[...mandatory]}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter email"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value)}
                      type="text"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password Field */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Password
                    {[...mandatory]}
                  </FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        placeholder="Enter password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                      />
                    </FormControl>
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Captcha */}
            {/*{Object.keys(captchaData).length > 0 && (
              <div className="flex items-center gap-2 justify-center">
                <img
                  width="275px"
                  height="45px"
                  src={captchaData.image || undefined}
                  alt="Captcha Image for Text Verification"
                  className="rounded-md"
                />
                <div className="flex gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => {
                      generateCaptcha();
                      resetInterval();
                    }}
                    className="bg-primary text-white p-[0.4rem] rounded-md"
                  >
                    <RefreshCcw />
                  </button>
                </div>
              </div>
            )}*/}

            {/* Captcha Input */}
            {/*<FormField
              control={form.control}
              name="captcha"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Captcha</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Enter Captcha"
                      type="text"
                      {...field}
                      maxLength={6}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="text-sm">
              <NavLink
                to="/forgot"
                className="font-medium text-primary hover:text-primary/90"
              >
                Forgot your password?
              </NavLink>
            </div>*/}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full cursor-pointer"
              disabled={isLoading}
            >
              {isLoading ? <img src={loader} alt="loading" /> : "Login"}
            </Button>
          </div>
        </form>
      </Form>
      {/*<LoginUsingOTP
        openModal={otpModal}
        setOpenModal={setOtpModal}
        userId={form.getValues("email")}
        hash={otpHash}
      />*/}
    </>
  );
}
