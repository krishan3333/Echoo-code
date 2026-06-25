"use client";

import { useUser, UserButton } from "@clerk/nextjs";
import { User } from "lucide-react";
import LoginButton from "@/components/LoginButton";

function HeaderProfileBtn() {
  const { isSignedIn } = useUser();

  return (
    <div className="flex items-center gap-3">
      {isSignedIn ? (
        <UserButton>
          <UserButton.MenuItems>
            <UserButton.Link
              label="Profile"
              labelIcon={<User className="w-4 h-4" />}
              href="/profile"
            />
          </UserButton.MenuItems>
        </UserButton>
      ) : (
        <LoginButton />
      )}
    </div>
  );
}

export default HeaderProfileBtn;
