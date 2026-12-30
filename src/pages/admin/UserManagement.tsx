// UserManagement.tsx
import { useState } from "react";
import UserInfo from "./user/User";
import ClientInfo from "./clients/Client";

function UserManagement() {
  const [userType, setUserType] = useState<"clients" | "admins">("clients");

  return (
    <div className="p-4">
      {userType === "clients" ? (
        <ClientInfo userType={userType} setUserType={setUserType} />
      ) : (
        <UserInfo userType={userType} setUserType={setUserType} />
      )}
    </div>
  );
}

export default UserManagement;
