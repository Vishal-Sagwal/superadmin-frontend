import { Menu } from "lucide-react";
// import logo from "@/assets/logo.svg";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useSidebar } from "@/components/ui/sidebar";
import { NavUser } from "@/components/sidebar/nav-user";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

export function SiteHeader() {
  const { toggleSidebar, state } = useSidebar();
  const { setToken, setUser } = useAuth();
  const refreshToken = sessionStorage.getItem("token") as string;
  const sessionUser = sessionStorage.getItem("user") as string;

  useEffect(() => {
    setToken(refreshToken);
    setUser(JSON.parse(sessionUser));
  }, [refreshToken, sessionUser]);

  return (
    <header className="flex fixed top-0 z-50 w-full items-center border-b bg-background">
      <div className="flex h-[--header-height] w-full items-center gap-2 px-2 py-2">
        <Separator orientation="vertical" className="mr-2 h-4" />
        <a
          href="/admin/dashboard"
          className={`flex justify-center items-center ${
            state === "expanded" ? "" : ""
          }`}
        >
          <div className="flex w-48 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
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
          </div>
        </a>
        <Button
          className="h-8 w-8"
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
        >
          <Menu size={28} />
        </Button>

        <div className="ml-auto">
          <NavUser />
        </div>
      </div>
    </header>
  );
}
