import React from "react";
import { Alert, Button, Space, Spin } from "antd";
import UserProfile from "./pages/UserProfile";
import useAuth from "./hooks/useAuth";

export default function Root(props) {
  const { isAuthenticated, loading, error } = useAuth();

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "60px" }}>
        <Spin size="large" />
        <div style={{ marginTop: "20px" }}>Loading user profile...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "50px" }}>
        <Alert
          message="Authentication Service Error"
          description="We were unable to verify your session. Please try again later."
          type="error"
          showIcon
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={{ padding: "50px" }}>
        <Alert
          message="Authentication Required"
          description="You need to sign in to view your profile."
          type="warning"
          showIcon
          action={
            <Space>
              <Button
                type="primary"
                onClick={() => {
                  // Redirect to shell or auth page
                  window.location.href = "/login";
                }}
              >
                Sign In
              </Button>
            </Space>
          }
        />
      </div>
    );
  }

  return <UserProfile {...props} />;
}
