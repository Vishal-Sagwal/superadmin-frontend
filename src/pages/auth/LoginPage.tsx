// import placeholder from "@/assets/placeholder.svg";
// import logo from "@/assets/logo.svg";
// import bankVector from "@/assets/bank.svg";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh ">
      <div className="flex flex-col p-6 md:p-10 relative justify-center">
        <div className="flex justify-center gap-2">
          {/* <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex h-24 w-24 items-center justify-center">
              <img src={""} alt="Intileo Logo" />
            </div>
          </a> */}
          {/* <div className="flex w-48 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <span
              className="
    inline-flex
    items-center
    justify-center
    w-[60px]
    h-[36px]
    rounded
    text-white
    font-semibold
    text-base
    font-poppins
    whitespace-nowrap
  "
            >
              Super admin
            </span>
          </div> */}
        </div>
        <div className="flex items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        {/*<img
          src={placeholder}
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />*/}
        {/*<img
          src={bankVector}
          alt="Circle Logo"
          className="absolute inset-0 object-cover dark:brightness-[0.2] dark:grayscale
          left-[50%] translate-x-[-50%] top-[50%] translate-y-[-50%]"
        />*/}
      </div>
    </div>
  );
}
