import { describe, it, expect, vi, beforeEach } from "vitest";

// We need to test ensureAuthenticated and verifyOktaToken
// Mock the external dependencies before importing

vi.mock("@okta/jwt-verifier", () => {
  return {
    default: vi.fn().mockImplementation(() => ({
      verifyAccessToken: vi.fn(),
    })),
  };
});

vi.mock("../src/aws-exports", () => ({
  default: { Auth: { Cognito: { userPoolId: "us-east-1_test" } } },
}));

describe("ensureAuthenticated", () => {
  it("calls next() when request is authenticated", () => {
    // Dynamically import after mocks are set up
    // Use a mock req with isAuthenticated returning true
    const req = {
      isAuthenticated: () => true,
      user: { id: "user1" },
    } as any;
    const res = { status: vi.fn().mockReturnThis(), send: vi.fn() } as any;
    const next = vi.fn();

    // Import the function
    return import("../helpers").then(({ ensureAuthenticated }) => {
      ensureAuthenticated(req, res, next);
      expect(next).toHaveBeenCalled();
      expect(res.status).not.toHaveBeenCalled();
    });
  });

  it("returns 401 when request is not authenticated", () => {
    const req = {
      isAuthenticated: () => false,
    } as any;
    const res = { status: vi.fn().mockReturnThis(), send: vi.fn() } as any;
    const next = vi.fn();

    return import("../helpers").then(({ ensureAuthenticated }) => {
      ensureAuthenticated(req, res, next);
      expect(next).not.toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.send).toHaveBeenCalledWith({ error: "Unauthorized" });
    });
  });

  it("maps sub to id when req.user has sub property", () => {
    const req = {
      isAuthenticated: () => true,
      user: { sub: "okta-sub-123" },
    } as any;
    const res = { status: vi.fn().mockReturnThis(), send: vi.fn() } as any;
    const next = vi.fn();

    return import("../helpers").then(({ ensureAuthenticated }) => {
      ensureAuthenticated(req, res, next);
      expect(next).toHaveBeenCalled();
      expect(req.user.id).toBe("okta-sub-123");
    });
  });
});

describe("verifyOktaToken", () => {
  it("returns 401 when no authorization header is present", () => {
    const req = { headers: {} } as any;
    const res = { status: vi.fn().mockReturnThis(), send: vi.fn() } as any;
    const next = vi.fn();

    return import("../helpers").then(({ verifyOktaToken }) => {
      verifyOktaToken(req, res, next);
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.send).toHaveBeenCalledWith({ error: "Unauthorized" });
      expect(next).not.toHaveBeenCalled();
    });
  });
});
