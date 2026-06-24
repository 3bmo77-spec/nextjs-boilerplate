"use client";

import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

/** زر متابعة الجهة (MVP — حالة محلية) */
export function FollowButton() {
  const [following, setFollowing] = useState(false);
  return (
    <Button
      variant={following ? "outline" : "primary"}
      onClick={() => setFollowing((f) => !f)}
    >
      {following ? (
        <>
          <Check className="h-4 w-4" />
          تتم المتابعة
        </>
      ) : (
        <>
          <Plus className="h-4 w-4" />
          متابعة الجهة
        </>
      )}
    </Button>
  );
}
